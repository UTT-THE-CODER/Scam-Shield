const TEXT = {
  en: {
    otp: 'Do not share any OTP. Banks and delivery firms should not ask for it by message.',
    password_pin: 'Do not share your password, PIN or CVV.',
    credentials_under_pressure: 'Pause. Pressure to share a secret code is a strong warning sign.',
    urgency: 'Do not rush. Check with the organisation using its official app or number.',
    payment: 'Do not pay until you have verified who is asking.',
    prize: 'Do not pay or share details to claim a prize.',
    apk: 'Do not install apps from links or files. Use the official app store.',
    suspicious_url: 'Do not open the link. Type the official address yourself.',
    multiple_url_signs: 'This link has several warning signs. Do not enter any details on it.',
    none: 'Stay careful and verify the sender before acting.',
    report: 'If you lost money or shared details in India, call 1930 or report at cybercrime.gov.in.',
    found: 'This has warning signs often seen in scams. See the advice below.',
    clear: 'No obvious warning signs were found. This does not guarantee it is safe.',
  },
  hi: {
    otp: 'कोई भी OTP साझा न करें। बैंक या डिलीवरी कंपनी को संदेश में OTP नहीं माँगना चाहिए।',
    password_pin: 'अपना पासवर्ड, पिन या CVV साझा न करें।',
    credentials_under_pressure: 'रुकिए। गुप्त कोड के लिए दबाव डालना धोखे का बड़ा संकेत है।',
    urgency: 'जल्दबाज़ी न करें। आधिकारिक ऐप या नंबर से जाँच करें।',
    payment: 'माँगने वाले की पुष्टि किए बिना भुगतान न करें।',
    prize: 'इनाम पाने के लिए पैसे या जानकारी न दें।',
    apk: 'लिंक या फ़ाइल से ऐप इंस्टॉल न करें। आधिकारिक ऐप स्टोर का उपयोग करें।',
    suspicious_url: 'लिंक न खोलें। आधिकारिक पता खुद टाइप करें।',
    multiple_url_signs: 'इस लिंक में कई खतरे के संकेत हैं। इस पर कोई जानकारी न डालें।',
    none: 'सावधान रहें और कुछ भी करने से पहले भेजने वाले की पुष्टि करें।',
    report: 'भारत में पैसे गए हों या जानकारी साझा हुई हो, तो 1930 पर कॉल करें या cybercrime.gov.in पर शिकायत करें।',
    found: 'इसमें धोखाधड़ी में आम तौर पर दिखने वाले संकेत हैं। नीचे दी गई सलाह देखें।',
    clear: 'कोई स्पष्ट खतरे का संकेत नहीं मिला। इसका मतलब यह नहीं कि यह सुरक्षित है।',
  },
};

export const recommendations = (ids, lang) =>
  [...(ids.length ? ids : ['none']), 'report'].map((id) => TEXT[lang][id]);

export const fallback = (ids, lang) => TEXT[lang][ids.length ? 'found' : 'clear'];
