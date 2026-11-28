import React, { useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import SectionLabel from './SectionLabel';
import { technologies } from '../data/technologies';

const subscribeNoop = () => () => {};

const TechStack = () => {
  // react-fast-marquee renders nothing until it has mounted, so the server (and
  // the hydration pass) renders a plain row with the same items and height.
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);

  const items = technologies.map((tech) => (
    <div
      key={tech.name}
      className="inline-flex shrink-0 flex-col items-center justify-center mx-10"
    >
      <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-slate-50 border border-slate-200 shadow-md">
        <tech.Icon className="w-10 h-10 text-primary-600" aria-hidden="true" />
      </div>
      <span className="mt-3 text-sm text-slate-700">{tech.name}</span>
    </div>
  ));

  return (
    <section id="tech-stack" className="section-container bg-gradient-to-b from-white via-slate-50 to-white text-slate-900 border-t border-slate-200">
      <div className="content-container flex flex-col items-center">
        <div className="text-center space-y-3">
          <SectionLabel>Core stack</SectionLabel>
          <motion.h2
            initial={{ y: -12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="section-title"
          >
            Trusted tools for fast, stable delivery
          </motion.h2>
          <motion.p
            initial={{ y: -12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl mx-auto mb-6 text-slate-700"
          >
            We choose battle-tested technologies that ensure long-term maintainability, security, and performance at scale. No hype, just engineering.
          </motion.p>
        </div>

        <div className="w-full overflow-hidden bg-white border border-slate-200 rounded-3xl shadow-2xl shadow-slate-200 mt-6">
          {isClient ? (
            <Marquee gradient={false} speed={38} pauseOnHover className="py-6">
              {items}
            </Marquee>
          ) : (
            <div className="flex overflow-x-auto py-6">{items}</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
