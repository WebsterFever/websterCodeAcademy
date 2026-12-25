import 'server-only';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {api,cookieName} from './backend';
import {loginPath} from './auth-path';

// A cookie's presence alone is not proof of sign-in. The Nest API validates
// the opaque session token against PostgreSQL, including expiry/revocation.
export async function hasValidSession():Promise<boolean>{
    const token=(await cookies()).get(cookieName)?.value;
    if(!token||!(/^[a-f0-9]{64}$/).test(token))return false;
    try {
        const response=await api('auth/me');
        return response.ok;
    } catch {
        return false;
    }
}
export async function requireSession(next:string):Promise<void>{
    if(!await hasValidSession())redirect(loginPath(next));
}
