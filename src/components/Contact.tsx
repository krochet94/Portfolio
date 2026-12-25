import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { FiCheck, FiCopy, FiDownload, FiGithub, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { site } from "../content";
import { SectionTitle } from "./Sections";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const env = import.meta.env;
const emailConfigured = Boolean(
  env.VITE_EMAIL_JS_SERVICE_ID && env.VITE_EMAIL_JS_TEMPLATE_ID && env.VITE_EMAIL_JS_PUBLIC_KEY,
);

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("customer_name") ?? "").trim();
    const email = String(data.get("customer_email") ?? "").trim();
    const message = String(data.get("customer_message") ?? "").trim();
    if (data.get("company")) return; // honeypot: bots fill hidden fields

    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Please write at least a short sentence.";
    setErrors(next);
    if (Object.keys(next).length || !form.current) return;

    if (!emailConfigured) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(message)}`;
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(env.VITE_EMAIL_JS_SERVICE_ID, env.VITE_EMAIL_JS_TEMPLATE_ID, form.current, {
        publicKey: env.VITE_EMAIL_JS_PUBLIC_KEY,
      });
      setStatus("sent");
      form.current.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const clear = (k: keyof Errors) => () => setErrors((er) => ({ ...er, [k]: undefined }));

  return (
    <section id="contact" className="section reveal">
      <SectionTitle kicker="05 · Contact" title="LET'S " accent="TALK">
        Have a project or a role in mind? Send a message and I'll reply by email.
      </SectionTitle>
      <div className="contact">
        <div className="card cinfo">
          <h3>Get in touch</h3>
          <p>Email is the fastest way to reach me.</p>
          <div className="crow">
            <FiMail aria-hidden />
            <a className="email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <button type="button" onClick={copyEmail}>
              {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <div className="crow">
            <FiGithub aria-hidden />
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              github.com/krochet94
            </a>
          </div>
          <div className="crow">
            <FiDownload aria-hidden />
            <a href={site.cvUrl} target="_blank" rel="noopener noreferrer">
              Download résumé (PDF)
            </a>
          </div>
          <div className="crow">
            <FiMapPin aria-hidden />
            <span>{site.location}</span>
          </div>
        </div>

        <form ref={form} onSubmit={submit} noValidate className="card reach">
          <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div className="two">
            <label className={`field ${errors.name ? "err" : ""}`}>
              <span>Name</span>
              <input
                name="customer_name"
                autoComplete="name"
                placeholder="Your name"
                onInput={clear("name")}
                aria-invalid={!!errors.name}
              />
              {errors.name && <span className="msg">{errors.name}</span>}
            </label>
            <label className={`field ${errors.email ? "err" : ""}`}>
              <span>Email</span>
              <input
                name="customer_email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                onInput={clear("email")}
                aria-invalid={!!errors.email}
              />
              {errors.email && <span className="msg">{errors.email}</span>}
            </label>
          </div>
          <label className={`field ${errors.message ? "err" : ""}`}>
            <span>Message</span>
            <textarea
              name="customer_message"
              rows={5}
              placeholder="Hi Carl, …"
              onInput={clear("message")}
              aria-invalid={!!errors.message}
            />
            {errors.message && <span className="msg">{errors.message}</span>}
          </label>
          <div className="send-row">
            <button type="submit" className="send" disabled={status === "sending"}>
              <FiSend aria-hidden /> {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="status">
              {status === "sent" && <span className="ok">Thanks! Your message is on its way.</span>}
              {status === "error" && (
                <span className="bad">
                  It didn't send. Please email me at{" "}
                  <a className="underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
