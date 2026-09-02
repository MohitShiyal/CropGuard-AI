import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  AlertTriangle, 
  ShieldCheck, 
  RotateCcw, 
  CheckCircle2, 
  Droplet, 
  Sparkles,
  ExternalLink
} from "lucide-react";

export default function AnalysisResult() {
  const navigate = useNavigate();

  return (
    <div className="space-y-5 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          Diagnosis Complete
        </span>
      </div>

      {/* Disease Card */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">Detected Pathogen</span>
            <h1 className="text-xl font-black text-slate-900 mt-0.5">Tomato Early Blight</h1>
            <p className="text-xs text-slate-500 italic mt-0.5">Alternaria solani</p>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            Moderate Risk
          </span>
        </div>

        {/* Confidence Progress Meter */}
        <div className="space-y-1.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-600">Model Confidence</span>
            <span className="text-emerald-700 font-bold">96.4%</span>
          </div>
          <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: "96.4%" }} />
          </div>
        </div>
      </div>

      {/* Recommended Treatment Section */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Immediate Organic Control
        </h3>
        <ul className="space-y-2.5 text-xs text-slate-600">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Prune and burn lower infected foliage showing dark concentric spots.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Apply copper-based fungicide spray early morning before high sun heat.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Droplet className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
            <span>Switch to drip irrigation to prevent soil splash onto foliage.</span>
          </li>
        </ul>
      </div>

      {/* Chemical Prevention Backup */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-slate-800">Chemical Intervention</h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          If defoliation exceeds 20%, apply Chlorothalonil or Mancozeb formulations according to local agronomic safety guidelines.
        </p>
      </div>

      {/* Buttons */}
      <div className="pt-2 flex gap-3">
        <button
          onClick={() => navigate("/scan")}
          className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition"
        >
          <RotateCcw className="w-4 h-4" />
          Scan Another Leaf
        </button>
        <button
          onClick={() => navigate("/risk")}
          className="px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
        >
          Full Guide <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
        </button>
      </div>
    </div>
  );
}