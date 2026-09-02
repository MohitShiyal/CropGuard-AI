import { ShieldAlert, AlertTriangle, CheckCircle2, Info, ChevronRight } from "lucide-react";

export default function RiskInformation() {
  const risks = [
    {
      level: "High Risk",
      color: "border-rose-200 bg-rose-50/50 text-rose-900",
      badge: "bg-rose-100 text-rose-700 border-rose-300",
      icon: ShieldAlert,
      title: "Late Blight (Phytophthora)",
      desc: "Fast spreading fungal disease favored by cool, damp nights and high humidity.",
      action: "Isolate crop row, sterilize shears, apply targeted preventive spray within 24 hours.",
    },
    {
      level: "Moderate Risk",
      color: "border-amber-200 bg-amber-50/50 text-amber-900",
      badge: "bg-amber-100 text-amber-800 border-amber-300",
      icon: AlertTriangle,
      title: "Early Blight & Leaf Spot",
      desc: "Concentric target-like rings appear on older leaves; reduces photosynthesis yield.",
      action: "Prune bottom 12 inches of leaves, add organic mulch to stop splash-back.",
    },
    {
      level: "Low / Monitored",
      color: "border-emerald-200 bg-emerald-50/50 text-emerald-900",
      badge: "bg-emerald-100 text-emerald-700 border-emerald-300",
      icon: CheckCircle2,
      title: "Healthy Physiological Spotting",
      desc: "Mild non-pathogenic sunburn or minor micronutrient deficiency.",
      action: "Maintain balanced soil nitrogen and check watering consistency.",
    },
  ];

  return (
    <div className="space-y-5 pb-8">
      <div>
        <h1 className="text-xl font-black text-slate-900">Regional Risk Matrix</h1>
        <p className="text-xs text-slate-500 mt-1">
          Severity categories and early intervention protocols for regional crops.
        </p>
      </div>

      <div className="space-y-3.5">
        {risks.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`rounded-3xl p-4.5 border shadow-sm space-y-3 bg-white ${item.color}`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${item.badge}`}>
                  {item.level}
                </span>
                <Icon className="w-5 h-5 opacity-80" />
              </div>

              <div>
                <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm p-3 rounded-2xl border border-slate-200/60 text-xs">
                <span className="font-bold text-slate-800 block mb-0.5">Protocol:</span>
                <span className="text-slate-600">{item.action}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* General note */}
      <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-100 border border-slate-200/80 text-xs text-slate-600">
        <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p>Always verify local weather conditions before applying chemical fungicides to avoid spray drift and runoff.</p>
      </div>
    </div>
  );
}