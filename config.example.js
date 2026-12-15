// คัดลอกไฟล์นี้เป็น config.js สำหรับทดสอบในเครื่อง (ไฟล์ config.js ถูกกันไว้ใน .gitignore แล้ว)
// บน GitHub Pages ไม่มีการฝังคีย์: ผู้ใช้กรอก Gemini API Key ของตัวเองบนหน้าเว็บ (เก็บใน localStorage ของเบราว์เซอร์)
window.LONGDI_CONFIG = {
  geminiApiKey: "", // ใส่คีย์ของคุณใน config.js (ห้าม commit คีย์จริง)
  // (ทางเลือกที่ปลอดภัยสูงสุด) หากใช้ Cloudflare Worker / Proxy URL ให้ใส่ลิงก์ที่นี่แทนการใส่คีย์ตรง
  geminiProxyUrl: ""
};
