// CropGuard AI - Frontend Crop Impact & Consequence Knowledge Base
// Multi-lingual (English, Hindi, Marathi) with non-guarantee scientific framing.

export interface DiseaseImpactInfo {
  summary: string
  unmanagedImpact: string[]
  severityContext: string
  urgency: 'Low' | 'Medium' | 'High' | 'Critical'
  flow: {
    currentCondition: string
    possibleImpact: string
    recommendedAction: string
  }
}

interface LocalizedImpact {
  en: DiseaseImpactInfo
  hi: DiseaseImpactInfo
  mr: DiseaseImpactInfo
}

const IMPACT_DATABASE: Record<string, Record<string, LocalizedImpact>> = {
  tomato: {
    early_blight: {
      en: {
        summary: 'Foliar spots may expand across lower canopy and reduce leaf photosynthesis if unmanaged.',
        unmanagedImpact: [
          'Dark concentric rings may expand across lower leaves, leading to premature leaf shedding.',
          'Loss of foliage may expose developing tomatoes to direct sunlight and sunscald.',
          'Warm and humid conditions may accelerate fungal spore dispersion across nearby plants.'
        ],
        severityContext: 'Early detection allows containment via organic pruning and protective bio-fungicide.',
        urgency: 'Medium',
        flow: {
          currentCondition: 'Foliar spots detected on lower leaves with localized tissue stress.',
          possibleImpact: 'Lesions may expand upward, reducing active green canopy and fruit shading.',
          recommendedAction: 'Prune bottom diseased foliage and apply targeted protective bio-fungicide or Mancozeb.'
        }
      },
      hi: {
        summary: 'यदि ध्यान न दिया गया तो निचले पत्तों के धब्बे फैलकर प्रकाश संश्लेषण को कम कर सकते हैं।',
        unmanagedImpact: [
          'निचली पत्तियों पर गोल भूरे छल्ले फैल सकते हैं, जिससे पत्तियां समय से पहले गिर सकती हैं।',
          'पत्ते झड़ने से टमाटर की फसल सीधी धूप के संपर्क में आकर झुलस सकती है।',
          'नमी वाले मौसम में फंगस पास के स्वस्थ पौधों में भी फैल सकती है।'
        ],
        severityContext: 'शुरुआती पहचान से जैविक छंटाई और जैव-कवकनाशी से रोकथाम संभव है।',
        urgency: 'Medium',
        flow: {
          currentCondition: 'निचले पत्तों पर धब्बे और स्थानीय ऊतक तनाव देखा गया है।',
          possibleImpact: 'धब्बे ऊपर फैल सकते हैं जिससे पौधे की हरी पत्तियां और धूप की सुरक्षा घट सकती है।',
          recommendedAction: 'रोगग्रस्त पत्तियों को काटकर हटाएं और मैन्कोजेब या नीम तेल का छिड़काव करें।'
        }
      },
      mr: {
        summary: 'दुर्लक्ष केल्यास खालच्या पानांवरील ठिपके पसरून पानांची अन्ननिर्मिती क्षमता कमी करू शकतात.',
        unmanagedImpact: [
          'खालच्या पानांवरील गोल तपकिरी ठिपके वाढून पाने अकाली गळू शकतात.',
          'पाने गळल्यामुळे उन्हामुळे टोमॅटोची फळे करपण्याचा धोका संभवतो.',
          'दमट हवेत बुरशी शेजारील निरोगी झाडांवर वेगाने पसरू शकते.'
        ],
        severityContext: 'सुरुवातीच्या टप्प्यात छाटणी आणि जैविक बुरशीनाशकाने नियंत्रण शक्य आहे.',
        urgency: 'Medium',
        flow: {
          currentCondition: 'खालच्या पानांवर ठिपके आणि स्थानिक ऊती नुकसान आढळले आहे.',
          possibleImpact: 'ठिपके वरच्या पानांवर पसरून रोपाची वाढ व फळांचे संरक्षण कमी करू शकतात.',
          recommendedAction: 'रोगट पाने काढून टाका आणि मँकोझेब किंवा कडुनिंब अर्काची फवारणी करा.'
        }
      }
    },
    late_blight: {
      en: {
        summary: 'Water-soaked lesions can expand rapidly under cool, moist conditions, impacting vines and fruit.',
        unmanagedImpact: [
          'Pale green water-soaked patches may enlarge across leaflets within 48-72 hours in wet spells.',
          'White downy fungal growth may develop on leaf undersides during cool morning dews.',
          'Infection may travel into green fruit, resulting in firm, dark brown rot.'
        ],
        severityContext: 'Late blight progresses rapidly in cool humidity; immediate action is recommended.',
        urgency: 'High',
        flow: {
          currentCondition: 'Water-soaked patches identified under moist microclimate conditions.',
          possibleImpact: 'Lesions may rapidly expand to stems and green fruit during rainy weather.',
          recommendedAction: 'Improve plot drainage and apply recommended systemic protective fungicide promptly.'
        }
      },
      hi: {
        summary: 'ठंडे और नम मौसम में पानी जैसे गीले धब्बे तेजी से फैलकर तनों और फलों को प्रभावित कर सकते हैं।',
        unmanagedImpact: [
          'गीले मौसम में 48-72 घंटों के भीतर पत्तों पर बड़े भूरे चकत्ते फैल सकते हैं।',
          'सुबह की ओस में पत्तों के नीचे सफेद फफूंद दिखाई दे सकती है।',
          'संक्रमण हरे फलों तक पहुंचकर उन्हें सड़ा सकता है।'
        ],
        severityContext: 'ठंड और नमी में पछेती झुलसा तेजी से फैलता है; तुरंत उपचार आवश्यक है।',
        urgency: 'High',
        flow: {
          currentCondition: 'नमी वाले वातावरण में पानी जैसे धब्बे पाए गए हैं।',
          possibleImpact: 'बारिश के मौसम में संक्रमण तनों और फलों तक तेजी से फैल सकता है।',
          recommendedAction: 'खेत में जल निकासी सुधारें और तुरंत उपयुक्त कवकनाशी का छिड़काव करें।'
        }
      },
      mr: {
        summary: 'थंड आणि दमट हवामानात जलमय ठिपके वेगाने पसरून खोड व फळांचे नुकसान करू शकतात.',
        unmanagedImpact: [
          'पावसाळी हवेत ४८-७२ तासांत पानांवर मोठे काळसर चट्टे पसरू शकतात.',
          'सकाळच्या दवामुळे पानांच्या मागच्या बाजूला पांढरी बुरशी वाढू शकते.',
          'संसर्ग हिरव्या फळांपर्यंत पोहोचून फळे सडण्याची शक्यता असते.'
        ],
        severityContext: 'थंड व दमट हवामानात करपा वेगाने वाढतो; त्वरित उपाययोजना आवश्यक आहे.',
        urgency: 'High',
        flow: {
          currentCondition: 'दमट वातावरणात पाण्याचे डाग पानांवर दिसून आले आहेत.',
          possibleImpact: 'पावसात संसर्ग खोडावर व हिरव्या फळांवर वेगाने पसरू शकतो.',
          recommendedAction: 'शेतात पाण्याचा निचरा करा आणि तातडीने शिफारस केलेले बुरशीनाशक फवारा.'
        }
      }
    },
    bacterial_spot: {
      en: {
        summary: 'Bacterial specks may merge into ragged lesions and cause premature leaf dropping.',
        unmanagedImpact: [
          'Small water-soaked specks may coalesce, causing leaf margins to turn brown and dry.',
          'Wind-driven rain can splash bacteria to adjacent rows, increasing field-wide spread.',
          'Scabby dark spots on fruit skin can reduce commercial grade.'
        ],
        severityContext: 'Avoid overhead sprinkler watering to prevent bacterial splash.',
        urgency: 'Medium',
        flow: {
          currentCondition: 'Small water-soaked bacterial specks detected on foliage.',
          possibleImpact: 'Rain splashing may spread bacteria, causing localized leaf drop and fruit blemishes.',
          recommendedAction: 'Apply copper-based bactericide and switch to root-level drip irrigation.'
        }
      },
      hi: {
        summary: 'जीवाणु धब्बे आपस में मिलकर पत्तों को सूखा सकते हैं और पत्तियां गिरा सकते हैं।',
        unmanagedImpact: [
          'छोटे गीले धब्बे आपस में मिलकर पत्तियों के किनारों को भूरा और सूखा बना सकते हैं।',
          'बारिश की छींटों से बैक्टीरिया अन्य पंक्तियों में फैल सकता है।',
          'फलों पर काले खुरदुरे धब्बे बन सकते हैं जिससे गुणवत्ता घटती है।'
        ],
        severityContext: 'बैक्टीरिया को फैलने से रोकने के लिए ऊपर से पानी छिड़कने से बचें।',
        urgency: 'Medium',
        flow: {
          currentCondition: 'पत्तियों पर छोटे जीवाणु धब्बे देखे गए हैं।',
          possibleImpact: 'बारिश के पानी से बैक्टीरिया फैलकर पत्ते गिरा सकता है और फल खराब कर सकता है।',
          recommendedAction: 'कॉपर युक्त जीवाणुनाशक का छिड़काव करें और ड्रिप से पानी दें।'
        }
      },
      mr: {
        summary: 'जिवाणूंचे ठिपके एकत्र येऊन पाने सुकवू शकतात आणि अकाली पानगळ होऊ शकते.',
        unmanagedImpact: [
          'लहान ओलसर ठिपके एकत्र येऊन पानांच्या कडा तपकिरी आणि कोरड्या करू शकतात.',
          'पावसाच्या पाण्याने जिवाणू शेजारच्या ओळींमध्ये पसरू शकतात.',
          'फळांवर काळे डाग पडून फळांची प्रत खराब होऊ शकते.'
        ],
        severityContext: 'जिवाणूंचा प्रसार रोखण्यासाठी फवारणीने पाणी देणे टाळा.',
        urgency: 'Medium',
        flow: {
          currentCondition: 'पानांवर लहान जिवाणूंचे ठिपके आढळून आले आहेत.',
          possibleImpact: 'पावसाच्या शिंतोड्यांनी जिवाणू पसरून पानगळ व फळांचे नुकसान होऊ शकते.',
          recommendedAction: 'कॉपरयुक्त औषध फवारा आणि ठिबक सिंचनाचा वापर करा.'
        }
      }
    },
    healthy: {
      en: {
        summary: 'Foliage shows optimal chlorophyll distribution and active photosynthetic canopy.',
        unmanagedImpact: [
          'No visible pathogenic lesions or necrotic tissue detected.',
          'Crop is well-positioned for strong vegetative growth and flowering.',
          'Standard preventive crop scouting and balanced nutrition recommended.'
        ],
        severityContext: 'Optimal plant vigor; maintain scheduled irrigation and balanced fertilization.',
        urgency: 'Low',
        flow: {
          currentCondition: 'Healthy, vigorous green canopy with active photosynthesis.',
          possibleImpact: 'Maintaining good field hygiene will sustain high harvest quality.',
          recommendedAction: 'Continue standard balanced nutrition, drip irrigation, and routine scouting.'
        }
      },
      hi: {
        summary: 'पत्तियां स्वस्थ हैं और पौधे में क्लोरोफिल और प्रकाश संश्लेषण की स्थिति उत्तम है।',
        unmanagedImpact: [
          'पत्तियों पर किसी रोग या फफूंद के लक्षण नहीं पाए गए हैं।',
          'फसल अच्छी वृद्धि और फूलों के विकास के लिए पूरी तरह तैयार है।',
          'नियमित पोषण और सामान्य देखभाल जारी रखें।'
        ],
        severityContext: 'उत्कृष्ट स्वास्थ्य; संतुलित खाद और सही समय पर सिंचाई जारी रखें।',
        urgency: 'Low',
        flow: {
          currentCondition: 'स्वस्थ और हरी पत्तियां जिनमें भरपूर पोषण मौजूद है।',
          possibleImpact: 'खेत की स्वच्छता बनाए रखने से अच्छी पैदावार सुनिश्चित होगी।',
          recommendedAction: 'नियमित सिंचाई, संतुलित खाद और समय-समय पर निरीक्षण जारी रखें।'
        }
      },
      mr: {
        summary: 'पाने निरोगी असून वनस्पतीमध्ये हरितद्रव्य व अन्ननिर्मितीची स्थिती उत्तम आहे.',
        unmanagedImpact: [
          'पानांवर कोणताही रोग किंवा बुरशीचे डाग आढळले नाहीत.',
          'पीक जोमदार वाढ आणि फुलोऱ्यासाठी सज्ज आहे.',
          'नियमित खते व सामान्य देखरेख सुरू ठेवा.'
        ],
        severityContext: 'उत्कृष्ट पीक स्थिती; योग्य वेळी पाणी आणि संतुलित खते द्या.',
        urgency: 'Low',
        flow: {
          currentCondition: 'निरोगी व हिरवीगार पाने उत्तम वाढ दर्शवत आहेत.',
          possibleImpact: 'शेतातील स्वच्छता कायम ठेवल्यास दर्जेदार उत्पादन मिळेल.',
          recommendedAction: 'नियमित पाणी, योग्य खत व्यवस्थापन आणि पीक पाहणी सुरू ठेवा.'
        }
      }
    }
  },
  potato: {
    early_blight: {
      en: {
        summary: 'Brown angular target-like spots may reduce leaf area and underground tuber bulking.',
        unmanagedImpact: [
          'Concentric brown spots multiply on older foliage during warm, alternating wet/dry cycles.',
          'Extensive leaf yellowing may reduce the plant energy available for tuber enlargement.',
          'Fungal spores may persist on plant debris if left unmanaged.'
        ],
        severityContext: 'Maintain optimal moisture and apply protective contact fungicide.',
        urgency: 'Medium',
        flow: {
          currentCondition: 'Target-like concentric spots detected on mature potato leaves.',
          possibleImpact: 'Reduced photosynthetic canopy may affect tuber size and weight.',
          recommendedAction: 'Apply Mancozeb 75% WP and avoid water stress during tuber bulking.'
        }
      },
      hi: {
        summary: 'भूरे छल्लेदार धब्बे पत्तों का क्षेत्रफल घटाकर आलू के कंदों के आकार को प्रभावित कर सकते हैं।',
        unmanagedImpact: [
          'गर्म और नम मौसम में पुराने पत्तों पर भूरे छल्लेदार धब्बे बढ़ सकते हैं।',
          'पत्ते पीले पड़ने से आलू के कंदों के विकास में कमी आ सकती है।',
          'खेत में बचे पत्तों पर फंगस लंबे समय तक जीवित रह सकती है।'
        ],
        severityContext: 'उचित नमी बनाए रखें और सुरक्षात्मक कवकनाशी का प्रयोग करें।',
        urgency: 'Medium',
        flow: {
          currentCondition: 'आलू के पत्तों पर छल्लेदार धब्बे देखे गए हैं।',
          possibleImpact: 'पत्ते कमजोर होने से आलू के कंद छोटे रह सकते हैं।',
          recommendedAction: 'मैन्कोजेब का छिड़काव करें और कंद बनते समय पानी की कमी न होने दें।'
        }
      },
      mr: {
        summary: 'तपकिरी गोल ठिपके पानांचे क्षेत्र कमी करून बटाट्याच्या आकारावर परिणाम करू शकतात.',
        unmanagedImpact: [
          'उष्ण व दमट वातावरणात जुन्या पानांवर ठिपके वाढू शकतात.',
          'पाने पिवळी पडल्याने बटाटे पोसण्याच्या क्षमतेवर परिणाम होऊ शकतो.',
          'पिकाच्या अवशेषांवर बुरशीचे बीजाणू दीर्घकाळ राहू शकतात.'
        ],
        severityContext: 'जमिनीत योग्य ओलावा ठेवा आणि प्रतिबंधक बुरशीनाशक फवारा.',
        urgency: 'Medium',
        flow: {
          currentCondition: 'बटाट्याच्या पानांवर गोल तपकिरी ठिपके आढळले आहेत.',
          possibleImpact: 'पाने कमजोर झाल्यामुळे बटाट्यांचा आकार लहान राहू शकतो.',
          recommendedAction: 'मँकोझेबची फवारणी करा आणि बटाटे भरताना पाण्याचा ताण पडू देऊ नका.'
        }
      }
    },
    late_blight: {
      en: {
        summary: 'Oomycete pathogen can rapidly collapse top canopy and infect tubers in wet soil.',
        unmanagedImpact: [
          'Dark water-soaked lesions enlarge quickly during cool, overcast, and rainy weather.',
          'Stems can blacken and snap, causing canopy collapse.',
          'Rainwater can wash infectious spores down into potato ridges, causing tuber rot.'
        ],
        severityContext: 'High priority alert; spray curative systemic formulation within 24-48 hours.',
        urgency: 'High',
        flow: {
          currentCondition: 'Active water-soaked blight lesions identified on potato foliage.',
          possibleImpact: 'Canopy collapse and tuber rot risk if spores wash into soil ridges.',
          recommendedAction: 'Hill up soil ridges and apply Metalaxyl + Mancozeb curative spray immediately.'
        }
      },
      hi: {
        summary: 'पछेती झुलसा तेजी से पत्तों को नष्ट कर सकता है और कंदों को सड़ा सकता है।',
        unmanagedImpact: [
          'बादल छाए रहने और बारिश में काले पानी जैसे धब्बे बहुत तेजी से फैलते हैं।',
          'तने काले होकर टूट सकते हैं जिससे पूरा पौधा गिर सकता है।',
          'बारिश का पानी फंगस को मिट्टी में बहाकर आलू के कंदों को सड़ा सकता है।'
        ],
        severityContext: 'अति-महत्वपूर्ण चेतावनी; 24-48 घंटों के भीतर उपचार करें।',
        urgency: 'High',
        flow: {
          currentCondition: 'आलू के पत्तों पर गीले झुलसा धब्बे देखे गए हैं।',
          possibleImpact: 'पौधा गिर सकता है और मिट्टी में फंगस जाने से आलू सड़ सकते हैं।',
          recommendedAction: 'आलू के पौधों पर मिट्टी चढ़ाएं और तुरंत मेटालेक्सिल कवकनाशी का छिड़काव करें।'
        }
      },
      mr: {
        summary: 'पिवळा-काळा करपा वेगाने पाने नष्ट करून बटाटे सडवू शकतो.',
        unmanagedImpact: [
          'ढगाळ व पावसाळी हवेत काळसर जलमय डाग वेगाने पसरतात.',
          'झाडांचे खोड काळे पडून मोडू शकते व रोप जमिनीवर कोसळू शकते.',
          'पावसाच्या पाण्याने बुरशी जमिनीत जाऊन बटाटे सडण्याची शक्यता असते.'
        ],
        severityContext: 'अत्यंत गंभीर इशारा; २४-४८ तासांत औषध फवारणी करा.',
        urgency: 'High',
        flow: {
          currentCondition: 'बटाट्याच्या पानांवर करप्याचे डाग दिसून आले आहेत.',
          possibleImpact: 'रोप कोसळण्याचा व जमिनीत बटाटे सडण्याचा धोका उद्भवू शकतो.',
          recommendedAction: 'वरंबे व्यवस्थित मातीने झाका आणि मेटालेक्सिल बुरशीनाशकाची तातडीने फवारणी करा.'
        }
      }
    },
    healthy: {
      en: {
        summary: 'Potato foliage is robust with healthy green leaves and active starch synthesis.',
        unmanagedImpact: [
          'No visible foliar blight lesions identified.',
          'Plant is primed for efficient tuber initiation and sizing.',
          'Maintain proper soil aeration and balanced potassium nutrition.'
        ],
        severityContext: 'Healthy canopy; continue scheduled irrigation and ridge hilling.',
        urgency: 'Low',
        flow: {
          currentCondition: 'Vigorous, dark-green foliage supporting tuber bulking.',
          possibleImpact: 'Good soil moisture and ridge maintenance will yield high-grade tubers.',
          recommendedAction: 'Ensure regular irrigation, hill up ridges, and monitor for changes.'
        }
      },
      hi: {
        summary: 'आलू के पौधे स्वस्थ हैं और पत्तियों में भरपूर ऊर्जा व हरापन मौजूद है।',
        unmanagedImpact: [
          'पत्तों पर किसी बीमारी या झुलसा के लक्षण नहीं हैं।',
          'आलू के कंदों के स्वस्थ विकास के लिए पौधा अनुकूल स्थिति में है।',
          'मिट्टी में सही नमी और पोटाश खाद का संतुलन बनाए रखें।'
        ],
        severityContext: 'उत्तम स्वास्थ्य; समय पर पानी और पौधों पर मिट्टी चढ़ाना जारी रखें।',
        urgency: 'Low',
        flow: {
          currentCondition: 'स्वस्थ और हरी पत्तियां कंदों के विकास में सहायक हैं।',
          possibleImpact: 'उचित देखभाल से अच्छी गुणवत्ता और वजन वाले आलू प्राप्त होंगे।',
          recommendedAction: 'नियमित पानी दें, मेंड़ों पर मिट्टी चढ़ाएं और सामान्य देखरेख रखें।'
        }
      },
      mr: {
        summary: 'बटाट्याची पाने निरोगी असून झाडामध्ये उत्तम अन्न निर्मिती होत आहे.',
        unmanagedImpact: [
          'पानांवर करपा किंवा कोणताही रोग आढळलेला नाही.',
          'बटाट्याच्या चांगल्या वाढीसाठी पीक अनुकूल स्थितीत आहे.',
          'जमिनीत योग्य ओलावा आणि पोटॅशयुक्त खतांचे संतुलन ठेवा.'
        ],
        severityContext: 'उत्तम स्थिती; नियमित पाणी आणि वरंब्यांना माती लावणे सुरू ठेवा.',
        urgency: 'Low',
        flow: {
          currentCondition: 'निरोगी व हिरवीगार पाने बटाटा पोसण्यास मदत करत आहेत.',
          possibleImpact: 'योग्य नियोजनाने उत्तम प्रतीचे व वजनाचे बटाटे मिळतील.',
          recommendedAction: 'नियमित पाणी द्या, वरंब्यांना माती लावा आणि नियमित पाहणी करा.'
        }
      }
    }
  },
  rice: {
    leaf_blast: {
      en: {
        summary: 'Spindle-shaped diamond lesions may join together and dry out leaf blades.',
        unmanagedImpact: [
          'Diamond-shaped lesions with gray centers multiply across tillers.',
          'Coalescing spots can cause full leaf blade desiccation, reducing grain filling.',
          'Neck blast risk may rise at heading stage if leaf blast remains unmanaged.'
        ],
        severityContext: 'Avoid excess nitrogen fertilizer and maintain 2-3cm standing water.',
        urgency: 'High',
        flow: {
          currentCondition: 'Diamond-shaped blast lesions identified on paddy tillers.',
          possibleImpact: 'Lesions may merge and dry out tillers, affecting future panicle emergence.',
          recommendedAction: 'Apply Tricyclazole 75% WP and pause excess urea nitrogen top-dressing.'
        }
      },
      hi: {
        summary: 'धान के पत्तों पर नाव के आकार के धब्बे मिलकर पूरी पत्ती को सुखा सकते हैं।',
        unmanagedImpact: [
          'बीच में राख जैसे और किनारों पर भूरे धब्बे कल्ले निकलने के समय बढ़ सकते हैं।',
          'धब्बे आपस में मिलकर पत्तियों को पूरी तरह जला या सुखा सकते हैं।',
          'बाली निकलते समय गर्दन तोड़ (नेक ब्लास्ट) का खतरा बढ़ सकता है।'
        ],
        severityContext: 'अधिक यूरिया डालने से बचें और खेत में 2-3 सेमी पानी बनाए रखें।',
        urgency: 'High',
        flow: {
          currentCondition: 'धान की पत्तियों पर ब्लास्ट रोग के धब्बे पाए गए हैं।',
          possibleImpact: 'धब्बे बढ़कर पत्तियां सुखा सकते हैं जिससे बालियों में दाना भराव घट सकता है।',
          recommendedAction: 'ट्राइसाइक्लाजोल कवकनाशी का छिड़काव करें और अतिरिक्त यूरिया न डालें।'
        }
      },
      mr: {
        summary: 'भाताच्या पानांवर लांबट ठिपके एकत्र येऊन पाने करपवू शकतात.',
        unmanagedImpact: [
          'पानांवर करडे व तपकिरी कडा असलेले ठिपके फुटव्यांच्या काळात वाढू शकतात.',
          'ठिपके एकत्र येऊन संपूर्ण पान सुकवू शकतात, ज्यामुळे दाणे भरण्यावर परिणाम होतो.',
          'लोंब्या निघताना मानमोडी रोगाचा धोका वाढू शकतो.'
        ],
        severityContext: 'जास्त युरिया खत देणे टाळा आणि शेतात २-३ सेमी पाणी ठेवा.',
        urgency: 'High',
        flow: {
          currentCondition: 'भाताच्या पानांवर लांबट करपा ठिपके आढळले आहेत.',
          possibleImpact: 'ठिपके पसरून पाने सुकू शकतात व लोंब्यांमधील दाण्यांचे प्रमाण घटू शकते.',
          recommendedAction: 'ट्रायसायक्लॅझोल बुरशीनाशक फवारा आणि जादा युरिया खताचा वापर थांबवा.'
        }
      }
    },
    brown_spot: {
      en: {
        summary: 'Oval brown spots with yellow halos can reduce grain weight on stressed soils.',
        unmanagedImpact: [
          'Dark brown spots scatter across seedling and mature tillers.',
          'Often correlates with potassium, silicon, or soil nutritional stress.',
          'Infected panicle glumes produce discolored, lightweight grains.'
        ],
        severityContext: 'Supplement with potassium/zinc foliar nutrients and protective fungicide.',
        urgency: 'Medium',
        flow: {
          currentCondition: 'Circular to oval brown spots scattered across leaf blades.',
          possibleImpact: 'Nutrient stress may compound, leading to discolored and lighter grains.',
          recommendedAction: 'Apply balanced potassium/zinc nutrients and foliar Propiconazole.'
        }
      },
      hi: {
        summary: 'पीले घेरे वाले भूरे धब्बे दानों का वजन और चमक कम कर सकते हैं।',
        unmanagedImpact: [
          'छोटे-बड़े भूरे धब्बे पत्तियों पर फैल सकते हैं।',
          'यह अक्सर पोटाश या जिंक की कमी और मिट्टी के तनाव से जुड़ा होता है।',
          'बालियों पर संक्रमण से दाने बदरंग और हल्के हो सकते हैं।'
        ],
        severityContext: 'पोटाश व जिंक युक्त पोषण दें और सुरक्षात्मक कवकनाशी छिड़कें।',
        urgency: 'Medium',
        flow: {
          currentCondition: 'पत्तियों पर भूरे गोल धब्बे बिखरे हुए पाए गए हैं।',
          possibleImpact: 'पोषण की कमी से दानों की चमक और वजन में कमी आ सकती है।',
          recommendedAction: 'पोटाश/जिंक का छिड़काव करें और प्रोपिकोनाजोल कवकनाशी डालें।'
        }
      },
      mr: {
        summary: 'पिवळी कडा असलेले तपकिरी ठिपके दाण्यांचे वजन व प्रत कमी करू शकतात.',
        unmanagedImpact: [
          'पानांवर लहान-मोठे तपकिरी ठिपके पसरू शकतात.',
          'हे बऱ्याचदा पोटॅश, जस्त किंवा जमिनीत अन्नद्रव्यांच्या कमतरतेमुळे होते.',
          'दाण्यांवर डाग पडून दाणे हलके व पोचट होऊ शकतात.'
        ],
        severityContext: 'पोटॅश व सूक्ष्मअन्नद्रव्यांची फवारणी करा व बुरशीनाशक वापरा.',
        urgency: 'Medium',
        flow: {
          currentCondition: 'पानांवर तपकिरी गोल डाग विखुरलेले दिसून आले आहेत.',
          possibleImpact: 'अन्नद्रव्यांच्या कमतरतेमुळे दाण्यांचे वजन व दर्जा घटू शकतो.',
          recommendedAction: 'पोटॅश/जस्त सूक्ष्मद्रव्ये द्या आणि प्रोपिकोनाझोल बुरशीनाशक फवारा.'
        }
      }
    },
    healthy: {
      en: {
        summary: 'Paddy foliage is lush green and actively generating photosynthetic tillers.',
        unmanagedImpact: [
          'No visible blast lesions or insect mining streaks observed.',
          'Tillers are in prime condition for panicle initiation.',
          'Maintain regular water management (alternate wetting and drying).'
        ],
        severityContext: 'Lush crop health; continue balanced NPK nutrition.',
        urgency: 'Low',
        flow: {
          currentCondition: 'Lush, uniform green paddy tillers with active growth.',
          possibleImpact: 'Consistent water regime and weed-free bunds will ensure peak harvest.',
          recommendedAction: 'Maintain 2-4cm standing water, weed bunds, and monitor weekly.'
        }
      },
      hi: {
        summary: 'धान की फसल हरी-भरी है और कल्ले अच्छी तरह विकसित हो रहे हैं।',
        unmanagedImpact: [
          'पत्तियों पर ब्लास्ट या कीटों के कोई निशान नहीं हैं।',
          'फसल बालियां निकलने के लिए पूरी तरह अनुकूल स्थिति में है।',
          'उचित जल प्रबंधन (बारी-बारी से गीला और सूखा) बनाए रखें।'
        ],
        severityContext: 'फसल की बेहतरीन स्थिति; संतुलित खाद और पानी प्रबंधन जारी रखें।',
        urgency: 'Low',
        flow: {
          currentCondition: 'स्वस्थ, हरे और मजबूत कल्ले अच्छी वृद्धि दर्शा रहे हैं।',
          possibleImpact: 'सही पानी और मेड़ों की सफाई रखने से भरपूर उपज मिलेगी।',
          recommendedAction: 'खेत में उचित पानी रखें, मेड़ों की सफाई रखें और नियमित निरीक्षण करें।'
        }
      },
      mr: {
        summary: 'भाताचे पीक हिरवेगार असून फुटवे जोमाने वाढत आहेत.',
        unmanagedImpact: [
          'पानांवर कोणताही करपा किंवा किडींचा प्रादुर्भाव आढळला नाही.',
          'पीक निरोगी लोंब्या येण्यासाठी उत्तम स्थितीत आहे.',
          'योग्य पाणी व्यवस्थापन कायम ठेवा.'
        ],
        severityContext: 'उत्कृष्ट पीक आरोग्य; संतुलित खते व पाणी व्यवस्थापन सुरू ठेवा.',
        urgency: 'Low',
        flow: {
          currentCondition: 'निरोगी आणि जोमदार हिरवे फुटवे उत्तम वाढ दर्शवत आहेत.',
          possibleImpact: 'वेळेवर पाणी आणि बांधांची स्वच्छता ठेवल्यास उत्तम उत्पादन मिळेल.',
          recommendedAction: 'योग्य पाणी पातळी ठेवा, बांध स्वच्छ ठेवा आणि आठवड्यातून एकदा पाहणी करा.'
        }
      }
    }
  }
}

export function getCropImpactData(
  crop: string,
  disease: string,
  lang: 'en' | 'hi' | 'mr' = 'en'
): DiseaseImpactInfo {
  const cKey = crop.toLowerCase().trim()
  const dClean = disease.toLowerCase().replace(/\s+/g, '_').replace(/-/g, '_').trim()
  
  // Find matching crop
  const cropCategory = IMPACT_DATABASE[cKey] || IMPACT_DATABASE['tomato']
  
  // Find matching disease
  let foundKey = 'healthy'
  for (const k of Object.keys(cropCategory)) {
    if (dClean.includes(k) || k.includes(dClean)) {
      foundKey = k
      break
    }
  }
  
  if (dClean.includes('healthy')) {
    foundKey = 'healthy'
  }
  
  const entry = cropCategory[foundKey] || cropCategory['healthy'] || IMPACT_DATABASE['tomato']['healthy']
  return entry[lang] || entry['en']
}
