/*
Функция для миграции данных старой версии макросов на новые.
Нужна для перехода старого массива на новый объектный тип данных.

Принимает массив/объект:
  Проверяет, массив это?
  if(НЕ массив) -> вернёт объект обратно.
  Иначе преобразует в объект и разобьёт пополам.
*/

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