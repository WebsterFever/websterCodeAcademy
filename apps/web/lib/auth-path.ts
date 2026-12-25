const defaultPath='/learn';

// Only same-site course routes are accepted as post-login destinations.
export function safeNextPath(value:unknown):string {
    if(typeof value!=='string'||value.trim()!==value)return defaultPath;
    if(value==='/courses'||value==='/learn')return value;
    if(/^\/learn\/[a-z0-9-]{1,100}(?:#practice)?$/.test(value))return value;
    return defaultPath;
}
export function loginPath(next:unknown){return '/login?next='+encodeURIComponent(safeNextPath(next));}
