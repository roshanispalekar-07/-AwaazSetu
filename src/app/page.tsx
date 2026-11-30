import Link from 'next/link';

export default function HomePage() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-slate-900">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-md p-8 text-center space-y-6 border border-slate-200">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight text-blue-700">
                        AwaazSetu
                    </h1>
                    <p className="text-sm text-slate-600">
                        Bilingual Voice-Assisted Patient & Clinic Coordination Portal (English / ಕನ್ನಡ)
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <Link
                        href="/patient"
                        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition"
                    >
                        Open Patient Portal
                    </Link>
                    <Link
                        href="/clinic"
                        className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition"
                    >
                        Open Clinic Dashboard
                    </Link>
                </div>
            </div>
        </main>
    );
}
