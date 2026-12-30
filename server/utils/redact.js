// Best-effort masking before text leaves our server.
export function redact(text) {
  return text
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)*/g, '[id]')
    .replace(/((?:password|passcode|pwd|m?pin|cvv|otp|पासवर्ड|पिन|ओटीपी)\s*(?:is|:|=|-|है)\s*)\S+/gi, '$1[hidden]')
    .replace(/(https?:\/\/[^\s?#]+)[?#]\S*/gi, '$1')
    .replace(/\p{Nd}(?:[ -]?\p{Nd}){3,}/gu, '[number]');
}
