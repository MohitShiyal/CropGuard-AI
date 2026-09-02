import { Link } from "react-router-dom";
import { Shield, Sprout } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-emerald-900/10 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-sm">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-slate-900 text-base tracking-tight flex items-center gap-1">
              CropGuard <span className="text-emerald-600">AI</span>
            </span>
          </div>
        </Link>
        <Link
          to="/risk"
          className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1"
        >
          <Shield className="w-3.5 h-3.5" />
          Live Shield
        </Link>
      </div>
    </header>
  );
}