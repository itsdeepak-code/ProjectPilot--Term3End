import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-3xl text-center space-y-6">
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
          Welcome to the <span className="text-blue-600">Future</span> of Work
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed">
          Manage your projects with elegance and efficiency using our state-of-the-art platform.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link to="/login" className="px-8 py-3 bg-blue-600 text-white font-medium rounded-full shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:-translate-y-0.5 transition-all duration-200">
            Get Started
          </Link>
          <Link to="/dashboard" className="px-8 py-3 bg-white text-slate-700 font-medium rounded-full shadow-sm border border-slate-200 hover:bg-slate-50 hover:-translate-y-0.5 transition-all duration-200">
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}
