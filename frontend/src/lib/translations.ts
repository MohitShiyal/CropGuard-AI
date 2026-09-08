export type Language = 'en' | 'hi' | 'mr'

export interface TranslationDictionary {
  [key: string]: {
    en: string
    hi: string
    mr: string
  }
}

export const CROP_NAMES: Record<string, { en: string; hi: string; mr: string }> = {
  tomato: { en: 'Tomato', hi: 'टमाटर', mr: 'टोमॅटो' },
  potato: { en: 'Potato', hi: 'आलू', mr: 'बटाटा' },
  rice: { en: 'Rice', hi: 'चावल / धान', mr: 'भात (तांदूळ)' },
  wheat: { en: 'Wheat', hi: 'गेहूं', mr: 'गहू' },
}

export const DISEASE_NAMES: Record<string, { en: string; hi: string; mr: string }> = {
  // Tomato
  'early blight': { en: 'Early Blight', hi: 'अगेती झुलसा (अर्ली ब्लाइट)', mr: 'करपा रोग (अर्ली ब्लाइट)' },
  'late blight': { en: 'Late Blight', hi: 'पछेती झुलसा (लेट ब्लाइट)', mr: 'उशिरा येणारा करपा (लेट ब्लाइट)' },
  'bacterial spot': { en: 'Bacterial Spot', hi: 'जीवाणु धब्बा रोग', mr: 'जिवाणू डाग रोग' },
  'leaf mold': { en: 'Leaf Mold', hi: 'पत्ती फफूंद (लीफ मोल्ड)', mr: 'पानांवरील बुरशी' },
  'mosaic virus': { en: 'Mosaic Virus', hi: 'मोज़ेक वायरस (विषाणु)', mr: 'मोझॅक व्हायरस' },
  'septoria leaf spot': { en: 'Septoria Leaf Spot', hi: 'सेप्टोरिया पत्ती धब्बा', mr: 'सेप्टोरिया पानांचे डाग' },
  'target spot': { en: 'Target Spot', hi: 'टारगेट स्पॉट रोग', mr: 'टारगेट स्पॉट रोग' },
  'two-spotted spider mite': { en: 'Two-Spotted Spider Mite', hi: 'लाल मकड़ी (माइट)', mr: 'लाल कोळी कीड' },
  'yellow leaf curl virus': { en: 'Yellow Leaf Curl Virus', hi: 'पीली पत्ती मरोड़ विषाणु', mr: 'पिवळा पर्णगुच्छ रोग' },
  'healthy': { en: 'Healthy Crop (No Disease)', hi: 'स्वस्थ फसल (रोगमुक्त)', mr: 'निरोगी पीक (रोगमुक्त)' },

  // Rice
  'leaf blast': { en: 'Leaf Blast', hi: 'पत्ता झुलसा (ब्लास्ट)', mr: 'पानावरील करपा (ब्लास्ट)' },
  'brown spot': { en: 'Brown Spot', hi: 'भूरा धब्बा रोग', mr: 'तपकिरी डाग रोग' },
  'hispa': { en: 'Hispa Beetle', hi: 'हिसपा कीट', mr: 'हिस्पा कीटक' },
}

