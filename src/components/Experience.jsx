import React, { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";

const Entry = ({ entry, startOpen }) => {
  const [isOpen, setIsOpen] = useState(startOpen);
  const detailsId = useId();
  const { title, company_name, date, summary, points, tags } = entry;

  return (
    <li className="border-t border-[#d8dee8]">
      <h3>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls={detailsId}
          className="group w-full py-5 grid grid-cols-[minmax(0,1fr)_20px] md:grid-cols-[14rem_minmax(0,1fr)_20px] gap-x-6 items-baseline text-left rounded
                     focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="row-start-2 md:row-start-1 mt-1 md:mt-0 text-[15px] text-text-secondary">{date}</span>
          <span className="row-start-1">
            <span className="block text-xl font-bold leading-tight tracking-[-0.02em] text-text-primary">{title}</span>
            <span className="block mt-1 text-text-secondary">{company_name}</span>
          </span>
          <svg
            className={`row-start-1 self-start mt-0.5 text-text-secondary group-hover:text-text-primary transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={detailsId}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
          >
            <div className="pb-8 md:ml-[15.5rem] max-w-[44rem] leading-relaxed text-text-primary">
              {summary && <p>{summary}</p>}
              <ul className={`pl-5 list-disc space-y-2 marker:text-text-secondary ${summary ? "mt-3" : ""}`}>
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-text-secondary">{tags.join(", ")}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

const Group = ({ title, type, openFirst = false }) => (
  <>
    <h2 className="section-heading">{title}</h2>
    <ul className="border-b border-[#d8dee8]">
      {experiences
        .filter((entry) => entry.type === type)
        .map((entry, index) => (
          <Entry key={`${entry.title}-${entry.company_name}`} entry={entry} startOpen={openFirst && index === 0} />
        ))}
    </ul>
  </>
);

const Experience = () => (
  <>
    <Group title="Experience" type="work" openFirst />
    <div className="mt-16 sm:mt-24">
      <Group title="Education" type="education" />
    </div>
  </>
);

export default SectionWrapper(Experience);
