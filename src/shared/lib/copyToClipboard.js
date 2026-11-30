/**
 * Копирует текст в буфер обмена.
 * navigator.clipboard возвращает Promise и может отказать: буфер доступен
 * только на https или localhost и только в ответ на действие пользователя.
 *
 * @param {string} text
 * @returns {Promise<boolean>} удалось ли скопировать
 */

export default async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