export const ACTION_TRANSLATIONS: Record<string, { hi: string; mr: string }> = {
  // Prevention & Cultural Actions
  'leave more space': {
    hi: 'हवा के संचार के लिए पौधों के बीच पर्याप्त दूरी (60 सेमी) रखें।',
    mr: 'हवा खेळती राहण्यासाठी रोपांमध्ये पुरेसे अंतर (६० सेंमी) ठेवा.',
  },
  'add mulch': {
    hi: 'मिट्टी को पत्तों पर उछलने से रोकने के लिए पुआल या प्लास्टिक की मल्चिंग करें।',
    mr: 'माती पानांवर उडू नये म्हणून गवताचे किंवा प्लास्टिकचे आच्छादन (मल्चिंग) करा.',
  },
  'rotate crops': {
    hi: 'अगले मौसम में फसल चक्र अपनाएं — उसी स्थान पर दोबारा टमाटर/आलू न लगाएं।',
    mr: 'पुढील हंगामात पिकांची फेरपालट करा — त्याच जागी पुन्हा टोमॅटो/बटाटा लावणे टाळा.',
  },
  'water at the soil level': {
    hi: 'पत्तियों के बजाय सिर्फ जड़ों में मिट्टी के स्तर पर पानी दें।',
    mr: 'पानांवर न टाकता फक्त मुळांशी जमिनीवर पाणी द्या.',
  },
  'water at the base': {
    hi: 'पत्तियों पर पानी डालने से बचें, केवल पौधे की जड़ में पानी दें।',
    mr: 'पानांवर पाणी टाकणे टाळा, फक्त झाडाच्या बुंध्याशी पाणी द्या.',
  },
  'avoid working in the field when plants are wet': {
    hi: 'पौधे गीले होने पर खेत में काम करने से बचें ताकि फंगस न फैले।',
    mr: 'झाडे ओली असताना शेतात काम करणे टाळा जेणेकरून बुरशी पसरणार नाही.',
  },
  'spray early in the morning': {
    hi: 'तेज धूप होने से पहले सुबह जल्दी या शाम को छिड़काव करें।',
    mr: 'उन्हाची तीव्रता वाढण्यापूर्वी सकाळी लवकर किंवा संध्याकाळी फवारणी करा.',
  },
  'clean tools': {
    hi: 'रोगग्रस्त पौधों पर काम करने के बाद औजारों को अच्छी तरह साफ करें।',
    mr: 'रोगट झाडांवर काम केल्यानंतर अवजारे निर्जंतुक करा.',
  },
  'prune lower leaves': {
    hi: 'निचली पत्तियों की छंटाई करें ताकि वे गीली मिट्टी को न छुएं।',
    mr: 'खालच्या पानांची छाटणी करा जेणेकरून ती ओल्या मातीला टेकणार नाहीत.',
  },
  'stake vines': {
    hi: 'बेलों को बांस या डंडों का सहारा दें ताकि पत्तियां जमीन से ऊपर रहें।',
    mr: 'पाने जमिनीला टेकू नयेत म्हणून वेलींना बांबूचा आधार द्या.',
  },
  'maintain 2': {
    hi: 'ब्लास्ट रोग रोकने के लिए धान के खेत में 2-3 सेमी पानी बनाए रखें।',
    mr: 'ब्लास्ट रोगाचा प्रादुर्भाव रोखण्यासाठी भातशेतात २-३ सेंमी पाणी टिकवून ठेवा.',
  },
  'avoid excessive urea': {
    hi: 'अधिक यूरिया (नाइट्रोजन) के छिड़काव से बचें।',
    mr: 'जादा युरिया (नायट्रोजन) खताचा वापर टाळा.',
  },
  'burn or deeply bury': {
    hi: 'फसल कटाई के बाद रोगग्रस्त अवशेषों को जलाएं या जमीन में गहरा दबाएं।',
    mr: 'कापणीनंतर रोगट अवशेष जाळून टाका किंवा जमिनीत गाडून टाका.',
  },
  'burn infected crop residue': {
    hi: 'कटाई के बाद संक्रमित पत्तों और डंठलों को खेत से दूर नष्ट करें।',
    mr: 'कापणीनंतर बाधित पाने आणि काड्या शेताबाहेर नष्ट करा.',
  },
  'treat seeds with': {
    hi: 'बुवाई से पहले बीजों को अनुशंसित कवकनाशी (2 ग्राम/किग्रा) से उपचारित करें।',
    mr: 'पेरणीपूर्वी बियाणांवर शिफारस केलेल्या बुरशीनाशकाची बीजप्रक्रिया करा.',
  },
  'keep field bunds free': {
    hi: 'खेत की मेड़ों को खरपतवार और कीटों से मुक्त रखें।',
    mr: 'शेताचे बांध तणमुक्त आणि स्वच्छ ठेवा.',
  },
  'continue regular weekly scouting': {
    hi: 'शुरुआती पहचान के लिए नियमित साप्ताहिक निरीक्षण जारी रखें।',
    mr: 'रोगाच्या सुरुवातीच्या ओळखीसाठी आठवड्यातून नियमित पीक पाहणी करा.',
  },
  'maintain balanced npk': {
    hi: 'संतुलित एनपीके (NPK) खाद और सूक्ष्म पोषक तत्वों का उपयोग करें।',
    mr: 'संतुलित एनपीके (NPK) खते आणि सूक्ष्मअन्नद्रव्यांचा वापर करा.',
  },
  'ensure proper irrigation': {
    hi: 'मौसम के अनुसार उचित समय पर सिंचाई का प्रबंधन करें।',
    mr: 'हवामानानुसार योग्य पाणी व्यवस्थापन करा.',
  },
  'use certified blight-free': {
    hi: 'अगले मौसम में प्रमाणित रोगमुक्त बीज का ही उपयोग करें।',
    mr: 'पुढील हंगामात प्रमाणित रोगमुक्त बियाणांचाच वापर करा.',
  },
  'plant in well-drained': {
    hi: 'जल निकासी वाली उठी हुई क्यारियों (बेड्स) पर रोपाई करें।',
    mr: 'पाण्याचा चांगला निचरा होणाऱ्या गादीवाफ्यांवर लागवड करा.',
  },

  // Tomato Mosaic Virus
  'uproot and burn': {
    hi: 'संक्रमित पौधों को उखाड़कर जला दें ताकि वायरस पूरे खेत में न फैले।',
    mr: 'व्हायरस इतर पिकांवर पसरू नये म्हणून बाधित झाडे उपटून नष्ट करा.',
  },
  'disinfect pruners': {
    hi: 'औजारों को साबुन या 10% दूध के घोल से साफ करें।',
    mr: 'कात्री आणि अवजारे साबणाने किंवा निर्जंतुक द्रावणाने स्वच्छ करा.',
  },
  'control sucking pests': {
    hi: 'रस चूसने वाले कीटों के नियंत्रण के लिए इमिडाक्लोप्रिड का छिड़काव करें।',
    mr: 'रस शोषण करणाऱ्या किडींच्या नियंत्रणासाठी इमिडाक्लोप्रिडची फवारणी करा.',
  },

  // Early Blight
  'remove and burn the spotted lower leaves': {
    hi: 'धब्बेदार निचली पत्तियों को तोड़कर खेत से दूर नष्ट करें।',
    mr: 'खालची डाग पडलेली पाने तोडून शेताबाहेर नष्ट करा.',
  },
  'spray a copper-based fungicide': {
    hi: 'शाम के समय कॉपर युक्त फफूंदनाशक या मैंकोजेब (2.5 ग्राम/लीटर) का छिड़काव करें।',
    mr: 'संध्याकाळी तांबायुक्त बुरशीनाशक किंवा मॅन्कोझेब (२.५ ग्रॅम/लिटर) फवारा.',
  },
  'apply systemic curative fungicide': {
    hi: 'अज़ोक्सीस्ट्रोबिन (1 मिली/लीटर) या डाइफेनोकोनाज़ोल का छिड़काव करें।',
    mr: 'अझॉक्सीस्ट्रॉबिन (१ मिली/लिटर) किंवा डायफेनोकोनॅझोल बुरशीनाशक फवारा.',
  },
  'remove infected foliage': {
    hi: 'रोगग्रस्त पत्तियां हटाएं और पत्तों पर पानी डालने से बचें।',
    mr: 'बाधित पाने काढून टाका आणि पानांवर पाणी साचू देऊ नका.',
  },

  // Late Blight
  'spray metalaxyl': {
    hi: 'मेटालेक्सिल + मैंकोजेब (2.5 ग्राम/लीटर) का तुरंत छिड़काव करें।',
    mr: 'मेटॅलॅक्सिल + मॅन्कोझेब (२.५ ग्रॅम/लिटर) त्वरित फवारा.',
  },
  'isolate wet corners': {
    hi: 'खेत में पानी जमा न होने दें और जल निकासी में सुधार करें।',
    mr: 'शेतात पाणी साचू देऊ नका आणि निचऱ्याची व्यवस्था करा.',
  },

  // Rice Leaf Blast / Brown Spot
  'spray tricyclazole': {
    hi: 'ट्राइसाइक्लाज़ोल 75% WP (0.6 ग्राम/लीटर) का छिड़काव करें।',
    mr: 'ट्रायसायक्लॅझोल ७५% WP (०.६ ग्रॅम/लिटर) फवारा.',
  },
  'apply tebuconazole': {
    hi: 'टेबुकोनाज़ोल 25.9% EC (1 मिली/लीटर) या हेक्साकोनाज़ोल का छिड़काव करें।',
    mr: 'टेबुकोनॅझोल २५.९% EC (१ मिली/लिटर) किंवा हेक्झाकोनॅझोल फवारा.',
  },
  'maintain standing water': {
    hi: 'ब्लास्ट फफूंद के बीजाणुओं को रोकने के लिए खेत में 2-3 सेमी पानी बनाए रखें।',
    mr: 'ब्लास्ट बुरशी वाढू नये म्हणून शेतात २-३ सेंमी पाणी टिकवून ठेवा.',
  },

  // Healthy
  'no treatment needed': {
    hi: 'किसी उपचार की आवश्यकता नहीं है — आपकी फसल पूरी तरह स्वस्थ है।',
    mr: 'कोणत्याही उपचारांची गरज नाही — आपले पीक पूर्णपणे निरोगी आहे.',
  },
  'crop is healthy and thriving': {
    hi: 'फसल स्वस्थ है। नियमित संतुलित पोषण और सिंचाई जारी रखें।',
    mr: 'पीक निरोगी आहे. नियमित खते आणि पाणी व्यवस्थापन चालू ठेवा.',
  },
}

