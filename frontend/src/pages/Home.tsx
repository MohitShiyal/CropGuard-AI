import { Link } from "react-router-dom";
import { 
  Scan, 
  History, 
  ShieldAlert, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle,
  Leaf
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-950 text-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-700/50 border border-emerald-500/30 text-emerald-200 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Crop Diagnostics
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Protect Your Harvest with <span className="text-emerald-400">CropGuard AI</span>
          </h1>

          <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl mx-auto">
            Instant plant disease identification, tailored treatment guidance, and regional risk assessment right from your browser.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              to="/scan"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-semibold px-6 py-3 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <Scan className="w-5 h-5" />
              Scan a Crop Now
            </Link>
            <Link
              to="/risk"
              className="inline-flex items-center gap-2 bg-emerald-900/60 hover:bg-emerald-900/80 text-white border border-emerald-700 font-medium px-5 py-3 rounded-xl transition"
            >
              <ShieldAlert className="w-5 h-5 text-emerald-400" />
              Check Risk Guide
            </Link>
          </div>
        </div>
      </section>

      {/* Feature / Quick Action Cards */}
      <section className="max-w-5xl mx-auto px-4 -mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
              <Scan className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800">New Diagnosis</h3>
            <p className="text-sm text-slate-600">
              Upload or snap a leaf photo to analyze symptoms and detect crop diseases in seconds.
            </p>
          </div>
          <Link
            to="/scan"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
          >
            Start Scan <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800">Risk Assessment</h3>
            <p className="text-sm text-slate-600">
              Review disease severity levels and learn what preventative actions to take early.
            </p>
          </div>
          <Link
            to="/risk"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:text-amber-700"
          >
            Explore Guide <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700">
              <History className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800">Recent Scans</h3>
            <p className="text-sm text-slate-600">
              Access your previous diagnostic results, confidence scores, and recommendations.
            </p>
          </div>
          <Link
            to="/history"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View History <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* How it Works / Instructions */}
      <section className="max-w-4xl mx-auto px-4 mt-16 space-y-6">
        <h2 className="text-2xl font-bold text-center text-slate-800">How to get accurate results</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-emerald-100">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-sm">
              <span className="font-semibold text-slate-800">Clear focus:</span>
              <p className="text-slate-600">Ensure the affected part of the plant or leaf is centered and well-lit.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-emerald-100">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-sm">
              <span className="font-semibold text-slate-800">Single leaf preferred:</span>
              <p className="text-slate-600">Isolate one diseased leaf rather than taking a wide shot of the whole field.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-amber-100">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-sm">
              <span className="font-semibold text-slate-800">Avoid extreme blur:</span>
              <p className="text-slate-600">Blurry or dark images can lower the AI model's diagnosis confidence.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-emerald-100">
            <Leaf className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-sm">
              <span className="font-semibold text-slate-800">Natural lighting:</span>
              <p className="text-slate-600">Daylight photography without harsh shadows yields the best accuracy.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}