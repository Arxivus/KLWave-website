export const formatPrice = (n) =>
    n.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₽";
