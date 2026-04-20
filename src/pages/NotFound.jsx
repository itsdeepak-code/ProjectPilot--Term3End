import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] bg-slate-50 p-6 text-center">
      <h1 className="text-9xl font-black text-slate-200 tracking-tighter mix-blend-multiply">404</h1>
      <div className="relative -mt-12 bg-white px-8 py-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 max-w-md w-full space-y-6">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl mx-auto flex items-center justify-center mb-2">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Page Not Found</h2>
        <p className="text-slate-500">The project or page you are looking for has been roasted into oblivion, or it never existed.</p>
        <Link 
          to="/" 
          className="inline-flex w-full justify-center px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-md"
        >
          Take Me Home
        </Link>
      </div>
    </div>
  );
}
