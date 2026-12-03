(function () {
  // Menu mobile
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Année du footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Apparition au défilement
  var targets = document.querySelectorAll('.card, .gallery__item, .steps li, .split > div, .section__head');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // Galerie : agrandissement des photos
  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = '<img alt="">';
  document.body.appendChild(lightbox);
  var lbImg = lightbox.querySelector('img');
  document.querySelectorAll('.gallery__item img').forEach(function (img) {
    img.addEventListener('click', function () {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lightbox.classList.add('is-open');
    });
  });
  lightbox.addEventListener('click', function () { lightbox.classList.remove('is-open'); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') lightbox.classList.remove('is-open');
  });

  // Formulaire : envoi de la demande par WhatsApp (pas de serveur requis)
  var form = document.getElementById('contact-form');
  var note = document.getElementById('form-note');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll('[required]').forEach(function (field) {
      var empty = !field.value.trim();
      field.classList.toggle('is-invalid', empty);
      if (empty) ok = false;
    });
    if (!ok) {
      note.textContent = 'Merci de remplir les champs obligatoires.';
      return;
    }
    var d = new FormData(form);
    var text =
      'Bonjour Passerelle International BTP,\n\n' +
      'Demande de devis : ' + d.get('projet') + '\n' +
      'Nom : ' + d.get('nom') + '\n' +
      'Téléphone : ' + d.get('tel') + '\n' +
      (d.get('email') ? 'Email : ' + d.get('email') + '\n' : '') +
      '\n' + d.get('message');
    window.open('https://wa.me/237675385654?text=' + encodeURIComponent(text), '_blank', 'noopener');
    note.innerHTML = 'WhatsApp s\'ouvre avec votre demande. Vous pouvez aussi nous écrire à ' +
      '<a href="mailto:orlydupree@gmail.com?subject=' + encodeURIComponent('Demande de devis — ' + d.get('projet')) +
      '&body=' + encodeURIComponent(text) + '">orlydupree@gmail.com</a>.';
  });
})();
