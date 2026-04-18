export const CATEGORIES = {
  PENDIENTE: 'Pendiente',
  PAUSADO:   'Pausado',
  CULMINADO: 'Culminado',
};

export const COLUMNS = [
  { id: CATEGORIES.PENDIENTE, label: 'Pendiente' },
  { id: CATEGORIES.PAUSADO,   label: 'Pausado' },
  { id: CATEGORIES.CULMINADO, label: 'Culminado' },
];

// Business rule: Culminado removes all other kanban states
// Pausado coexists with Pendiente
export const resolveCategories = (currentCategories, destinationColumn) => {
  const nonKanban = (currentCategories || []).filter(
    (c) => !Object.values(CATEGORIES).includes(c)
  );

  if (destinationColumn === CATEGORIES.CULMINADO) {
    return [...nonKanban, CATEGORIES.CULMINADO];
  }
  if (destinationColumn === CATEGORIES.PAUSADO) {
    return [...nonKanban, CATEGORIES.PENDIENTE, CATEGORIES.PAUSADO];
  }
  return [...nonKanban, CATEGORIES.PENDIENTE];
};

export const getPrimaryColumn = (categories = []) => {
  if (categories.includes(CATEGORIES.CULMINADO)) return CATEGORIES.CULMINADO;
  if (categories.includes(CATEGORIES.PAUSADO))   return CATEGORIES.PAUSADO;
  if (categories.includes(CATEGORIES.PENDIENTE)) return CATEGORIES.PENDIENTE;
  return null;
};
