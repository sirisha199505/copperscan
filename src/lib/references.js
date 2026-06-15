// The single reference object used to calibrate the photo's scale.
// `sizeCm` is the coin's real diameter; it stays editable in the UI.
export const REFERENCES = [
  {
    key: 'coin_10',
    label: '₹10 Coin',
    emoji: '🪙',
    sizeCm: 2.7,
    dimLabel: 'diameter',
    hint: 'Drag a line straight across the coin (about 2.7 cm).',
  },
]

export function getReference(key) {
  return REFERENCES.find((r) => r.key === key) || REFERENCES[0]
}
