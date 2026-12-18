// "pikachu" -> "Pikachu"
export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// 1 -> "#001"
export function formatId(id) {
  return `#${String(id).padStart(3, "0")}`;
}
