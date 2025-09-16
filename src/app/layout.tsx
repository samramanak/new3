import './globals.css';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

export const metadata = {
  title: 'Simple Next.js Site',
  description: 'A simple Next.js 13 site using TypeScript and Tailwind CSS',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-white shadow-sm">
          <div className="container px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image src="/front.jpg" alt="Logo" width={48} height={48} className="rounded-md" />
              <div>
                <h1 className="text-lg font-semibold">My Simple Website</h1>
                <p className="text-sm text-gray-500">Next.js + TypeScript + Tailwind</p>
              </div>
            </div>
            <nav>
              <ul className="flex gap-4">
                <li><Link className="text-sm hover:underline" href="/">Home</Link></li>
                <li><Link className="text-sm hover:underline" href="/about">About</Link></li>
                <li><Link className="text-sm hover:underline" href="/contact">Contact</Link></li>
              </ul>
            </nav>
          </div>
        </header>

        <main className="container px-4 py-8">
          {children}
        </main>

        <footer className="bg-white border-t mt-12">
          <div className="container px-4 py-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} My Simple Website — All rights reserved
          </div>
        </footer>
      </body>
    </html>
  );
}