import { useState } from "react";
import { profile } from "../data/profile";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";

const socialIcon = { github: "github", linkedin: "linkedin", x: "x", mail: "mail" };

const EMPTY = { name: "", email: "", message: "" };

function validate(values) {
  const errs = {};
  if (!values.name.trim()) errs.name = "A name helps me reply properly.";
  if (!values.email.trim()) errs.email = "I'll need somewhere to write back.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errs.email = "That email doesn't look right.";
  if (values.message.trim().length < 10) errs.message = "Tell me a little more — 10 characters minimum.";
  return errs;
}

export default function Contact() {
  useDocumentTitle("Contact", `Get in touch with ${profile.name} — ${profile.availability}.`);

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  // idle | sending | sent | mailto
  const [status, setStatus] = useState("idle");

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const firstKey = ["name", "email", "message"].find((k) => errs[k]);
      document.getElementById(`c-${firstKey === "message" ? "msg" : firstKey}`)?.focus();
      return;
    }
    // Delivered straight to my Gmail via Web3Forms (free). Reply-To is the visitor's email.
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: `Portfolio message from ${values.name.trim()}`,
          from_name: "Portfolio contact form",
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || `web3forms ${res.status}`);
      setStatus("sent");
      setValues(EMPTY);
    } catch {
      // Network/Web3Forms down or key missing: fall back to the visitor's mail client so the draft isn't lost.
      const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
      const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`;
      // Popup may be blocked since this runs after an await; then navigate in place instead.
      if (!window.open(gmail, "_blank")) window.location.href = gmail;
      setStatus("mailto");
    }
  };

  return (
    <section className="container section" aria-labelledby="contact-title">
      <SectionHeading
        id="contact-title"
        eyebrow="Contact"
        title="Leave a light <em>on</em>"
        intro={`${profile.availability}. Internships, collaborations, or a conversation about applied AI and model validation — all welcome.`}
      />

      <div className="contact-grid">
        <Reveal>
          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <p className="form-status" role="status" hidden={status === "idle" || status === "sending"}>
              {status === "sent" &&
                "Delivered — it's in my inbox now. I'll reply to your email soon."}
              {status === "mailto" &&
                `Couldn't send directly, so Gmail should be opening with your message. If not, reach me at ${profile.email}.`}
            </p>

            <div className={`field ${errors.name ? "field--error" : ""}`}>
              <label htmlFor="c-name">Name</label>
              <input
                id="c-name"
                name="name"
                value={values.name}
                onChange={onChange}
                autoComplete="name"
                placeholder="Ashish Minj"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "c-name-err" : undefined}
              />
              {errors.name && (
                <span className="field__err" id="c-name-err">
                  {errors.name}
                </span>
              )}
            </div>

            <div className={`field ${errors.email ? "field--error" : ""}`}>
              <label htmlFor="c-email">Email</label>
              <input
                id="c-email"
                name="email"
                type="email"
                value={values.email}
                onChange={onChange}
                autoComplete="email"
                placeholder="you@somewhere.dev"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "c-email-err" : undefined}
              />
              {errors.email && (
                <span className="field__err" id="c-email-err">
                  {errors.email}
                </span>
              )}
            </div>

            <div className={`field ${errors.message ? "field--error" : ""}`}>
              <label htmlFor="c-msg">Message</label>
              <textarea
                id="c-msg"
                name="message"
                value={values.message}
                onChange={onChange}
                placeholder="What&rsquo;s growing on your mind?"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "c-msg-err" : undefined}
              />
              {errors.message && (
                <span className="field__err" id="c-msg-err">
                  {errors.message}
                </span>
              )}
            </div>

            <button className="btn" type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
              <Icon name="mail" />
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p className="contact-form__note">
              Goes straight to my inbox — nothing is stored on this site.
            </p>
          </form>
        </Reveal>

        <Reveal className="contact-side" delay={120}>
          <h3>Other ways in</h3>
          <p>Usually quickest on email; I check the rest most days.</p>
          <div className="contact-links">
            {profile.socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name={socialIcon[s.id] || "external"} />
                <span>
                  {s.label}
                  <br />
                  <span className="muted" style={{ fontSize: "0.8rem" }}>
                    {s.handle}
                  </span>
                </span>
              </a>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="location" style={{ width: 16, height: 16 }} />
            {profile.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
