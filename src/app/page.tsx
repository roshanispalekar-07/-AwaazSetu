import Link from 'next/link';
import {
    PhoneCall,
    Stethoscope,
    ShieldCheck,
    Languages,
    ArrowUpRight,
    Activity,
    Sparkles,
    CheckCircle2,
    Clock,
    Users,
    Volume2,
} from 'lucide-react';

export default function HomePage() {
    return (
        <div className="min-h-screen relative overflow-hidden bg-slate-950 text-slate-50 flex flex-col">
            {/* Ambient Glowing Background Orbs */}
            <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-indigo-600/25 blur-[120px]" />
            <div className="pointer-events-none absolute top-1/3 -right-40 h-[450px] w-[450px] rounded-full bg-emerald-500/20 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[400px] w-[400px] rounded-full bg-cyan-500/20 blur-[120px]" />

            {/* Top Glass Navbar */}
            <header className="relative z-10 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl sticky top-0">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                            <Activity className="w-5 h-5" />
                        </div>
                        <div>
                            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-indigo-100 to-cyan-200 bg-clip-text text-transparent">
                                AwaazSetu
                            </span>
                            <span className="hidden sm:inline-block ml-2.5 text-[11px] font-mono uppercase tracking-widest text-indigo-300/80 bg-indigo-500/10 border border-indigo-400/20 px-2 py-0.5 rounded-md">
                                v1.0 Live
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center gap-2 text-xs font-medium bg-white/5 text-cyan-200 px-3.5 py-1.5 rounded-full border border-white/10">
                            <Languages className="w-3.5 h-3.5 text-cyan-400" />
                            <span>English â€¢ à²•à²¨à³à²¨à²¡</span>
                        </div>
                        <Link
                            href="/clinic"
                            className="text-xs font-semibold px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 transition"
                        >
                            Clinic Login
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 flex-1 max-w-6xl mx-auto px-6 py-12 flex flex-col justify-center">
                {/* Hero Header */}
                <div className="text-center max-w-3xl mx-auto space-y-5 mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500/15 to-cyan-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-semibold tracking-wide shadow-inner">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        <span>PIN-Verified Bilingual Healthcare Voice Bridge</span>
                    </div>

                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]">
                        Care That Speaks{' '}
                        <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                            Every Patient&apos;s Language
                        </span>
                    </h1>

                    <p className="text-base sm:text-lg text-slate-300/90 max-w-2xl mx-auto leading-relaxed">
                        Automate post-discharge follow-ups with secure 4-digit PIN authentication, natural English &amp; Kannada voice instructions, and real-time clinic callback routing.
                    </p>

                    {/* Primary Glowing Action Buttons */}
                    <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="/patient"
                            className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all hover:-translate-y-0.5"
                        >
                            <PhoneCall className="w-4 h-4" />
                            <span>Start Patient Voice Call</span>
                            <ArrowUpRight className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </Link>

                        <Link
                            href="/clinic"
                            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-sm text-emerald-200 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-400/30 hover:border-emerald-400/60 shadow-lg shadow-emerald-950/50 transition-all hover:-translate-y-0.5"
                        >
                            <Stethoscope className="w-4 h-4 text-emerald-400" />
                            <span>Open Clinic Dashboard</span>
                            <ArrowUpRight className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Interactive Dashboard Preview & Portal Cards */}
                <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left 7 Cols: Live Operations Snapshot Card */}
                    <div className="lg:col-span-7 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                                    <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">
                                        Live Voice Command Telemetry
                                    </h2>
                                </div>
                                <span className="font-mono text-xs text-slate-400 bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                                    EN-IN / KN-IN
                                </span>
                            </div>

                            {/* 3 Stat Pills */}
                            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
                                <div className="rounded-2xl bg-indigo-500/10 border border-indigo-400/20 p-4">
                                    <div className="flex items-center gap-2 text-indigo-300 text-xs font-medium mb-1">
                                        <ShieldCheck className="w-4 h-4" />
                                        <span>PIN Auth</span>
                                    </div>
                                    <div className="text-2xl font-extrabold text-white font-mono">100%</div>
                                    <div className="text-[11px] text-indigo-300/70 mt-0.5">4-Digit Verified</div>
                                </div>

                                <div className="rounded-2xl bg-cyan-500/10 border border-cyan-400/20 p-4">
                                    <div className="flex items-center gap-2 text-cyan-300 text-xs font-medium mb-1">
                                        <Volume2 className="w-4 h-4" />
                                        <span>Languages</span>
                                    </div>
                                    <div className="text-2xl font-extrabold text-white font-mono">2</div>
                                    <div className="text-[11px] text-cyan-300/70 mt-0.5">English &amp; à²•à²¨à³à²¨à²¡</div>
                                </div>

                                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/20 p-4">
                                    <div className="flex items-center gap-2 text-emerald-300 text-xs font-medium mb-1">
                                        <Users className="w-4 h-4" />
                                        <span>Callbacks</span>
                                    </div>
                                    <div className="text-2xl font-extrabold text-white font-mono">Auto</div>
                                    <div className="text-[11px] text-emerald-300/70 mt-0.5">NLP Slot Parsing</div>
                                </div>
                            </div>

                            {/* Simulated Live Feed Rows */}
                            <div className="space-y-2.5">
                                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                        <div>
                                            <p className="text-sm font-semibold text-white">Post-Op Medication Care Plan</p>
                                            <p className="text-xs text-slate-400">PIN Verified â€¢ Delivered in Kannada (kn-IN)</p>
                                        </div>
                                    </div>
                                    <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                        COMPLETED
                                    </span>
                                </div>

                                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                                    <div className="flex items-center gap-3">
                                        <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                                        <div>
                                            <p className="text-sm font-semibold text-white">Nurse Callback Request</p>
                                            <p className="text-xs text-slate-400">Parsed Slot: Tomorrow at 10:30 AM</p>
                                        </div>
                                    </div>
                                    <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                        QUEUED
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right 5 Cols: Two Stacked Action Portals */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        <Link
                            href="/patient"
                            className="group flex-1 rounded-3xl bg-gradient-to-br from-indigo-600/20 via-violet-600/10 to-slate-900/90 border border-indigo-400/30 hover:border-indigo-400 p-7 transition-all hover:shadow-xl hover:shadow-indigo-500/15 flex flex-col justify-between"
                        >
                            <div>

