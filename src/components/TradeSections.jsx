import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight, Boxes, Building2, ChevronDown, ClipboardCheck, Clock, Cog, FileCheck, FileText,
  Globe, HardHat, Languages, Layers, PackageCheck, Ruler, ShieldCheck, Ship,
} from 'lucide-react';
import {
  AUDIENCES, EXPORT_TERMS, FILE_FORMATS, PROCESS_STEPS, REGIONS, TRADE_FAQ,
} from '../config/trade';

const ICONS = {
  Boxes, Building2, ClipboardCheck, Clock, Cog, FileCheck, FileText, Globe, HardHat,
  Languages, Layers, PackageCheck, Ruler, ShieldCheck, Ship,
};
const Icon = ({ name, size = 26, className = '' }) => {
  const Cmp = ICONS[name] || Globe;
  return <Cmp size={size} className={className} aria-hidden="true" />;
};

const Heading = ({ eyebrow, title, subtitle, light = false }) => (
  <div className="text-center mb-14">
    <span className={`font-semibold uppercase tracking-[0.3em] text-xs ${light ? 'text-yellow-400' : 'text-yellow-600'}`}>{eyebrow}</span>
    <h2 className={light ? 'font-serif text-4xl md:text-5xl font-semibold text-white mt-3' : 'section-title mt-3'}>{title}</h2>
    {subtitle && (
      <p className={light ? 'mt-4 text-lg font-light text-stone-300 max-w-2xl mx-auto' : 'section-subtitle mt-4'}>{subtitle}</p>
    )}
  </div>
);

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.5 } };

/* Who we work with */
export const AudienceSection = ({ showCta = true }) => (
  <section className="py-20 bg-marble-white" aria-labelledby="audience-heading">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <Heading
        eyebrow="For the trade"
        title={<span id="audience-heading">Stone Partners for Architects, Builders & Importers</span>}
        subtitle="From a single feature wall to a full project package, we make stone to your drawings and ship it to your site, wherever it is."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {AUDIENCES.map((a, i) => (
          <motion.div
            key={a.title}
            {...reveal}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="bg-white rounded-2xl p-7 border border-stone-200 hover:border-yellow-600/50 transition-colors"
          >
            <div className="w-14 h-14 rounded-full bg-marble-cream flex items-center justify-center mb-5 text-yellow-700">
              <Icon name={a.icon} />
            </div>
            <h3 className="font-serif font-semibold text-2xl text-stone-900 mb-2">{a.title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed">{a.text}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-4">We work from</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {FILE_FORMATS.map((f) => (
            <span key={f} className="px-4 py-1.5 rounded-full border border-stone-300 text-sm text-stone-700 bg-marble-cream">{f}</span>
          ))}
        </div>
        {showCta && (
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <a href="/trade" className="btn-accent inline-flex items-center gap-2">
              Request a Trade Quote <ArrowRight size={16} />
            </a>
            <a href="/trade#how-we-work" className="btn-secondary">See how we work</a>
          </div>
        )}
      </div>
    </div>
  </section>
);

/* Drawing-to-doorstep timeline */
export const ProcessSection = () => (
  <section id="how-we-work" className="py-20 bg-marble-cream scroll-mt-24" aria-labelledby="process-heading">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <Heading
        eyebrow="How we work"
        title={<span id="process-heading">From Drawing to Doorstep</span>}
        subtitle="A clear, documented process, so you know what happens at every stage."
      />
      <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROCESS_STEPS.map((s, i) => (
          <motion.li
            key={s.title}
            {...reveal}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="relative bg-white rounded-2xl p-7 border border-stone-200"
          >
            <span className="absolute top-5 right-6 font-serif text-5xl font-semibold text-yellow-600/25 select-none" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="w-12 h-12 rounded-full bg-marble-cream flex items-center justify-center mb-4 text-yellow-700">
              <Icon name={s.icon} size={22} />
            </div>
            <h3 className="font-serif font-semibold text-2xl text-stone-900 mb-2">{s.title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed">{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  </section>
);

/* Shipping / export terms on a dark band */
export const ExportSection = () => (
  <section className="py-20 bg-gradient-to-br from-stone-800 to-stone-900" aria-labelledby="export-heading">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <Heading
        light
        eyebrow="Export ready"
        title={<span id="export-heading">Shipped Worldwide, Documented Properly</span>}
        subtitle="Everything an importer or project buyer needs, handled from our base in Jaipur, India."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-9">
        {EXPORT_TERMS.map((t) => (
          <div key={t.title} className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full border border-yellow-500/50 flex items-center justify-center text-yellow-300">
              <Icon name={t.icon} size={22} />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg mb-1">{t.title}</h3>
              <p className="text-sm font-light text-stone-300 leading-relaxed">{t.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 pt-10 border-t border-stone-700 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-yellow-400 mb-4">We ship to</p>
        <div className="flex flex-wrap gap-3 justify-center">
          {REGIONS.map((r) => (
            <span key={r} className="px-5 py-2 rounded-full border border-stone-600 text-stone-200 text-sm">{r}</span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* Native <details> accordion: accessible and no JS state needed */
export const FaqSection = () => (
  <section className="py-20 bg-marble-white" aria-labelledby="faq-heading">
    <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
      <Heading eyebrow="Good to know" title={<span id="faq-heading">Questions from International Buyers</span>} />
      <div className="space-y-3">
        {TRADE_FAQ.map((f) => (
          <details key={f.q} className="faq-item group bg-white rounded-xl border border-stone-200 open:border-yellow-600/50">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-4 font-semibold text-stone-900">
              {f.q}
              <ChevronDown size={18} className="flex-shrink-0 text-yellow-700 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="px-6 pb-5 text-stone-600 leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
