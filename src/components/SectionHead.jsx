import Reveal from './Reveal.jsx';

export default function SectionHead({ index, label, title, text, aside }) {
  return (
    <Reveal className={`section__head${aside ? ' section__head--split' : ''}`}>
      <div>
        <p className="label"><span>{index}</span>{label}</p>
        <h2>{title}</h2>
        {text && <p className="section__text">{text}</p>}
      </div>
      {aside}
    </Reveal>
  );
}
