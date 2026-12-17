import React from 'react';
import { motion } from 'framer-motion';

// Fade only: moving the section would put menu links a few pixels off.
const AnimatedSection = ({ children, id }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: '-10%' }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
    className="relative z-0"
  >
    {children}
  </motion.section>
);

export default AnimatedSection;
