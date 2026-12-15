// คัดลอกไฟล์นี้เป็น config.js สำหรับทดสอบในเครื่อง (ไฟล์ config.js ถูกกันไว้ใน .gitignore แล้ว)
// เมื่อโฮสต์บน GitHub Pages ระบบ GitHub Actions จะสร้างไฟล์ config.js ให้อัตโนมัติจาก GitHub Secrets
window.LONGDI_CONFIG = {
  geminiApiKey: "",
  // (ทางเลือกที่ปลอดภัยสูงสุด) หากใช้ Cloudflare Worker / Proxy URL ให้ใส่ลิงก์ที่นี่แทนการใส่คีย์ตรง
  geminiProxyUrl: ""
};
