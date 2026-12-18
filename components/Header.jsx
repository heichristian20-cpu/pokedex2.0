// bandeau du haut avec le pokeball, le titre et le nombre de Pokémon affichés
export default function Header({ total, shown }) {
  const subtitle =
    shown === total
      ? `${total} Pokémon au total`
      : `${shown} sur ${total} Pokémon affichés`;

  return (
    <header className="header">
      <div className="headerInner">
        <div className="pokeball" aria-hidden="true">
          <div className="pokeballTop" />
          <div className="pokeballLine" />
          <div className="pokeballCenter" />
        </div>
        <div>
          <h1 className="title">Pokédex Collection</h1>
          <p className="subtitle">{subtitle}</p>
        </div>
      </div>
    </header>
  );
}
