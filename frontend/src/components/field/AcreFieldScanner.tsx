'use client'

import React, { useState, useRef, useEffect } from 'react'
import {
  Layers,
  MapPin,
  Sparkles,
  Upload,
  Camera,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  TrendingDown,
  Droplets,
  DollarSign,
  Volume2,
  VolumeX,
  Loader2,
  ChevronRight,
  Info,
  Maximize2,
  RefreshCw,
  SlidersHorizontal,
  Compass,
  Zap,
  Image as ImageIcon,
  X,
  Sparkle,
  Eye,
  Activity,
  BarChart3,
  Sun,
  ShieldAlert,
  Building2,
  ThermometerSun,
  Clock,
  Calendar,
  Sprout,
  Flower2,
  Apple,
  CloudRain,
  History,
  Trash2,
} from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { fieldApi } from '@/services/api'
import type { AcreFieldScanResponse, AcreZoneDetail } from '@/types/prediction'
import { cn } from '@/lib/utils'

interface AcreFieldScannerProps {
  onNavigate?: (tab: string) => void
}

type SpectralViewMode = 'rgb' | 'exg' | 'thermal' | 'ndvi'
type CropStage = 'stage1' | 'stage2' | 'stage3' | 'stage4'

export function AcreFieldScanner({ onNavigate }: AcreFieldScannerProps) {
  const { currentLang, t } = useLanguage()

  // Form Configurations
  const [plotName, setPlotName] = useState('Ramesh Patel 2-Acre Commercial Plot')
  const [selectedCrop, setSelectedCrop] = useState('Tomato')
  const [acreage, setAcreage] = useState<number>(2.0)
  const [gridType, setGridType] = useState<'2x2' | '3x3'>('3x3')
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>('/two_acre_tomato_field.jpg')
  const [spectralMode, setSpectralMode] = useState<SpectralViewMode>('rgb')
  const [selectedStage, setSelectedStage] = useState<CropStage>('stage2') // Default pre-flowering critical window

  // Results & UI state
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [scanResult, setScanResult] = useState<AcreFieldScanResponse | null>(null)
  const [selectedZone, setSelectedZone] = useState<AcreZoneDetail | null>(null)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [lastScannedTime, setLastScannedTime] = useState<string>('')

  // Cloud History Drawer State
  const [pastScans, setPastScans] = useState<any[]>([])
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false)
  const [isLoadingHistory, setIsLoadingHistory] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const loadCloudFieldHistory = async () => {
    setIsLoadingHistory(true)
    try {
      const scans = await fieldApi.getHistory()
      setPastScans(scans || [])
    } catch (err) {
      console.error('Failed to load past field scans:', err)
    } finally {
      setIsLoadingHistory(false)
    }
  }

  useEffect(() => {
    loadCloudFieldHistory()
    handleLoadPreset('/two_acre_tomato_field.jpg', 'Tomato', 2.0, '3x3', '2-Acre Tomato Commercial Farm')
  }, [])

  const handleLoadPreset = async (imagePath: string, crop: string, ac: number, grid: '2x2' | '3x3', name: string) => {
    setSelectedCrop(crop)
    setAcreage(ac)
    setGridType(grid)
    setPlotName(name)
    setImagePreview(imagePath)
    setSelectedImage(null)
    setIsAnalyzing(true)
    setErrorMsg(null)

    try {
      const resp = await fetch(imagePath)
      const blob = await resp.blob()
      const file = new File([blob], imagePath.split('/').pop() || 'canopy.jpg', { type: blob.type })
      setSelectedImage(file)
      await runAnalysisWithFile(file, crop, ac, grid, name)
    } catch (err) {
      console.warn('Could not fetch preset file, falling back to simulated payload', err)
      await runAnalysisWithFile(undefined, crop, ac, grid, name)
    }
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedImage(file)
      setImagePreview(URL.createObjectURL(file))
      setErrorMsg(null)
      runAnalysisWithFile(file, selectedCrop, acreage, gridType, plotName)
    }
    e.target.value = ''
  }

  const runAnalysisWithFile = async (
    fileToUse?: File,
    crop = selectedCrop,
    ac = acreage,
    grid = gridType,
    name = plotName
  ) => {
    setIsAnalyzing(true)
    setErrorMsg(null)
    setIsPlayingAudio(false)
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()

    try {
      const res = await fieldApi.analyzeAcre(fileToUse || selectedImage || undefined, {
        plot_name: name,
        crop: crop,
        acreage: ac,
        grid_type: grid,
        user_lang: currentLang,
      })
      setScanResult(res)
      setLastScannedTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
      if (res.zones && res.zones.length > 0) {
        const firstHotspot = res.zones.find((z) => z.status === 'hotspot') || res.zones[0]
        setSelectedZone(firstHotspot)
      }
      loadCloudFieldHistory()
    } catch (err: any) {
      console.error('Simulation error:', err)
      setErrorMsg(err.message || 'Failed to analyze field plot')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleRestorePastScan = (scan: any) => {
    setScanResult(scan)
    setPlotName(scan.plot_name || 'My Field Plot')
    setSelectedCrop(scan.crop || 'Tomato')
    setAcreage(scan.total_acreage || 2.0)
    setGridType(scan.grid_type || '3x3')
    if (scan.image_url) {
      setImagePreview(scan.image_url)
    }
    if (scan.zones && scan.zones.length > 0) {
      const firstHotspot = scan.zones.find((z: any) => z.status === 'hotspot') || scan.zones[0]
      setSelectedZone(firstHotspot)
    }
    setIsHistoryDrawerOpen(false)
    window.scrollTo({ top: 300, behavior: 'smooth' })
  }

  const handleDeletePastScan = async (scanId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (!window.confirm('Delete this field scan from cloud history?')) return
    try {
      await fieldApi.deleteScan(scanId)
      setPastScans((prev) => prev.filter((s) => s.id !== scanId))
    } catch (err: any) {
      alert(err.message || 'Failed to delete field scan')
    }
  }

  // Voice speech synthesis for spatial report
  const handleToggleVoice = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported on this browser.')
      return
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel()
      setIsPlayingAudio(false)
      return
    }

    if (!scanResult) return

    const langKey = currentLang === 'mr' ? 'mr' : currentLang === 'hi' ? 'hi' : 'en'
    const speechText = scanResult.advisory[langKey]?.description || scanResult.advisory.en.description

    const targetLang = currentLang === 'mr' ? 'mr-IN' : currentLang === 'hi' ? 'hi-IN' : 'en-IN'
    const utterance = new SpeechSynthesisUtterance(speechText)
    utterance.lang = targetLang
    utterance.rate = 0.92

    const voices = window.speechSynthesis.getVoices()
    if (voices && voices.length > 0) {
      if (targetLang === 'mr-IN') {
        const mrVoice = voices.find(
          (v) =>
            v.lang.toLowerCase().replace('_', '-').startsWith('mr') ||
            v.name.toLowerCase().includes('marathi') ||
            v.name.includes('मराठी')
        )
        const hiVoice = voices.find(
          (v) =>
            v.lang.toLowerCase().replace('_', '-').startsWith('hi') ||
            v.name.toLowerCase().includes('hindi') ||
            v.name.includes('हिन्दी')
        )
        if (mrVoice) utterance.voice = mrVoice
        else if (hiVoice) utterance.voice = hiVoice
      } else if (targetLang === 'hi-IN') {
        const hiVoice = voices.find(
          (v) =>
            v.lang.toLowerCase().replace('_', '-').startsWith('hi') ||
            v.name.toLowerCase().includes('hindi') ||
            v.name.includes('हिन्दी')
        )
        if (hiVoice) utterance.voice = hiVoice
      }
    }

    utterance.onend = () => setIsPlayingAudio(false)
    utterance.onerror = () => setIsPlayingAudio(false)

    window.speechSynthesis.speak(utterance)
    setIsPlayingAudio(true)
  }

  // Phenological Stages Data Definition with full Marathi, Hindi & English Localization
  const PHENOLOGICAL_STAGES = [
    {
      id: 'stage1',
      title: currentLang === 'mr' ? 'टप्पा १: रोपवाटिका आणि वाढ अवस्था' : currentLang === 'hi' ? 'चरण 1: पौध एवं वानस्पतिक वृद्धि' : 'Stage 1: Seedling & Vegetative',
      days: currentLang === 'mr' ? '१५ – ३० दिवस (रोप अवस्था)' : currentLang === 'hi' ? '15 – 30 DAT (पौध अवस्था)' : '15 – 30 DAT',
      icon: Sprout,
      color: 'emerald',
      target: currentLang === 'mr' ? 'जिवाणू डाग, रोप कुजणे, बुरशीचे सुरुवातीचे ठिपके' : currentLang === 'hi' ? 'जीवाणु धब्बा, डैम्पिंग-ऑफ, शुरुआती फफूंद' : 'Bacterial Spot, Damping-Off, Early Pinheads',
      earlyRationale: currentLang === 'mr' ? 'माती उडून खालच्या पानांवर पडणारे बुरशीचे सूक्ष्म कण मुख्य खोडावर चढण्यापूर्वीच ओळखते.' : currentLang === 'hi' ? 'निचली पत्तियों पर मिट्टी के छीटों से लगने वाली फफूंद को मुख्य तने पर चढ़ने से पहले ही पकड़ता है।' : 'Catches soil-splash fungal pinheads on lower leaves before pathogen ascends into main stem.',
      action: currentLang === 'mr' ? 'हलके जैविक खत द्या आणि जमिनीतील पाण्याचा निचरा तपासा.' : currentLang === 'hi' ? 'हल्का जैव-उर्वरक डालें और जल निकासी की जांच करें।' : 'Apply mild bio-fertilizer & check soil-level moisture drainage.'
    },
    {
      id: 'stage2',
      title: currentLang === 'mr' ? 'टप्पा २: फुलधारणेपूर्वीची पाने (कॅनॉपी)' : currentLang === 'hi' ? 'चरण 2: फूल आने से पूर्व का कैनोपी' : 'Stage 2: Pre-Flowering Canopy',
      days: currentLang === 'mr' ? '३५ – ५० दिवस (⭐ सर्वाधिक महत्त्वाचा)' : currentLang === 'hi' ? '35 – 50 DAT (⭐ सर्वाधिक महत्वपूर्ण)' : '35 – 50 DAT (⭐ Most Critical)',
      icon: Flower2,
      color: 'amber',
      target: currentLang === 'mr' ? 'लेट ब्लाइट (करपा), भुरी रोग, पानांवरील बुरशी' : currentLang === 'hi' ? 'लेट ब्लाइट (झुलसा), पाउडरी मिल्ड्यू, लीफ मोल्ड' : 'Late Blight (Phytophthora), Powdery Mildew, Leaf Mold',
      earlyRationale: currentLang === 'mr' ? 'दाट पानांमुळे ८५% हून अधिक दमट हवा अडकते. फुले गळण्यापूर्वी आणि ७०% उत्पादन घटण्यापूर्वी क्लोरोफिलचे सूक्ष्म नुकसान ओळखते.' : currentLang === 'hi' ? 'घनी पत्तियों में 85% से अधिक नमी फंसती है। फूल झड़ने और 70% नुकसान से पहले क्लोरोफिल की कमी को पकड़ता है।' : 'Canopy closure traps >85% humidity. Scanning detects sub-clinical chlorophyll loss before flower drop & 70% yield loss.',
      action: currentLang === 'mr' ? 'प्रतिबंधात्मक ट्रायकोडर्मा जैविक फवारणी + संवेदनशील भागात VRA लक्ष्यित फवारणी.' : currentLang === 'hi' ? 'निवारक ट्राइकोडर्मा जैव-स्प्रे + संवेदनशील क्षेत्रों में VRA लक्षित छिड़काव।' : 'Prophylactic Trichoderma bio-spray + VRA Spot Spraying in vulnerable sectors.'
    },
    {
      id: 'stage3',
      title: currentLang === 'mr' ? 'टप्पा ३: फळ / दाणे भरणे अवस्था' : currentLang === 'hi' ? 'चरण 3: फल / दाना भराव अवस्था' : 'Stage 3: Fruit / Grain Setting',
      days: currentLang === 'mr' ? '५५ – ७५ दिवस (फळ धारणा)' : currentLang === 'hi' ? '55 – 75 DAT (फल विकास)' : '55 – 75 DAT',
      icon: Apple,
      color: 'cyan',
      target: currentLang === 'mr' ? 'फळ कुजणे, अँथ्रॅकनोज, टार्गेट स्पॉट' : currentLang === 'hi' ? 'फल सड़न, एन्थ्रेक्नोज, टारगेट स्पॉट' : 'Fruit Anthracnose, Target Spot, Boll/Tuber Rot',
      earlyRationale: currentLang === 'mr' ? 'फळांच्या विकासादरम्यान झाडांची प्रतिकारशक्ती कमी होते. ५% बाधित क्षेत्र वेगळे करून फळांची साल खराब होण्यापासून वाचवते.' : currentLang === 'hi' ? 'फल विकास के समय रोग प्रतिरोधक क्षमता घटती है। 5% हॉटस्पॉट को अलग कर फल की रक्षा करता है।' : 'Plant immunity lowers during fruit fill. Isolates small 5% hotspots to prevent fruit skin penetration.',
      action: currentLang === 'mr' ? '७ दिवसांच्या काढणीपूर्व अंतरासह (PHI) लक्ष्यित CIBRC जैविक/रासायनिक फवारणी.' : currentLang === 'hi' ? '7-दिवसीय तुड़ाई पूर्व अंतराल (PHI) के साथ लक्षित CIBRC जैव-रासायनिक छिड़काव।' : 'Targeted CIBRC bio-chemical spray with strict 7-Day Pre-Harvest Interval (PHI).'
    },
    {
      id: 'stage4',
      title: currentLang === 'mr' ? 'टप्पा ४: पावसानंतरचा इशारा (हवामान अलर्ट)' : currentLang === 'hi' ? 'चरण 4: बारिश के बाद का अलर्ट (मौसम सूचना)' : 'Stage 4: Post-Rain Trigger',
      days: currentLang === 'mr' ? '४८ तासांच्या आत (हवामान अलर्ट)' : currentLang === 'hi' ? '48 घंटे के भीतर (मौसम अलर्ट)' : 'Within 48h (Weather Alert)',
      icon: CloudRain,
      color: 'rose',
      target: currentLang === 'mr' ? 'बुरशी बीजाणू अंकुरण आणि उष्मायन' : currentLang === 'hi' ? 'बीजाणु अंकुरण एवं कवक इनक्यूबेशन' : 'Spore Germination & Fungal Incubation',
      earlyRationale: currentLang === 'mr' ? 'सुवर्ण ४८-तास खिडकी: पानांवर तपकिरी डाग दिसण्याच्या ४-५ दिवस आधीच बीजाणूंचा संसर्ग ओळखतो.' : currentLang === 'hi' ? 'स्वर्ण 48-घंटे की खिड़की: पत्तियों पर धब्बे दिखने से 4-5 दिन पहले ही बीजाणु संक्रमण को पकड़ता है।' : 'Golden 48-Hour Window: Catches spore incubation 4-5 days before visible brown spots appear on leaves.',
      action: currentLang === 'mr' ? 'त्वरित शेत स्कॅन + प्रतिबंधात्मक जैविक संरक्षण लेप/फवारणी.' : currentLang === 'hi' ? 'तत्काल खेत स्कैन + निवारक जैविक सुरक्षा स्प्रे।' : 'Immediate field scan + preventive biological barrier application.'
    }
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-20">
      {/* Top Header Banner with Govt of Maharashtra Theme Alignment */}
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-r from-emerald-950/50 via-card/90 to-secondary/60 p-6 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 shadow-inner">
              <Layers className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl sm:text-2xl font-black text-foreground">
                  {currentLang === 'mr'
                    ? '🌾 एकर शेत स्कॅनर आणि कीड-रोग सर्व्हेक्षण प्रणाली'
                    : currentLang === 'hi'
                    ? '🌾 0.5 - 2.0 एकड़ खेत स्कैनर एवं कीट-रोग निगरानी प्रणाली'
                    : 'Acre-Scale Field Scanner & IPM Surveillance Hub'}
                </h2>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400 border border-emerald-500/30">
                  Govt of Maharashtra • MSInS Aligned
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                {currentLang === 'mr'
                  ? 'हवामान जोखीम अंदाज, मल्टी-स्पेक्ट्रल हॉटस्पॉट मॅपिंग आणि आयपीएम (IPM) अचूक कीटकनाशक बचत'
                  : currentLang === 'hi'
                  ? 'मौसम आधारित जोखिम पूर्वानुमान, मल्टी-स्पेक्ट्रल हॉटस्पॉट मैपिंग एवं सटीक कीटनाशक बचत'
                  : 'Early crop disease detection, Bayesian weather risk forecasting, geospatial hotspot mapping & IPM'}
              </p>
            </div>
          </div>

          {/* Quick Voice Audio Trigger & Cloud Field History */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsHistoryDrawerOpen(true)
                loadCloudFieldHistory()
              }}
              className="flex items-center gap-2 rounded-2xl border border-border glass px-4 py-2.5 text-xs font-bold text-foreground hover:bg-secondary transition-all shadow-md"
            >
              <History className="h-4 w-4 text-emerald-400" />
              <span>
                {currentLang === 'mr'
                  ? `शेताचा इतिहास (${pastScans.length})`
                  : currentLang === 'hi'
                  ? `खेत का इतिहास (${pastScans.length})`
                  : `Cloud History (${pastScans.length})`}
              </span>
            </button>

            {scanResult && (
              <button
                type="button"
                onClick={handleToggleVoice}
                className={cn(
                  'flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition-all shadow-md',
                  isPlayingAudio
                    ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse'
                    : 'bg-primary text-primary-foreground hover:scale-105 active:scale-95'
                )}
              >
                {isPlayingAudio ? (
                  <>
                    <VolumeX className="h-4 w-4" />
                    <span>{currentLang === 'mr' ? 'आवाज थांबवा' : currentLang === 'hi' ? 'आवाज रोकें' : 'Stop Audio'}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" />
                    <span>
                      {currentLang === 'mr'
                        ? '🔊 शेताचा अहवाल ऐका'
                        : currentLang === 'hi'
                        ? '🔊 खेत की रिपोर्ट सुनें'
                        : 'Listen Spatial Report'}
                    </span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* 1-Click Preset Demos */}
        <div className="mt-4 pt-3 border-t border-border/40 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <Sparkle className="h-3.5 w-3.5 text-emerald-400" />
              {currentLang === 'mr' ? 'शेत नमुने:' : currentLang === 'hi' ? 'खेत नमूने:' : 'Field Presets:'}
            </span>
            <button
              type="button"
              onClick={() => handleLoadPreset('/two_acre_tomato_field.jpg', 'Tomato', 2.0, '3x3', '2-Acre Tomato Commercial Farm')}
              className={cn(
                "rounded-xl px-3 py-1.5 text-xs font-bold transition-all border",
                acreage === 2.0 && selectedCrop === 'Tomato'
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-sm"
                  : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
              )}
            >
              {currentLang === 'mr' ? '🍅 २.० एकर टोमॅटो (ड्रोन ऑर्थोमोझॅक)' : currentLang === 'hi' ? '🍅 2.0 एकड़ टमाटर (ड्रोन ऑर्थोमोज़ैक)' : '🍅 2.0-Acre Tomato (Drone Orthomosaic)'}
            </button>

            <button
              type="button"
              onClick={() => handleLoadPreset('/two_acre_potato_field.jpg', 'Potato', 2.0, '3x3', '2-Acre Potato Farm Sector')}
              className={cn(
                "rounded-xl px-3 py-1.5 text-xs font-bold transition-all border",
                acreage === 2.0 && selectedCrop === 'Potato'
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-sm"
                  : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
              )}
            >
              {currentLang === 'mr' ? '🥔 २.० एकर बटाटा (करपा हॉटस्पॉट्स)' : currentLang === 'hi' ? '🥔 2.0 एकड़ आलू (झुलसा हॉटस्पॉट्स)' : '🥔 2.0-Acre Potato (Blight Hotspots)'}
            </button>

            <button
              type="button"
              onClick={() => handleLoadPreset('/wide_canopy_field.jpg', 'Tomato', 0.5, '2x2', '0.5-Acre Demonstration Plot')}
              className={cn(
                "rounded-xl px-3 py-1.5 text-xs font-bold transition-all border",
                acreage === 0.5
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-sm"
                  : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
              )}
            >
              {currentLang === 'mr' ? '🌾 ०.५ एकर अर्धा प्लॉट (२x२ मॅट्रिक्स)' : currentLang === 'hi' ? '🌾 0.5 एकड़ आधा प्लॉट (2x2 मैट्रिक्स)' : '🌾 0.5-Acre Half-Plot (2x2 Matrix)'}
            </button>
          </div>

          {/* Extension Officer Surveillance Tag */}
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-secondary/50 border border-border/40 text-[10px] text-muted-foreground">
            <Building2 className="h-3.5 w-3.5 text-primary" />
            <span>{currentLang === 'mr' ? 'तालुका: ' : currentLang === 'hi' ? 'तालुका: ' : 'Taluka: '}<strong className="text-foreground">Junnar, Pune</strong> • {currentLang === 'mr' ? 'राज्य सर्व्हेक्षण सक्रिय' : currentLang === 'hi' ? 'राज्य निगरानी सक्रिय' : 'State Surveillance Active'}</span>
          </div>
        </div>
      </div>

      {/* 4 Crucial Phenological Crop Stages for Early Detection (Justifying 'Early Detection') */}
      <div className="rounded-3xl border border-border/80 bg-card/70 p-4 sm:p-5 shadow-xl backdrop-blur-md space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-emerald-400" />
            <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
              {currentLang === 'mr' ? '📅 रोगाच्या सुरुवातीच्या निदानासाठी ४ अत्यंत महत्त्वाचे पीक टप्पे' : currentLang === 'hi' ? '📅 रोग के शुरुआती निदान हेतु 4 अत्यंत महत्वपूर्ण फसल चरण' : '📅 4 Crucial Phenological Stages for Early Disease Detection'}
            </h3>
          </div>
          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            {currentLang === 'mr' ? 'पाने सुकण्यापूर्वी ९०% उत्पादन संरक्षण' : currentLang === 'hi' ? 'पत्तियां सूखने से पहले 90% उपज सुरक्षा' : 'Saves 90% Yield Before Terminal Necrosis'}
          </span>
        </div>

        {/* 4 Interactive Stage Cards */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {PHENOLOGICAL_STAGES.map((st) => {
            const isSelected = selectedStage === st.id
            const Icon = st.icon

            return (
              <div
                key={st.id}
                onClick={() => setSelectedStage(st.id as CropStage)}
                className={cn(
                  "p-3 rounded-2xl border transition-all cursor-pointer select-none space-y-1.5 flex flex-col justify-between",
                  isSelected
                    ? "bg-primary/15 border-primary ring-2 ring-primary/40 shadow-md scale-[1.01]"
                    : "bg-secondary/30 border-border/60 hover:bg-secondary/60 text-muted-foreground"
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Icon className={cn("h-4 w-4", isSelected ? "text-primary" : "text-muted-foreground")} />
                      <span className="font-display text-xs font-black text-foreground truncate">{st.title.split(':')[1] || st.title}</span>
                    </div>
                  </div>
                  <div className="mt-1">
                    <span className="text-[10px] font-bold text-emerald-400 block">{st.days}</span>
                    <p className="text-[10px] text-foreground font-semibold mt-1 leading-tight line-clamp-2">
                      🎯 {st.target}
                    </p>
                  </div>
                </div>

                <div className="pt-1.5 border-t border-border/40 text-[9px] text-muted-foreground leading-tight">
                  <span className="text-primary font-bold">{currentLang === 'mr' ? 'निदान महत्त्व:' : currentLang === 'hi' ? 'निदान महत्व:' : 'Early Rationale:'}</span> {st.earlyRationale}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Control / Configuration Bar */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {/* Left: Input Parameters Card */}
        <div className="rounded-3xl border border-border/80 bg-card/60 p-5 shadow-xl backdrop-blur-md space-y-4 lg:col-span-1">
          <div className="flex items-center gap-2 border-b border-border/50 pb-3">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            <h4 className="font-display text-sm font-bold text-foreground">{currentLang === 'mr' ? 'शेताचे तपशील' : currentLang === 'hi' ? 'खेत के विवरण' : 'Field Parameters'}</h4>
          </div>

          {/* Plot Name */}
          <div>
            <label className="text-[11px] font-semibold text-muted-foreground">{currentLang === 'mr' ? 'प्लॉटचे नाव / शेताचा भाग' : currentLang === 'hi' ? 'प्लॉट का नाम / खेत का भाग' : 'Plot Name / Farm Sector'}</label>
            <input
              type="text"
              value={plotName}
              onChange={(e) => setPlotName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-secondary/60 px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
              placeholder="e.g. Ramesh North Tomato Plot"
            />
          </div>

          {/* Crop Type */}
          <div>
            <label className="text-[11px] font-semibold text-muted-foreground">{currentLang === 'mr' ? 'मुख्य पीक' : currentLang === 'hi' ? 'मुख्य फसल' : 'Primary Crop'}</label>
            <select
              value={selectedCrop}
              onChange={(e) => {
                setSelectedCrop(e.target.value)
                setTimeout(() => runAnalysisWithFile(undefined, e.target.value, acreage, gridType, plotName), 50)
              }}
              className="mt-1 w-full rounded-xl border border-border bg-secondary/60 px-3 py-2 text-xs font-semibold text-foreground focus:border-primary focus:outline-none"
            >
              <option value="Tomato">🍅 Tomato (टोमॅटो / टमाटर)</option>
              <option value="Potato">🥔 Potato (बटाटा / आलू)</option>
              <option value="Rice">🌾 Rice (भात / धान)</option>
              <option value="Chilli">🌶️ Chilli (मिरची / मिर्च)</option>
              <option value="Cotton">🌿 Cotton (कापूस / कपास)</option>
            </select>
          </div>

          {/* Acreage Size Slider */}
          <div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-muted-foreground">{currentLang === 'mr' ? 'शेताचे क्षेत्र (एकर)' : currentLang === 'hi' ? 'खेत का रकबा (एकड़)' : 'Field Area (Acres)'}</span>
              <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                {acreage} Acre {acreage === 0.5 ? '(Half Acre)' : ''}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {[0.5, 1.0, 2.0, 5.0].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    const newGrid = val >= 1.5 ? '3x3' : '2x2'
                    setAcreage(val)
                    setGridType(newGrid)
                    setTimeout(() => runAnalysisWithFile(undefined, selectedCrop, val, newGrid, plotName), 50)
                  }}
                  className={cn(
                    'rounded-xl py-1.5 text-xs font-bold transition-all border',
                    acreage === val
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'border-border bg-secondary/40 text-muted-foreground hover:bg-secondary'
                  )}
                >
                  {val} Ac
                </button>
              ))}
            </div>
          </div>

          {/* Spatial Grid Resolution */}
          <div>
            <label className="text-[11px] font-semibold text-muted-foreground">{currentLang === 'mr' ? 'भौगोलिक मॅट्रिक्स विभाजन' : currentLang === 'hi' ? 'स्थानिक मैट्रिक्स विभाजन' : 'Spatial Matrix Partition'}</label>
            <div className="mt-1 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setGridType('2x2')
                  setTimeout(() => runAnalysisWithFile(undefined, selectedCrop, acreage, '2x2', plotName), 50)
                }}
                className={cn(
                  'flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition-all',
                  gridType === '2x2'
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-secondary/40 text-muted-foreground hover:bg-secondary'
                )}
              >
                <span>{currentLang === 'mr' ? '२x२ (४ झोन)' : currentLang === 'hi' ? '2x2 (4 ज़ोन)' : '2x2 (4 Zones)'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setGridType('3x3')
                  setTimeout(() => runAnalysisWithFile(undefined, selectedCrop, acreage, '3x3', plotName), 50)
                }}
                className={cn(
                  'flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition-all',
                  gridType === '3x3'
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-secondary/40 text-muted-foreground hover:bg-secondary'
                )}
              >
                <span>{currentLang === 'mr' ? '३x३ (९ झोन)' : currentLang === 'hi' ? '3x3 (9 ज़ोन)' : '3x3 (9 Zones)'}</span>
              </button>
            </div>
          </div>

          {/* Upload / Re-scan button */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageSelect}
          />

          {/* Attached Image Preview Thumbnail */}
          {imagePreview && (
            <div className="relative rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-2.5 overflow-hidden">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide flex items-center gap-1">
                  <ImageIcon className="h-3.5 w-3.5" />
                  {currentLang === 'mr' ? 'कॅनॉपी फोटो जोडला आहे' : currentLang === 'hi' ? 'कैनोपी फोटो संलग्न है' : 'Canopy Image Attached'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedImage(null)
                    setImagePreview(null)
                  }}
                  className="rounded-full p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="relative h-28 w-full rounded-xl overflow-hidden border border-border/60">
                <img src={imagePreview} alt="Canopy preview" className="h-full w-full object-cover" />
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-emerald-950/60 backdrop-blur-xs flex flex-col items-center justify-center gap-1">
                    <Loader2 className="h-5 w-5 animate-spin text-emerald-400" />
                    <span className="text-[10px] font-bold text-emerald-300">Computing Multi-Spectral...</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-400">
              ⚠️ {errorMsg}
            </div>
          )}

          <div className="pt-2 space-y-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 rounded-2xl border border-primary/50 bg-primary/10 px-4 py-2.5 text-xs font-bold text-primary hover:bg-primary/20 transition-all shadow-sm"
            >
              <Upload className="h-4 w-4" />
              <span>{imagePreview ? (currentLang === 'mr' ? 'ड्रोन / शेताचा फोटो बदला' : currentLang === 'hi' ? 'ड्रोन / खेत का फोटो बदलें' : 'Change Drone / Field Photo') : (currentLang === 'mr' ? 'ड्रोन किंवा शेताचा फोटो अपलोड करा' : currentLang === 'hi' ? 'ड्रोन या खेत का फोटो अपलोड करें' : 'Upload Wide Canopy / Drone Shot')}</span>
            </button>

            <button
              type="button"
              disabled={isAnalyzing}
              onClick={() => runAnalysisWithFile()}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 transition-transform active:scale-95 disabled:opacity-50 shadow-lg"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Computing Macro Spatial Matrix...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4" />
                  <span>{currentLang === 'mr' ? `पुन्हा स्कॅन करा (${acreage} एकर)` : currentLang === 'hi' ? `पुनः स्कैन करें (${acreage} एकड़)` : `Re-Scan ${acreage}-Acre Health`}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Heatmap & Spatial Assessment Dashboard */}
        <div className="rounded-3xl border border-border/80 bg-card/60 p-5 shadow-xl backdrop-blur-md lg:col-span-3 space-y-5">
          {/* Top Macro Status Summary & Scan Status Banner */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-border/40">
            <div className="flex flex-wrap items-center gap-2">
              {isAnalyzing ? (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold animate-pulse">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-400" />
                  <span>⏳ Scanning Field Canopy... Multi-Spectral Index Active</span>
                </div>
              ) : scanResult ? (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{currentLang === 'mr' ? `✅ स्कॅन पूर्ण • सर्व ${scanResult.zones.length} झोन तपासले गेले` : currentLang === 'hi' ? `✅ स्कैन पूर्ण • सभी ${scanResult.zones.length} ज़ोन का मूल्यांकन हुआ` : `✅ Scan Completed • All ${scanResult.zones.length} Zones Evaluated`}</span>
                </div>
              ) : null}

              {/* Weather Bayesian Prior Badge */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[11px] font-bold">
                <ThermometerSun className="h-3.5 w-3.5" />
                <span>{currentLang === 'mr' ? '२५.५°C • ८६% आर्द्रता (बायेशियन अंदाज सक्रिय)' : currentLang === 'hi' ? '25.5°C • 86% आर्द्रता (बायेसियन अनुमान सक्रिय)' : '25.5°C • 86% RH (Bayesian Prior Active)'}</span>
              </div>
            </div>

            {/* Spectral Layer View Switcher */}
            <div className="flex items-center gap-1 bg-secondary/60 p-1 rounded-xl border border-border/50">
              <span className="text-[10px] font-bold text-muted-foreground px-1.5">{currentLang === 'mr' ? 'थर:' : currentLang === 'hi' ? 'लेयर:' : 'Layer:'}</span>
              <button
                type="button"
                onClick={() => setSpectralMode('rgb')}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-bold rounded-lg transition-all",
                  spectralMode === 'rgb' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                🌿 RGB
              </button>
              <button
                type="button"
                onClick={() => setSpectralMode('exg')}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-bold rounded-lg transition-all",
                  spectralMode === 'exg' ? "bg-emerald-600 text-white" : "text-muted-foreground hover:text-foreground"
                )}
              >
                📊 ExG Vigour
              </button>
              <button
                type="button"
                onClick={() => setSpectralMode('thermal')}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-bold rounded-lg transition-all",
                  spectralMode === 'thermal' ? "bg-rose-600 text-white" : "text-muted-foreground hover:text-foreground"
                )}
              >
                🔥 Thermal Stress
              </button>
              <button
                type="button"
                onClick={() => setSpectralMode('ndvi')}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-bold rounded-lg transition-all",
                  spectralMode === 'ndvi' ? "bg-blue-600 text-white" : "text-muted-foreground hover:text-foreground"
                )}
              >
                💧 NDVI Index
              </button>
            </div>
          </div>

          {scanResult ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-border/60 bg-secondary/40 p-3.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  {currentLang === 'mr' ? 'एकूण आरोग्य स्कोर' : currentLang === 'hi' ? 'कुल स्वास्थ्य स्कोर' : 'Overall Health Score'}
                </span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span
                    className={cn(
                      'text-2xl font-black font-display',
                      scanResult.overall_health_score >= 80
                        ? 'text-emerald-400'
                        : scanResult.overall_health_score >= 60
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    )}
                  >
                    {scanResult.overall_health_score}%
                  </span>
                  <span className="text-[10px] font-semibold text-muted-foreground">
                    ({scanResult.field_status})
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  {currentLang === 'mr' ? '🟢 निरोगी क्षेत्र' : currentLang === 'hi' ? '🟢 स्वस्थ कैनोपी' : '🟢 Healthy Canopy'}
                </span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-2xl font-black font-display text-foreground">
                    {scanResult.summary.healthy_acreage} Ac
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    ({scanResult.summary.healthy_zones} Zones)
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-3.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
                  {currentLang === 'mr' ? '🔴 रोगाचे हॉटस्पॉट्स' : currentLang === 'hi' ? '🔴 रोग के हॉटस्पॉट्स' : '🔴 Outbreak Hotspots'}
                </span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-2xl font-black font-display text-rose-400">
                    {scanResult.summary.affected_acreage} Ac
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    ({scanResult.summary.hotspot_zones} Zones)
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-3.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  {currentLang === 'mr' ? '💰 कीटकनाशक बचत' : currentLang === 'hi' ? '💰 कीटनाशक बचत' : '💰 Chemical Saved'}
                </span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-2xl font-black font-display text-amber-400">
                    ₹{scanResult.precision_savings.money_saved_inr.toLocaleString()}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-400">
                    ({scanResult.precision_savings.chemical_reduction_pct}%)
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-20 flex items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          )}

          {/* Interactive Spatial Grid Heatmap */}
          {scanResult && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
              {/* Left 3 Cols: The 2D Interactive Acre Grid */}
              <div className="md:col-span-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-primary" />
                    <span className="font-display text-xs font-bold text-foreground">
                      {spectralMode === 'exg'
                        ? 'Excess Green Index (ExG) Canopy Vigour Layer'
                        : spectralMode === 'thermal'
                        ? 'Thermal Pathology & Necrosis Heatmap'
                        : spectralMode === 'ndvi'
                        ? 'Synthetic NDVI Vegetative Density Layer'
                        : currentLang === 'mr'
                        ? 'परस्परसंवादी शेत नकाशा (क्लिक करून झोन तपासा)'
                        : 'Interactive Field Plot Grid (Click Zone)'}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    North Orientation ⬆
                  </span>
                </div>

                {/* Spatial Grid Matrix Rendering */}
                <div
                  className={cn(
                    'grid gap-2.5 rounded-3xl border border-border/80 bg-secondary/40 p-3 shadow-inner',
                    scanResult.grid_type === '3x3' ? 'grid-cols-3' : 'grid-cols-2'
                  )}
                >
                  {scanResult.zones.map((zone) => {
                    const isSelected = selectedZone?.id === zone.id
                    const isHealthy = zone.status === 'healthy'
                    const isHotspot = zone.status === 'hotspot'

                    // Color palette according to spectral mode
                    let tileBg = isHealthy
                      ? 'bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-400 hover:bg-emerald-500/20'
                      : isHotspot
                      ? 'bg-rose-500/15 border-rose-500/40 hover:border-rose-400 hover:bg-rose-500/25 animate-pulse-glow'
                      : 'bg-amber-500/10 border-amber-500/30 hover:border-amber-400 hover:bg-amber-500/20'

                    if (spectralMode === 'thermal') {
                      tileBg = zone.necrosis_pct > 20
                        ? 'bg-red-600/30 border-red-500 text-red-300'
                        : zone.necrosis_pct > 10
                        ? 'bg-orange-500/25 border-orange-400 text-orange-200'
                        : 'bg-blue-600/15 border-blue-500/30 text-blue-300'
                    } else if (spectralMode === 'ndvi') {
                      tileBg = (zone.spectral?.ndvi_proxy_score || 70) > 80
                        ? 'bg-emerald-600/25 border-emerald-400'
                        : (zone.spectral?.ndvi_proxy_score || 70) > 60
                        ? 'bg-yellow-500/20 border-yellow-400'
                        : 'bg-amber-600/20 border-amber-500'
                    }

                    return (
                      <div
                        key={zone.id}
                        onClick={() => setSelectedZone(zone)}
                        className={cn(
                          'group relative flex flex-col justify-between min-h-[105px] sm:min-h-[120px] rounded-2xl border p-3 transition-all cursor-pointer select-none',
                          tileBg,
                          isSelected && 'ring-2 ring-primary ring-offset-2 ring-offset-background scale-[1.02]'
                        )}
                      >
                        {/* Zone Header */}
                        <div className="flex items-center justify-between">
                          <span className="font-display text-xs font-black text-foreground">
                            {zone.short_name}
                          </span>
                          <span
                            className={cn(
                              'rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide',
                              isHealthy
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : isHotspot
                                ? 'bg-rose-500/20 text-rose-400'
                                : 'bg-amber-500/20 text-amber-400'
                            )}
                          >
                            {spectralMode === 'ndvi'
                              ? `NDVI ${zone.spectral?.ndvi_proxy_score || 75}`
                              : spectralMode === 'thermal'
                              ? `${zone.necrosis_pct}% ${currentLang === 'mr' ? 'डाग' : currentLang === 'hi' ? 'धब्बा' : 'Lesion'}`
                              : zone.status === 'healthy'
                              ? (currentLang === 'mr' ? 'निरोगी' : currentLang === 'hi' ? 'स्वस्थ' : 'HEALTHY')
                              : zone.status === 'hotspot'
                              ? (currentLang === 'mr' ? 'हॉटस्पॉट' : currentLang === 'hi' ? 'हॉटस्पॉट' : 'HOTSPOT')
                              : (currentLang === 'mr' ? 'निरीक्षण' : currentLang === 'hi' ? 'निगरानी' : 'MONITOR')}
                          </span>
                        </div>

                        {/* Zone Metrics */}
                        <div className="my-1 space-y-0.5">
                          <p className="text-[11px] font-bold text-foreground truncate">
                            {zone.name.split('(')[1]?.replace(')', '') || zone.name}
                          </p>
                          <p className="text-[10px] text-muted-foreground truncate">
                            {spectralMode === 'exg'
                              ? `ExG: +${zone.spectral?.exg_vigour || 35}`
                              : zone.dominant_issue}
                          </p>
                        </div>

                        {/* Zone Footer */}
                        <div className="flex items-center justify-between text-[10px] pt-1 border-t border-border/30">
                          <span className="font-semibold text-muted-foreground">{zone.acreage} Ac</span>
                          <span
                            className={cn(
                              'font-bold',
                              isHealthy ? 'text-emerald-400' : isHotspot ? 'text-rose-400' : 'text-amber-400'
                            )}
                          >
                            {zone.health_score}% {currentLang === 'mr' ? 'आरोग्य' : currentLang === 'hi' ? 'स्वास्थ्य' : 'Health'}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Right 2 Cols: Selected Zone Deep-Dive & Action Card */}
              {selectedZone ? (
                <div className="md:col-span-2 rounded-3xl border border-primary/30 bg-primary/5 p-4 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between border-b border-border/50 pb-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                          {currentLang === 'mr' ? 'झोन सखोल विश्लेषण' : currentLang === 'hi' ? 'ज़ोन गहन विश्लेषण' : 'Sector Deep-Dive'}
                        </span>
                        <h4 className="font-display text-sm font-bold text-foreground">
                          {selectedZone.name}
                        </h4>
                      </div>
                      <span
                        className={cn(
                          'rounded-lg px-2 py-0.5 text-[10px] font-bold uppercase',
                          selectedZone.status === 'healthy'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : selectedZone.status === 'hotspot'
                            ? 'bg-rose-500/20 text-rose-400'
                            : 'bg-amber-500/20 text-amber-400'
                        )}
                      >
                        {selectedZone.status}
                      </span>
                    </div>

                    {/* Multi-Spectral Agronomic Breakdown */}
                    {selectedZone.spectral && (
                      <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center">
                        <div className="rounded-xl bg-secondary/60 p-1.5 border border-border/40">
                          <span className="text-[9px] text-muted-foreground uppercase font-bold block">VARI Index</span>
                          <span className="font-mono text-xs font-bold text-emerald-400">
                            {selectedZone.spectral.vari_index}
                          </span>
                        </div>
                        <div className="rounded-xl bg-secondary/60 p-1.5 border border-border/40">
                          <span className="text-[9px] text-muted-foreground uppercase font-bold block">GLI Chlorophyll</span>
                          <span className="font-mono text-xs font-bold text-cyan-400">
                            {selectedZone.spectral.gli_chlorophyll}
                          </span>
                        </div>
                        <div className="rounded-xl bg-secondary/60 p-1.5 border border-border/40">
                          <span className="text-[9px] text-muted-foreground uppercase font-bold block">NDVI Score</span>
                          <span className="font-mono text-xs font-bold text-amber-400">
                            {selectedZone.spectral.ndvi_proxy_score}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Integrated Pest Management (IPM) & Pre-Harvest Interval (PHI) Card */}
                    {selectedZone.ipm && (
                      <div className="mt-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-2.5 space-y-1 text-[11px]">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-emerald-400 uppercase text-[10px] flex items-center gap-1">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            IPM Safety: {selectedZone.ipm.tier}
                          </span>
                          <span className="font-mono text-[10px] font-bold text-amber-300 bg-amber-500/15 px-1.5 py-0.5 rounded-md border border-amber-500/20 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            PHI: {selectedZone.ipm.phi_days} Days
                          </span>
                        </div>
                        <p className="text-[10px] text-muted-foreground">
                          🌿 <strong>Bio-Control:</strong> {selectedZone.ipm.bio_control}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          🧪 <strong>CIBRC Target:</strong> {selectedZone.ipm.chemical_control}
                        </p>
                      </div>
                    )}

                    {/* Pathology Breakdown Progress Bars */}
                    <div className="mt-2.5 space-y-2 text-xs">
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-muted-foreground">{currentLang === 'mr' ? 'झोन आरोग्य निर्देशांक' : currentLang === 'hi' ? 'ज़ोन स्वास्थ्य सूचकांक' : 'Zone Health Index'}</span>
                          <span className="font-bold text-foreground">{selectedZone.health_score}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                          <div
                            className={cn(
                              'h-full rounded-full transition-all',
                              selectedZone.health_score >= 80
                                ? 'bg-emerald-500'
                                : selectedZone.health_score >= 50
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                            )}
                            style={{ width: `${selectedZone.health_score}%` }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div className="rounded-xl bg-secondary/50 p-2 text-center">
                          <span className="text-[10px] text-muted-foreground block">{currentLang === 'mr' ? 'क्लोरोसिस (पिवळे पडणे)' : currentLang === 'hi' ? 'क्लोरोसिस (पीलापन)' : 'Chlorosis (Yellowing)'}</span>
                          <span className="font-mono text-xs font-bold text-amber-400">
                            {selectedZone.chlorosis_pct}%
                          </span>
                        </div>
                        <div className="rounded-xl bg-secondary/50 p-2 text-center">
                          <span className="text-[10px] text-muted-foreground block">{currentLang === 'mr' ? 'नेक्रोसिस (काळे डाग)' : currentLang === 'hi' ? 'नेक्रोसिस (काले धब्बे)' : 'Necrosis (Lesions)'}</span>
                          <span className="font-mono text-xs font-bold text-rose-400">
                            {selectedZone.necrosis_pct}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Prescribed Precision Action */}
                    <div className="mt-3 rounded-2xl border border-border/60 bg-secondary/60 p-3">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">
                        💡 {currentLang === 'mr' ? 'अचूक उपाययोजना' : currentLang === 'hi' ? 'सटीक उपाययोजना' : 'Targeted Prescription'}
                      </p>
                      <p className="text-xs text-foreground leading-relaxed">
                        {currentLang === 'mr'
                        ? (selectedZone.status === 'hotspot'
                            ? `गंभीर हॉटस्पॉट! या भागात CIBRC मान्यताप्राप्त मॅन्कोझेब ७५% WP (२.५ ग्रॅम/लिटर) किंवा कॉपर बुरशीनाशकाची लक्ष्यित फवारणी करा.`
                            : selectedZone.status === 'vulnerable'
                            ? `सुरुवातीची लक्षणे: ०.५% कडुनिंब अर्क किंवा ट्रायकोडर्मा जैविक फवारणी करा आणि पाण्याचा निचरा सुधारा.`
                            : `हा झोन पूर्णपणे निरोगी आहे. कोणतीही रासायनिक फवारणी करू नका. शून्य औषध खर्च.`)
                        : currentLang === 'hi'
                        ? (selectedZone.status === 'hotspot'
                            ? `गंभीर हॉटस्पॉट! इस क्षेत्र में CIBRC पंजीकृत मैंकोजेब 75% WP (2.5 ग्राम/लीटर) का लक्षित छिड़काव करें।`
                            : selectedZone.status === 'vulnerable'
                            ? `शुरुआती लक्षण: 0.5% नीम का तेल या ट्राइकोडर्मा जैविक स्प्रे करें और जल निकासी ठीक करें।`
                            : `यह ज़ोन पूरी तरह स्वस्थ है। किसी रासायनिक छिड़काव की आवश्यकता नहीं है। शून्य लागत।`)
                        : selectedZone.recommended_action}
                      </p>
                    </div>
                  </div>

                  {/* VRA Chemical Lock notice */}
                  <div className="flex items-center gap-2 rounded-xl bg-secondary/40 p-2 text-[10px] text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span>
                      {selectedZone.status === 'healthy'
                        ? (currentLang === 'mr' ? '🛡️ रासायनिक फवारणी बंदी: या भागात शून्य खर्च.' : currentLang === 'hi' ? '🛡️ रासायनिक छिड़काव रोक: इस भाग में शून्य लागत।' : '🛡️ Chemical Lock Enforced: Zero spray cost in this quadrant.')
                        : (currentLang === 'mr' ? '🎯 VRA सक्षम: लक्ष्यित स्पॉट फवारणीमुळे संपूर्ण शेतात रोग पसरत नाही.' : currentLang === 'hi' ? '🎯 VRA सक्षम: लक्षित स्पॉट छिड़काव पूरे खेत में संक्रमण रोकता है।' : '🎯 VRA Enabled: Targeted spot-spraying prevents whole-field contamination.')}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          )}

          {/* Bottom Executive Summary Card (Variable-Rate Savings ROI) */}
          {scanResult && (
            <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/20 via-card to-secondary/30 p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-4 w-4 text-emerald-400" />
                <h5 className="font-display text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {currentLang === 'mr'
                    ? 'अचूक फवारणी व आर्थिक बचत विश्लेषण'
                    : currentLang === 'hi'
                    ? '2-एकड़ वेरिएबल-रेट सटीक छिड़काव एवं बचत विश्लेषण'
                    : '2.0-Acre Variable-Rate Application (VRA) Economic Impact'}
                </h5>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-2xl border border-border/50 bg-secondary/40 p-3">
                  <p className="text-[10px] text-muted-foreground uppercase font-bold">
                    {currentLang === 'mr' ? 'पारंपरिक संपूर्ण शेतात फवारणी' : currentLang === 'hi' ? 'पारंपरिक पूरे खेत में छिड़काव' : 'Blanket Spray (Conventional)'}
                  </p>
                  <p className="text-base font-black text-rose-400 line-through mt-0.5">
                    ₹{scanResult.precision_savings.blanket_spray_cost_inr.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{currentLang === 'mr' ? 'गरज नसतानाही संपूर्ण २.० एकरावर फवारणी' : currentLang === 'hi' ? 'बिना आवश्यकता पूरे 2.0 एकड़ पर छिड़काव' : 'Sprays full 2.0 Acres regardless of need'}</p>
                </div>

                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                  <p className="text-[10px] text-emerald-400 uppercase font-bold">
                    {currentLang === 'mr' ? 'क्रॉपगार्ड अचूक स्पॉट फवारणी' : currentLang === 'hi' ? 'क्रॉपगार्ड सटीक स्पॉट छिड़काव' : 'CropGuard Targeted Spot-Spray'}
                  </p>
                  <p className="text-base font-black text-emerald-400 mt-0.5">
                    ₹{scanResult.precision_savings.targeted_spray_cost_inr.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {currentLang === 'mr' ? `फक्त ${scanResult.summary.affected_acreage} एकर बाधित भागात फवारणी` : currentLang === 'hi' ? `केवल ${scanResult.summary.affected_acreage} एकड़ प्रभावित क्षेत्र में छिड़काव` : `Sprays only ${scanResult.summary.affected_acreage} Ac hotspot sector`}
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3">
                  <p className="text-[10px] text-amber-400 uppercase font-bold">
                    {currentLang === 'mr' ? 'शेतकऱ्याचा निव्वळ आर्थिक फायदा' : currentLang === 'hi' ? 'किसान का कुल शुद्ध लाभ' : 'Total Smallholder Net Benefit'}
                  </p>
                  <p className="text-base font-black text-amber-400 mt-0.5">
                    ₹{scanResult.precision_savings.money_saved_inr.toLocaleString()} {currentLang === 'mr' ? 'बचत' : currentLang === 'hi' ? 'बचत' : 'Saved'}
                  </p>
                  <p className="text-[10px] font-bold text-emerald-400">
                    +{scanResult.precision_savings.water_saved_liters} {currentLang === 'mr' ? 'लिटर पाण्याची बचत' : currentLang === 'hi' ? 'लीटर पानी की बचत' : 'Liters Water Conserved'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Cloud Field History Slide-Over Modal / Drawer */}
      {isHistoryDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-border glass p-6 shadow-2xl flex flex-col space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                  <History className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {currentLang === 'mr'
                      ? 'क्लाउड शेत स्कॅन इतिहास'
                      : currentLang === 'hi'
                      ? 'क्लाउड खेत स्कैन इतिहास'
                      : 'Saved Cloud Field Scans'}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {pastScans.length} historical field orthomosaic records in your farm account
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsHistoryDrawerOpen(false)}
                className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* List of Past Scans */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {isLoadingHistory ? (
                <div className="flex h-48 flex-col items-center justify-center gap-2 text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  <p className="text-xs">Loading saved field records...</p>
                </div>
              ) : pastScans.length === 0 ? (
                <div className="flex h-48 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border p-6 text-center">
                  <Layers className="h-8 w-8 text-muted-foreground" />
                  <p className="text-sm font-bold text-foreground">No Saved Field Scans Yet</p>
                  <p className="text-xs text-muted-foreground max-w-xs">
                    Run an acre scan using presets or photos to automatically store spatial quadrants and VRA savings in cloud history.
                  </p>
                </div>
              ) : (
                pastScans.map((scan) => (
                  <div
                    key={scan.id}
                    onClick={() => handleRestorePastScan(scan)}
                    className="group flex cursor-pointer items-center justify-between rounded-2xl border border-border/80 bg-secondary/30 p-4 transition-all hover:border-emerald-500/50 hover:bg-secondary/70 hover:shadow-md"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-foreground group-hover:text-emerald-400 transition-colors">
                          {scan.plot_name}
                        </span>
                        <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                          {scan.crop} · {scan.total_acreage} Ac
                        </span>
                      </div>

                      <p className="text-xs text-muted-foreground">
                        Health: <strong className="text-foreground">{scan.overall_health_score}%</strong> · Hotspots:{' '}
                        <strong className="text-rose-400">{scan.hotspots_count}</strong> · Savings:{' '}
                        <strong className="text-amber-400">
                          ₹{scan.money_saved_inr ? scan.money_saved_inr.toLocaleString() : 0}
                        </strong>
                      </p>

                      <p className="text-[10px] text-muted-foreground flex items-center gap-1 pt-0.5">
                        <Calendar className="h-3 w-3" />
                        {new Date(scan.created_at).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-emerald-400 group-hover:translate-x-1 transition-transform">
                        Load Scan →
                      </span>

                      <button
                        type="button"
                        onClick={(e) => handleDeletePastScan(scan.id, e)}
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                        title="Delete from cloud"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-border/40 pt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setIsHistoryDrawerOpen(false)}
                className="rounded-xl bg-secondary px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary/80"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
