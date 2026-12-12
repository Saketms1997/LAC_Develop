import React from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { CNC_SHOWCASE, CNC_COMING_SOON } from '../data/cnc';

const Media = ({ item, eager }) =>
  item.type === 'video' ? (
    <video
      src={item.src}
      poster={item.poster}
      className="cnc-media"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={item.title}
    />
  ) : (
    <img src={item.src} alt={item.title} className="cnc-media" loading={eager ? 'eager' : 'lazy'} draggable="false" />
  );

// Auto-scrolling timeline of CNC work. The list is rendered twice so the loop is seamless;
// the second copy is hidden from assistive tech.
const CncTimeline = ({ items = CNC_SHOWCASE }) => {
  const [paused, setPaused] = React.useState(false);
  // ~7s per card keeps the pace readable.
  const duration = `${items.length * 7}s`;

  const renderSet = (copy) =>
    items.map((item, i) => (
      <li key={`${copy}-${i}`} className="cnc-item" aria-hidden={copy === 1 ? 'true' : undefined}>
        <div className="cnc-node">
          <span className="cnc-dot" />
          <span className="cnc-step">{String(i + 1).padStart(2, '0')}</span>
        </div>
        <a href="/products?category=cnc" className="cnc-card" tabIndex={copy === 1 ? -1 : undefined}>
          <div className="cnc-frame">
            <Media item={item} eager={copy === 0 && i < 3} />
            <span className="cnc-tag">{item.tag}</span>
            {CNC_COMING_SOON && <span className="cnc-soon">Coming Soon</span>}
          </div>
          <div className="cnc-body">
            <h3>{item.title}</h3>
            <p>{item.caption}</p>
          </div>
        </a>
      </li>
    ));

  return (
    <section className="cnc-section relative overflow-hidden py-20 bg-gradient-to-b from-stone-800 to-stone-900" aria-labelledby="cnc-heading">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-14">
          {CNC_COMING_SOON && (
            <span className="cs-badge mb-5">
              <span className="cs-pulse" aria-hidden="true" /> Coming Soon
            </span>
          )}
          <span className="block text-yellow-400 font-semibold uppercase tracking-[0.3em] text-xs">Our Specialty</span>
          <h2 id="cnc-heading" className="font-serif text-4xl md:text-5xl font-semibold text-white mt-3">
            CNC Crafted <span className="italic text-yellow-300">Stone</span>
          </h2>
          <p className="mt-4 text-lg font-light text-stone-300 max-w-2xl mx-auto">
            From a design file to a finished masterpiece: custom screens, panels, columns, temples and fountains,
            carved in marble, granite and natural stone.
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="cnc-rail" aria-hidden="true" />
        <div className="cnc-viewport" tabIndex={0} aria-label="CNC stone products timeline">
          <ul className="cnc-track" style={{ '--cnc-duration': duration }} data-paused={paused}>
            {renderSet(0)}
            {renderSet(1)}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mt-12 flex flex-wrap items-center justify-center gap-4">
        <a href="/products?category=cnc" className="btn-accent inline-flex items-center gap-2">
          {CNC_COMING_SOON ? 'Get notified at launch' : 'Explore CNC Products'} <ArrowRight size={16} />
        </a>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-stone-500 text-stone-200 text-xs uppercase tracking-[0.16em] hover:border-yellow-500 hover:text-yellow-300 transition-colors"
          aria-pressed={paused}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />} {paused ? 'Play' : 'Pause'} timeline
        </button>
      </div>
    </section>
  );
};

export default CncTimeline;
