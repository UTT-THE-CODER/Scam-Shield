// Edit weights and patterns here. Any matching pattern triggers the rule once.
export const RULES = [
  { id: 'urgency', label: 'Urgency or threats', points: 15, patterns: [
    /\b(urgent(ly)?|immediately|right now|within \d+ ?(hours?|hrs?|minutes?|mins?)|expires? today|last chance|(will be|has been) (blocked|suspended|closed|disconnected)|legal action|arrest(ed)?)\b/i,
    /(तुरंत|अभी|आज ही|बंद हो जाएगा|ब्लॉक|गिरफ्तार)/, /\b(turant|abhi|jaldi|band ho ja(ye|e)ga)\b/i ] },
  { id: 'otp', label: 'OTP request', points: 30, patterns: [
    /\b(share|send|tell|give|provide|enter|forward|reply with|bata(o|en|iye)?|bhej(o|en|iye)?)\b[^.!?\n]{0,40}\botp\b/i,
    /\botp\b[^.!?\n]{0,30}\b(share|send|bata(o|en|iye)?|bhej(o|en|iye)?)\b/i,
    /(OTP|ओटीपी)[^।.!?\n]{0,30}(बताएं|बताइए|बताओ|भेजें|भेजिए|भेजो|साझा करें)/i ] },
  { id: 'password_pin', label: 'Password or PIN request', points: 30, patterns: [
    /\b(share|send|tell|give|provide|enter|confirm|verify|update|reply with)\b[^.!?\n]{0,40}\b(password|passcode|m?pin|upi pin|atm pin|cvv)\b(?! ?code)/i,
    /(पासवर्ड|पिन)[^।.!?\n]{0,30}(बताएं|बताइए|भेजें|साझा करें|दर्ज करें)/ ] },
  { id: 'payment', label: 'Suspicious payment demand', points: 20, patterns: [
    /\b(pay|send|transfer|deposit)\b[^!?\n]{0,30}(₹|\brs\.? ?\d|\binr\b|\bfees?\b|\bcharges?\b|\bamount\b|\bmoney\b)/i,
    /\b(registration|processing|security|joining|verification|delivery) (fee|charge|deposit)\b/i,
    /(शुल्क|पैसे|रुपये)[^।.!?\n]{0,30}(भेजें|जमा करें|भुगतान करें)/ ] },
  { id: 'prize', label: 'Lottery or prize claim', points: 20, patterns: [
    /\b(lottery|lucky draw|jackpot|you('ve| have)? won|winner|claim your (prize|reward|gift)|cash prize)\b/i,
    /(लॉटरी|इनाम|आपने जीत)/ ] },
  { id: 'apk', label: 'Unknown APK download request', points: 25, patterns: [
    /\.apk\b/i, /\b(download|install)\b[^.!?\n]{0,30}\bapk\b/i ] },
];

export const URL_RULE = { id: 'suspicious_url', label: 'Suspicious URL pattern', points: 25 };
export const COMBO_RULE = { id: 'credentials_under_pressure', label: 'Secret code demanded under pressure', points: 15 };

// Extra points when one link shows several signs: two give Medium, three or more give High.
export const stackedRule = (count) =>
  count < 2 ? null : { id: 'multiple_url_signs', label: 'Several warning signs in one link', points: count >= 3 ? 35 : 20 };
