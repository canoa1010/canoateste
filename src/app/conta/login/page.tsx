'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">Login</h1>
      <form onSubmit={(e) => { e.preventDefault(); signIn('credentials', { email, password }); }} className="space-y-4">
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-xl border p-3" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Senha" className="w-full rounded-xl border p-3" />
        <button type="submit" className="w-full rounded-xl bg-brand-600 py-3 text-white">Entrar</button>
      </form>
      <button onClick={() => signIn('google')} className="mt-4 w-full rounded-xl border py-3">Entrar com Google</button>
    </main>
  );
}
