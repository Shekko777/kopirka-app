export function macrosMigration(macrosList) {
  const isArray = Array.isArray(macrosList);

  if(!isArray) {
    return macrosList;
  }

  const middleIndex = Math.ceil(macrosList.length / 2);

  return {
    left: macrosList.slice(0, middleIndex),
    rigth: macrosList.slice(middleIndex)
  }
}