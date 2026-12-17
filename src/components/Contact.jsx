import React, { useState } from "react";

import { SectionWrapper } from "../hoc";

const email = "ishan.apte01@gmail.com";

const links = [
  { label: "Resume", href: "/resume.pdf" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ishan-apte-1489a9213/" },
  { label: "GitHub", href: "https://github.com/IshanApte" },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <h2 className="section-heading mb-3">Get in Touch</h2>
      <p className="mb-8 text-lg text-text-secondary">Have a role, a project or a question? Email me.</p>

      <div className="flex flex-wrap gap-3">
        <div className="flex items-center max-w-full min-h-[3rem] p-1 pl-5 rounded-full bg-white border-2 border-[#cbd5e1]">
          <a
            href={`mailto:${email}`}
            className="min-w-0 truncate text-[15px] sm:text-base font-medium text-text-primary hover:text-accent transition-colors"
          >
            {email}
          </a>
          {/* Both words are laid out, so the button keeps its width when it changes */}
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Email copied" : "Copy email"}
            className="shrink-0 grid ml-3 px-4 py-1.5 rounded-full bg-accent text-white font-semibold hover:bg-[#1d4ed8] transition-colors
                       focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className={`[grid-area:1/1] ${copied ? "invisible" : ""}`}>Copy</span>
            <span className={`[grid-area:1/1] ${copied ? "" : "invisible"}`}>Copied</span>
          </button>
        </div>

        {links.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn">
            {label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Contact);
