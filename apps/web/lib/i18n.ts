export const localeOptions = [
    {code:'en',label:'English'}, {code:'fr',label:'Français'},
    {code:'es',label:'Español'}, {code:'it',label:'Italiano'},
    {code:'de',label:'Deutsch'}, {code:'pt',label:'Português'},
] as const;
export type Locale=typeof localeOptions[number]['code'];
export const LOCALE_COOKIE='java_to_junior_locale';
export type MessageKey=keyof typeof import('./locales/en-ui.json');
export type Messages=Record<MessageKey,string>;
export type Params=Record<string,string|number>;
export type Translate=(key:MessageKey,params?:Params)=>string;
export function validLocale(value:unknown):value is Locale{
    return localeOptions.some(option=>option.code===value);
}
export function translator(messages:Messages):Translate{
    return (key,params={})=>messages[key].replace(/\{([a-zA-Z]+)\}/g,(whole,name:string)=>Object.prototype.hasOwnProperty.call(params,name)?String(params[name]):whole);
}
// Use localized application messages for errors; compiler diagnostics and
// expected console output deliberately remain in the original language.
export function knownError(message:string):MessageKey|undefined{
    const exact:Record<string,MessageKey>={
        'Invalid email or password':'invalidCredentials',
        'An account with this email already exists':'accountExists',
        'Name is required':'nameRequired',
        'Sign in first':'signInFirst',
        'Academy service is unavailable. Try again shortly.':'serviceUnavailable',
        'Compiler service unavailable or timed out. Check configuration and try again.':'compilerUnavailable',
        'Compiler service unavailable. Try again shortly.':'compilerUnavailable',
        'A project must contain between 1 and 12 Java files.':'tooManyFiles',
        'Java filenames must be unique.':'duplicateFile',
    };
    return exact[message];
}
export type DisplayMessage=string|{key:MessageKey;params?:Params}|Array<{key:MessageKey;params?:Params}>;
export function displayMessage(message:DisplayMessage,t:Translate):string{
    if(typeof message==='string')return message;
    if(Array.isArray(message))return message.map(item=>t(item.key,item.params)).join('\n');
    return t(message.key,message.params);
}
