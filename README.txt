ISUZU TERRAIN — VERSION 8.0.1
Version personnelle, sans abonnement ni clé Google Cloud.

INSTALLATION / MISE À JOUR GITHUB PAGES
1. Dans ton ancienne application, ouvre Sauvegarde et exporte une sauvegarde chiffrée.
   Garde le mot de passe et le fichier hors GitHub.
2. Décompresse cette archive.
3. Sur ton dépôt GitHub existant, à la racine, remplace/ajoute ensemble les six fichiers :
   index.html, sw.js, leaflet-loader.js, manifest.webmanifest, icon-192.png, icon-512.png.
   Ne dépose ni l'archive ZIP elle-même, ni tes sauvegardes ou documents clients.
4. Valide les modifications (Commit changes) et attends la fin du déploiement GitHub Pages.
5. Ouvre le même lien qu'avant dans Safari, en ligne. Ferme puis rouvre le raccourci si la
   version 8.0.1 n'apparaît pas immédiatement. Ne vide pas les données du site.
6. Vérifie les comptes, visites, opportunités et tournées. Une migration v5 -> v6 est prévue
   (clé v7 conservée pour les versions 7.x). En cas d'anomalie, ne saisis pas de nouvelles
   données et restaure seulement après avoir protégé les sauvegardes anciennes.

FONCTIONS
- Portefeuille personnel et zones : coordonnées, interlocuteur, parc, besoins, statut, priorité.
- Carte Leaflet/OSM, GPS, Overpass, sélection et dédoublonnage des prospects.
- Google Maps par défaut : onglet Prospects, recherches par secteur/zone ou près de moi,
  ouverture dans Google Maps et ajout manuel au CRM.
  Carte des comptes et import OSM restent accessibles dans Outils complémentaires.
  Aucun Google Places automatique ni Google Maps intégré. Google Maps ne fournit pas
  automatiquement les contacts au CRM dans cette version sans API.
- Visites, appels, RDV, relances et historique ; tournée du jour, optimisation OSRM publique.
- Opportunités multiples, pipeline liste et colonnes, devis/référence, quantités, montants,
  probabilités, dates, financement, motif de perte.
- Objectifs configurables, reporting mensuel/annuel, prévision et alertes dans l'application.
  Le CA commandé n'est pas le CA facturé. Pas de commande comptée sans date réelle.
- Comparateur TCO, scénarios, calcul théorique des mensualités à taux fixe et fiches
  véhicules/concorrents personnalisées. Aucun tarif confidentiel ni caractéristique inventée.
- Import CSV issu d'Excel et export CSV ; sauvegarde complète JSON ou AES-GCM chiffrée.
- Mode clair/sombre et cache PWA pour l'interface hors ligne, après premier chargement en ligne.

CONFIDENTIALITÉ ET LIMITES
Le stockage du portefeuille est local au navigateur, pas chiffré au repos par l'application.
La sauvegarde chiffrée est chiffrée par mot de passe : perte de mot de passe = perte du backup.
Les appareils ne se synchronisent pas. Transfère une sauvegarde chiffrée d'un appareil à l'autre.
OSM/Overpass/Nominatim/OSRM et Google Maps sont des services externes : la carte et
les recherches/itinéraires nécessitent une connexion. Les recherches et les coordonnées
nécessaires aux demandes sont envoyées aux fournisseurs concernés. Les résultats publics
peuvent être incomplets, temporairement indisponibles ou soumis à des limites.
Ne mets pas de données internes dans GitHub ; respecte la politique de ton employeur.
Les alertes sont consultées dans le CRM, pas des notifications push.
Données OpenStreetMap : © OpenStreetMap contributors, https://www.openstreetmap.org/copyright

VÉRIFICATIONS
Code JavaScript : syntaxe vérifiée. Tests simulés réussis : démarrage, navigation,
fiches, opportunités, CA commandé, visites, relances, tournées, migration v5,
persistance, import/export CSV, dédoublonnage OSM simulé, TCO, financement, chiffrement.
Navigateur et iPhone/tablette réels non testés dans cet environnement. Le réseau des
fournisseurs cartographiques n'a pas été testé en direct. Teste la version sauvegardée
avec quelques fiches de test avant l'usage professionnel.