export const TRANSLATIONS: TranslationDictionary = {
  // Crop Impact & Action Module
  cropImpactActionTitle: {
    en: 'Crop Impact & Action',
    hi: 'फसल प्रभाव और कार्ययोजना',
    mr: 'पीक परिणाम आणि कृती आराखडा',
  },
  diagnoseUnderstandAct: {
    en: 'Diagnose → Understand → Act',
    hi: 'निदान → समझें → कार्य करें',
    mr: 'निदान → समजून घ्या → कृती करा',
  },
  whyThisMatters: {
    en: 'Why This Matters',
    hi: 'यह समझना क्यों जरूरी है?',
    mr: 'हे समजणे का महत्त्वाचे आहे?',
  },
  currentCondition: {
    en: 'Current Condition',
    hi: 'वर्तमान स्थिति',
    mr: 'सध्याची स्थिती',
  },
  possibleImpact: {
    en: 'Possible Impact If Unmanaged',
    hi: 'यदि ध्यान न दिया तो संभावित प्रभाव',
    mr: 'दुर्लक्ष केल्यास संभाव्य परिणाम',
  },
  recommendedAction: {
    en: 'Recommended Action',
    hi: 'सुझाया गया उपचार',
    mr: 'शिफारस केलेली कृती',
  },
  whatCouldHappen: {
    en: 'What Could Happen If Unmanaged?',
    hi: 'यदि उपचार न किया जाए तो क्या हो सकता है?',
    mr: 'उपचार न केल्यास काय घडू शकते?',
  },
  severityGaugeLabel: {
    en: 'Foliar Damage Level',
    hi: 'पत्तियों के नुकसान का स्तर',
    mr: 'पानांच्या नुकसानीची पातळी',
  },
  riskTierLabel: {
    en: 'Risk Tier',
    hi: 'जोखिम श्रेणी',
    mr: 'धोक्याचा स्तर',
  },
  chemicalActionTab: {
    en: 'Chemical Action',
    hi: 'रासायनिक उपचार',
    mr: 'रासायनिक उपाय',
  },
  organicBioTab: {
    en: 'Organic Bio-Control',
    hi: 'जैविक उपचार',
    mr: 'जैविक उपाय',
  },
  preventionTab: {
    en: 'Prevention & Care',
    hi: 'बचाव एवं सावधानी',
    mr: 'प्रतिबंध व काळजी',
  },

  // Common & Branding
  appName: {
    en: 'CropGuard AI',
    hi: 'क्रॉपगार्ड AI',
    mr: 'क्रॉपगार्ड AI',
  },
  appTagline: {
    en: 'Your AI Crop Health Assistant',
    hi: 'आपका AI फसल स्वास्थ्य सहायक',
    mr: 'तुमचा AI पीक आरोग्य सहाय्यक',
  },
  liveShield: {
    en: 'Live Shield Active',
    hi: 'लाइव सुरक्षा सक्रिय',
    mr: 'थेट संरक्षण सक्रिय',
  },
  scanACropBtn: {
    en: 'Scan a crop',
    hi: 'फसल स्कैन करें',
    mr: 'पीक स्कॅन करा',
  },

  // Navigation Links
  navLiveDemo: {
    en: 'Live Demo',
    hi: 'लाइव डेमो',
    mr: 'थेट डेमो',
  },
  navFeatures: {
    en: 'Features',
    hi: 'विशेषताएं',
    mr: 'वैशिष्ट्ये',
  },
  navHowItWorks: {
    en: 'How it works',
    hi: 'यह कैसे काम करता है',
    mr: 'हे कसे कार्य करते',
  },
  navRiskGuide: {
    en: 'Risk Guide',
    hi: 'जोखिम गाइड',
    mr: 'धोका मार्गदर्शक',
  },

  // Web Hero Section
  landingHeroBadge: {
    en: 'AI crop disease & pest detection',
    hi: 'AI फसल रोग और कीट पहचान प्रणाली',
    mr: 'AI पीक रोग आणि कीड ओळख प्रणाली',
  },
  landingHeroTitle1: {
    en: 'Catch crop disease',
    hi: 'फसल की बीमारी पहचानें',
    mr: 'पिकाचा रोग ओळखा',
  },
  landingHeroTitle2: {
    en: 'before it spreads.',
    hi: 'फैलने से पहले।',
    mr: 'पसरण्यापूर्वी.',
  },
  landingHeroSub: {
    en: "Snap a photo of any leaf and CropGuard AI tells you what's wrong, how serious it is, and exactly what to do — in plain language, in seconds.",
    hi: 'किसी भी पत्ती की फोटो लें और क्रॉपगार्ड AI सेकंडों में बताएगा कि क्या बीमारी है, कितनी गंभीर है और क्या उपचार करना है।',
    mr: 'कोणत्याही पानाचा फोटो काढा आणि क्रॉपगार्ड AI सेकंदात सांगेल काय समस्या आहे, किती गंभीर आहे आणि काय उपाय करायचा.',
  },
  tryLiveScanner: {
    en: 'Try the live scanner',
    hi: 'लाइव स्कैनर आज़माएं',
    mr: 'थेट स्कॅनर वापरून पहा',
  },
  seeHowItWorks: {
    en: 'See how it works',
    hi: 'यह कैसे काम करता है',
    mr: 'हे कसे कार्य करते',
  },
  statDiseases: {
    en: '40+ diseases detected',
    hi: '40+ बीमारियों की पहचान',
    mr: '४०+ रोगांची ओळख',
  },
  statAccuracy: {
    en: '94% model accuracy',
    hi: '94% मॉडल सटीकता',
    mr: '९४% अचूकता',
  },
  statSpeed: {
    en: '3s to a result',
    hi: '3 सेकंड में परिणाम',
    mr: '३ सेकंदात निकाल',
  },
  treatmentReady: {
    en: 'Treatment ready',
    hi: 'उपचार तैयार',
    mr: 'उपाय तयार',
  },
  treatmentSteps: {
    en: '3 clear steps to act',
    hi: 'कार्रवाई के 3 स्पष्ट कदम',
    mr: 'कृतीसाठी ३ स्पष्ट पायऱ्या',
  },

  // Scanner Demo
  scannerBadge: {
    en: 'Live interactive demo & scanner',
    hi: 'लाइव इंटरएक्टिव डेमो और स्कैनर',
    mr: 'थेट संवादी डेमो आणि स्कॅनर',
  },
  scannerHeading: {
    en: 'Scan a leaf, right here',
    hi: 'यहां सीधे पत्ती की जांच करें',
    mr: 'इथेच थेट पानाचे विश्लेषण करा',
  },
  scannerSub: {
    en: 'Pick a sample crop or upload your own leaf photo to watch the AI diagnostics work in real time.',
    hi: 'नमूना चुनें या अपनी पत्ती की फोटो अपलोड करें और लाइव AI निदान देखें।',
    mr: 'नमुना निवडा किंवा तुमच्या पानाचा फोटो अपलोड करा आणि थेट AI विश्लेषण पहा.',
  },
  chooseSampleOrUpload: {
    en: 'Choose sample or upload:',
    hi: 'नमूना चुनें या फोटो अपलोड करें:',
    mr: 'नमुना निवडा किंवा फोटो अपलोड करा:',
  },
  uploadPhotoBtn: {
    en: 'Upload Photo',
    hi: 'फोटो अपलोड करें',
    mr: 'फोटो अपलोड करा',
  },
  selectCropType: {
    en: 'Select Crop Type',
    hi: 'फसल का प्रकार चुनें',
    mr: 'पिकाचा प्रकार निवडा',
  },
  readyWhenYouAre: {
    en: 'Ready when you are',
    hi: 'जांच के लिए तैयार',
    mr: 'विश्लेषणासाठी तयार',
  },
  readyDesc: {
    en: 'Press analyze to run AI disease detection & risk calculation.',
    hi: 'AI रोग पहचान और जोखिम गणना शुरू करने के लिए जांच बटन दबाएं।',
    mr: 'AI रोग निदान आणि धोका मोजणी सुरू करण्यासाठी विश्लेषण बटण दाबा.',
  },
  analyzeCropBtn: {
    en: 'Analyze Crop',
    hi: 'फसल की जांच करें',
    mr: 'पिकाचे विश्लेषण करा',
  },
  uploadMyLeafBtn: {
    en: 'Upload My Leaf',
    hi: 'अपनी पत्ती अपलोड करें',
    mr: 'माझे पान अपलोड करा',
  },
  analyzingCropMsg: {
    en: 'Analyzing your crop…',
    hi: 'आपकी फसल का विश्लेषण हो रहा है…',
    mr: 'तुमच्या पिकाचे विश्लेषण सुरू आहे…',
  },
  whatToDoNow: {
    en: 'What to do now (Treatment)',
    hi: 'अब क्या करें (उपचार)',
    mr: 'आता काय करावे (उपाय)',
  },
  organicBioControl: {
    en: 'Organic Bio-Control',
    hi: 'जैविक / प्राकृतिक उपचार',
    mr: 'सेंद्रिय / जैविक उपाय',
  },
  preventionProtocols: {
    en: 'Prevention & Long-term Care',
    hi: 'रोकथाम और दीर्घकालिक देखभाल',
    mr: 'प्रतिबंध आणि दीर्घकालीन काळजी',
  },
  scanAnotherBtn: {
    en: 'Scan another',
    hi: 'अन्य फसल जांचें',
    mr: 'दुसरे पीक तपासा',
  },
  uploadAnotherBtn: {
    en: 'Upload another photo',
    hi: 'अन्य फोटो अपलोड करें',
    mr: 'दुसरा फोटो अपलोड करा',
  },

  // Metric Labels
  cropLabel: {
    en: 'Crop',
    hi: 'फसल',
    mr: 'पीक',
  },
  aiConfidence: {
    en: 'AI confidence',
    hi: 'AI सटीकता',
    mr: 'AI अचूकता',
  },
  riskScore: {
    en: 'Risk score',
    hi: 'जोखिम स्कोर',
    mr: 'धोका स्कोर',
  },
  severityLabel: {
    en: 'Severity',
    hi: 'गंभीरता',
    mr: 'तीव्रता',
  },
  affectedAreaLabel: {
    en: 'Affected area',
    hi: 'प्रभावित क्षेत्र',
    mr: 'बाधित क्षेत्र',
  },
  affectedText: {
    en: 'affected',
    hi: 'प्रभावित',
    mr: 'बाधित',
  },

  // Samples
  sampleTomato: {
    en: 'Tomato leaf (Early Blight)',
    hi: 'टमाटर पत्ती (अगेती झुलसा)',
    mr: 'टोमॅटो पान (करपा रोग)',
  },
  sampleWheat: {
    en: 'Rice leaf (Brown Spot)',
    hi: 'चावल पत्ती (भूरा धब्बा)',
    mr: 'भात पान (तपकिरी डाग)',
  },
  sampleHealthy: {
    en: 'Healthy crop (Clean Leaf)',
    hi: 'स्वस्थ पत्ती (रोगमुक्त)',
    mr: 'निरोगी पान (रोगमुक्त)',
  },

  // Crops
  cropTomato: {
    en: 'Tomato',
    hi: 'टमाटर',
    mr: 'टोमॅटो',
  },
  cropPotato: {
    en: 'Potato',
    hi: 'आलू',
    mr: 'बटाटा',
  },
  cropRice: {
    en: 'Rice',
    hi: 'चावल / धान',
    mr: 'भात (तांदूळ)',
  },

  // Scanning Stages
  stage1: {
    en: 'Checking Image Quality',
    hi: 'इमेज गुणवत्ता की जांच',
    mr: 'फोटो गुणवत्तेची तपासणी',
  },
  stage2: {
    en: 'Identifying Crop Species',
    hi: 'फसल प्रजाति की पहचान',
    mr: 'पिकाच्या प्रजातीची ओळख',
  },
  stage3: {
    en: 'Detecting Pathogens & Disease',
    hi: 'रोग और कीटों की पहचान',
    mr: 'रोग आणि किडींची ओळख',
  },
  stage4: {
    en: 'Calculating Severity & Risk',
    hi: 'गंभीरता और जोखिम गणना',
    mr: 'तीव्रता आणि धोका मोजणी',
  },

  // Risk Levels
  riskLow: {
    en: 'Low Risk',
    hi: 'कम जोखिम (सुरक्षित)',
    mr: 'कमी धोका (सुरक्षित)',
  },
  riskModerate: {
    en: 'Moderate Risk',
    hi: 'मध्यम जोखिम (चेतावनी)',
    mr: 'मध्यम धोका (सावधान)',
  },
  riskHigh: {
    en: 'High Risk',
    hi: 'उच्च जोखिम (गंभीर)',
    mr: 'उच्च धोका (गंभीर)',
  },
  riskCritical: {
    en: 'Critical Risk',
    hi: 'अति-गंभीर जोखिम (आपातकाल)',
    mr: 'अति-गंभीर धोका (तातडीने लक्ष द्या)',
  },
  riskLowDesc: {
    en: 'Your crop looks healthy. Keep watching and follow normal care.',
    hi: 'आपकी फसल स्वस्थ दिखाई दे रही है। नियमित देखभाल जारी रखें।',
    mr: 'तुमचे पीक निरोगी दिसत आहे. नेहमीप्रमाणे काळजी घेत राहा.',
  },
  riskModerateDesc: {
    en: 'Early signs found. Act soon to stop the problem from spreading.',
    hi: 'शुरुआती लक्षण मिले हैं। बीमारी को फैलने से रोकने के लिए जल्द कदम उठाएं।',
    mr: 'सुरुवातीची लक्षणे आढळली आहेत. रोग पसरू नये म्हणून त्वरित उपाय करा.',
  },
  riskHighDesc: {
    en: 'The disease is spreading. Treat your crop today to save it.',
    hi: 'रोग तेजी से फैल रहा है। फसल को बचाने के लिए आज ही उपचार करें।',
    mr: 'रोग वेगाने पसरत आहे. पिकाचे रक्षण करण्यासाठी आजच उपचार करा.',
  },
  riskCriticalDesc: {
    en: 'Severe damage. Take strong action now and isolate affected plants.',
    hi: 'अत्यधिक नुकसान। तुरंत कड़े कदम उठाएं और प्रभावित पौधों को अलग करें।',
    mr: 'मोठे नुकसान. त्वरित कडक उपाय करा आणि बाधित झाडे वेगळी करा.',
  },

  // Features
  whyCropGuard: {
    en: 'Why CropGuard',
    hi: 'क्रॉपगार्ड क्यों चुनें',
    mr: 'क्रॉपगार्ड का निवडावे',
  },
  featuresHeading: {
    en: "Everything a grower needs, nothing they don't",
    hi: 'किसान के लिए आवश्यक हर सुविधा, बिना किसी झंझट के',
    mr: 'शेतकऱ्याला आवश्यक ते सर्व, अगदी सहज आणि सोपे',
  },
  featuresSub: {
    en: 'Built to be genuinely useful at the edge of a field — clear, fast, and honest about what it sees.',
    hi: 'खेत में काम आने के लिए विशेष रूप से निर्मित — स्पष्ट, तेज़ और सटीक।',
    mr: 'शेताच्या बांधावर प्रत्यक्ष उपयोगी पडण्यासाठी बनवले — स्पष्ट, वेगवान आणि अचूक.',
  },
  feat1Title: {
    en: 'Instant leaf scanning',
    hi: 'त्वरित पत्ती स्कैनिंग',
    mr: 'झटपट पान स्कॅनिंग',
  },
  feat1Body: {
    en: 'Point your phone at a leaf and get a diagnosis in seconds — no lab, no waiting.',
    hi: 'पत्ती पर फोन केंद्रित करें और सेकंडों में रिपोर्ट पाएं — किसी लैब या प्रतीक्षा की जरूरत नहीं।',
    mr: 'पानावर फोन धरा आणि सेकंदात निदान मिळवा — लॅब किंवा प्रतीक्षेची गरज नाही.',
  },
  feat2Title: {
    en: 'Clear risk levels',
    hi: 'स्पष्ट जोखिम स्तर (1–4)',
    mr: 'स्पष्ट धोक्याच्या पातळ्या (१–४)',
  },
  feat2Body: {
    en: 'Every result shows a 1–4 risk level with color and label, never color alone.',
    hi: 'प्रत्येक परिणाम 1–4 स्तर, रंग और स्पष्ट नाम के साथ प्रदर्शित होता है।',
    mr: 'प्रत्येक निकाल १–४ पातळी, रंग आणि स्पष्ट नावासह दाखवला जातो.',
  },
  feat3Title: {
    en: 'Plain-language actions',
    hi: 'सरल भाषा में उपचार',
    mr: 'सोप्या भाषेत उपाय',
  },
  feat3Body: {
    en: 'Exact steps to treat the problem today, plus how to prevent it next season.',
    hi: 'आज की समस्या के सटीक उपचार के साथ-साथ अगली फसल में रोकथाम के उपाय।',
    mr: 'आजच्या समस्येवर नेमके उपाय आणि पुढच्या हंगामासाठी प्रतिबंधात्मक काळजी.',
  },
  feat4Title: {
    en: 'Works in the field',
    hi: 'खेतों में काम करने योग्य',
    mr: 'शेतात सहज चालणारे',
  },
  feat4Body: {
    en: 'Lightweight and fast, built for low-signal areas where farmers actually work.',
    hi: 'हल्का और तेज़, कम इंटरनेट सिग्नल वाले ग्रामीण क्षेत्रों के लिए अनुकूल।',
    mr: 'हलके आणि वेगवान, कमी इंटरनेट असलेल्या ग्रामीण भागांसाठी उपयुक्त.',
  },
  feat5Title: {
    en: 'Farmer-friendly',
    hi: 'किसान-हितैषी इंटरफेस',
    mr: 'शेतकरी-स्नेही इंटरफेस',
  },
  feat5Body: {
    en: 'Simple words, big touch targets, and guidance anyone can follow.',
    hi: 'सरल शब्द, बड़े बटन और आसान मार्गदर्शन जिसे कोई भी समझ सके।',
    mr: 'सोपे शब्द, मोठी बटणे आणि कोणालाही सहज समजेल असे मार्गदर्शन.',
  },
  feat6Title: {
    en: 'Scan history',
    hi: 'जांच का इतिहास',
    mr: 'तपासणी इतिहास',
  },
  feat6Body: {
    en: 'Track every scan over time to see whether your crop is getting better.',
    hi: 'समय के साथ अपनी फसलों के सुधार और स्वास्थ्य पर नजर रखें।',
    mr: 'वेळेनुसार पीक सुधारत आहे की नाही हे पाहण्यासाठी सर्व नोंदी ठेवा.',
  },

  // How it works
  howItWorksHeading: {
    en: 'From photo to plan in three steps',
    hi: 'फोटो से समाधान तक केवल तीन कदम',
    mr: 'फोटोवरून उपायापर्यंत फक्त तीन सोप्या पायऱ्या',
  },
  step1Title: {
    en: 'Capture the leaf',
    hi: 'पत्ती की फोटो लें',
    mr: 'पानाचा फोटो काढा',
  },
  step1Body: {
    en: 'Take a photo or upload one from your gallery. A single clear leaf is all it takes.',
    hi: 'कैमरे से फोटो लें या गैलरी से चुनें। सिर्फ एक साफ पत्ती की फोटो पर्याप्त है।',
    mr: 'कॅमेऱ्याने फोटो काढा किंवा गॅलरीतून निवडा. एकच स्पष्ट पान पुरेसे आहे.',
  },
  step2Title: {
    en: 'AI analyzes it',
    hi: 'AI विश्लेषण करता है',
    mr: 'AI विश्लेषण करते',
  },
  step2Body: {
    en: 'The model identifies the crop, detects disease or pests, and scores the severity.',
    hi: 'मॉडल फसल पहचानता है, बीमारी या कीट का पता लगाता है और गंभीरता तय करता है।',
    mr: 'मॉडेल पीक ओळखते, रोग किंवा कीड शोधते आणि तीव्रतेची गणना करते.',
  },
  step3Title: {
    en: 'Act with confidence',
    hi: 'निश्चिंत होकर उपचार करें',
    mr: 'विश्वासाने उपाय करा',
  },
  step3Body: {
    en: 'Get a clear risk level plus the exact steps to treat and prevent the problem.',
    hi: 'सटीक जोखिम स्तर और समस्या के तुरंत व दीर्घकालिक उपचार प्राप्त करें।',
    mr: 'अचूक धोका पातळी आणि समस्येवर त्वरित व प्रतिबंधात्मक उपाय मिळवा.',
  },

  // Risk Guide
  riskGuideHeading: {
    en: 'Four levels, always crystal clear',
    hi: 'चार स्तर, पूरी तरह से स्पष्ट',
    mr: 'चार पातळ्या, एकदम स्पष्ट आणि समजायला सोप्या',
  },
  riskGuideSub: {
    en: 'Every scan maps to one of four levels — shown with an icon, a label, and a number, so it reads instantly even in bright sun.',
    hi: 'हर स्कैन 4 स्तरों में विभाजित है — आइकन, नाम और संख्या के साथ ताकि तेज धूप में भी आसानी से समझ आए।',
    mr: 'प्रत्येक स्कॅन ४ पातळ्यांवर आधारित आहे — चिन्ह, नाव आणि क्रमांकासह जेणेकरून उन्हातही लगेच समजेल.',
  },

  // CTA Band
  ctaHeading: {
    en: 'Protect your harvest, starting with the next leaf',
    hi: 'अपनी फसल को सुरक्षित करें, पहली पत्ती की जांच के साथ',
    mr: 'आपले पीक सुरक्षित करा, पुढच्या पानापासून सुरुवात करा',
  },
  ctaSub: {
    en: 'Free to try. No account needed. See exactly how CropGuard AI reads your crop.',
    hi: 'उपयोग के लिए निःशुल्क। खाते की आवश्यकता नहीं। देखें कि क्रॉपगार्ड AI आपकी फसल की जांच कैसे करता है।',
    mr: 'वापरण्यास मोफत. खात्याची गरज नाही. क्रॉपगार्ड AI आपल्या पिकाची कशी तपासणी करते ते पहा.',
  },
  launchScannerBtn: {
    en: 'Launch the live scanner',
    hi: 'लाइव स्कैनर शुरू करें',
    mr: 'थेट स्कॅनर सुरू करा',
  },

  // Footer
  footerDesc: {
    en: 'AI-powered crop disease and pest detection, built to help growers protect every harvest.',
    hi: 'AI आधारित फसल रोग और कीट पहचान प्रणाली, किसानों की हर फसल सुरक्षित करने के लिए समर्पित।',
    mr: 'AI आधारित पीक रोग आणि कीड ओळख प्रणाली, शेतकऱ्यांचे प्रत्येक पीक सुरक्षित करण्यासाठी.',
  },
  footerTagline: {
    en: 'Built for growers, powered by computer vision.',
    hi: 'किसानों के लिए निर्मित, कंप्यूटर विजन द्वारा संचालित।',
    mr: 'शेतकऱ्यांसाठी समर्पित, संगणक दृष्टी तंत्रज्ञानावर आधारित.',
  },
  footerCopyright: {
    en: 'CropGuard AI. SIH Hackathon Prototype.',
    hi: 'क्रॉपगार्ड AI. SIH हैकाथॉन प्रोटोटाइप।',
    mr: 'क्रॉपगार्ड AI. SIH हॅकाथॉन प्रोटोटाइप.',
  },
  // Navigation & Extra Features
  navChat: {
    en: 'AI Assistant',
    hi: 'AI सहायक',
    mr: 'AI सहाय्यक',
  },
  navHistory: {
    en: 'Scan History',
    hi: 'जांच इतिहास',
    mr: 'तपासणी इतिहास',
  },
  chatAssistantTitle: {
    en: 'AI Agronomist',
    hi: 'AI कृषि विशेषज्ञ',
    mr: 'AI कृषी तज्ज्ञ',
  },
  newChat: {
    en: 'New Consultation',
    hi: 'नया परामर्श',
    mr: 'नवीन सल्ला',
  },
  recordsSaved: {
    en: 'records saved in your private cloud account',
    hi: 'रिकॉर्ड आपके सुरक्षित क्लाउड खाते में सहेजे गए',
    mr: 'नोंदी तुमच्या सुरक्षित क्लाउड खात्यात जतन केल्या आहेत',
  },
  clearHistoryBtn: {
    en: 'Clear All',
    hi: 'सभी हटाएं',
    mr: 'सर्व हटवा',
  },
  searchHistoryPlaceholder: {
    en: 'Search by crop or disease name...',
    hi: 'फसल या बीमारी के नाम से खोजें...',
    mr: 'पीक किंवा रोगाच्या नावाने शोधा...',
  },
  loadingHistory: {
    en: 'Retrieving scan history...',
    hi: 'इतिहास लोड हो रहा है...',
    mr: 'इतिहास लोड होत आहे...',
  },
  noScansFound: {
    en: 'No scan records found',
    hi: 'कोई जांच रिकॉर्ड नहीं मिला',
    mr: 'कोणतीही तपासणी नोंद आढळली नाही',
  },
  noScansSub: {
    en: 'Upload and analyze a crop leaf to save diagnosis records here.',
    hi: 'निदान रिकॉर्ड यहां सुरक्षित करने के लिए फसल की पत्ती अपलोड करें।',
    mr: 'येथे नोंदी जतन करण्यासाठी पिकाच्या पानाचे विश्लेषण करा.',
  },
  symptomsDetected: {
    en: 'Symptoms Detected',
    hi: 'पहचाने गए लक्षण',
    mr: 'आढळलेली लक्षणे',
  },
  recoveryRegrowth: {
    en: 'Recovery & Regrowth',
    hi: 'फसल सुधार व पुनर्प्राप्ति',
    mr: 'पीक सुधारणा आणि पुनरुत्थान',
  },
  confirmDeleteScan: {
    en: 'Are you sure you want to delete this scan record?',
    hi: 'क्या आप वाकई इस स्कैन रिकॉर्ड को हटाना चाहते हैं?',
    mr: 'तुम्हाला ही तपासणी नोंद नक्की हटवायची आहे का?',
  },
  confirmClearAll: {
    en: 'Are you sure you want to clear your entire scan history?',
    hi: 'क्या आप वाकई अपना पूरा स्कैन इतिहास हटाना चाहते हैं?',
    mr: 'तुम्हाला संपूर्ण तपासणी इतिहास नक्की हटवायचा आहे का?',
  },
  authRequiredChat: {
    en: 'Sign in to use AI Chat',
    hi: 'AI चैट का उपयोग करने के लिए लॉगिन करें',
    mr: 'AI चॅट वापरण्यासाठी साइन इन करा',
  },
  loadingMessages: {
    en: 'Loading consultation history...',
    hi: 'परामर्श इतिहास लोड हो रहा है...',
    mr: 'सल्ला इतिहास लोड होत आहे...',
  },
  chatInputPlaceholder: {
    en: 'Ask about tomato blight, fertilizer doses, neem spray, irrigation...',
    hi: 'रोग, खाद की मात्रा, नीम का छिड़काव, या सिंचाई के बारे में पूछें...',
    mr: 'रोग, खतांचे प्रमाण, कडुनिंब फवारणी किंवा पाण्याबद्दल विचारा...',
  },

  // Authentication
  authSignInTitle: {
    en: 'Welcome Back',
    hi: 'वापसी पर स्वागत है',
    mr: 'पुन्हा स्वागत आहे',
  },
  authSignUpTitle: {
    en: 'Create Your Account',
    hi: 'अपना खाता बनाएं',
    mr: 'नवीन खाते तयार करा',
  },
  authSignInSub: {
    en: 'Sign in to access your scan history and AI chat.',
    hi: 'अपने स्कैन इतिहास और AI चैट तक पहुंचने के लिए लॉगिन करें।',
    mr: 'तुमचा तपासणी इतिहास आणि AI चॅट पाहण्यासाठी साइन इन करा.',
  },
  authSignUpSub: {
    en: 'Join CropGuard AI to protect and track your crops.',
    hi: 'अपनी फसलों की सुरक्षा और निगरानी के लिए क्रॉपगार्ड AI से जुड़ें।',
    mr: 'आपल्या पिकांचे संरक्षण आणि नोंदी ठेवण्यासाठी क्रॉपगार्ड AI मध्ये सामील व्हा.',
  },
  authFullName: {
    en: 'Full Name',
    hi: 'पूरा नाम',
    mr: 'पूर्ण नाव',
  },
  authEmail: {
    en: 'Email Address',
    hi: 'ईमेल पता',
    mr: 'ईमेल पत्ता',
  },
  authPassword: {
    en: 'Password',
    hi: 'पासवर्ड',
    mr: 'पासवर्ड',
  },
  authSignInBtn: {
    en: 'Sign In',
    hi: 'साइन इन करें',
    mr: 'साइन इन करा',
  },
  authSignUpBtn: {
    en: 'Create Account',
    hi: 'खाता बनाएं',
    mr: 'खाते तयार करा',
  },
  authSignOut: {
    en: 'Sign Out',
    hi: 'साइन आउट',
    mr: 'साइन आउट',
  },
  authNoAccount: {
    en: "Don't have an account?",
    hi: 'क्या आपका खाता नहीं है?',
    mr: 'खाते नाही का?',
  },
  authSignUpLink: {
    en: 'Sign Up',
    hi: 'रजिस्टर करें',
    mr: 'नोंदणी करा',
  },
  authHaveAccount: {
    en: 'Already have an account?',
    hi: 'क्या पहले से खाता है?',
    mr: 'आधीच खाते आहे का?',
  },
  authSignInLink: {
    en: 'Sign In',
    hi: 'साइन इन करें',
    mr: 'साइन इन करा',
  },
  edgeAiBadge: {
    en: '⚡ 100% Offline Edge-AI (<80ms On-Device INT8)',
    hi: '⚡ १००% ऑफलाइन एज-एआई (<८०ms ऑन-डिवाइस INT8)',
    mr: '⚡ १००% ऑफलाइन एज-एआय (<८०ms ऑन-डिव्हाइस INT8)',
  },
  ipmHierarchyTitle: {
    en: 'ICAR Integrated Pest Management (IPM) Hierarchy',
    hi: 'भा.कृ.अनु.प. (ICAR) एकीकृत कीट प्रबंधन (IPM) सोपान',
    mr: 'आयसीएआर (ICAR) एकात्मिक कीड व्यवस्थापन (IPM) टप्पे',
  },
  tier1Badge: {
    en: 'Tier 1: Cultural & Mechanical Practices',
    hi: 'स्तर १: सस्य एवं व्यावहारिक उपाय (शून्य रासायनिक व्यय)',
    mr: 'टप्पा १: मशागतीचे व नैसर्गिक उपाय (शून्य रासायनिक खर्च)',
  },
  tier2Badge: {
    en: 'Tier 2: Biological & Botanical Controls',
    hi: 'स्तर २: जैविक एवं वानस्पतिक नियंत्रण',
    mr: 'टप्पा २: जैविक व वनस्पतीजन्य कीड नियंत्रण',
  },
  tier3Badge: {
    en: 'Tier 3: CIBRC-Approved Targeted Sprays',
    hi: 'स्तर ३: CIBRC-पंजीकृत लक्षित रसायन छिड़काव',
    mr: 'टप्पा ३: CIBRC-नोंदणीकृत लक्ष्यित फवारणी',
  },
  cibrcPhiNotice: {
    en: 'CIBRC Reg. • 15-Day Pre-Harvest Interval (PHI) Enforced',
    hi: 'CIBRC पंजीकृत • १५-दिन तुड़ाई पूर्व अंतराल (PHI) अनिवार्य',
    mr: 'CIBRC नोंदणीकृत • १५ दिवस काढणीपूर्व अंतर (PHI) बंधनकारक',
  },
  listenAudioBtn: {
    en: 'Listen in Voice (Bhashini)',
    hi: 'आवाज़ में सुनें (भाषिणी)',
    mr: 'आवाजात ऐका (भाषिणी)',
  },
  playingAudio: {
    en: 'Playing Voice...',
    hi: 'ऑडियो चल रहा है...',
    mr: 'ऑडिओ चालू आहे...',
  },
  stopAudio: {
    en: 'Stop Voice',
    hi: 'आवाज़ बंद करें',
    mr: 'आवाज बंद करा',
  },
  kvkSosTitle: {
    en: 'Automated ICAR-KVK Expert Escalation',
    hi: 'स्वचालित भा.कृ.अनु.प.-के.वी.के. विशेषज्ञ आपातकालीन संपर्क',
    mr: 'स्वयंचलित आयसीएआर-केव्हीके तज्ज्ञ आणीबाणी मदत',
  },
  kvkSosDesc: {
    en: 'Severe foliar damage detected (>40% severity). Triage GPS & encrypted diagnostic payload to nearest Krishi Vigyan Kendra scientist.',
    hi: 'गंभीर संक्रमण (>४०% क्षति)। जीपीएस व सुरक्षित रिपोर्ट निकटतम कृषि विज्ञान केंद्र (KVK) वैज्ञानिक को भेजें।',
    mr: 'गंभीर नुकसान आढळले (>४०% प्रादुर्भाव). जीपीएस व सुरक्षित अहवाल जवळच्या कृषी विज्ञान केंद्रातील (KVK) शास्त्रज्ञांना पाठवा.',
  },
  kvkDispatchBtn: {
    en: '🚨 Dispatch Triage SOS to KVK',
    hi: '🚨 के.वी.के. वैज्ञानिक को आपातकालीन रिपोर्ट भेजें',
    mr: '🚨 केव्हीके शास्त्रज्ञांना आणीबाणी अहवाल पाठवा',
  },
  kvkDispatchedSuccess: {
    en: '✅ Encrypted Triage Payload Dispatched to District KVK Scientist!',
    hi: '✅ जिला के.वी.के. वैज्ञानिक को सुरक्षित आपातकालीन रिपोर्ट भेजी गई!',
    mr: '✅ जिल्हा केव्हीके शास्त्रज्ञांना सुरक्षित आणीबाणी अहवाल पाठवला!',
  },
  regulatoryDisclaimer: {
    en: '🛡️ Regulatory Advisory: Recommendations strictly follow ICAR Package of Practices & CIBRC registration standards. Verify local soil and pre-harvest intervals before spraying.',
    hi: '🛡️ वैधानिक सलाह: सभी सुझाव भा.कृ.अनु.प. (ICAR) पैकेज और CIBRC दिशानिर्देशों के अनुरूप हैं। छिड़काव से पहले तुड़ाई पूर्व अंतराल (PHI) अवश्य जांचें।',
    mr: '🛡️ वैधानिक सल्ला: सर्व शिफारसी आयसीएआर (ICAR) आणि CIBRC नियमांनुसार आहेत. फवारणीपूर्वी काढणीपूर्व कालावधी (PHI) तपासा.',
  },
  micListening: {
    en: 'Listening... Speak in English, Hindi or Marathi',
    hi: 'सुन रहा हूँ... हिंदी या हिंग्लिश में बोलें',
    mr: 'ऐकत आहे... मराठीत तुमचा प्रश्न बोला',
  },
  micStartPrompt: {
    en: 'Voice Input (Mic)',
    hi: 'माइक से बोलें',
    mr: 'माइकने बोला',
  },
  readResponse: {
    en: 'Listen to Reply',
    hi: 'उत्तर आवाज़ में सुनें',
    mr: 'उत्तर आवाजात ऐका',
  },
}

