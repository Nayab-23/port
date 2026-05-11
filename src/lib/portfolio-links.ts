export function hasConfiguredValue(value?: string | null) {
  const normalized = value?.trim();

  if (!normalized) {
    return false;
  }

  return ![
    "[INSERT_",
    "[ADD ",
    "_OR_REMOVE",
    "REMOVE_IF_NOT_NEEDED",
  ].some((token) => normalized.includes(token));
}

export function resolveImageSource(src: string, fallback: string) {
  return hasConfiguredValue(src) ? src : fallback;
}
