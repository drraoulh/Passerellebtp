import { useState } from 'react';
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

  return (
    <section className="section" id="contact">
      <div className="container split split--contact">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>Parlons de votre projet</h2>
          <p>Décrivez-nous votre projet : nous vous recontactons rapidement pour une visite et un devis gratuit.</p>
          <ul className="contact-list">
            <li><span aria-hidden="true">📍</span><div><strong>Adresse</strong>{company.address}<br />{company.bp}</div></li>
            <li>
              <span aria-hidden="true">📞</span>
              <div>
                <strong>Téléphone</strong>
                {company.phones.map((p, i) => (
                  <span key={p.tel}>{i > 0 && <br />}<a href={`tel:${p.tel}`}>{p.label}</a></span>
                ))}
              </div>
            </li>
            <li><span aria-hidden="true">✉️</span><div><strong>Email</strong><a href={`mailto:${company.email}`}>{company.email}</a></div></li>
            <li><span aria-hidden="true">👍</span><div><strong>Facebook</strong><a href={company.facebook.url} target="_blank" rel="noopener">{company.facebook.label}</a></div></li>
          </ul>
          <a
            className="btn btn--whatsapp"
            href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Bonjour Passerelle International BTP, je souhaite un devis.')}`}
            target="_blank"
            rel="noopener"
          >
            Écrire sur WhatsApp
          </a>
        </Reveal>

        <form className="form" onSubmit={submit} noValidate>
          <h3>Demande de devis</h3>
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
          <button type="submit" className="btn btn--full">Envoyer ma demande</button>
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
