import {getRequestConfig} from 'next-intl/server';
import {locales, messageFolderFor} from './config';

export default getRequestConfig(async ({requestLocale}) => {
  // This typically corresponds to the `[locale]` segment
  let locale = await requestLocale;

  // Ensure that the incoming `locale` parameter is valid
  if (!locale || !locales.includes(locale as any)) {
    locale = 'en';
  }

  return {
    locale,
    messages: (await import(`../locales/${messageFolderFor(locale)}/common.json`)).default
  };
});
