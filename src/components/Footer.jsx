import React from "react";
import { Link } from "react-router-dom";
import { styles } from "../styles";

const Footer = () => (
  <footer className="bg-background">
    {/* On phones the extra space keeps the chat button off the last line */}
    <div className={`${styles.paddingX} flex gap-6 max-w-[90rem] mx-auto pt-6 pb-24 sm:pb-10 text-sm text-text-secondary`}>
      <span>Ishan Apte</span>
      <Link
        to="/privacy-policy"
        className="hover:text-accent transition-colors"
        onClick={() => window.scrollTo(0, 0)}
      >
        Privacy Policy
      </Link>
    </div>
  </footer>
);

export default Footer;
