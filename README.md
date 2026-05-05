# Pornthep Nivatyakul — Personal Site

เว็บส่วนตัวสำหรับนำเสนอบริการที่ปรึกษาด้าน AI & Process Improvement
รองรับสองภาษา (EN / TH) — ใช้ภาษาตามผู้ใช้คลิกเลือก จำค่าด้วย localStorage

## โครงสร้างไฟล์

```
website/
├── index.html        ← Landing (Hero, Services, Featured Case, CTA)
├── awards.html       ← Awards & Recognition (กริดใบประกาศ + lightbox)
├── about.html        ← Career timeline, Education, Certifications, Volunteer
├── contact.html      ← Contact info + Engagement models
├── 404.html          ← Not found page
├── README.md         ← ไฟล์นี้
└── assets/
    ├── style.css     ← Theme: warm consultant (cream + brown + gold)
    ├── script.js     ← Language toggle + image lightbox
    └── images/       ← ใบประกาศและรูปประกอบ (resized 1024px, ~80–180 KB ต่อรูป)
```

## วิธี deploy ขึ้น GitHub Pages — `kaebmoo.github.io`

> ใช้ **User site** (ฟรี ไม่จำกัด, URL: `https://kaebmoo.github.io`)

### ครั้งแรก (ถ้ายังไม่เคยทำ)

1. ไปที่ [github.com](https://github.com) แล้ว login ด้วย account `kaebmoo`
2. คลิก `New repository` (ปุ่มสีเขียว)
3. ตั้งชื่อ repo ว่า **`kaebmoo.github.io`** — ชื่อต้องตรงกับ username เป๊ะ
4. เลือก **Public** (ต้อง Public เท่านั้น สำหรับ free plan)
5. **ไม่ต้อง** ติ๊ก `Add README` (เราจะ push ของเราเอง)
6. คลิก `Create repository`

### Push เนื้อหาเว็บขึ้น GitHub

เปิด Terminal บน Mac ของคุณ:

```bash
cd ~/Library/CloudStorage/OneDrive-Personal/Me/Resume/website

# เริ่มต้น git ถ้ายังไม่เคย
git init
git branch -M main

# Connect กับ remote (เปลี่ยน URL ตาม repo ที่สร้างจริง)
git remote add origin https://github.com/kaebmoo/kaebmoo.github.io.git

# Add ทุกไฟล์ commit
git add .
git commit -m "Initial site"

# Push
git push -u origin main
```

GitHub จะใช้เวลาประมาณ 1–2 นาทีในการ build เว็บ
หลังจากนั้น เว็บจะอยู่ที่ **https://kaebmoo.github.io**

### อัปเดตเนื้อหาในอนาคต

```bash
cd ~/Library/CloudStorage/OneDrive-Personal/Me/Resume/website
git add .
git commit -m "Update content"
git push
```

## Custom domain (ถ้าจะซื้อในอนาคต)

ถ้าต้องการใช้ domain ของตัวเอง เช่น `pornthep.com`:

1. ซื้อ domain จาก Namecheap, Cloudflare Registrar, GoDaddy ฯลฯ (~10–15 USD/ปี)
2. สร้างไฟล์ชื่อ `CNAME` ใน root ของ repo มีบรรทัดเดียว: `pornthep.com`
3. ตั้งค่า DNS records ที่ผู้ขาย domain:
   - `A` records ชี้ไป: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - หรือ `CNAME` `www` ชี้ไป `kaebmoo.github.io`
4. ใน GitHub repo → Settings → Pages → ใส่ custom domain → ติ๊ก Enforce HTTPS

## การทดสอบบนเครื่อง (ก่อน push)

วิธีง่ายสุด — Python built-in:

```bash
cd ~/Library/CloudStorage/OneDrive-Personal/Me/Resume/website
python3 -m http.server 8000
```

แล้วเปิด browser ไปที่ http://localhost:8000

## สิ่งที่ควรปรับเองในอนาคต

- เพิ่มรูปโปรไฟล์ตัวเองในหน้า About (จะดูน่าเชื่อถือมากขึ้น)
- เพิ่มลิงก์ไป LinkedIn บน footer และหน้า Contact
- เพิ่ม Open Graph image (สำหรับเวลา paste ลิงก์ใน LINE/Slack/Facebook จะมี preview สวย)
- ถ้าต้องการ analytics ให้ใส่ Google Analytics หรือ Plausible (ฟรีตัวเลือกหนึ่ง)

## License

© 2025 Pornthep Nivatyakul. All rights reserved.
