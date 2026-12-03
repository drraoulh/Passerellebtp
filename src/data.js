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
  { href: '#savoir-faire', label: 'Savoir-faire' },
  { href: '#realisations', label: 'Réalisations' },
  { href: '#methode', label: 'Notre méthode' },
];

export const services = [
  { icon: 'PencilRuler', title: 'Conception & Étude', img: '/img/services/conception.jpg', text: "Plans architecturaux, études techniques et estimation budgétaire de vos bâtiments et ouvrages d'art." },
  { icon: 'HardHat', title: 'Réalisation & Suivi', img: '/img/services/realisation.jpg', text: "Construction clé en main, gros œuvre, second œuvre et conduite des travaux jusqu'à la livraison." },
  { icon: 'Building2', title: 'Accompagnement Real Estate', img: '/img/services/immobilier.jpg', text: 'Conseil aux investisseurs et promoteurs immobiliers : faisabilité, montage et suivi de projet.' },
  { icon: 'Droplets', title: 'Étanchéité', img: '/img/services/etancheite.jpg', text: "Toitures-terrasses, dalles, salles d'eau et fondations protégées durablement contre l'humidité." },
  { icon: 'PaintRoller', title: 'Peinture & Staff', img: '/img/services/peinture.jpg', text: 'Peinture intérieure et extérieure, faux plafonds et moulures en staff pour des finitions soignées.' },
  { icon: 'Zap', title: 'Électricité & Plomberie', img: '/img/services/electricite.jpg', text: 'Installations électriques et sanitaires aux normes, de la conception au raccordement.' },
  { icon: 'Waves', title: 'Jardins & Piscines', img: '/img/services/piscine.jpg', text: 'Aménagement paysager, espaces verts et construction de piscines sur mesure.' },
  { icon: 'Sofa', title: 'Décoration intérieure & extérieure', img: '/img/services/decoration.jpg', text: 'Carrelage, revêtements, garde-corps inox et mise en valeur de vos espaces.' },
  { icon: 'Lightbulb', title: 'Conseils', img: '/img/services/conseils.jpg', text: "Expertise technique, diagnostic de bâtiments existants et assistance à maîtrise d'ouvrage." },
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

// Photos d'illustration (licence Unsplash) : exemples de ce que nous pouvons réaliser.
export const inspirationCategories = ['Tout', 'Construction', 'Intérieur', 'Extérieur', 'Second œuvre'];

export const inspirations = [
  { src: '/img/inspirations/villa-contemporaine.jpg', cat: 'Construction', wide: true, title: 'Villa contemporaine', text: 'Construction clé en main, du gros œuvre aux finitions.' },
  { src: '/img/services/realisation.jpg', cat: 'Construction', title: 'Structures en béton armé', text: 'Ferraillage, coffrage et coulage des dalles et poteaux.' },
  { src: '/img/services/immobilier.jpg', cat: 'Construction', title: 'Résidences haut standing', text: 'Projets immobiliers pour particuliers et investisseurs.' },
  { src: '/img/inspirations/salon-moderne.jpg', cat: 'Intérieur', wide: true, title: 'Salon moderne', text: 'Aménagement, revêtements et éclairage intégré.' },
  { src: '/img/inspirations/salle-de-bain.jpg', cat: 'Second œuvre', title: 'Salle de bain', text: 'Plomberie sanitaire, carrelage et douche à l’italienne.' },
  { src: '/img/inspirations/decoration-salon.jpg', cat: 'Intérieur', title: 'Décoration intérieure', text: 'Ambiances chaleureuses et mobilier sur mesure.' },
  { src: '/img/services/piscine.jpg', cat: 'Extérieur', title: 'Piscine & terrasse', text: 'Bassins, plages en bois ou carrelées, aménagements.' },
  { src: '/img/inspirations/gazon.jpg', cat: 'Extérieur', title: 'Espaces verts', text: 'Gazon, plantations et jardins paysagers.' },
  { src: '/img/inspirations/plomberie.jpg', cat: 'Second œuvre', title: 'Réseaux de plomberie', text: 'Alimentation, évacuation et raccordements aux normes.' },
  { src: '/img/services/electricite.jpg', cat: 'Second œuvre', title: 'Électricité', text: 'Tableaux, câblage et mise en conformité.' },
  { src: '/img/inspirations/sejour.jpg', cat: 'Intérieur', wide: true, title: 'Séjour lumineux', text: 'Grandes ouvertures, staff et finitions soignées.' },
  { src: '/img/inspirations/menuiserie.jpg', cat: 'Second œuvre', title: 'Menuiserie', text: 'Bois et métal : portes, charpentes, garde-corps.' },
];
