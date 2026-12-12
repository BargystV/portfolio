/** Имя публичного профиля одинаково для веб-версии и приложения Telegram. */
const USERNAME = 'bargystvelp';

/** Адреса одного профиля для браузера и зарегистрированного в системе клиента Telegram. */
export const telegramLinks = {
  href: `https://t.me/${USERNAME}`,
  appHref: `tg://resolve?domain=${USERNAME}`,
} as const;
