export function normalizeItems(value) {
  if (!Array.isArray(value)) return [];

  return value.filter(
    (item) => item && typeof item === "object" && !Array.isArray(item)
  );
}

export function getItemViewModel(item) {
  const source = item && typeof item === "object" ? item : {};

  return {
    name: typeof source.name === "string" && source.name.trim()
      ? source.name.trim()
      : "Name not available",
    description: typeof source.description === "string" && source.description.trim()
      ? source.description.trim()
      : "No description available",
    image: typeof source.image === "string" && source.image.trim()
      ? source.image.trim()
      : null,
  };
}

export function chooseRandomItemIndex(itemCount, lastIndex, random = Math.random) {
  if (!Number.isInteger(itemCount) || itemCount <= 0) return -1;

  const sample = Number(random());
  const safeSample = Number.isFinite(sample)
    ? Math.max(0, Math.min(0.9999999999999999, sample))
    : 0;
  let index = Math.floor(safeSample * itemCount);

  if (itemCount > 1 && index === lastIndex) {
    index = (index + 1) % itemCount;
  }

  return index;
}
