export const company = {
  name: 'ETS Passerelle International BTP',
  slogan: 'Osons innover !',
  address: 'Bonamoussadi, Douala — Cameroun',
  bp: 'BP 7524 Douala',
  phones: [
    { label: '(+237) 675 385 654', tel: '+237675385654' },
    { label: '(+237) 694 997 861', tel: '+237694997861' },
  ],
  whatsapp: '237675385654',
  email: 'orlydupree@gmail.com',
  facebook: { label: 'Passerelle international', url: 'https://www.facebook.com/search/top?q=Passerelle%20international' },
  rccm: 'RC/DLA/2020/A/1433',
  niu: 'P048714409913T',
};

export const navLinks = [
  { href: '#apropos', label: 'À propos' },
  { href: '#services', label: 'Services' },
  { href: '#realisations', label: 'Réalisations' },
  { href: '#methode', label: 'Notre méthode' },
];

export const services = [
  { icon: '📐', title: 'Conception & Étude', text: "Plans architecturaux, études techniques et estimation budgétaire de vos bâtiments et ouvrages d'art." },
  { icon: '🏗️', title: 'Réalisation & Suivi', text: "Construction clé en main, gros œuvre, second œuvre et conduite des travaux jusqu'à la livraison." },
  { icon: '🏢', title: 'Accompagnement Real Estate', text: 'Conseil aux investisseurs et promoteurs immobiliers : faisabilité, montage et suivi de projet.' },
  { icon: '💧', title: 'Étanchéité', text: "Toitures-terrasses, dalles, salles d'eau et fondations protégées durablement contre l'humidité." },
  { icon: '🎨', title: 'Peinture & Staff', text: 'Peinture intérieure et extérieure, faux plafonds et moulures en staff pour des finitions soignées.' },
  { icon: '⚡', title: 'Électricité & Plomberie', text: 'Installations électriques et sanitaires aux normes, de la conception au raccordement.' },
  { icon: '🌴', title: 'Jardins & Piscines', text: 'Aménagement paysager, espaces verts et construction de piscines sur mesure.' },
  { icon: '🛋️', title: 'Décoration intérieure & extérieure', text: 'Carrelage, revêtements, garde-corps inox et mise en valeur de vos espaces.' },
  { icon: '💡', title: 'Conseils', text: "Expertise technique, diagnostic de bâtiments existants et assistance à maîtrise d'ouvrage." },
];

export const projects = [
  { src: '/img/chantier-entree.jpg', w: 750, h: 1000, tall: true, alt: "Entrée principale d'une villa avec escalier en marbre et garde-corps inox", caption: 'Villa R+1 — entrée, escalier marbre et garde-corps inox' },
  { src: '/img/chantier-carrelage.jpg', w: 562, h: 1000, alt: 'Carrelage extérieur et porte métallique de sécurité', caption: 'Carrelage extérieur & menuiserie métallique' },
  { src: '/img/chantier-visite.jpg', w: 750, h: 1000, alt: 'Visite de chantier avec le client', caption: "Visite de chantier avec le maître d'ouvrage" },
  { src: '/img/chantier-allee.jpg', w: 750, h: 1000, alt: 'Allée latérale et faux plafond en staff', caption: 'Allée latérale, staff et évacuation des eaux' },
];

export const steps = [
  { title: 'Écoute & diagnostic', text: 'Visite du terrain, analyse de vos besoins et de votre budget.' },
  { title: 'Conception & devis', text: 'Plans, études techniques et devis détaillé, sans surprise.' },
  { title: 'Exécution des travaux', text: 'Approvisionnement anticipé, équipes qualifiées, sécurité du chantier.' },
  { title: 'Suivi & livraison', text: 'Rapports hebdomadaires, réception des travaux et remise des clés.' },
];

export const projectTypes = [
  'Construction neuve', 'Rénovation / Finitions', 'Étanchéité', 'Électricité / Plomberie',
  'Jardin / Piscine', 'Décoration', 'Accompagnement immobilier / Conseil', 'Autre',
];
