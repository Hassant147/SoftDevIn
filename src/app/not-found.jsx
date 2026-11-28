import Link from 'next/link';
import { FiHome } from 'react-icons/fi';

export const metadata = {
    title: 'Page Not Found',
    description: 'The page you are looking for does not exist.',
    robots: { index: false, follow: true },
    alternates: { canonical: null },
    openGraph: null,
};

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-center px-4">
            <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-10 shadow-xl">
                <h1 className="text-6xl font-black text-slate-200 mb-6">404</h1>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">Page not found</h2>
                <p className="text-slate-600 mb-8">
                    The page you are looking for doesn&rsquo;t exist or has been moved.
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-700 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                    <FiHome /> Back Home
                </Link>
            </div>
        </div>
    );
}
