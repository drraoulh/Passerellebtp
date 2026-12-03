export default function Brand({ light = false }) {
  return (
    <span className={`brand${light ? ' brand--light' : ''}`}>
      <img src="/img/logo.svg" alt="" width="60" height="36" />
      <span className="brand__text">
        <strong>PASSERELLE</strong>
        <small>INTERNATIONAL BTP</small>
      </span>
    </span>
  );
}
