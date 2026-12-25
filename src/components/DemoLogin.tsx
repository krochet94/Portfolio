import { useState } from "react";
import { FiCheck, FiChevronDown, FiCopy } from "react-icons/fi";
import type { DemoLogin as Demo } from "../content";

function CopyField({ label, value }: { label: string; value: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      /* clipboard blocked: the value is still visible to select by hand */
    }
  };
  return (
    <div className="demo-field">
      <span className="demo-k">{label}</span>
      <code>{value}</code>
      <button type="button" onClick={copy} aria-label={`Copy ${label.toLowerCase()}`} title="Copy">
        {done ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
      </button>
    </div>
  );
}

/** Collapsed "Try the demo login" block inside a project card. */
export default function DemoLogin({ id, demo }: { id: string; demo: Demo }) {
  const [open, setOpen] = useState(false);
  const bodyId = `demo-${id}`;
  return (
    <div className="demo">
      <button
        type="button"
        className="hl-toggle"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((v) => !v)}
      >
        Try the demo login <FiChevronDown aria-hidden />
      </button>
      <div id={bodyId} className={`expand ${open ? "open" : ""}`}>
        <div>
          <div className="demo-card">
            {demo.accounts.map((a) => (
              <div key={a.signIn} className="demo-acct">
                <b>{a.role}</b>
                <CopyField label="Sign-in" value={a.signIn} />
                <CopyField label="Password" value={a.password} />
              </div>
            ))}
            {demo.notes.map((n) => (
              <p key={n} className="demo-note">
                {n}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
