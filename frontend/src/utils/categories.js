export const CATEGORIES = {
  PENDIENTE: 'Pendiente',
  PAUSADO: 'Pausado',
  CULMINADO: 'Culminado',
};

export const COLUMNS = [
  { id: CATEGORIES.PENDIENTE, label: 'Pendiente' },
  { id: CATEGORIES.PAUSADO,   label: 'Pausado' },
  { id: CATEGORIES.CULMINADO, label: 'Culminado' },
];

// Given the current categories array and the destination column,
// return the new categories array following business rules:
// - Culminado removes Pendiente and Pausado
// - Pausado can coexist with Pendiente
export const resolveCategories = (currentCategories, destinationColumn) => {
  const others = currentCategories.filter(
    (c) => !Object.values(CATEGORIES).includes(c)
  );

  if (destinationColumn === CATEGORIES.CULMINADO) {
    return [...others, CATEGORIES.CULMINADO];
  }

  if (destinationColumn === CATEGORIES.PAUSADO) {
    return [...others, CATEGORIES.PENDIENTE, CATEGORIES.PAUSADO];
  }

  // Default: Pendiente only
  return [...others, CATEGORIES.PENDIENTE];
};

// Returns the primary display column for a mail (for placement on board)
export const getPrimaryColumn = (categories = []) => {
  if (categories.includes(CATEGORIES.CULMINADO)) return CATEGORIES.CULMINADO;
  if (categories.includes(CATEGORIES.PAUSADO))   return CATEGORIES.PAUSADO;
  if (categories.includes(CATEGORIES.PENDIENTE)) return CATEGORIES.PENDIENTE;
  return null;
};
