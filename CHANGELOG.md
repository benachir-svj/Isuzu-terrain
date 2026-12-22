# Field Prospecting 2.9.2 (version corrective)

## Corrections
1. **Probabilité** : la probabilité de l’étape s’applique seulement si aucune valeur valide (0 à 100) n’existe. Les valeurs saisies sont conservées. Un 0 % ancien, ambigu, reste à 0 % et est signalé « à vérifier » (boutons « Appliquer » ou « Garder 0 % »).
2. **Prospects Google** : saisie facultative d’un nom confirmé par l’utilisateur après l’ajout. Aucun nom, téléphone, adresse ni position Google n’est enregistré par l’application. La position du commercial n’est jamais copiée sur une entreprise.
3. **Appeler / WhatsApp** : même préparation de note depuis les fiches, les résultats et la carte. Résultat « Non précisé » par défaut ; rien n’est enregistré sans validation. Pour un résultat non ajouté, « Ajouter prospect et noter » est proposé après le contact. Le message WhatsApp prérempli s’applique aussi aux résultats.
4. **Recherches récentes** : la ville est conservée.
5. **Mes comptes proches** : ne remplace plus la position de l’utilisateur.
6. **Requêtes Google** : plus d’appel de détails à l’ouverture d’une fiche (bouton « Voir les coordonnées Google ») ; le filtre de carte ne relance plus la recherche ; pas de second appel de détails pour un repère de la recherche affichée.
7. **CSV entreprises** : 8 colonnes ajoutées à la fin (favori et découverte), reprises à l’import. Les 21 colonnes d’origine ne changent pas.

## Inchangé
Logo, identité visuelle, clés de stockage, schéma de données (6). Fichiers modifiés : index.html, sw.js, README.txt ; ajout de CHANGELOG.md.

Les fonctions retirées volontairement ne sont pas rétablies.
