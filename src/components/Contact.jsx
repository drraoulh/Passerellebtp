import { useState } from 'react';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';
import SectionHead from './SectionHead.jsx';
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
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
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
    <section className="section section--raised" id="contact">
      <div className="container contact">
        <div className="contact__info">
          <SectionHead
            index="06"
            label="Contact"
            title="Parlons de votre projet"
            text="Décrivez-nous votre projet : nous vous recontactons pour une visite et un devis gratuit"
          />
          <ul className="contact-list">
            {contacts.map(({ Icon, title, lines, links }) => (
              <li key={title}>
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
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
            className="btn btn--secondary btn--whatsapp"
            href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Bonjour Passerelle International BTP, je souhaite un devis.')}`}
            target="_blank"
            rel="noopener"
          >
            <MessageCircle size={18} strokeWidth={1.5} /> Écrire sur WhatsApp
          </a>
        </div>

        <form className="form" onSubmit={submit} noValidate>
          <h3>Demande de devis</h3>
          <p className="form__sub">Gratuit et sans engagement</p>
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
          <button type="submit" className="btn btn--full btn--lg">Envoyer ma demande <Send size={16} strokeWidth={1.5} /></button>
          <p className="form__note" role="status">
            {sent === 'invalid' && 'Merci de remplir le nom, le téléphone et le message'}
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
