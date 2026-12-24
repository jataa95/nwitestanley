"use client";

import { useState } from "react";
import { getWork, site, works } from "@/content/site";
import { Arrow } from "./Arrow";
import { Light } from "./Light";

/** Writes the enquiry for the visitor, copies it, and opens an Instagram DM to paste it into. */
export function Enquire({ work = "" }: { work?: string }) {
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const copy = (text: string) =>
    (navigator.clipboard?.writeText(text) ?? Promise.reject()).then(
      () => setCopied(true),
      () => setCopied(false),
    );

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const title = getWork(get("work"))?.title;
    const text = [
      `Hello Stanley, my name is ${get("name")}${get("place") ? `, writing from ${get("place")}` : ""}.`,
      title ? `I’m asking about “${title}”.` : "",
      get("message"),
    ]
      .filter(Boolean)
      .join("\n\n");
    setMessage(text);
    void copy(text);
    window.open(site.instagramDm, "_blank", "noopener");
  };

  return (
    <section id="enquire" className="enquire" aria-labelledby="enquire-title">
      <div className="wrap enquire-grid">
        <div>
          <h2 id="enquire-title">
            <Light>Bring one home</Light>
          </h2>
          <p data-in>
            Ask whether a work is available, how it would travel to you, or about showing it. Messages go straight to
            Stanley on Instagram.
          </p>
          <a className="text-link" href={site.instagramDm} target="_blank" rel="noreferrer">
            Message {site.handle}
          </a>
        </div>
        <form onSubmit={submit}>
          <label data-in>
            Your name
            <input name="name" autoComplete="name" required />
          </label>
          <label data-in>
            Where you are
            <input name="place" autoComplete="country-name" placeholder="City, country" />
          </label>
          <label className="wide" data-in>
            Work
            <select name="work" defaultValue={work}>
              <option value="">No particular work</option>
              {works.map((w) => (
                <option key={w.slug} value={w.slug}>
                  {w.title}
                </option>
              ))}
            </select>
          </label>
          <label className="wide" data-in>
            Your message
            <textarea name="message" rows={4} required />
          </label>
          <div className="wide submit" data-in>
            <button type="submit" className="button">
              Copy and open Instagram <Arrow />
            </button>
            <p>We’ll copy your message so you can paste it into the chat.</p>
          </div>
          <div className="wide" role="status">
            {message && (
              <div className="ready">
                <p>
                  {copied ? "Copied. Paste it into " : "Copy this message, then paste it into "}
                  <a href={site.instagramDm} target="_blank" rel="noreferrer">
                    your chat with {site.handle}
                  </a>
                  .
                </p>
                <textarea readOnly value={message} rows={6} aria-label="Your finished message" />
                <button type="button" onClick={() => copy(message)}>
                  Copy again
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
