import { useState } from 'react';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { company, projectTypes } from '../data.js';

const empty = { nom: '', tel: '', email: '', projet: projectTypes[0], message: '' };
const required = ['nom', 'tel', 'message'];

function buildMessage(f) {
  return (
    `Bonjour Passerelle International BTP,\n\n` +
    `Demande de devis : ${f.projet}\n` +
    `Nom : ${f.nom}\n` +
    `Téléphone : ${f.tel}\n` +
    (f.email ? `Email : ${f.email}\n` : '') +
    `\n${f.message}`
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M14 9V7.2c0-.8.2-1.2 1.4-1.2H17V3h-2.6C11.6 3 10.6 4.3 10.6 6.9V9H8.5v3h2.1v9H14v-9h2.6l.4-3H14z" />
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: false }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = Object.fromEntries(required.map((k) => [k, !form[k].trim()]));
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) {
      setSent('invalid');
      return;
    }
    const text = buildMessage(form);
    window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setSent(text);
  };

  const field = (name) => ({ name, value: form[name], onChange: update, className: errors[name] ? 'is-invalid' : undefined });

  const contacts = [
    { Icon: MapPin, title: 'Adresse', lines: [company.address, company.bp] },
    { Icon: Phone, title: 'Téléphone', links: company.phones.map((p) => ({ href: `tel:${p.tel}`, label: p.label })) },
    { Icon: Mail, title: 'Email', links: [{ href: `mailto:${company.email}`, label: company.email }] },
    { Icon: FacebookIcon, title: 'Facebook', links: [{ href: company.facebook.url, label: company.facebook.label, ext: true }] },
  ];

  return (
    <section className="section section--contact" id="contact">
      <div className="container contact">
        <Reveal className="contact__info">
          <p className="eyebrow eyebrow--light">Contact</p>
          <h2>Parlons de <span className="gradient-text">votre projet.</span></h2>
          <p className="contact__lead">Décrivez-nous votre projet : nous vous recontactons rapidement pour une visite et un devis gratuit.</p>
          <ul className="contact-list">
            {contacts.map(({ Icon, title, lines, links }) => (
              <li key={title}>
                <span className="icon-chip icon-chip--glass"><Icon size={20} strokeWidth={2} /></span>
                <div>
                  <strong>{title}</strong>
                  {lines?.map((l) => <span key={l}>{l}</span>)}
                  {links?.map((l) => (
                    <a key={l.href} href={l.href} {...(l.ext ? { target: '_blank', rel: 'noopener' } : {})}>{l.label}</a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <a
            className="btn btn--whatsapp"
            href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Bonjour Passerelle International BTP, je souhaite un devis.')}`}
            target="_blank"
            rel="noopener"
          >
            <MessageCircle size={18} strokeWidth={2.4} /> Écrire sur WhatsApp
          </a>
        </Reveal>

        <form className="form" onSubmit={submit} noValidate>
          <h3>Demande de devis</h3>
          <p className="form__sub">Gratuit et sans engagement.</p>
          <div className="form__row">
            <label>Nom complet<input type="text" autoComplete="name" required {...field('nom')} /></label>
            <label>Téléphone<input type="tel" autoComplete="tel" placeholder="+237 ..." required {...field('tel')} /></label>
          </div>
          <label>Email<input type="email" autoComplete="email" {...field('email')} /></label>
          <label>Type de projet
            <select {...field('projet')}>
              {projectTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label>Votre message
            <textarea rows="4" placeholder="Localisation, surface, délais souhaités..." required {...field('message')} />
          </label>
          <button type="submit" className="btn btn--full btn--lg">Envoyer ma demande <Send size={18} strokeWidth={2.4} /></button>
          <p className="form__note" role="status">
            {sent === 'invalid' && 'Merci de remplir les champs obligatoires.'}
            {sent && sent !== 'invalid' && (
              <>
                WhatsApp s'ouvre avec votre demande. Vous pouvez aussi nous écrire à{' '}
                <a href={`mailto:${company.email}?subject=${encodeURIComponent(`Demande de devis — ${form.projet}`)}&body=${encodeURIComponent(sent)}`}>
                  {company.email}
                </a>.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
