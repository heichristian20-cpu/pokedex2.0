# Pokédex Collection

Un petit Pokédex des 151 premiers Pokémon (génération 1), fait avec Next.js et React.

## Fonctionnalités

- affichage des 151 Pokémon avec leur numéro, leur image officielle et leurs types
- recherche par nom ou par numéro (ex. `pikachu`, `25` ou `#025`)
- filtre par type, cliquer à nouveau sur un type le désactive
- mise en page adaptée au mobile

## Lancer le projet

Il faut Node.js 18.18 ou plus récent.

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000).

Pour tester la version de production :

```bash
npm run build
npm start
```

## Structure

```
app/
  layout.jsx        layout racine (balise <html>, métadonnées)
  page.jsx          page d'accueil
  globals.css       tous les styles
components/
  PokedexGrid.jsx   recherche, filtres et grille (côté navigateur)
  PokemonCard.jsx   une carte Pokémon
  Header.jsx        bandeau du haut avec le compteur
lib/
  pokemonData.js    les 151 Pokémon (nom, types, image)
  typeColors.js     couleur de chaque type
  utils.js          petites fonctions utilitaires
```

## Données

Les données sont en dur dans `lib/pokemonData.js`, donc rien n'est à charger au démarrage.
Les images viennent du dépôt [PokeAPI/sprites](https://github.com/PokeAPI/sprites).

Pour ajouter une génération, il suffit d'ajouter les entrées dans `POKEMONS`.
