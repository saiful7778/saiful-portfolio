export function bullets(items: Array<string>) {
  return items.map((item) => `- ${item}`).join("\n");
}

export function numbered(items: Array<string>) {
  return items.map((item, i) => `${i + 1}. ${item}`).join("\n");
}
