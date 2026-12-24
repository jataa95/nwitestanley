/**
 * Draws one drawing at rest, or a drawing breaking into graphite dust and settling as the next.
 * Plain WebGL2, no libraries. Every grain is one cell of a grid laid over both drawings: a cell of
 * the picture disappears at the exact moment its grain lifts off, so there is no visible handover.
 */

export type Rect = { x: number; y: number; w: number; h: number };

const COMMON = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 uGrid;
uniform float uT;
vec3 grain(vec2 cell) {
  uvec3 v = uvec3(uint(cell.x), uint(cell.y), 7u);
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return vec3(v & 0xffffu) / 65535.0;
}
/* Where this grain is in its own journey: 0 still on the old drawing, 1 landed on the new one. */
float journey(vec2 cell) {
  float wait = grain(cell).x * 0.35 + (1.0 - cell.y / uGrid.y) * 0.25;
  return clamp(uT * 1.6 - wait, 0.0, 1.0);
}
`;

const DUST_VERT = `${COMMON}
uniform vec2 uRes;
uniform vec4 uA;
uniform vec4 uB;
uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform float uDpr;
uniform float uTime;
uniform float uAlphaA;
uniform float uAlphaB;
out vec4 vColor;
void main() {
  vec2 cell = vec2(float(gl_VertexID % int(uGrid.x)), float(gl_VertexID / int(uGrid.x)));
  vec2 uv = (cell + 0.5) / uGrid;
  float t = journey(cell);
  if (t <= 0.0 || t >= 1.0) { gl_Position = vec4(2.0, 2.0, 0.0, 1.0); gl_PointSize = 0.0; vColor = vec4(0.0); return; }
  vec3 g = grain(cell);
  float e = t * t * (3.0 - 2.0 * t);
  float loose = sin(3.14159265 * t);
  vec2 p = mix(uA.xy + uv * uA.zw, uB.xy + uv * uB.zw, e);
  /* Slow ribbons of air, plus a few grains that travel much further than the rest. */
  float reach = uRes.y * (0.05 + 0.34 * g.z * g.z * g.z);
  float a = uv.y * 7.0 + sin(uv.x * 5.0 + uTime * 0.25) * 1.6 + g.y * 1.4;
  p += vec2(sin(a) + 0.5 * sin(a * 2.3 + g.x * 6.28), cos(a * 1.3 + uv.x * 4.0)) * reach * loose;
  p.y += loose * uRes.y * 0.07;
  vec4 ca = vec4(textureLod(uTexA, uv, 1.5).rgb, uAlphaA);
  vec4 cb = vec4(textureLod(uTexB, uv, 1.5).rgb, uAlphaB);
  vec4 c = mix(ca, cb, e);
  float lum = dot(c.rgb, vec3(0.3, 0.59, 0.11));
  c.a *= mix(1.0, smoothstep(0.03, 0.55, lum) * 0.9, min(loose * 3.0, 1.0));
  vColor = c;
  float size = max(mix(uA.z, uB.z, e) / uGrid.x, mix(uA.w, uB.w, e) / uGrid.y);
  gl_PointSize = max(1.0, size * uDpr * mix(1.25, 0.45 + g.y * 0.75, min(loose * 1.6, 1.0)));
  vec2 clip = p / uRes * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

const DUST_FRAG = `#version 300 es
precision mediump float;
in vec4 vColor;
out vec4 o;
void main() { o = vec4(vColor.rgb * vColor.a, vColor.a); }`;

const PLANE_VERT = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec4 uRect;
out vec2 vUv;
out vec2 vPx;
void main() {
  vUv = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vPx = uRect.xy + vUv * uRect.zw;
  vec2 clip = vPx / uRes * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

const PLANE_FRAG = `${COMMON}
uniform sampler2D uTex;
uniform float uAlpha;
uniform float uLanding;
uniform vec2 uLamp;
uniform float uLampOn;
uniform float uReach;
in vec2 vUv;
in vec2 vPx;
out vec4 o;
float lum(vec2 uv) { return dot(texture(uTex, uv).rgb, vec3(0.3, 0.59, 0.11)); }
void main() {
  float t = journey(min(floor(vUv * uGrid), uGrid - 1.0));
  if (uLanding > 0.5 ? t < 1.0 : t > 0.0) discard;
  vec3 c = texture(uTex, vUv).rgb;
  if (uLampOn > 0.001) {
    /* A lamp held close to the sheet: graphite is slightly raised and catches light side-on. */
    vec2 px = 1.5 / vec2(textureSize(uTex, 0));
    vec2 slope = vec2(lum(vUv + vec2(px.x, 0.0)) - lum(vUv - vec2(px.x, 0.0)),
                      lum(vUv + vec2(0.0, px.y)) - lum(vUv - vec2(0.0, px.y)));
    vec2 d = (uLamp - vPx) / uReach;
    float glow = exp(-dot(d, d) * 2.2);
    vec3 lit = c * (0.36 + 0.82 * glow) + glow * max(0.0, dot(slope, normalize(d + 1e-4))) * 0.5;
    c = mix(c, lit, uLampOn);
  }
  o = vec4(c * uAlpha, uAlpha);
}`;

function program(gl: WebGL2RenderingContext, vert: string, frag: string) {
  const p = gl.createProgram()!;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vert],
    [gl.FRAGMENT_SHADER, frag],
  ] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("Shader failed to build");
  const names = new Map<string, WebGLUniformLocation | null>();
  return {
    use: () => gl.useProgram(p),
    at: (n: string) => {
      if (!names.has(n)) names.set(n, gl.getUniformLocation(p, n));
      return names.get(n)!;
    },
  };
}

