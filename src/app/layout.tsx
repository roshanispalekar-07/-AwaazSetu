import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'AwaazSetu — A Voice Bridge for Healthcare',
    description: 'Voice-assisted clinic follow-up callback coordinator.',
};

export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <html lang="en">
            <body className={`${inter.className} min-h-screen bg-[#FAFBF9] text-slate-900 antialiased`}>
                <div className="bg-teal-950 text-teal-100 text-xs py-1.5 px-4 text-center font-medium tracking-wide">
                    Hackathon prototype · Fictional data · Simulated calls · Does not diagnose or prescribe
                </div>
                {children}
            </body>
        </html>
    );
}
