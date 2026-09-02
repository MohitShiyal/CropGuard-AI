import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, Camera, ArrowLeft, Loader2, Sparkles } from "lucide-react";

export default function CropScan() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
    }
  };

  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      navigate("/result");
    }, 1500);
  };

  return (
    <div className="space-y-5 pb-8">
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="text-lg font-bold text-slate-800">Crop Health Scanner</h1>
      </div>

      {/* Viewport Box */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className={`w-full aspect-[4/3] rounded-3xl border-2 border-dashed flex flex-col items-center justify-center p-4 cursor-pointer transition-all relative overflow-hidden bg-white shadow-sm ${
          selectedImage
            ? "border-emerald-500"
            : "border-slate-300 hover:border-emerald-400 hover:bg-emerald-50/20"
        }`}
      >
        {selectedImage ? (
          <>
            <img
              src={selectedImage}
              alt="Selected crop"
              className="w-full h-full object-cover rounded-2xl"
            />
            <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center opacity-0 hover:opacity-100 transition rounded-2xl">
              <span className="text-white text-xs font-semibold bg-slate-900/80 px-3 py-1.5 rounded-full">
                Click to change photo
              </span>
            </div>
          </>
        ) : (
          <div className="text-center space-y-3 p-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <Upload className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Tap to upload leaf photo</p>
              <p className="text-xs text-slate-500 mt-1">Supports PNG, JPG, or WEBP</p>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleStartAnalysis}
          disabled={!selectedImage || isAnalyzing}
          className={`w-full py-3.5 rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 transition ${
            selectedImage && !isAnalyzing
              ? "bg-emerald-600 hover:bg-emerald-500 text-white"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          }`}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Running Neural Model...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Run AI Diagnostic
            </>
          )}
        </button>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full py-3 rounded-xl border border-slate-300 font-semibold text-slate-700 text-sm hover:bg-slate-50 transition flex items-center justify-center gap-2"
        >
          <Camera className="w-4 h-4 text-slate-500" />
          Take Fresh Photo
        </button>
      </div>
    </div>
  );
}