ISUZU TERRAIN — 8.2.0 — TEST GOOGLE PLACES
Cette version simplifie l’interface sans modifier le portefeuille ni Google Places.
- Palette rouge, anthracite, blanc cassé ; vert pour les indicateurs positifs.
- Quatre onglets : Accueil, Prospects, Clients, Agenda.
- Accueil : accès rapide à la prospection Google Maps, aux fiches, aux actions et aux résultats.
- Prospects : Google Places toujours par défaut, secteurs rapides, recherche de proximité,
  coordonnées à la demande et références réutilisables. Clé Google existante conservée
  sur le même navigateur. Les outils OSM restent repliés en complément.
- Clients : recherche simple, filtres repliés, actions principales au début de la fiche,
  informations avancées et historique repliés ; accès au pipeline par Mes ventes.
- Agenda : tournée du jour et choix des clients à visiter.
- Menu : résultats, ventes, TCO/financement, import/export, réglages et sauvegarde.
- Nouveau signal de mise à jour : actualisation volontaire, pas de rechargement imposé.
- Aucune modification de la structure de la base ni du stockage de la clé Google.
Le cockpit individuel est conservé :
- CA global HT commandé, avec jauges circulaires mois et cumul annuel, pourcentage
  de réalisation par rapport aux objectifs définis dans Réglages.
- Classement décroissant des clients par CA, part de chaque client dans le total,
  quantité de véhicules et nombre de commandes ; mois ou cumul annuel, export CSV.
- Top 5 du mois sur l'accueil ; accès direct au classement complet.
- Aucune gestion d'équipe dans l'interface. Anciennes associations conservées
  uniquement pour la migration des données historiques.
- CA = commandes confirmées ou livrées, datées, hors devis et pipeline, net de
  remise. Il ne s'agit pas d'un CA facturé ni encaissé.
Clé Maps Demo Key à utiliser uniquement pour un prototype. Aucun paiement configuré
par l’application. Ne pas saisir de clé liée à un compte de facturation.

INSTALLATION (GITHUB PAGES)
1. Dans ton ancienne application, ouvre Sauvegarde, exporte une sauvegarde chiffrée
   et garde le fichier et son mot de passe hors de GitHub.
2. Décompresse l'archive. Dans ton dépôt, remplace les six fichiers à la racine :
   index.html, sw.js, leaflet-loader.js, manifest.webmanifest, icon-192.png,
   icon-512.png. Tous les fichiers doivent être remplacés, car cette version
   modifie également les couleurs de la carte, les icônes et le manifeste.
3. Mets les six fichiers à jour dans le même commit, puis attends le
   déploiement GitHub Pages. Ne publie pas le ZIP, la clé ou les sauvegardes.
4. Ouvre ton lien GitHub Pages habituel. Vérifie que 8.2.0 apparaît dans l'en-tête.
   Si nécessaire, ferme puis rouvre le raccourci. Ne supprime pas les données du site.
5. Réglages > Google Places – mode test : colle ta Maps Demo Key et enregistre.
   Ne partage pas la clé. Elle est stockée séparément de la base CRM sur l'appareil,
   dans le stockage local du navigateur, et n'est pas incluse dans les sauvegardes.
6. Prospects : recherche « transporteurs » avec « Casablanca ».
   Le bouton Rechercher affiche les résultats dans l'application, pas dans OSM.
   Coordonnées : interroge Google pour le téléphone et le site s'ils existent.
   Retenir : mémorise seulement l'identifiant Google du lieu ; la fiche Google
   peut être reconsultée depuis Prospects Google retenus. Nom interne : ajoute
   ton propre libellé. Créer fiche CRM : lie la référence et tes propres données,
   obtenues indépendamment de Google Maps. Aucune copie automatique des adresses,
   noms, numéros, sites, coordonnées GPS ou autres informations Google.
   Ouvrir dans Google Maps : solution externe gratuite de secours.
7. La limite officielle de la clé démo est de 100 requêtes par API et par jour.
   La clé de démonstration est réservée aux essais, pas au déploiement professionnel
   permanent. Une clé payante peut entraîner des frais ; ne pas l'utiliser ici.
   Contraintes : https://developers.google.com/maps/demo-key
   Politique : https://developers.google.com/maps/documentation/places/web-service/policies

CONFIDENTIALITÉ
Cette version charge le SDK officiel Google Maps seulement au moment d’une recherche
ou de la consultation de coordonnées. Le SDK est un script externe qui s'exécute
dans la page. L'application envoie le texte de recherche et, uniquement si demandé,
la position GPS à Google, et les identifiants nécessaires aux demandes de détails.
Ne pas utiliser de portefeuille confidentiel pendant les essais. Le SDK ne fait
pas partie du code de l'application et l'accès à la clé dans un navigateur n'est
pas intrinsèquement secret. Révoquer la clé si compromise.
Le portefeuille reste local au navigateur. Sauvegardes AES-GCM facultatives, ne
pas les publier. Les appareils ne se synchronisent pas. Le service worker ne
cache que les six fichiers locaux de l’application, jamais les résultats Google.
Les recherches nécessitent Internet. OpenStreetMap/Overpass, Nominatim et OSRM
restent disponibles dans les options complémentaires, sans être utilisés par
la recherche Google principale. Conditions et limites de ces services s'appliquent.

FONCTIONS EXISTANTES
Comptes, zones, visites, agenda, relances, tournées, opportunités, pipeline,
objectifs, TCO, financement, catalogue, imports/exports, sauvegardes et mode
hors ligne de l'interface préservés. Base existante conservée : schéma 6, clé v7.

VÉRIFICATIONS
Syntaxe et tests simulés : démarrage, navigation, création CRM, opportunités,
visites, export, import CSV, tournée, migration, chiffrement, Google Places
(résultats simulés, clé hors sauvegarde, identifiant seul, anti-doublons).
Les calculs du CA et les classements, les filtres et l’export CSV ont été testés sur des données simulées. La navigation simplifiée et la conservation de tous les champs ont aussi été vérifiées. Le rendu sur iPhone et l’appel Google réel restent à tester après publication.
