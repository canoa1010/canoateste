$root = "C:\Users\canoa\Desktop\freeai"
New-Item -ItemType Directory -Force -Path $root | Out-Null
Set-Location $root

# pastas
$dirs = @("src/app","src/components/ui","src/lib","src/features","prisma")
$dirs | ForEach-Object { New-Item -ItemType Directory -Force -Path $_ | Out-Null }

# package.json
@'
{
  "name": "freeai-store",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "db:migrate": "prisma migrate dev",
    "db:seed": "tsx prisma/seed.ts"
  },
  "dependencies": {
    "@auth/prisma-adapter": "^1.0.0",
    "@prisma/client": "^5.20.0",
    "clsx": "^2.1.1",
    "next": "14.2.15",
    "next-auth": "^4.24.8",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "tailwind-merge": "^2.5.2",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "autoprefixer": "^10.4.20",
    "eslint": "^8",
    "eslint-config-next": "14.2.15",
    "postcss": "^8.4.47",
    "prisma": "^5.20.0",
    "tailwindcss": "^3.4.13",
    "tsx": "^4.19.1",
    "typescript": "^5",
    "vitest": "^2.1.3"
  }
}
'@ | Set-Content package.json -Encoding UTF8

# tsconfig
@'
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom","dom.iterable","esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{"name":"next"}],
    "paths": {"@/*":["./src/*"]}
  },
  "include": ["next-env.d.ts","**/*.ts","**/*.tsx",".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
'@ | Set-Content tsconfig.json -Encoding UTF8

# next.config
@'
/** @type {import('next').NextConfig} */
const nextConfig = { images: { remotePatterns: [{ protocol:"https", hostname:"**" }] } };
export default nextConfig;
'@ | Set-Content next.config.mjs -Encoding UTF8

# tailwind
@'
import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { brand:{500:"#0ea5e9",600:"#0284c7",700:"#0369a1"}, surface:{0:"#fff",1:"#f8fafc",2:"#f1f5f9"}, ink:{900:"#0f172a",700:"#334155",500:"#64748b",300:"#cbd5e1"} },
    borderRadius: { sm:"4px", md:"8px", lg:"12px" },
  }},
  plugins: [],
};
export default config;
'@ | Set-Content tailwind.config.ts -Encoding UTF8

# postcss
@'
export default { plugins: { tailwindcss: {}, autoprefixer: {} } };
'@ | Set-Content postcss.config.mjs -Encoding UTF8

# globals.css
@'
@tailwind base;
@tailwind components;
@tailwind utilities;
:focus-visible { outline: 2px solid #0ea5e9; outline-offset: 2px; }
'@ | Set-Content src/app/globals.css -Encoding UTF8

# utils
@'
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
'@ | Set-Content src/lib/utils.ts -Encoding UTF8

# button
@'
import * as React from "react";
import { cn } from "@/lib/utils";
type V = "primary"|"secondary"|"ghost";
type S = "sm"|"md"|"lg";
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: V; size?: S; }
const V: Record<V,string> = { primary:"bg-brand-600 text-white hover:bg-brand-700", secondary:"bg-surface-2 text-ink-900 hover:bg-ink-300", ghost:"bg-transparent text-ink-700 hover:bg-surface-2" };
const S: Record<S,string> = { sm:"h-8 px-3 text-sm", md:"h-10 px-4", lg:"h-12 px-6 text-lg" };
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({className,variant="primary",size="md",...p},ref)=>(
  <button ref={ref} className={cn("inline-flex items-center justify-center rounded-md font-medium transition disabled:opacity-50 disabled:pointer-events-none",V[variant],S[size],className)} {...p}/>
));
Button.displayName="Button";
'@ | Set-Content src/components/ui/button.tsx -Encoding UTF8

# layout
@'
import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"FreeAI Store", description:"Eletrônicos" };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return (<html lang="pt-BR"><body className="min-h-screen bg-surface-0 text-ink-900 antialiased">{children}</body></html>);
}
'@ | Set-Content src/app/layout.tsx -Encoding UTF8

# page
@'
import { Button } from "@/components/ui/button";
export default function Home() {
  return (<main className="mx-auto max-w-6xl px-4 py-12">
    <h1 className="text-4xl font-bold">FreeAI Store</h1>
    <p className="mt-2 text-ink-500">Eletrônicos com os melhores preços.</p>
    <div className="mt-6"><Button>Comprar agora</Button></div>
  </main>);
}
'@ | Set-Content src/app/page.tsx -Encoding UTF8

# env example
@'
DATABASE_URL="postgresql://user:pass@localhost:5432/freeai"
NEXTAUTH_SECRET="troque-32-chars"
NEXTAUTH_URL="http://localhost:3000"
'@ | Set-Content .env.example -Encoding UTF8

Write-Host "OK. Rode: npm install && npm run dev"