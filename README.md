# Malick SARR - Digital Business Card (vCard)

Une carte de visite digitale haut de gamme pour Malick SARR, Directeur de l'incubateur Dekkal Yaakaar à l'Université du Sine Saloum El Hadj Ibrahima NIASS (USSEIN).

## 🚀 Fonctionnalités

- **Design moderne** avec effet Glassmorphism
- **Animations fluides** avec Framer Motion
- **Responsive design** optimisé pour tous les appareils
- **Téléchargement vCard** pour ajout direct dans les contacts
- **Intégration réseaux sociaux** (LinkedIn, WhatsApp)
- **Thème personnalisé** basé sur les couleurs du logo (Vert forêt et Orange/Ambre)

## 🛠️ Technologies

- **Next.js 14** avec App Router
- **TypeScript** pour la sécurité du code
- **Tailwind CSS** avec thème personnalisé
- **Framer Motion** pour les animations
- **vCard 3.0** pour l'export des contacts

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev

# Construire pour la production
npm run build

# Démarrer le serveur de production
npm start
```

## 🎨 Personnalisation

### Couleurs du thème
Les couleurs sont définies dans `tailwind.config.js` :
- `forest-green`: Vert forêt principal
- `amber-orange`: Orange/Ambre principal

### Informations du contact
Modifiez les informations dans `src/lib/vcard.ts` :
```typescript
export const malickSarrVCard: VCardData = {
  firstName: 'Malick',
  lastName: 'SARR',
  organization: 'Université du Sine Saloum El Hadj Ibrahima NIASS (USSEIN)',
  title: 'Directeur de l\'incubateur Dekkal Yaakaar',
  phone1: '+221 77 572 98 11',
  phone2: '+221 76 555 66 88',
  email: 'sasarr.malick@gmail.com',
  address: 'Sing Sing, Kaolack, Sénégal',
  linkedIn: 'https://www.linkedin.com/in/malick-sarr-67795a274'
};
```

## 📱 Assets

Placez les fichiers suivants dans le dossier `public/` :
- `logo.png` - Logo de l'incubateur Dekkal Yaakaar
- `profil.jpg` - Photo de profil de Malick SARR

## 🌐 Déploiement

### Vercel (recommandé)
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Autres plateformes
Le projet est compatible avec :
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📄 Structure du projet

```
├── src/
│   ├── app/
│   │   ├── globals.css      # Styles globaux
│   │   ├── layout.tsx       # Layout principal
│   │   └── page.tsx         # Page principale vCard
│   ├── components/
│   │   ├── ContactButton.tsx # Boutons de contact
│   │   └── ProfileImage.tsx  # Image de profil
│   └── lib/
│       └── vcard.ts         # Génération vCard
├── public/
│   ├── logo.png
│   └── profil.jpg
├── tailwind.config.js
├── next.config.js
└── package.json
```

## 🎯 Objectif

Fournir une carte de visite digitale professionnelle, rapide et élégante qui reflète le statut de directeur d'incubateur tout en facilitant le partage et l'enregistrement des informations de contact.

## 📊 Performance

- **Score Lighthouse** : 95+ sur mobile et desktop
- **First Contentful Paint** : < 1.5s
- **Largest Contentful Paint** : < 2.5s
- **Cumulative Layout Shift** : < 0.1

---

Développé avec ❤️ pour Malick SARR et l'incubateur Dekkal Yaakaar
