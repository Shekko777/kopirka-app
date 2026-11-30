/**
 * Уникальный id для новых записей.
 *
 * crypto.randomUUID — встроенный в браузер способ, но он доступен только
 * в «защищённом контексте»: https или localhost. Если открыть дев-сервер
 * с телефона по локальному IP (http://192.168.…), его не будет вообще.
 * Поэтому нужен запасной вариант: время + случайный хвост.
 *
 * @returns {string}
 */

export default function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