export type Picture = { texture: WebGLTexture; alpha: number };

export function createDust(canvas: HTMLCanvasElement, grid: [number, number]) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "high-performance" });
  if (!gl) return null;
  const dust = program(gl, DUST_VERT, DUST_FRAG);
  const plane = program(gl, PLANE_VERT, PLANE_FRAG);
  gl.bindVertexArray(gl.createVertexArray());
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  let width = 1;
  let height = 1;
  let dpr = 1;

  const picture = (img?: HTMLImageElement): Picture => {
    const texture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return { texture, alpha: img ? 1 : 0 };
  };

  return {
    picture,
    resize(w: number, h: number, ratio: number) {
      width = w;
      height = h;
      dpr = ratio;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(
      a: Picture,
      ra: Rect,
      b: Picture,
      rb: Rect,
      t: number,
      time: number,
      lamp: { x: number; y: number; on: number },
    ) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      plane.use();
      gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(plane.at("uTex"), 0);
      gl.uniform2f(plane.at("uRes"), width, height);
      gl.uniform2f(plane.at("uGrid"), grid[0], grid[1]);
      gl.uniform1f(plane.at("uT"), t);
      gl.uniform2f(plane.at("uLamp"), lamp.x, lamp.y);
      gl.uniform1f(plane.at("uLampOn"), lamp.on);
      gl.uniform1f(plane.at("uReach"), Math.max(240, height * 0.4));
      const sheet = (p: Picture, r: Rect, landing: number) => {
        if (!p.alpha) return;
        gl.bindTexture(gl.TEXTURE_2D, p.texture);
        gl.uniform4f(plane.at("uRect"), r.x, r.y, r.w, r.h);
        gl.uniform1f(plane.at("uLanding"), landing);
        gl.uniform1f(plane.at("uAlpha"), p.alpha);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      if (t < 1) sheet(a, ra, 0);
      if (t > 0) sheet(b, rb, 1);
      if (t <= 0 || t >= 1) return;

      dust.use();
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, b.texture);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, a.texture);
      gl.uniform1i(dust.at("uTexA"), 0);
      gl.uniform1i(dust.at("uTexB"), 1);
      gl.uniform2f(dust.at("uRes"), width, height);
      gl.uniform2f(dust.at("uGrid"), grid[0], grid[1]);
      gl.uniform4f(dust.at("uA"), ra.x, ra.y, ra.w, ra.h);
      gl.uniform4f(dust.at("uB"), rb.x, rb.y, rb.w, rb.h);
      gl.uniform1f(dust.at("uAlphaA"), a.alpha);
      gl.uniform1f(dust.at("uAlphaB"), b.alpha);
      gl.uniform1f(dust.at("uT"), t);
      gl.uniform1f(dust.at("uTime"), time);
      gl.uniform1f(dust.at("uDpr"), dpr);
      gl.drawArrays(gl.POINTS, 0, grid[0] * grid[1]);
    },
  };
}
