import 'server-only';
import {cookies} from 'next/headers';
import {LOCALE_COOKIE,validLocale,translator,type Locale,type Messages} from './i18n';
import en from './locales/en-ui.json';
import fr from './locales/fr-ui.json';
import es from './locales/es-ui.json';
import it from './locales/it-ui.json';
import de from './locales/de-ui.json';
import pt from './locales/pt-ui.json';

const dictionaries:Record<Locale,Messages>={en,fr,es,it,de,pt};
export async function readLocale():Promise<Locale>{
    const value=(await cookies()).get(LOCALE_COOKIE)?.value;
    return validLocale(value)?value:'en';
}
export function uiMessages(locale:Locale):Messages{
    return dictionaries[locale];
}
export async function readUI(){
    const locale=await readLocale();
    const messages=uiMessages(locale);
    return {locale,messages,t:translator(messages)};
}
