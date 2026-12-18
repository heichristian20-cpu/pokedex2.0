import "./globals.css";

export const metadata = {
  title: "Pokédex Collection",
  description: "Le Pokédex des 151 premiers Pokémon",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
