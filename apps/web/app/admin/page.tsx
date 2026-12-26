import type {Metadata} from 'next';
import {redirect,notFound} from 'next/navigation';
import {api} from '@/lib/backend';
import {loginPath} from '@/lib/auth-path';
import AdminDashboard from '@/components/AdminDashboard';

export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Admin',robots:{index:false,follow:false}};
export default async function AdminPage(){
 let user;
 try{
  const response=await api('auth/me');
  if(response.ok)user=await response.json();
 }catch{}
 if(!user)redirect(loginPath('/admin'));
 if(user.isAdmin!==true)notFound();
 return <AdminDashboard/>;
}
