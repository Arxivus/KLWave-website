/**
 * Разворачивает цепочку `cause` у ошибки fetch (undici), иначе в логах только «fetch failed».
 *
 * @param {unknown} err — ошибка из fetch/Telegram/YouGile.
 * @returns {string} человекочитаемое описание цепочки причин.
 */
function formatFetchFailure(err) {
  const parts = [];
  let cur = err;

  for (let i = 0; i < 8 && cur != null; i++) {
    if (cur instanceof Error) {
      parts.push(cur.message);
    } else {
      parts.push(String(cur));
    }

    const next =
      typeof cur === "object" && cur !== null && "cause" in cur ? cur.cause : undefined;
    cur = next;
  }

  const chain = parts.filter(Boolean).join(" → ");

  if (!chain) {
    return "fetch failed (причина не указана)";
  }

  return `${chain}. Проверьте интернет, VPN и файрвол; при сбоях DNS/TLS на Windows: NODE_OPTIONS=--dns-result-order=ipv4first`;
}

module.exports = {
  formatFetchFailure,
};
