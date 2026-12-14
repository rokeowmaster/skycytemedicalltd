"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const topic = String(formData.get("topic") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const text = encodeURIComponent(
      `Hello Skycyte Medical team,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}\nEnquiry: ${topic}`,
    );

    window.open(`https://wa.me/254725381288?text=${text}`, "_blank", "noopener,noreferrer");
    setStatus("WhatsApp should open with your message ready to send to Skycyte Medical.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="form-kicker">Tell us how we can help</span>
        <h3>Start a conversation.</h3>
      </div>
      <div className="form-row">
        <label>
          Your name
          <input name="name" type="text" placeholder="e.g. Alex Mwangi" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
        </label>
      </div>
      <label>
        What can we help with?
        <select name="topic" defaultValue="" required>
          <option value="" disabled>Select a topic</option>
          <option value="Product enquiry">Product enquiry</option>
          <option value="Request a quote">Request a quote</option>
          <option value="Partnership">Partnership</option>
          <option value="Something else">Something else</option>
        </select>
      </label>
      <label>
        Your message
        <textarea name="message" rows={4} placeholder="Tell us a little about what you need..." required />
      </label>
      <button className="button button-dark form-submit" type="submit">
        Send via WhatsApp <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note" aria-live="polite">
        {status || "Submitting opens WhatsApp with your message ready to send."}
      </p>
    </form>
  );
}
