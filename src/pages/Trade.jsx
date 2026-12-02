import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle, Mail, Globe } from 'lucide-react';
import { Navbar, Footer, WhatsAppButton, Breadcrumb } from '../components/Layout';
import { FormInput, FormTextarea, FormSelect } from '../components/Cards';
import { AudienceSection, ProcessSection, ExportSection, FaqSection } from '../components/TradeSections';
import { COMPANY_INFO } from '../config/constants';
import {
  FILE_FORMATS, TRADE_PROJECT_TYPES, TRADE_ROLES, TRADE_TIMELINES,
} from '../config/trade';
import { generateWhatsAppLink, sendEmailEnquiry, validateEmail, validatePhone } from '../utils/helpers';
import { setPageMeta, SEO_METADATA } from '../utils/seo';
import { useCategories } from '../services/store';

const EMPTY = {
  name: '', company: '', role: '', email: '', phone: '', country: '',
  projectType: '', material: '', quantity: '', timeline: '', message: '',
};

const TradePage = () => {
  const CATEGORIES = useCategories();
  const [navOpen, setNavOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(null);

  React.useEffect(() => {
    setPageMeta(SEO_METADATA.trade);
    // /trade?product=Some+Product pre-fills the enquiry from a product page.
    const product = new URLSearchParams(window.location.search).get('product');
    if (product) setForm((f) => ({ ...f, material: product.slice(0, 120) }));
    if (window.location.hash) {
      setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth' }), 150);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const materialOptions = [...Object.values(CATEGORIES).map((c) => c.name), 'Not sure yet'];
  if (form.material && !materialOptions.includes(form.material)) materialOptions.unshift(form.material);

  const set = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = 'Name is required';
    if (!form.country.trim()) er.country = 'Country is required';
    if (!form.email.trim()) er.email = 'Email is required';
    else if (!validateEmail(form.email)) er.email = 'Please enter a valid email';
    if (!form.phone.trim()) er.phone = 'Phone or WhatsApp number is required';
    else if (!validatePhone(form.phone)) er.phone = 'Include the country code, e.g. +44 7700 900123';
    if (!form.message.trim()) er.message = 'Please tell us about your project';
    return er;
  };

  const summary = (f) =>
    [
      f.role ? `Role: ${f.role}` : null,
      f.company ? `Company: ${f.company}` : null,
      `Country: ${f.country}`,
      f.projectType ? `Project type: ${f.projectType}` : null,
      f.material ? `Material / product: ${f.material}` : null,
      f.quantity ? `Quantity / size: ${f.quantity}` : null,
      f.timeline ? `Timeline: ${f.timeline}` : null,
      '',
      f.message,
    ].filter((l) => l !== null).join('\n');

  const submit = async (e) => {
    e.preventDefault();
    const er = validate();
    if (Object.keys(er).length) {
      setErrors(er);
      return;
    }
    setLoading(true);
    try {
      await sendEmailEnquiry({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        country: form.country,
        interestedIn: form.material || 'Trade enquiry',
        message: summary(form),
        source: 'trade-enquiry',
      });
      setSent({ ...form });
      setForm(EMPTY);
      document.getElementById('trade-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      console.error('Error submitting enquiry:', err);
      setErrors({ message: 'Something went wrong. Please try again or contact us on WhatsApp.' });
    } finally {
      setLoading(false);
    }
  };

  const waText = sent
    ? `Hello LAC Stones, I have just sent a trade enquiry from ${sent.country}${sent.company ? ` (${sent.company})` : ''}. Name: ${sent.name}.`
    : '';

  return (
    <div className="min-h-screen bg-marble-white">
      <Navbar isOpen={navOpen} setIsOpen={setNavOpen} />
      <WhatsAppButton />

      {/* Hero */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-stone-800 to-stone-900">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.35em] text-yellow-400 mb-5">
              <Globe size={14} /> Trade &amp; Export
            </p>
            <h1 className="text-4xl md:text-6xl font-serif font-semibold leading-[1.05] mb-5">
              Stone, made to <span className="italic text-yellow-300">your drawings.</span> Delivered worldwide.
            </h1>
            <p className="text-lg text-marble-cream max-w-2xl mx-auto mb-8">
              CNC-carved stone, marble, granite and natural stone for architects, builders and importers, shipped from Jaipur, India.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#trade-form" className="btn-accent">Request a Trade Quote</a>
              <a href={generateWhatsAppLink(null, 'Hello LAC Stones, I would like to discuss a project and export shipment.')} target="_blank" rel="noopener noreferrer" className="btn-secondary !text-white !border-white/60 hover:!bg-white hover:!text-stone-900 flex items-center gap-2">
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="bg-marble-cream border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Trade & Export', path: '/trade', isActive: true }]} />
        </div>
      </div>

      <AudienceSection showCta={false} />
      <ProcessSection />
      <ExportSection />

      {/* Enquiry form */}
      <section id="trade-form" className="py-20 bg-marble-cream scroll-mt-24" aria-labelledby="form-heading">
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <span className="text-yellow-600 font-semibold uppercase tracking-[0.3em] text-xs">Start a project</span>
            <h2 id="form-heading" className="font-serif text-4xl font-semibold text-stone-900 mt-3 mb-4">Request a Trade Quote</h2>
            <p className="text-stone-600 mb-6">
              Tell us about your project. Share drawings by replying to our email or on WhatsApp after you submit.
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500 mb-3">Accepted formats</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {FILE_FORMATS.map((f) => (
                <span key={f} className="px-3 py-1 rounded-full border border-stone-300 text-xs text-stone-700">{f}</span>
              ))}
            </div>
            <ul className="space-y-3 text-sm text-stone-700">
              <li className="flex items-center gap-3"><Mail size={16} className="text-yellow-700" /> <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-yellow-700">{COMPANY_INFO.email}</a></li>
              <li className="flex items-center gap-3"><MessageCircle size={16} className="text-yellow-700" /> <a href={generateWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-700">{COMPANY_INFO.phone} (WhatsApp)</a></li>
            </ul>
            <p className="text-xs text-stone-500 mt-6">We reply within one business day (India Standard Time, UTC+5:30).</p>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg p-6 md:p-8 border border-stone-100 shadow-lg">
              {sent ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="status">
                  <div className="flex gap-3 bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                    <Check size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-green-900">Thank you, {sent.name.split(' ')[0]}. Your enquiry is in.</h3>
                      <p className="text-green-700 text-sm">Our team will reply to {sent.email} within one business day.</p>
                    </div>
                  </div>
                  <p className="text-stone-600 mb-5">For the fastest response, send your drawings and photos on WhatsApp too.</p>
                  <div className="flex flex-wrap gap-3">
                    <a href={generateWhatsAppLink(null, waText)} target="_blank" rel="noopener noreferrer" className="btn-accent inline-flex items-center gap-2">
                      <MessageCircle size={16} /> Continue on WhatsApp
                    </a>
                    <button type="button" className="btn-secondary" onClick={() => setSent(null)}>Send another enquiry</button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="grid sm:grid-cols-2 gap-x-4">
                    <FormInput label="Full Name" name="name" value={form.name} onChange={set} error={errors.name} required placeholder="Your name" />
                    <FormInput label="Company / Studio" name="company" value={form.company} onChange={set} placeholder="Company name" />
                    <FormSelect label="I am a" name="role" value={form.role} onChange={set} options={TRADE_ROLES} />
                    <FormInput label="Country" name="country" value={form.country} onChange={set} error={errors.country} required placeholder="e.g. United Kingdom" />
                    <FormInput label="Email" type="email" name="email" value={form.email} onChange={set} error={errors.email} required placeholder="you@company.com" />
                    <FormInput label="Phone / WhatsApp" type="tel" name="phone" value={form.phone} onChange={set} error={errors.phone} required placeholder="+44 7700 900123" />
                    <FormSelect label="Project type" name="projectType" value={form.projectType} onChange={set} options={TRADE_PROJECT_TYPES} />
                    <FormSelect label="Material / product" name="material" value={form.material} onChange={set} options={materialOptions} />
                    <FormInput label="Approx. quantity or size" name="quantity" value={form.quantity} onChange={set} placeholder="e.g. 120 m², 1 container" />
                    <FormSelect label="Timeline" name="timeline" value={form.timeline} onChange={set} options={TRADE_TIMELINES} />
                  </div>
                  <FormTextarea
                    label="Project details"
                    name="message"
                    value={form.message}
                    onChange={set}
                    error={errors.message}
                    required
                    rows={5}
                    placeholder="Describe the project, finishes and sizes. Add a link to your drawings (Dropbox, Google Drive, WeTransfer) if you have one."
                  />
                  <button type="submit" disabled={loading} className="btn-primary w-full">
                    {loading ? 'Sending...' : 'Send Enquiry'}
                  </button>
                  <p className="text-xs text-stone-500 text-center mt-3">Your details are used only to respond to your enquiry.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
      <Footer />
    </div>
  );
};

export default TradePage;
