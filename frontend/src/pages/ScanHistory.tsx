import { Link } from "react-router-dom";
import { History, Leaf, ChevronRight, Calendar, ArrowRight, Trash2 } from "lucide-react";

export default function ScanHistory() {
  const historyItems = [
    {
      id: 1,
      crop: "Tomato",
      disease: "Early Blight",
      date: "Today, 2:15 PM",
      confidence: "96.4%",
      risk: "Moderate",
      riskBadge: "bg-amber-100 text-amber-700",
    },
    {
      id: 2,
      crop: "Bell Pepper",
      disease: "Healthy Leaf Tissue",
      date: "Yesterday, 10:40 AM",
      confidence: "99.1%",
      risk: "Safe",
      riskBadge: "bg-emerald-100 text-emerald-700",
    },
    {
      id: 3,
      crop: "Potato",
      disease: "Late Blight",
      date: "Aug 29, 2026",
      confidence: "94.2%",
      risk: "High",
      riskBadge: "bg-rose-100 text-rose-700",
    },
  ];

  return (
    <div className="space-y-5 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-900">Diagnosis History</h1>
          <p className="text-xs text-slate-500 mt-1">Past leaf screenings and records.</p>
        </div>
        <button
          onClick={() => alert("History cleared.")}
          className="p-2 text-slate-400 hover:text-rose-600 transition"
          title="Clear all records"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {historyItems.map((item) => (
          <Link
            key={item.id}
            to="/result"
            className="block bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm hover:border-emerald-300 transition group"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                <Leaf className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-800 truncate">{item.crop}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.riskBadge}`}>
                    {item.risk}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-600 mt-0.5 truncate">{item.disease}</p>
                <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                  <span>•</span>
                  <span>{item.confidence}</span>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 transition shrink-0" />
            </div>
          </Link>
        ))}
      </div>

      {/* Start new scan prompt */}
      <div className="pt-2 text-center">
        <Link
          to="/scan"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700"
        >
          Perform a new leaf scan <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}