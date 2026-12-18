"use client";

import { useMemo, useState } from "react";
import Header from "./Header.jsx";
import PokemonCard from "./PokemonCard.jsx";
import { DEFAULT_TYPE_COLOR, TYPE_COLORS } from "../lib/typeColors.js";

// tout est fait cote navigateur : la liste est petite (151 entrees)
// et ca evite un aller-retour serveur a chaque frappe
export default function PokedexGrid({ pokemons }) {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState(null);

  // on ne propose que les types qui existent vraiment dans la liste
  const availableTypes = useMemo(() => {
    const types = new Set(pokemons.flatMap((p) => p.types));
    return [...types].sort();
  }, [pokemons]);

  const filtered = useMemo(() => {
    // on accepte "#025" ou "25" pour chercher par numero
    const query = search.trim().toLowerCase().replace(/^#/, "");
    const queryNumber = /^\d+$/.test(query) ? Number(query) : null;

    return pokemons.filter((p) => {
      const matchesText =
        p.name.toLowerCase().includes(query) || p.id === queryNumber;
      const matchesType = !selectedType || p.types.includes(selectedType);
      return matchesText && matchesType;
    });
  }, [pokemons, search, selectedType]);

  const toggleType = (type) => {
    setSelectedType((current) => (current === type ? null : type));
  };

  return (
    <div className="page">
      <Header total={pokemons.length} shown={filtered.length} />

      <div className="toolbar">
        <input
          type="search"
          className="search"
          placeholder="Chercher un nom ou un numéro..."
          aria-label="Rechercher un Pokémon"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="typeFilters">
          {availableTypes.map((type) => (
            <button
              key={type}
              type="button"
              className="typeFilter"
              aria-pressed={selectedType === type}
              style={{ "--type-color": TYPE_COLORS[type] || DEFAULT_TYPE_COLOR }}
              onClick={() => toggleType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid">
          {filtered.map((p) => (
            <PokemonCard key={p.id} pokemon={p} />
          ))}
        </div>
      ) : (
        <p className="empty">Aucun Pokémon ne correspond à ta recherche.</p>
      )}
    </div>
  );
}
