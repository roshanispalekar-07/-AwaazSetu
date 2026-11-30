import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    variable: '--font-sans',
});

const jetbrains = JetBrains_Mono({
    subsets: ['latin'],
    weight: ['400', '500', '600'],
    variable: '--font-mono',
});

export const metadata: Metadata = {
    title: 'AwaazSetu • Bilingual Healthcare Voice Platform',
    description: 'AI-Powered Bilingual Patient Follow-Up & Clinic Coordination Dashboard',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`}>
            <body className="font-sans antialiased bg-slate-950 text-slate-50 selection:bg-indigo-500 selection:text-white">
                {children}
            </body>
        </html>
    );
}
