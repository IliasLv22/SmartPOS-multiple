# SmartPOS — 3 pages avec angles marketing différents

## Les 3 pages

| Fichier | Angle | Message clé |
|---|---|---|
| `angle1-continuite-securite.html` | Continuité & Sécurité (rationnel) | "Ne perdez plus aucune vente en cas de coupure internet." |
| `angle2-simplicite-rapidite.html` | Simplicité & Gain de temps (bénéfice) | "Encaissez 3x plus vite avec un système tout-en-un prêt à l'emploi." |
| `angle3-expertise-locale.html` | Expertise locale & Accompagnement (confiance) | "Le POS conçu pour le commerce marocain : installation, formation et support inclus." |

Les 3 pages gardent la même structure et le même design (charte SmartPOS : noir/rouge, RTL, darija) pour rester cohérentes, mais le hero, les "pain points" et l'ordre des fonctionnalités ont été réécrits pour coller à chaque angle. Ça te permet de tester (A/B/C) laquelle convertit le mieux avant de choisir la page définitive.

## Connexion des leads à Google Sheets

Le formulaire de chaque page envoie maintenant automatiquement chaque lead (nom, téléphone, type de commerce, ville, page d'origine, date) vers un Google Sheet, en plus du bouton WhatsApp existant.

### Étapes de configuration (à faire une seule fois)

1. Crée un nouveau Google Sheet.
2. Dans le Sheet : **Extensions > Apps Script**.
3. Colle le contenu du fichier `google-apps-script.gs` fourni.
4. **Déployer > Nouveau déploiement** :
   - Type : *Application Web*
   - Exécuter en tant que : *Moi*
   - Accès : *Tout le monde*
5. Déploie, autorise les permissions, puis copie l'URL du Web App (elle se termine par `/exec`).
6. Ouvre chacune des 3 pages HTML et remplace la ligne suivante par ton URL :

```js
const GOOGLE_SCRIPT_URL = "REMPLACE_PAR_TON_URL_APPS_SCRIPT";
```

7. Publie/héberge les 3 pages HTML (hébergement statique classique : Netlify, GitHub Pages, ton hébergeur habituel, etc.).

### Résultat

Un onglet **"Leads"** se crée automatiquement dans ton Google Sheet avec les colonnes : Date, Nom, Téléphone, Type de commerce, Ville, Page (angle). Comme chaque page envoie son propre identifiant (`angle1-continuite-securite`, `angle2-simplicite-rapidite`, `angle3-expertise-locale`), tu pourras filtrer/trier dans le Sheet pour voir quel angle génère le plus de leads.

### Note technique

L'envoi utilise `fetch(...)` en mode `no-cors`, ce qui est nécessaire avec les Web Apps Apps Script — ça veut dire que le site ne reçoit pas de confirmation visuelle de la requête (mais elle arrive bien dans le Sheet). Le bouton WhatsApp reste donc le retour visuel principal pour l'utilisateur, l'envoi vers Sheets se fait discrètement en arrière-plan.
