export const languages = [
  { code: 'en', name: 'English', flag: '🇮🇳' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' }
];

export const translations = {
  en: {
    title: "Q-Secure Payment Portal",
    transactionDetails: "Transaction Details",
    amount: "Amount",
    receiver: "Receiver",
    selectPurpose: "Select Payment Purpose",
    searchPlaceholder: "Search purposes...",
    purposes: {
      friendsFamily: "Friends/Family",
      educationFees: "Education Fees",
      groceriesBills: "Groceries Bills",
      petrolBills: "Petrol Bills",
      restaurantsCanteens: "Restaurants/Canteens",
      debtClearing: "Debt Clearing",
      forcedTransactions: "Forced Transactions"
    },
    purposeInfo: {
      friendsFamily: "Send money to friends, family members, or close relatives for personal purposes like gifts, support, or shared expenses.",
      educationFees: "Pay for educational expenses including school fees, college tuition, course fees, books, or other academic-related costs.",
      groceriesBills: "Payment for grocery shopping, supermarket bills, food items, household essentials, and daily necessities.",
      petrolBills: "Fuel payments for petrol, diesel, gas stations, vehicle refueling, or transportation-related fuel expenses.",
      restaurantsCanteens: "Payments for dining, restaurant bills, food delivery, canteen meals, or any food service establishments.",
      debtClearing: "Clearing outstanding debts, loan repayments, credit settlements, or any financial obligation payments.",
      forcedTransactions: "Emergency or urgent payments, mandatory transactions, or payments made under specific requirements or constraints."
    },
    info: "Info",
    proceedToPay: "Proceed to Pay",
    selectPurposeFirst: "Please select a payment purpose to continue"
  },
  hi: {
    title: "Q-Secure पेमेंट पोर्टल",
    transactionDetails: "लेन-देन विवरण",
    amount: "राशि",
    receiver: "प्राप्तकर्ता",
    selectPurpose: "भुगतान उद्देश्य चुनें",
    searchPlaceholder: "उद्देश्य खोजें...",
    purposes: {
      friendsFamily: "मित्र/परिवार",
      educationFees: "शिक्षा शुल्क",
      groceriesBills: "किराना बिल",
      petrolBills: "पेट्रोल बिल",
      restaurantsCanteens: "रेस्टोरेंट/कैंटीन",
      debtClearing: "ऋण निपटान",
      forcedTransactions: "अनिवार्य लेन-देन"
    },
    purposeInfo: {
      friendsFamily: "व्यक्तिगत उद्देश्यों जैसे उपहार, सहायता या साझा खर्च के लिए मित्रों, परिवार के सदस्यों या करीबी रिश्तेदारों को पैसे भेजें।",
      educationFees: "स्कूल फीस, कॉलेज ट्यूशन, कोर्स फीस, किताबें या अन्य शैक्षणिक संबंधित लागतों सहित शैक्षिक खर्चों के लिए भुगतान।",
      groceriesBills: "किराना खरीदारी, सुपरमार्केट बिल, खाद्य सामग्री, घरेलू जरूरी वस्तुओं और दैनिक आवश्यकताओं के लिए भुगतान।",
      petrolBills: "पेट्रोल, डीजल, गैस स्टेशन, वाहन ईंधन भरने या परिवहन संबंधी ईंधन खर्च के लिए ईंधन भुगतान।",
      restaurantsCanteens: "भोजन, रेस्टोरेंट बिल, फूड डिलीवरी, कैंटीन भोजन या किसी भी खाद्य सेवा प्रतिष्ठान के लिए भुगतान।",
      debtClearing: "बकाया ऋण, ऋण चुकौती, क्रेडिट निपटान या किसी भी वित्तीय दायित्व भुगतान को साफ़ करना।",
      forcedTransactions: "आपातकालीन या तत्काल भुगतान, अनिवार्य लेन-देन, या विशिष्ट आवश्यकताओं या बाधाओं के तहत किए गए भुगतान।"
    },
    info: "जानकारी",
    proceedToPay: "भुगतान के लिए आगे बढ़ें",
    selectPurposeFirst: "जारी रखने के लिए कृपया भुगतान उद्देश्य चुनें"
  },
  te: {
    title: "Q-Secure చెల్లింపు పోర్టల్",
    transactionDetails: "లావాదేవీ వివరాలు",
    amount: "మొత్తం",
    receiver: "స్వీకరించేవారు",
    selectPurpose: "చెల్లింపు ఉద్దేశ్యం ఎంచుకోండి",
    searchPlaceholder: "ఉద్దేశ్యాలు వెతకండి...",
    purposes: {
      friendsFamily: "స్నేహితులు/కుటుంబం",
      educationFees: "విద్య రుసుములు",
      groceriesBills: "కిరాణా బిల్లులు",
      petrolBills: "పెట్రోల్ బిల్లులు",
      restaurantsCanteens: "రెస్టారెంట్లు/క్యాంటీన్లు",
      debtClearing: "రుణ పరిష్కారం",
      forcedTransactions: "బలవంతపు లావాదేవీలు"
    },
    purposeInfo: {
      friendsFamily: "బహుమతులు, మద్దతు లేదా భాగస్వామ్య ఖర్చుల వంటి వ్యక్తిగత ప్రయోజనాల కోసం స్నేహితులు, కుటుంబ సభ్యులు లేదా సన్నిహిత బంధువులకు డబ్బు పంపండి.",
      educationFees: "పాఠశాల రుసుములు, కళాశాల ట్యూషన్, కోర్సు రుసుములు, పుస్తకాలు లేదా ఇతర విద్యా సంబంధిత ఖర్చులతో సహా విద్యా ఖర్చులకు చెల్లింపు.",
      groceriesBills: "కిరాణా దుకాణం, సూపర్ మార్కెట్ బిల్లులు, ఆహార పదార్థాలు, గృహావసరాలు మరియు రోజువారీ అవసరాలకు చెల్లింపు.",
      petrolBills: "పెట్రోల్, డీజిల్, గ్యాస్ స్టేషన్లు, వాహనాల ఇంధనం లేదా రవాణా సంబంధిత ఇంధన ఖర్చులకు ఇంధన చెల్లింపులు.",
      restaurantsCanteens: "భోజనం, రెస్టారెంట్ బిల్లులు, ఫుడ్ డెలివరీ, క్యాంటీన్ భోజనం లేదా ఏదైనా ఫుడ్ సర్వీస్ సంస్థలకు చెల్లింపులు.",
      debtClearing: "బకాయి రుణాలు, రుణ తిరిగి చెల్లింపులు, క్రెడిట్ సెటిల్మెంట్లు లేదా ఏదైనా ఆర్థిక బాధ్యత చెల్లింపులను క్లియర్ చేయడం.",
      forcedTransactions: "అత్యవసర లేదా తక్షణ చెల్లింపులు, తప్పనిసరి లావాదేవీలు లేదా నిర్దిష్ట అవసరాలు లేదా పరిమితుల కింద చేసిన చెల్లింపులు."
    },
    info: "సమాచారం",
    proceedToPay: "చెల్లింపుకు కొనసాగండి",
    selectPurposeFirst: "కొనసాగడానికి దయచేసి చెల్లింపు ఉద్దేశ్యం ఎంచుకోండి"
  }
};