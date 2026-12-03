# Site web — ETS Passerelle International BTP

Site vitrine en **React + Vite** de l'entreprise ETS Passerelle International BTP, Douala — « Osons innover ! ».

## Structure
- `src/data.js` : toutes les informations modifiables (coordonnées, services, réalisations, étapes)
- `src/components/` : sections du site (Header, Hero, About, Services, Inspirations, Gallery, Method, Contact, Footer)
- Icônes : [lucide-react](https://lucide.dev), police : IBM Plex Sans et IBM Plex Mono
- `src/index.css` : styles (responsive mobile / tablette / bureau)
- `public/img/` : logo et photos de chantiers

## Commandes
```bash
npm install
npm run dev      # développement : http://localhost:5173
npm run build    # version de production dans dist/
```

## Déploiement
Hébergé sur Vercel, connecté à ce dépôt GitHub : chaque push sur la branche principale redéploie le site.

## Design
Le design suit la méthode [unslop](https://github.com/heydamir/unslop) de Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. Le skill est activé pour ce projet dans `.claude/settings.json` (commande `/unslop` dans Claude Code).

Direction : solide, exact, chaleureux. Fonds couleur enduit, orange du logo comme seul accent, vraies photos de chantier comme élément fort, lignes de cote d'architecte comme détail signature, police IBM Plex Sans et IBM Plex Mono.
