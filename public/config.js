/* ตั้งค่าเว็บไซต์ : แก้ไฟล์นี้ได้เลย ไม่ต้องแตะ index.html */
window.KLANG_CONFIG = {
  // สโลแกนต่อท้ายชื่อเว็บที่แถบบน (หน้าแรก) ถ้าเว้นว่างจะไม่แสดง
  slogan: 'เรียนฟรี เข้าใจจริง ป.1–ม.6',
  // โทเคน Cloudflare Web Analytics เช่น 'a1b2c3d4e5f6...' ถ้าเว้นว่างจะไม่โหลดสคริปต์
  cfBeacon: '5626784f08674aae9686cccb7c542995',
  // รูป QR สำหรับรับเงินสนับสนุน
  donateQR: 'img/donate-qr.png',
  // ชื่อที่จะแสดงใต้ QR ถ้าเว้นว่างจะไม่แสดง
  donateName: '',
  // Google Form สำหรับความคิดเห็นและแจ้งข้อผิดพลาด
  feedbackForm: {
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSfoMfMmqnv7cK8RkHDa3QxDkwcI_1GYc1OBLs-CW9fToU20vg/viewform',
    typeEntry: 'entry.823328749',   // คำถาม "ประเภท"
    pageEntry: 'entry.1449205005',  // คำถาม "ตำแหน่งในเว็บ"
    typeChat: 'ความคิดเห็น / คำชม',
    typeError: 'แจ้งข้อผิดพลาด'
  },
  // ข้อมูลผู้จัดทำ : ช่องที่ยังไม่มีให้ใส่ '-' (จะแสดงเป็น - และกดไม่ได้) พอมีแล้วค่อยแก้เป็นชื่อบัญชีหรือลิงก์
  creator: {
    name: 'ทีมคลังความรู้ (บอล)',
    about: 'ทำขึ้นเพื่อให้นักเรียนทุกคนได้เรียนฟรีทุกวิชา ตั้งแต่ ป.1–ม.6 ไม่ต้องสมัคร',
    facebook: '-',        // ลิงก์ Facebook Page เช่น 'https://facebook.com/xxxx'
    line: 'pingmaster',   // LINE ID ส่วนตัว (ไม่มี @) · LINE OA ใส่ '@xxxx' · หรือลิงก์ https://lin.ee/xxxx
    instagram: 'pz_markshop',
    tiktok: 'pz_markshop',          // ชื่อบัญชี TikTok ไม่ต้องใส่ @
    email: 'ping_1404@hotmail.com'
  },
  // เก็บสถิติไปที่ Worker (ต้องมีระบบหลังบ้าน) : ตอนนี้ปิดไว้
  track: false
};
