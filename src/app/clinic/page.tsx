import Link from 'next/link';
import { PhoneCall, LayoutDashboard, ShieldCheck, Globe, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
    return (
        <main className="min-h-[calc(100vh-32px)] bg-gradient-to-b from-[#FAFBF9] via-[#F0F9F6] to-[#E2F4EE] flex flex-col justify-between">
            <header className="max-w-5xl w-full mx-auto px-6 py-6 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-teal-800 text-white flex items-center justify-center shadow-sm">
                        <PhoneCall className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-teal-950">AwaazSetu</span>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-800 bg-teal-100/80 px-3 py-1 rounded-full">
                    Voice Bridge MVP
                </span>
            </header>

            <section className="max-w-4xl mx-auto px-6 py-12 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-teal-200 text-teal-900 text-sm font-medium mb-6 shadow-xs">
                    <ShieldCheck className="w-4 h-4 text-teal-700" />
                    Safe, Patient-Confirmed Clinic Callbacks
                </div>

                <h1 className="text-4xl sm:text-5xl font-extrabold text-teal-950 tracking-tight leading-tight">
                    AwaazSetu — <span className="text-teal-700">A Voice Bridge for Healthcare</span>
                </h1>

                <p className="mt-5 text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
                    Helps patients respond to clinic-approved follow-up instructions through a guided voice call in Indian English or Kannada—creating a staff callback task only after explicit patient confirmation.
                </p>

                <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="/patient"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-teal-800 hover:bg-teal-900 text-white font-semibold text-base shadow-md transition"
                    >
                        <PhoneCall className="w-5 h-5" />
                        Try Patient Demo
                    </Link>
                    <Link
                        href="/clinic"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white hover:bg-teal-50 text-teal-950 border-2 border-teal-800/20 font-semibold text-base shadow-xs transition"
                    >
                        <LayoutDashboard className="w-5 h-5 text-teal-800" />
                        Open Clinic Dashboard
                    </Link>
                </div>

                <div className="mt-14 grid sm:grid-cols-3 gap-5 text-left">
                    <div className="bg-white/90 p-5 rounded-2xl border border-teal-900/10 shadow-xs">
                        <ShieldCheck className="w-6 h-6 text-teal-700 mb-2.5" />
                        <h2 className="font-bold text-teal-950">PIN-Gated Instructions</h2>
                        <p className="text-sm text-slate-600 mt-1">
                            Never discloses clinic follow-up notes until the simulated 4-digit PIN is verified.
                        </p>
                    </div>
                    <div className="bg-white/90 p-5 rounded-2xl border border-teal-900/10 shadow-xs">
                        <Globe className="w-6 h-6 text-teal-700 mb-2.5" />
                        <h2 className="font-bold text-teal-950">English & Kannada</h2>
                        <p className="text-sm text-slate-600 mt-1">
                            Supports <code className="text-xs bg-slate-100 px-1 rounded">en-IN</code> & <code className="text-xs bg-slate-100 px-1 rounded">kn-IN</code> speech APIs plus full keypad/text fallbacks.
                        </p>
                    </div>
                    <div className="bg-white/90 p-5 rounded-2xl border border-teal-900/10 shadow-xs">
                        <CheckCircle2 className="w-6 h-6 text-teal-700 mb-2.5" />
                        <h2 className="font-bold text-teal-950">Explicit Confirmation</h2>
                        <p className="text-sm text-slate-600 mt-1">
                            Clarifies ambiguous times and logs one verified task only when the patient confirms.
                        </p>
                    </div>
                </div>
            </section>

            <footer className="py-6 text-center text-sm text-slate-600">
                Hackathon prototype · Fictional data · Simulated calls.
            </footer>
        </main>
    );
}
