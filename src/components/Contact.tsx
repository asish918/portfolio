import { ArrowUpRight, Check, CodeXml, Coffee, Copy, Heart, MapPin, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { copyEmail } from "../actions";
import { LINKS } from "../data/career";
import { Rise } from "./Rise";
import { Window } from "./Window";

export function Contact() {
  const [copied, setCopied] = useState<"yes" | "failed" | null>(null);
  const [subject, setSubject] = useState("Got something that needs building");
  const [message, setMessage] = useState("");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    setCopied((await copyEmail()) ? "yes" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 2500);
  };

  return (
    <section className="contact shell" id="contact" aria-labelledby="contact-title">
      <Window title="new_message.eml" className="mail">
        <h2 id="contact-title">
          <Rise>Let's make it.</Rise>
        </h2>
        <p className="mail__lede">Hiring, or just want to argue about tabs vs. spaces? I do reply.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
          }}
        >
          <div className="mail__row">
            <span>To</span>
            <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            <button type="button" onClick={copy} aria-label="Copy email address">
              <span className="swap" data-on={copied === "yes" || undefined} aria-hidden="true">
                <Copy size={18} />
                <Check size={18} />
              </span>
            </button>
          </div>
          <label className="mail__row">
            <span>Subject</span>
            <input value={subject} onChange={(e) => setSubject(e.target.value)} />
          </label>
          <textarea aria-label="Message" rows={3} placeholder="So, I have this idea…" value={message} onChange={(e) => setMessage(e.target.value)} />
          <div className="mail__foot">
            <button type="submit" className="button">
              <Send size={18} aria-hidden="true" />
              Open in your mail app
            </button>
            <span role="status">
              {copied === "yes" && "Address copied."}
              {copied === "failed" && "Couldn't copy. Select the address instead."}
            </span>
          </div>
        </form>
      </Window>
      <footer className="footer">
        {[
          ["GitHub", LINKS.github, "github"],
          ["LinkedIn", LINKS.linkedin, "linkedin"],
        ].map(([label, href, icon]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">
            <img src={`./icons/${icon}.svg`} width={22} height={22} alt="" />
            {label}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ))}
        <p className="footer__built">
          Built with too much <Heart className="footer__heart" aria-hidden="true" />
          <span className="sr-only">love</span> for{" "}
          <span>
            tech <CodeXml aria-hidden="true" />
          </span>{" "}
          and{" "}
          <span>
            coffee <Coffee aria-hidden="true" />
          </span>{" "}
          in{" "}
          <span>
            Bengaluru <MapPin aria-hidden="true" />
          </span>{" "}
          <kbd>:wq</kbd>
        </p>
      </footer>
    </section>
  );
}
