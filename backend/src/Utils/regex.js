// utils/regex.js
export function escapeRegExp(string = "") {
  return String(string).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
