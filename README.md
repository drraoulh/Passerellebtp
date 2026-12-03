# Site web — ETS Passerelle International BTP

Site vitrine en **React + Vite** de l'entreprise ETS Passerelle International BTP, Douala — « Osons innover ! ».

## Structure
- `src/data.js` : toutes les informations modifiables (coordonnées, services, réalisations, étapes)
- `src/components/` : sections du site (Header, Hero, About, Services, Inspirations, Gallery, Method, Contact, Footer)
- Icônes : [lucide-react](https://lucide.dev), police : Manrope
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
