// Отдельная функция копирования текста (вдруг еще пригодиться)
// UPD: есть идея запихнуть её в lib внутри макросов, потому что 
// скорее всего больше нигде не пригодится. Думаю.

export default async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
