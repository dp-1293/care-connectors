export type LanguageCode = 'en' | 'hi' | 'kn' | 'bn' | 'mr' | 'ta' | 'te' | 'gu' | 'ml' | 'pa';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  state: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇮🇳', state: 'Pan India (Default)' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', state: 'Delhi, UP, MP, Bihar, RJ' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳', state: 'Karnataka' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳', state: 'West Bengal, Tripura' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳', state: 'Maharashtra' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', state: 'Tamil Nadu' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', state: 'Andhra Pradesh, Telangana' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳', state: 'Gujarat' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳', state: 'Kerala' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳', state: 'Punjab' }
];

export const TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    appName: 'Care Connect',
    appSubHeader: 'Government of India • ICDS Initiative',
    smartPlatform: 'SMART ANGANWADI PLATFORM',
    welcomeBack: 'Welcome back',
    signInText: 'Sign in to your Care Connect workspace',
    selectLanguageLabel: 'Select App Language (भारतीय भाषाएं)',
    emailLabel: 'Email Address',
    passwordLabel: 'Password',
    signInBtn: 'Sign In to Dashboard',
    quickDemoAccounts: 'Quick Demo Login Accounts (Click to test)',
    
    // Sidebar Nav
    navDashboard: 'Dashboard',
    navBeneficiaries: 'Beneficiaries',
    navPregnancy: 'Maternal & ANC',
    navEducation: 'Preschool Education',
    navWeeklyNutrition: 'Weekly Nutrition',
    navDecisionEngine: 'Decision Engine',
    navOperations: 'Operations & Attendance',
    navAnalytics: 'Analytics & Reports',
    navGisMap: 'GIS Anganwadi Map',
    navSettings: 'Settings & Users',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    logout: 'Sign Out',

    // Dashboard Cards
    totalBeneficiaries: 'Total Registered Beneficiaries',
    childrenCount: 'Children (0-6 Years)',
    mothersCount: 'Pregnant & Lactating Mothers',
    highRiskAlerts: 'High Risk Cases Flagged',
    nutritionFulfillment: 'Nutritional Ration Fulfillment',
    viewAllBeneficiaries: 'View All Beneficiaries',
    registerNew: 'Register New Beneficiary',

    // Page Titles
    beneficiariesTitle: 'Beneficiaries Directory',
    beneficiariesSub: 'Comprehensive register of children (0-6y), pregnant women, and lactating mothers under Anganwadi care.',
    educationTitle: 'Preschool Education & 14-Domain Learning Intelligence',
    educationSub: 'Monthly progress analytics, School Readiness Index, AI recommendations, and attendance tracking.',
    weeklyNutritionTitle: 'Nutritional Dashboard',
    weeklyNutritionSub: 'Weekly Basis — On Average Nutritional Requirements across Anganwadi Centres in India.',
    searchAnganwadi: 'Search & Select Any Anganwadi Centre in India (State & District Wise)',

    // Actions
    searchPlaceholder: 'Search by name, registration no, village...',
    allCategories: 'All Categories',
    exportCsv: 'Export CSV',
    actions: 'Actions',
    viewProfile: 'View Profile',
    assess: 'Assess',
    analyticsAndData: 'Analytics & Inputted Data'
  },

  hi: {
    appName: 'केयर कनेक्ट',
    appSubHeader: 'भारत सरकार • आईसीडीएस पहल',
    smartPlatform: 'स्मार्ट आंगनवाड़ी मंच',
    welcomeBack: 'पुनः स्वागत है',
    signInText: 'अपने केयर कनेक्ट वर्कस्पेस में साइन इन करें',
    selectLanguageLabel: 'ऐप भाषा चुनें (Select Language)',
    emailLabel: 'ईमेल पता',
    passwordLabel: 'पासवर्ड',
    signInBtn: 'डैशबोर्ड में साइन इन करें',
    quickDemoAccounts: 'त्वरित डेमो लॉगिन खाते (परीक्षण के लिए क्लिक करें):',

    // Sidebar Nav
    navDashboard: 'डैशबोर्ड',
    navBeneficiaries: 'लाभार्थी सूची',
    navPregnancy: 'मातृ एवं प्रसवपूर्व देखभाल',
    navEducation: 'अनौपचारिक पूर्व-प्राथमिक शिक्षा',
    navWeeklyNutrition: 'साप्ताहिक पोषण डैशबोर्ड',
    navDecisionEngine: 'एआई निर्णय इंजन',
    navOperations: 'संचालन एवं उपस्थिति',
    navAnalytics: 'विश्लेषण एवं रिपोर्ट',
    navGisMap: 'जीआईएस आंगनवाड़ी मानचित्र',
    navSettings: 'सेटिंग्स एवं उपयोगकर्ता',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    logout: 'साइन आउट',

    // Dashboard Cards
    totalBeneficiaries: 'कुल पंजीकृत लाभार्थी',
    childrenCount: 'बच्चे (0-6 वर्ष)',
    mothersCount: 'गर्भवती एवं धात्री माताएं',
    highRiskAlerts: 'उच्च जोखिम वाले मामले',
    nutritionFulfillment: 'पोषण राशन पूर्ति',
    viewAllBeneficiaries: 'सभी लाभार्थी देखें',
    registerNew: 'नया लाभार्थी पंजीकृत करें',

    // Page Titles
    beneficiariesTitle: 'लाभार्थी निर्देशिका',
    beneficiariesSub: 'आंगनवाड़ी देखरेख के तहत बच्चों (0-6 वर्ष), गर्भवती महिलाओं और धात्री माताओं का पूरा रजिस्टर।',
    educationTitle: 'पूर्व-प्राथमिक शिक्षा एवं 14-कौशल क्षेत्र इंटेलिजेंस',
    educationSub: 'मासिक प्रगति विश्लेषण, स्कूल तैयारी सूचकांक, एआई सिफारिशें और उपस्थिति ट्रैकिंग।',
    weeklyNutritionTitle: 'साप्ताहिक पोषण डैशबोर्ड',
    weeklyNutritionSub: 'भारत में आंगनवाड़ी केंद्रों में औसत पोषण आवश्यकताओं की साप्ताहिक निगरानी।',
    searchAnganwadi: 'भारत में किसी भी आंगनवाड़ी केंद्र की खोज और चयन करें (राज्य और जिला वार)',

    // Actions
    searchPlaceholder: 'नाम, पंजीकरण संख्या, गांव से खोजें...',
    allCategories: 'सभी श्रेणियां',
    exportCsv: 'सीएसवी निर्यात करें',
    actions: 'कार्रवाई',
    viewProfile: 'प्रोफ़ाइल देखें',
    assess: 'मूल्यांकन करें',
    analyticsAndData: 'विश्लेषण और दर्ज डेटा'
  },

  kn: {
    appName: 'ಕ್ಯಾರ್ ಕನೆಕ್ಟ್',
    appSubHeader: 'ಭಾರತ ಸರ್ಕಾರ • ಐಸಿಡಿಎಸ್ ಉಪಕ್ರಮ',
    smartPlatform: 'ಸ್ಮಾರ್ಟ್ ಅಂಗನವಾಡಿ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್',
    welcomeBack: 'ಮತ್ತೆ ಸ್ವಾಗತ',
    signInText: 'ನಿಮ್ಮ ಕ್ಯಾರ್ ಕನೆಕ್ಟ್‌ಗೆ ಲಾಗಿನ್ ಮಾಡಿ',
    selectLanguageLabel: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ (Select Language)',
    emailLabel: 'ಇಮೇಲ್ ವಿಳಾಸ',
    passwordLabel: 'ಪಾಸ್‌ವರ್ಡ್',
    signInBtn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಲಾಗಿನ್ ಮಾಡಿ',
    quickDemoAccounts: 'ಡೆಮೊ ಖಾತೆಗಳು (ಪರೀಕ್ಷಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ):',

    // Sidebar Nav
    navDashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    navBeneficiaries: 'ಫಲಾನುಭವಿಗಳ ಪಟ್ಟಿ',
    navPregnancy: 'ತಾಯಂದಿರ ಮತ್ತು ಎಎನ್‌ಸಿ ಆರೈಕೆ',
    navEducation: 'ಪೂರ್ವ ಪ್ರಾಥಮಿಕ ಶಿಕ್ಷಣ',
    navWeeklyNutrition: 'ವಾರದ ಪೋಷಕಾಂಶ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    navDecisionEngine: 'ಎಐ ನಿರ್ಧಾರ ಇಂಜಿನ್',
    navOperations: 'ಕಾರ್ಯಾಚರಣೆ ಮತ್ತು ಹಾಜರಾತಿ',
    navAnalytics: 'ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ವರದಿಗಳು',
    navGisMap: 'ಜಿಐಎಸ್ ಅಂಗನವಾಡಿ ನಕ್ಷೆ',
    navSettings: 'ಸಂಯೋಜನೆಗಳು',
    darkMode: 'ಡಾರ್ಕ್ ಮೋಡ್',
    lightMode: 'ಲೈಟ್ ಮೋಡ್',
    logout: 'ನಿರ್ಗಮಿಸಿ (Logout)',

    // Dashboard Cards
    totalBeneficiaries: 'ಒಟ್ಟು ನೋಂದಾಯಿತ ಫಲಾನುಭವಿಗಳು',
    childrenCount: 'ಮಕ್ಕಳು (0-6 ವರ್ಷಗಳು)',
    mothersCount: 'ಗರ್ಭಿಣಿ ಮತ್ತು ಬಾಣಂತಿ ತಾಯಂದಿರು',
    highRiskAlerts: 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಪ್ರಕರಣಗಳು',
    nutritionFulfillment: 'ಪೋಷಕಾಂಶ ಪೂರೈಕೆ',
    viewAllBeneficiaries: 'ಎಲ್ಲಾ ಫಲಾನುಭವಿಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    registerNew: 'ಹೊಸ ಫಲಾನುಭವಿ ನೋಂದಾಯಿಸಿ',

    // Page Titles
    beneficiariesTitle: 'ಫಲಾನುಭವಿಗಳ ಡೈರೆಕ್ಟರಿ',
    beneficiariesSub: 'ಅಂಗನವಾಡಿ ಆರೈಕೆಯಲ್ಲಿರುವ ಮಕ್ಕಳು, ಗರ್ಭಿಣಿಯರು ಮತ್ತು ಬಾಣಂತಿಯರ ಸಂಪೂರ್ಣ ನೋಂದಣಿ.',
    educationTitle: 'ಪೂರ್ವ ಪ್ರಾಥಮಿಕ ಶಿಕ್ಷಣ ಮತ್ತು 14-ಕೌಶಲ್ಯ ವಿಶ್ಲೇಷಣೆ',
    educationSub: 'ಮಾಸಿಕ ಪ್ರಗತಿ, ಶಾಲೆ ಸಿದ್ಧತೆ ಸೂಚ್ಯಂಕ, ಎಐ ಶಿಫಾರಸುಗಳು ಮತ್ತು ಹಾಜರಾತಿ.',
    weeklyNutritionTitle: 'ವಾರದ ಪೋಷಕಾಂಶ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    weeklyNutritionSub: 'ಭಾರತದಾದ್ಯಂತ ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳಲ್ಲಿ ವಾರದ ಸರಾಸರಿ ಪೋಷಕಾಂಶ ಅಗತ್ಯಗಳು.',
    searchAnganwadi: 'ಭಾರತದ ಯಾವುದೇ ಅಂಗನವಾಡಿ ಕೇಂದ್ರವನ್ನು ಹುಡುಕಿ (ರಾಜ್ಯ ಮತ್ತು ಜಿಲ್ಲಾವಾರು)',

    // Actions
    searchPlaceholder: 'ಹೆಸರು, ನೋಂದಣಿ ಸಂಖ್ಯೆ, ಗ್ರಾಮದ ಮೂಲಕ ಹುಡುಕಿ...',
    allCategories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
    exportCsv: 'ಸಿಎಸ್‌ವಿ ಡೌನ್‌ಲೋಡ್',
    actions: 'ಕ್ರಿಯೆಗಳು',
    viewProfile: 'ಪ್ರೊಫೈಲ್ ವೀಕ್ಷಿಸಿ',
    assess: 'ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ',
    analyticsAndData: 'ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ನಮೂದಿಸಿದ ಡೇಟಾ'
  },

  bn: {
    appName: 'কেয়ার কানেক্ট',
    appSubHeader: 'ভারত সরকার • আইসিডিএস উদ্যোগ',
    smartPlatform: 'স্মার্ট অঙ্গনওয়াড়ি প্ল্যাটফর্ম',
    welcomeBack: 'স্বাগতম',
    signInText: 'আপনার কেয়ার কানেক্টে সাইন ইন করুন',
    selectLanguageLabel: 'অ্যাপের ভাষা নির্বাচন করুন (Select Language)',
    emailLabel: 'ইমেল ঠিকানা',
    passwordLabel: 'পাসওয়ার্ড',
    signInBtn: 'ড্যাশবোর্ডে সাইন ইন করুন',
    quickDemoAccounts: 'ডেমো অ্যাকাউন্ট (পরীক্ষা করতে ক্লিক করুন):',

    // Sidebar Nav
    navDashboard: 'ড্যাশবোর্ড',
    navBeneficiaries: 'উপকারভোগীদের তালিকা',
    navPregnancy: 'মাতৃ ও এএনসি যত্ন',
    navEducation: 'প্রাক-প্রাথমিক শিক্ষা',
    navWeeklyNutrition: 'সাপ্তাহিক পুষ্টি ড্যাশবোর্ড',
    navDecisionEngine: 'এআই সিদ্ধান্ত ইঞ্জিন',
    navOperations: 'অপারেশন ও উপস্থিতি',
    navAnalytics: 'বিশ্লেষণ ও রিপোর্ট',
    navGisMap: 'জিআইএস অঙ্গনওয়াড়ি ম্যাপ',
    navSettings: 'সেটিংস',
    darkMode: 'ডার্ক মোড',
    lightMode: 'লাইট মোড',
    logout: 'সাইন আউট',

    // Dashboard Cards
    totalBeneficiaries: 'মোট নিবন্ধিত উপকারভোগী',
    childrenCount: 'শিশু (0-6 বছর)',
    mothersCount: 'গর্ভবতী ও স্তন্যদানকারী মা',
    highRiskAlerts: 'উচ্চ ঝুঁকিপূর্ণ ক্ষেত্র',
    nutritionFulfillment: 'পুষ্টি খাদ্য সরবরাহ',
    viewAllBeneficiaries: 'সকল উপকারভোগী দেখুন',
    registerNew: 'নতুন উপকারভোগী নিবন্ধন করুন',

    // Page Titles
    beneficiariesTitle: 'উপকারভোগী ডিরেক্টরি',
    beneficiariesSub: 'অঙ্গনওয়াড়ি অধীনে শিশু, গর্ভবতী ও স্তন্যদানকারী মায়েদের সম্পূর্ণ রেজিস্টার।',
    educationTitle: 'প্রাক-প্রাথমিক শিক্ষা ও 14-দক্ষতা ক্ষেত্র বিশ্লেষণ',
    educationSub: 'মাসিক অগ্রগতি, স্কুল প্রস্তুতি সূচক, এআই পরামর্শ ও উপস্থিতি।',
    weeklyNutritionTitle: 'সাপ্তাহিক পুষ্টি ড্যাশবোর্ড',
    weeklyNutritionSub: 'ভারতের অঙ্গনওয়াড়ি কেন্দ্রে গড় পুষ্টির চাহিদার সাপ্তাহিক পর্যবেক্ষণ।',
    searchAnganwadi: 'ভারতের যে কোনো অঙ্গনওয়াড়ি কেন্দ্র অনুসন্ধান ও নির্বাচন করুন (রাজ্য ও জেলা ভিত্তিক)',

    // Actions
    searchPlaceholder: 'নাম, রেজিস্ট্রেশন নম্বর, গ্রাম দিয়ে খুঁজুন...',
    allCategories: 'সকল বিভাগ',
    exportCsv: 'সিএসভি ডাউনলোড',
    actions: 'অ্যাকশন',
    viewProfile: 'প্রোফাইল দেখুন',
    assess: 'মূল্যায়ন করুন',
    analyticsAndData: 'বিশ্লেষণ ও ইনপুট ডেটা'
  },

  mr: {
    appName: 'केअर कनेक्ट',
    appSubHeader: 'भारत सरकार • आयसीडीएस पुढाकार',
    smartPlatform: 'स्मार्ट अंगणवाडी प्लॅटफॉर्म',
    welcomeBack: 'पुन्हा स्वागत आहे',
    signInText: 'केअर कनेक्टमध्ये साइन इन करा',
    selectLanguageLabel: 'अॅप भाषा निवडा (Select Language)',
    emailLabel: 'ईमेल पत्ता',
    passwordLabel: 'पासवर्ड',
    signInBtn: 'डॅशबोर्डवर साइन इन करा',
    quickDemoAccounts: 'डेमो खाती (चाचणीसाठी क्लिक करा):',

    // Sidebar Nav
    navDashboard: 'डॅशबोर्ड',
    navBeneficiaries: 'लाभार्थी यादी',
    navPregnancy: 'माता व प्रसूतीपूर्व काळजी',
    navEducation: 'पूर्व-प्राथमिक शिक्षण',
    navWeeklyNutrition: 'साप्ताहिक पोषण डॅशबोर्ड',
    navDecisionEngine: 'निर्णय इंजिन',
    navOperations: 'ऑपरेशन्स व हजेरी',
    navAnalytics: 'विश्लेषण व अहवाल',
    navGisMap: 'जीआयएस अंगणवाडी नकाशा',
    navSettings: 'सेटिंग्ज',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    logout: 'साइन आउट',

    // Dashboard Cards
    totalBeneficiaries: 'एकूण नोंदणीकृत लाभार्थी',
    childrenCount: 'मुले (0-6 वर्षे)',
    mothersCount: 'गरोदर व स्तनदा माता',
    highRiskAlerts: 'उच्च धोक्याची प्रकरणे',
    nutritionFulfillment: 'पोषण शिधा पूर्तता',
    viewAllBeneficiaries: 'सर्व लाभार्थी पहा',
    registerNew: 'नवीन लाभार्थी नोंदवा',

    // Page Titles
    beneficiariesTitle: 'लाभार्थी निर्देशिका',
    beneficiariesSub: 'अंगणवाडी देखरेखीखालील मुले, गरोदर स्त्रिया आणि स्तनदा मातांचा संपूर्ण रजिस्टर.',
    educationTitle: 'पूर्व-प्राथमिक शिक्षण आणि 14-कौशल्य विकास',
    educationSub: 'मासिक प्रगती, शाळा तयारी निर्देशांक, एआय शिफारसी आणि हजेरी.',
    weeklyNutritionTitle: 'साप्ताहिक पोषण डॅशबोर्ड',
    weeklyNutritionSub: 'भारतातील अंगणवाडी केंद्रांमधील सरासरी पोषण गरजांचे साप्ताहिक निरीक्षण.',
    searchAnganwadi: 'भारतातील कोणतेही अंगणवाडी केंद्र शोधा (राज्य व जिल्हा निहाय)',

    // Actions
    searchPlaceholder: 'नाव, नोंदणी क्रमांक, गावावरून शोधा...',
    allCategories: 'सर्व श्रेणी',
    exportCsv: 'सीएसव्ही डाउनलोड करा',
    actions: 'कृती',
    viewProfile: 'प्रोफाईल पहा',
    assess: 'मूल्यमापन करा',
    analyticsAndData: 'विश्लेषण आणि डेटा'
  },

  ta: {
    appName: 'கேர் கனெக்ட்',
    appSubHeader: 'இந்திய அரசு • ICDS முயற்சி',
    smartPlatform: 'ஸ்மார்ட் அங்கன்வாடி தளம்',
    welcomeBack: 'மீண்டும் வருக',
    signInText: 'உங்கள் கேர் கனெக்ட்டில் உள்நுழையவும்',
    selectLanguageLabel: 'மொழியைத் தேர்ந்தெடுக்கவும் (Select Language)',
    emailLabel: 'மின்னஞ்சல் முகவரி',
    passwordLabel: 'கடவுச்சொல்',
    signInBtn: 'டாஷ்போர்டில் உள்நுழைக',
    quickDemoAccounts: 'டெமோ கணக்குகள் (சோதிக்க கிளிக் செய்க):',

    // Sidebar Nav
    navDashboard: 'டாஷ்போர்டு',
    navBeneficiaries: 'பயனாளிகள் பட்டியல்',
    navPregnancy: 'தாய் மற்றும் ANC பராமரிப்பு',
    navEducation: 'முன்பள்ளி கல்வி',
    navWeeklyNutrition: 'வாராந்திர ஊட்டச்சத்து',
    navDecisionEngine: 'முடிவு இயந்திரம்',
    navOperations: 'செயல்பாடுகள் & வருகை',
    navAnalytics: 'பகுப்பாய்வு & அறிக்கைகள்',
    navGisMap: 'ஜிஐஎஸ் அங்கன்வாடி வரைபடம்',
    navSettings: 'அமைப்புகள்',
    darkMode: 'டார்க் மோட்',
    lightMode: 'லைட் மோட்',
    logout: 'வெளியேறு',

    // Dashboard Cards
    totalBeneficiaries: 'மொத்த பதிவு செய்த பயனாளிகள்',
    childrenCount: 'குழந்தைகள் (0-6 ஆண்டுகள்)',
    mothersCount: 'கர்ப்பிணி & பாலூட்டும் தாய்மார்கள்',
    highRiskAlerts: 'அதிக ஆபத்து வழக்குகள்',
    nutritionFulfillment: 'ஊட்டச்சத்து ரேஷன் நிறைவு',
    viewAllBeneficiaries: 'அனைத்து பயனாளிகளையும் காண்க',
    registerNew: 'புதிய பயனாளி பதிவு செய்',

    // Page Titles
    beneficiariesTitle: 'பயனாளிகள் அடைவு',
    beneficiariesSub: 'அங்கன்வாடி பராமரிப்பில் உள்ள குழந்தைகள் மற்றும் தாய்மார்களின் முழு பதிவேடு.',
    educationTitle: 'முன்பள்ளி கல்வி & 14-திறன் பகுப்பாய்வு',
    educationSub: 'மாதாந்திர முன்னேற்றம், பள்ளி தயார்நிலை குறியீடு மற்றும் வருகை.',
    weeklyNutritionTitle: 'வாராந்திர ஊட்டச்சத்து டாஷ்போர்டு',
    weeklyNutritionSub: 'இந்தியாவில் உள்ள அங்கன்வாடி மையங்களின் சராசரி ஊட்டச்சத்து தேவைகள்.',
    searchAnganwadi: 'இந்தியாவின் எந்த அங்கன்வாடி மையத்தையும் தேடவும் (மாநிலம் & மாவட்டம்)',

    // Actions
    searchPlaceholder: 'பெயர், பதிவு எண், ஊர் மூலம் தேடவும்...',
    allCategories: 'அனைத்து பிரிவுகள்',
    exportCsv: 'CSV பதிவிறக்கம்',
    actions: 'செயல்கள்',
    viewProfile: 'சுயவிவரம் காண்க',
    assess: 'மதிப்பீடு செய்',
    analyticsAndData: 'பகுப்பாய்வு மற்றும் தரவு'
  },

  te: {
    appName: 'కేర్ కనెక్ట్',
    appSubHeader: 'భారత ప్రభుత్వం • ICDS కార్యక్రమం',
    smartPlatform: 'స్మార్ట్ అంగన్‌వాడీ ప్లాట్‌ఫారమ్',
    welcomeBack: 'స్వాగతం',
    signInText: 'కేర్ కనెక్ట్‌లో లాగిన్ అవ్వండి',
    selectLanguageLabel: 'యాప్ భాషను ఎంచుకోండి (Select Language)',
    emailLabel: 'ఈమెయిల్ చిరునామా',
    passwordLabel: 'పాస్‌వర్డ్',
    signInBtn: 'డాష్ బోర్డ్‌లోకి ప్రవేశించండి',
    quickDemoAccounts: 'డెమో ఖాతాలు (పరీక్షించడానికి క్లిక్ చేయండి):',

    // Sidebar Nav
    navDashboard: 'డాష్ బోర్డ్',
    navBeneficiaries: 'లబ్ధిదారుల జాబితా',
    navPregnancy: 'తల్లి & ANC సంరక్షణ',
    navEducation: 'పూర్వ ప్రాథమిక విద్య',
    navWeeklyNutrition: 'వారపు పోషణ డాష్‌బోర్డ్',
    navDecisionEngine: 'నిర్ణయ ఇంజిన్',
    navOperations: 'నిర్వహణ & హాజరు',
    navAnalytics: 'విశ్లేషణ & నివేదికలు',
    navGisMap: 'GIS అంగన్‌వాడీ మ్యాప్',
    navSettings: 'సెట్టింగ్‌లు',
    darkMode: 'డార్క్ మోడ్',
    lightMode: 'లైట్ మోడ్',
    logout: 'లాగ్ అవుట్',

    // Dashboard Cards
    totalBeneficiaries: 'మొత్తం నమోదైన లబ్ధిదారులు',
    childrenCount: 'పిల్లలు (0-6 సంవత్సరాలు)',
    mothersCount: 'గర్భిణీ & పాలిచ్చే తల్లులు',
    highRiskAlerts: 'అధిక ప్రమాదకర కేసులు',
    nutritionFulfillment: 'పోషకాహార రేషన్ పంపిణీ',
    viewAllBeneficiaries: 'లబ్ధిదారులందరినీ చూడండి',
    registerNew: 'కొత్త లబ్ధిదారుని నమోదు చేయండి',

    // Page Titles
    beneficiariesTitle: 'లబ్ధిదారుల డైరెక్టరీ',
    beneficiariesSub: 'అంగన్‌వాడీ సంరక్షణలో ఉన్న పిల్లలు మరియు తల్లుల సమగ్ర రిజిస్టర్.',
    educationTitle: 'పూర్వ ప్రాథమిక విద్య & 14-నైపుణ్య విశ్లేషణ',
    educationSub: 'నెలవారీ పురోగతి, పాఠశాల సిద్ధత సూచిక మరియు హాజరు.',
    weeklyNutritionTitle: 'వారపు పోషణ డాష్‌బోర్డ్',
    weeklyNutritionSub: 'భారతదేశంలోని అంగన్‌వాడీ కేంద్రాలలో వారపు సగటు పోషకాహార అవసరాలు.',
    searchAnganwadi: 'భారతదేశంలోని ఏ అంగన్‌వాడీ కేంద్రాన్నైనా శోధించండి (రాష్ట్రం & జిల్లా వారీగా)',

    // Actions
    searchPlaceholder: 'పేరు, రిజిస్ట్రేషన్ సంఖ్య, గ్రామం ద్వారా శోధించండి...',
    allCategories: 'అన్ని రకాలు',
    exportCsv: 'CSV డౌన్‌లోడ్',
    actions: 'చర్యలు',
    viewProfile: 'ప్రొఫైల్ చూడండి',
    assess: 'మూల్యాంకనం చేయండి',
    analyticsAndData: 'విశ్లేషణ & నమోదిత డేటా'
  },

  gu: {
    appName: 'કેર કનેક્ટ',
    appSubHeader: 'ભારત સરકાર • ICDS પહેલ',
    smartPlatform: 'સ્માર્ટ આંગણવાડી પ્લેટફોર્મ',
    welcomeBack: 'સ્વાગત છે',
    signInText: 'કેર કનેક્ટમાં સાઇન ઇન કરો',
    selectLanguageLabel: 'એપ્લિકેશન ભાષા પસંદ કરો (Select Language)',
    emailLabel: 'ઇમેઇલ સરનામું',
    passwordLabel: 'પાસવર્ડ',
    signInBtn: 'ડેશબોર્ડમાં સાઇન ઇન કરો',
    quickDemoAccounts: 'ડેમો ખાતા (ટેસ્ટ કરવા ક્લિક કરો):',

    // Sidebar Nav
    navDashboard: 'ડેશબોર્ડ',
    navBeneficiaries: 'લાભાર્થીઓની યાદી',
    navPregnancy: 'માતા અને પ્રસુતિ પૂર્વેની સંભાળ',
    navEducation: 'પૂર્વ પ્રાથમિક શિક્ષણ',
    navWeeklyNutrition: 'સાપ્તાહિક પોષણ ડેશબોર્ડ',
    navDecisionEngine: 'નિર્ણય એન્જિન',
    navOperations: 'ઓપરેશન્સ અને હાજરી',
    navAnalytics: 'એનાલિટિક્સ અને રિપોર્ટ્સ',
    navGisMap: 'GIS આંગણવાડી નકશો',
    navSettings: 'સેટિંગ્સ',
    darkMode: 'ડાર્ક મોડ',
    lightMode: 'લાઇટ મોડ',
    logout: 'સાઇન આઉટ',

    // Dashboard Cards
    totalBeneficiaries: 'કુલ નોંધાયેલા લાભાર્થીઓ',
    childrenCount: 'બાળકો (0-6 વર્ષ)',
    mothersCount: 'સગર્ભા અને ધાત્રી માતાઓ',
    highRiskAlerts: 'હાઇ રિસ્ક કેસ',
    nutritionFulfillment: 'પોષણ રાશન પૂર્તિ',
    viewAllBeneficiaries: 'તમામ લાભાર્થીઓ જુઓ',
    registerNew: 'નવા લાભાર્થીની નોંધણી કરો',

    // Page Titles
    beneficiariesTitle: 'લાભાર્થી ડિરેક્ટરી',
    beneficiariesSub: 'આંગણવાડી સંભાળ હેઠળના બાળકો અને માતાઓનું સંપૂર્ણ રજિસ્ટર.',
    educationTitle: 'પૂર્વ પ્રાથમિક શિક્ષણ અને 14-કૌશલ્ય વિશ્લેષણ',
    educationSub: 'માસિક પ્રગતિ, શાળા તૈયારી આંક અને હાજરી.',
    weeklyNutritionTitle: 'સાપ્તાહિક પોષણ ડેશબોર્ડ',
    weeklyNutritionSub: 'ભારતમાં આંગણવાડી કેન્દ્રોમાં સરેરાશ પોષણ જરૂરિયાતોનું નિરીક્ષણ.',
    searchAnganwadi: 'ભારતમાં કોઈપણ આંગણવાડી કેન્દ્ર શોધો (રાજ્ય અને જિલ્લા વાર)',

    // Actions
    searchPlaceholder: 'નામ, નોંધણી નંબર, ગામથી શોધો...',
    allCategories: 'તમામ શ્રેણીઓ',
    exportCsv: 'CSV ડાઉનલોડ કરો',
    actions: 'ક્રિયાઓ',
    viewProfile: 'પ્રોફાઇલ જુઓ',
    assess: 'મૂલ્યાંકન કરો',
    analyticsAndData: 'વિશ્લેષણ અને ડેટા'
  },

  ml: {
    appName: 'കെയർ കണക്റ്റ്',
    appSubHeader: 'ഇന്ത്യൻ സർക്കാർ • ഐസിഡിഎസ് സംരംഭം',
    smartPlatform: 'സ്മാർട്ട് അംഗൻവാടി പ്ലാറ്റ്ഫോം',
    welcomeBack: 'വീണ്ടും സ്വാഗതം',
    signInText: 'കെയർ കണക്റ്റിൽ സൈൻ ഇൻ ചെയ്യുക',
    selectLanguageLabel: 'ആപ്പ് ഭാഷ തിരഞ്ഞെടുക്കുക (Select Language)',
    emailLabel: 'ഇമെയിൽ വിലാസം',
    passwordLabel: 'പാസ്‌വേഡ്',
    signInBtn: 'ഡാഷ്ബോർഡിലേക്ക് പ്രവേശിക്കുക',
    quickDemoAccounts: 'ഡെമോ അക്കൗണ്ടുകൾ (പരിശോധിക്കാൻ ക്ലിക്ക് ചെയ്യുക):',

    // Sidebar Nav
    navDashboard: 'ഡാഷ്ബോർഡ്',
    navBeneficiaries: 'ഗുണഭോക്താക്കളുടെ പട്ടിക',
    navPregnancy: 'മാതൃ, ANC പരിചരണം',
    navEducation: 'പ്രീ-സ്കൂൾ വിദ്യാഭ്യാസം',
    navWeeklyNutrition: 'വാരാദ്യ പോഷകാഹാര ഡാഷ്ബോർഡ്',
    navDecisionEngine: 'തീരുമാന ഇൻജിൻ',
    navOperations: 'പ്രവർത്തനങ്ങളും ഹാജരും',
    navAnalytics: 'വിശകലനവും റിപ്പോർട്ടുകളും',
    navGisMap: 'GIS അംഗൻവാടി മാപ്പ്',
    navSettings: 'ക്രമീകരണങ്ങൾ',
    darkMode: 'ഡാർക്ക് മോഡ്',
    lightMode: 'ലൈറ്റ് മോഡ്',
    logout: 'സൈൻ ഔട്ട്',

    // Dashboard Cards
    totalBeneficiaries: 'ആകെ രജിസ്റ്റർ ചെയ്ത ഗുണഭോക്താക്കൾ',
    childrenCount: 'കുട്ടികൾ (0-6 വയസ്സ്)',
    mothersCount: 'ഗർഭിണികളും മുലയൂട്ടുന്ന അമ്മമാരും',
    highRiskAlerts: 'ഉയർന്ന അപകടസാധ്യതയുള്ള കേസുകൾ',
    nutritionFulfillment: 'പോഷകാഹാര റേഷൻ വിതരണം',
    viewAllBeneficiaries: 'എല്ലാ ഗുണഭോക്താക്കളെയും കാണുക',
    registerNew: 'പുതിയ ഗുണഭോക്താവിനെ രജിസ്റ്റർ ചെയ്യുക',

    // Page Titles
    beneficiariesTitle: 'ഗുണഭോക്തൃ ഡയറക്ടറി',
    beneficiariesSub: 'അംഗൻവാടി പരിചരണത്തിലുള്ള കുട്ടികളുടെയും അമ്മമാരുടെയും പൂർണ്ണ രജിസ്റ്റർ.',
    educationTitle: 'പ്രീ-സ്കൂൾ വിദ്യാഭ്യാസവും 14-നൈപുണ്യ വിശകലനവും',
    educationSub: 'പ്രതിമാസ പുരോഗതി, സ്കൂൾ സജ്ജതാ സൂചിക, ഹാജർ നില.',
    weeklyNutritionTitle: 'വാരാദ്യ പോഷകാഹാര ഡാഷ്ബോർഡ്',
    weeklyNutritionSub: 'ഇന്ത്യയിലെ അംഗൻവാടി കേന്ദ്രങ്ങളിലെ ശരാശരി പോഷകാഹാര ആവശ്യകതകൾ.',
    searchAnganwadi: 'ഇന്ത്യയിലെ ഏത് അംഗൻവാടി കേന്ദ്രവും തിരയുക (സംസ്ഥാനം & ജില്ല തിരിച്ച്)',

    // Actions
    searchPlaceholder: 'പേര്, രജിസ്ട്രേഷൻ നമ്പർ, ഗ്രാമം വഴി തിരയുക...',
    allCategories: 'എല്ലാ വിഭാഗങ്ങളും',
    exportCsv: 'CSV ഡൗൺലോഡ്',
    actions: 'നടപടികൾ',
    viewProfile: 'പ്രൊഫൈൽ കാണുക',
    assess: 'വിലയിരുത്തുക',
    analyticsAndData: 'വിശകലനവും വിവരങ്ങളും'
  },

  pa: {
    appName: 'ਕੇਅਰ ਕਨੈਕਟ',
    appSubHeader: 'ਭਾਰਤ ਸਰਕਾਰ • ਆਈਸੀਡੀਐਸ ਪਹਿਲਕਦਮੀ',
    smartPlatform: 'ਸਮਾਰਟ ਆਂਗਣਵਾੜੀ ਪਲੇਟਫਾਰਮ',
    welcomeBack: 'ਜੀ ਆਇਆਂ ਨੂੰ',
    signInText: 'ਆਪਣੇ ਕੇਅਰ ਕਨੈਕਟ ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰੋ',
    selectLanguageLabel: 'ਐਪ ਦੀ ਭਾਸ਼ਾ ਚੁਣੋ (Select Language)',
    emailLabel: 'ਈਮੇਲ ਪਤਾ',
    passwordLabel: 'ਪਾਸਵਰਡ',
    signInBtn: 'ਡੈਸ਼ਬੋਰਡ ਵਿੱਚ ਦਾਖਲ ਹੋਵੋ',
    quickDemoAccounts: 'ਡੇਮੋ ਖਾਤੇ (ਟੈਸਟ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ):',

    // Sidebar Nav
    navDashboard: 'ਡੈਸ਼ਬੋਰਡ',
    navBeneficiaries: 'ਲਾਭਪਾਤਰੀ ਸੂਚੀ',
    navPregnancy: 'ਮਾਤਾ ਅਤੇ ਏਐਨਸੀ ਦੇਖਭਾਲ',
    navEducation: 'ਪ੍ਰੀ-ਸਕੂਲ ਸਿੱਖਿਆ',
    navWeeklyNutrition: 'ਹਫ਼ਤਾਵਾਰੀ ਪੋਸ਼ਣ ਡੈਸ਼ਬੋਰਡ',
    navDecisionEngine: 'ਫੈਸਲਾ ਇੰਜਣ',
    navOperations: 'ਓਪਰੇਸ਼ਨ ਅਤੇ ਹਾਜ਼ਰੀ',
    navAnalytics: 'ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਰਿਪੋਰਟਾਂ',
    navGisMap: 'GIS ਆਂਗਣਵਾੜੀ ਨਕਸ਼ਾ',
    navSettings: 'ਸੈਟਿੰਗਾਂ',
    darkMode: 'ਡਾਰਕ ਮੋਡ',
    lightMode: 'ਲਾਈਟ ਮੋਡ',
    logout: 'ਸਾਈਨ ਆਊਟ',

    // Dashboard Cards
    totalBeneficiaries: 'ਕੁਲ ਰਜਿਸਟਰਡ ਲਾਭਪਾਤਰੀ',
    childrenCount: 'ਬੱਚੇ (0-6 ਸਾਲ)',
    mothersCount: 'ਗਰਭਵਤੀ ਅਤੇ ਦੁੱਧ ਚੁੰਘਾਉਣ ਵਾਲੀਆਂ ਮਾਵਾਂ',
    highRiskAlerts: 'ਉੱਚ ਖਤਰੇ ਵਾਲੇ ਮਾਮਲੇ',
    nutritionFulfillment: 'ਪੋਸ਼ਣ ਰਾਸ਼ਨ ਪੂਰਤੀ',
    viewAllBeneficiaries: 'ਸਾਰੇ ਲਾਭਪਾਤਰੀ ਵੇਖੋ',
    registerNew: 'ਨਵਾਂ ਲਾਭਪਾਤਰੀ ਰਜਿਸਟਰ ਕਰੋ',

    // Page Titles
    beneficiariesTitle: 'ਲਾਭਪਾਤਰੀ ਡਾਇਰੈਕਟਰੀ',
    beneficiariesSub: 'ਆਂਗਣਵਾੜੀ ਦੇਖਭਾਲ ਅਧੀਨ ਬੱਚਿਆਂ ਅਤੇ ਮਾਵਾਂ ਦਾ ਮੁਕੰਮਲ ਰਜਿਸਟਰ।',
    educationTitle: 'ਪ੍ਰੀ-ਸਕੂਲ ਸਿੱਖਿਆ ਅਤੇ 14-ਹੁਨਰ ਵਿਸ਼ਲੇਸ਼ਣ',
    educationSub: 'ਮਹੀਨਾਵਾਰ ਪ੍ਰਗਤੀ, ਸਕੂਲ ਤਿਆਰੀ ਸੂਚਕਾਂਕ ਅਤੇ ਹਾਜ਼ਰੀ।',
    weeklyNutritionTitle: 'ਹਫ਼ਤਾਵਾਰੀ ਪੋਸ਼ਣ ਡੈਸ਼ਬੋਰਡ',
    weeklyNutritionSub: 'ਭਾਰਤ ਵਿੱਚ ਆਂਗਣਵਾੜੀ ਕੇਂਦਰਾਂ ਵਿੱਚ ਔਸਤ ਪੋਸ਼ਣ ਸੰਬੰਧੀ ਜ਼ਰੂਰਤਾਂ।',
    searchAnganwadi: 'ਭਾਰਤ ਦੇ ਕਿਸੇ ਵੀ ਆਂਗਣਵਾੜੀ ਕੇਂਦਰ ਦੀ ਖੋਜ ਕਰੋ (ਰਾਜ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਵਾਰ)',

    // Actions
    searchPlaceholder: 'ਨਾਮ, ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰਬਰ, ਪਿੰਡ ਨਾਲ ਖੋਜੋ...',
    allCategories: 'ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ',
    exportCsv: 'CSV ਡਾਊਨਲੋਡ ਕਰੋ',
    actions: 'ਕਾਰਵਾਈਆਂ',
    viewProfile: 'ਪ੍ਰੋਫਾਈਲ ਵੇਖੋ',
    assess: 'ਮੁਲਾਂਕਣ ਕਰੋ',
    analyticsAndData: 'ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਡੇਟਾ'
  }
};