export function translate(key: string, lang: Language, fallback?: string): string {
  if (TRANSLATIONS[key] && TRANSLATIONS[key][lang]) {
    return TRANSLATIONS[key][lang]
  }
  return fallback || key
}

export function translateCropName(crop: string, lang: Language): string {
  const k = crop.toLowerCase().trim()
  if (CROP_NAMES[k] && CROP_NAMES[k][lang]) {
    return CROP_NAMES[k][lang]
  }
  return crop
}

export function translateDiseaseName(disease: string, lang: Language): string {
  const k = disease.toLowerCase().trim()
  if (DISEASE_NAMES[k] && DISEASE_NAMES[k][lang]) {
    return DISEASE_NAMES[k][lang]
  }
  return disease
}

export function translatePrescriptionText(text: string, lang: Language): string {
  if (lang === 'en') return text

  const lower = text.toLowerCase()
  for (const [key, trans] of Object.entries(ACTION_TRANSLATIONS)) {
    if (lower.includes(key)) {
      return trans[lang]
    }
  }

  // Common keywords translation
  if (lower.includes('uproot') || lower.includes('virus')) {
    return lang === 'hi'
      ? 'संक्रमित पौधों को तुरंत उखाड़कर खेत से बाहर नष्ट करें ताकि विषाणु न फैले।'
      : 'विषाणूचा प्रसार रोखण्यासाठी बाधित रोपे त्वरित उपटून शेताबाहेर नष्ट करा.'
  }
  if (lower.includes('neem') || lower.includes('organic')) {
    return lang === 'hi'
      ? '0.5% नीम के तेल या ट्राइकोडर्मा जैविक फफूंदनाशक (5 ग्राम/लीटर) का छिड़काव करें।'
      : '०.५% कडुनिंब अर्क किंवा ट्रायकोडर्मा जैविक बुरशीनाशक (५ ग्रॅम/लिटर) फवारा.'
  }
  if (lower.includes('spray') || lower.includes('fungicide')) {
    return lang === 'hi'
      ? 'अनुशंसित फफूंदनाशक या मैंकोजेब (2.5 ग्राम/लीटर) का दोनों तरफ अच्छी तरह छिड़काव करें।'
      : 'शिफारस केलेले बुरशीनाशक किंवा मॅन्कोझेब (२.५ ग्रॅम/लिटर) पानांवर व्यवस्थित फवारा.'
  }
  if (lower.includes('water') || lower.includes('irrigation')) {
    return lang === 'hi'
      ? 'पत्तियों के बजाय सिर्फ जड़ों में पानी दें। शाम के समय सिंचाई करने से बचें।'
      : 'पानांवर पाणी टाकणे टाळा आणि फक्त मुळाशी पाणी द्या.'
  }
  if (lower.includes('healthy') || lower.includes('no disease')) {
    return lang === 'hi'
      ? 'फसल पूरी तरह स्वस्थ है। सामान्य देखभाल और नियमित निरीक्षण जारी रखें।'
      : 'पीक पूर्णपणे निरोगी आहे. नियमित काळजी आणि पाहणी चालू ठेवा.'
  }

  return text
}

export function translateSeverityBadge(sev: string, lang: Language): string {
  if (lang === 'en') return sev

  const numMatch = sev.match(/\d+(\.\d+)?%?/)
  const percent = numMatch ? numMatch[0] : ''

  const lower = sev.toLowerCase()
  let label = 'मध्यम'
  if (lower.includes('high') || lower.includes('severe')) {
    label = lang === 'hi' ? 'गंभीर' : 'गंभीर'
  } else if (lower.includes('low') || lower.includes('mild')) {
    label = lang === 'hi' ? 'हल्का' : 'कमी'
  } else {
    label = lang === 'hi' ? 'मध्यम' : 'मध्यम'
  }

  const affectedWord = lang === 'hi' ? 'प्रभावित' : 'बाधित'
  return percent ? `${label} (${percent} ${affectedWord})` : label
}
