export const CONTENT = {
  en: {
    nav: {
      links: ["Home", "Pricing", "Our Work", "Insights", "Contact Us"],
      hrefs: ["/", "/pricing", "/work", "/insights", "/contact"],
      cta: "Get My Free Demo",
    },
    // Home-page "Beyond websites" rows (Capabilities). One row per kind of build.
    capabilities: {
      statement: "A customer messages at midnight. The site answers, takes the booking, writes the job card and sends the invoice. You read about it over breakfast.",
      title: "Websites are where most clients start.",
      sub: "We also build the software behind them: business tools, AI, data and the automations that join it all up.",
      items: [
        { title: "Websites & online shops", body: "Landing pages, local business sites, booking and e-commerce. Redesigns and speed fixes too, if you already have a site." },
        { title: "Domains & SEO", body: "Tell us your domain and we take it from there: setup, renewals, and the SEO work that helps people find you on Google." },
        { title: "Custom software", body: "Business tools shipped in short sprints. You use working software early and steer it as it grows, instead of signing off a spec and waiting." },
        { title: "AI features", body: "Assistants that answer from your own data: stock, bookings, policies. When an off-the-shelf model is not good enough, we train one on your data." },
        { title: "Web scraping & data", body: "Prices, listings or records pulled from the web into a clean sheet or database, on a schedule, without copy and paste." },
        { title: "Dashboards & analytics", body: "Sales, stock and bookings on one screen, so the numbers you check every morning are already there." },
        { title: "Automations", body: "The repetitive jobs, done for you. A LINE message becomes a job card; a paid order sends its own invoice." },
        { title: "Reverse engineering", body: "An old system with no documentation? We work out how it behaves and what its data means, then connect to it or replace it." },
        { title: "Mobile apps", body: "Android and Flutter apps, like VHELP for VIT Chennai students and the sales app for the Jewelry Management System." },
      ],
      ask: { title: "Not sure which one you need?", body: "Tell us what takes up your time and we'll tell you what we would build." },
    },
    how: {
      title: "You see the work before you spend anything.",
      sub: "Four steps, and what each one costs you.",
      payLabel: "You pay",
      steps: [
        { title: "Tell us about your business", body: "Book a call or send a message with what you need. It takes a couple of minutes and commits you to nothing.", pay: "฿0", payNote: "" },
        { title: "We build your demo", body: "We design and build a working homepage for your business, then walk you through it on a call.", pay: "฿0", payNote: "" },
        { title: "Live within 7 days", body: "If you like it, we build the rest and launch within a week. If you don't, you walk away owing nothing.", pay: "฿2,000", payNote: "and up, if you say yes" },
        { title: "Change anything, any time", body: "Don't like something? Tell us and we redo it, as many times as you ask. The monthly fee covers every change, plus maintenance and keeping your site up and running.", pay: "฿200", payNote: "a month and up, redos included" },
      ],
    },
    portfolio: {
      title: "Selected work",
      sub: "Client sites, business software and products we have built and still maintain.",
      projects: [
        {
          id: "emporium-tailors",
          name: "Emporium Tailors",
          category: "Website for a Sukhumvit tailor",
          desc: "A bilingual website for a Bangkok tailor trading since 2002: collections, offers, style guides and a direct line to the shop.",
          stats: ["English + Thai", "Client website", "Live"],
          cta: "Visit the live site",
          href: "https://emporiumtailors.com/",
          images: [
            { src: "/portfolio/emporiumtailors-1.webp", alt: "Emporium Tailors home page with two models in bespoke suits" },
            { src: "/portfolio/emporiumtailors-2.webp", alt: "Emporium Tailors product page for a red overcoat" },
          ],
        },
        {
          id: "jms",
          name: "Jewelry Management System",
          category: "ERP and CRM, Bangkok",
          desc: "A full ERP and CRM built for Sparkling Gems Co. Ltd. in Bangkok: inventory, quotations, invoicing and a mobile app for the sales team, replacing a legacy platform end to end.",
          stats: ["FastAPI + PostgreSQL", "Role-based access", "Flutter mobile app"],
          cta: "Discuss a similar build",
          href: null,
          images: [
            { src: "/portfolio/jms-2.webp", alt: "Job cards in the Jewelry Management System, with a production order open" },
            { src: "/portfolio/jms-1.webp", alt: "Sign-in screen of the Jewelry Management System" },
          ],
        },
        {
          id: "vhelp",
          name: "VHELP",
          category: "Android app and landing site",
          desc: "The campus app for VIT Chennai students: attendance, exams and marks in one place, used by more than 1,260 students every day.",
          stats: ["1,260+ daily users", "Android app", "Landing site"],
          cta: "Visit the site",
          href: "https://app.vhelpcc.com",
          images: [
            { src: "/portfolio/vhelp-1.webp", alt: "VHELP landing page with three phones showing the student timetable" },
            { src: "/portfolio/vhelp-2.webp", alt: "VHELP campus screens: food outlets, repairs, lost and found, clubs" },
          ],
        },
        {
          id: "aditya-bharti",
          name: "Aditya Bharti",
          category: "Personal site",
          desc: "The founder's own portfolio: work history, projects and résumé in one place.",
          stats: ["Portfolio", "Live"],
          cta: "View the portfolio",
          href: "https://adityabharti.pages.dev",
          images: [
            { src: "/portfolio/adityabharti-1.webp", alt: "Aditya Bharti's portfolio home page" },
            { src: "/portfolio/adityabharti-2.webp", alt: "About page of Aditya Bharti's portfolio" },
          ],
        },
      ]
    },
    contact: {
      title: "Get In Touch",
      sub: "Ready to see your website before you pay for it? Book a free demo call or send us a message.",
      fields: { name: "Your name", email: "Email address", biz: "Business name", msg: "Tell us about your business..." },
      send: "Send message",
      sending: "Sending...",
      sent: "Message sent. We'll reply within a day.",
      book: "Book Your Free Demo",
      labels: { email: "Email", phone: "Phone", line: "Line", address: "Address" },
    },
  },
  th: {
    nav: {
      links: ["หน้าแรก", "ราคา", "ผลงานของเรา", "บทความ", "ติดต่อเรา"],
      hrefs: ["/", "/pricing", "/work", "/insights", "/contact"],
      cta: "จองการโทรฟรี",
    },
    hero: {
      badge: "ออกแบบเว็บไซต์มืออาชีพ · กรุงเทพฯ",
      line1: "ธุรกิจของคุณ",
      line2: "สวยงามบนโลกออนไลน์",
      sub: "เราสร้างเว็บไซต์ที่รวดเร็วและทันสมัยสำหรับธุรกิจไทย ราคาเหมาะสม ดีไซน์สะอาดงาม และบริการดูแลรายเดือนจากนักพัฒนาจริงๆ",
      cta1: "จองการโทรฟรี",
      cta2: "ดูแพ็กเกจ",
      stats: [
        { val: "฿2,000", label: "เริ่มต้นที่" },
        { val: "7 วัน", label: "เสร็จภายใน" },
        { val: "รายเดือน", label: "บริการดูแล" },
      ],
      trust: ["รองรับมือถือ", "พร้อมสำหรับ SEO", "ส่งมอบรวดเร็ว", "ดูแลรายเดือน"],
    },
    services: {
      title: "สิ่งที่เราสร้าง",
      sub: "โซลูชันดิจิทัลระดับพรีเมียมที่ปรับให้เข้ากับอุตสาหกรรมของคุณ",
      items: [
        { icon: "Utensils", title: "เว็บไซต์ร้านอาหาร", desc: "แสดงเมนู รับจองโต๊ะออนไลน์ และแกลเลอรีอาหารที่สวยงาม" },
        { icon: "Scissors", title: "ซาลอนและความงาม", desc: "เมนูบริการ ระบบจองคิว และการสร้างแบรนด์ที่หรูหรา" },
        { icon: "Shirt", title: "ร้านตัดเสื้อและแฟชั่น", desc: "หน้าร้านดิจิทัลเฉพาะตัว คู่มือวัดตัว และระบบสอบถาม" },
        { icon: "Store", title: "เว็บไซต์ธุรกิจ", desc: "โปรไฟล์บริษัท การสร้างยอดขาย และความน่าเชื่อถือ" },
        { icon: "ShoppingCart", title: "อีคอมเมิร์ซ", desc: "ร้านค้าออนไลน์ที่สร้างมาเพื่อเพิ่มยอดขายและจัดการง่าย" },
        { icon: "Database", title: "ระบบหลังบ้าน", desc: "แดชบอร์ดและฐานข้อมูลเฉพาะตัวโดยใช้ Supabase" },
      ],
    },
    how: {
      title: "วิธีการทำงาน",
      sub: "สามขั้นตอนง่ายๆ จากไม่มีเว็บไซต์ สู่การเติบโตออนไลน์",
      steps: [
        { n: "01", title: "เราค้นหาธุรกิจของคุณ", body: "เราติดต่อธุรกิจท้องถิ่นโดยตรง หรือคุณติดต่อเรา เราตรวจสอบตัวตนออนไลน์ปัจจุบันและระบุสิ่งที่ขาดหายไป" },
        { n: "02", title: "เราสร้างเว็บไซต์ให้คุณ", body: "ภายในไม่กี่วัน เว็บไซต์เฉพาะตัวของคุณได้รับการออกแบบและพัฒนา รองรับมือถือ โหลดเร็ว สร้างมาเพื่อลูกค้าจริงๆ" },
        { n: "03", title: "ธุรกิจของคุณเติบโตออนไลน์", body: "เราเปิดตัวเว็บไซต์ รับฟีดแบ็ก และดูแลรักษาทุกเดือนให้ทุกอย่างอัปเดต ปลอดภัย และทำงานได้ดีเสมอ" },
      ],
    },
    portfolio: {
      title: "ผลงานที่โดดเด่น",
      sub: "ดูว่าเราเปลี่ยนธุรกิจให้ประสบความสำเร็จในยุคดิจิทัลได้อย่างไร",
      projects: [
        {
          id: "emporium-tailors",
          name: "Emporium Tailors",
          category: "ออกแบบเว็บไซต์และ SEO",
          desc: "การเปลี่ยนแปลงทางดิจิทัลอย่างเต็มรูปแบบสำหรับร้านตัดเสื้อชื่อดังในสุขุมวิท เราส่งมอบประสบการณ์ที่รวดเร็วและรองรับมือถือเป็นหลัก ซึ่งทำให้ยอดสอบถามการจองเพิ่มขึ้นสามเท่าในแต่ละเดือน",
          stats: ["ยอดสอบถามการจองเพิ่ม 3 เท่า", "คะแนน Lighthouse 99/100", "เปิดตัวใน 7 วัน"],
          cta: "ดูผลงาน",
          href: "https://emporiumtailors.com/",
          images: ["/portfolio/emporiumtailors-1.webp", "/portfolio/emporiumtailors-2.webp"],
        },
      ]
    },
    nextSuccess: {
      title: "ความสำเร็จต่อไปอาจเป็นคุณ",
      sub: "พร้อมที่จะพลิกโฉมธุรกิจของคุณด้วยตัวตนดิจิทัลระดับพรีเมียมหรือยัง?",
      cta: "เริ่มต้นโปรเจกต์ของคุณ",
    },
    contact: {
      title: "ติดต่อเรา",
      sub: "มีคำถาม หรืออยากดู demo ฟรีสำหรับธุรกิจของคุณ? ติดต่อเราได้เลย ไม่มีพันธะใดๆ",
      fields: { name: "ชื่อของคุณ", email: "อีเมล", biz: "ชื่อธุรกิจ", msg: "บอกเราเกี่ยวกับธุรกิจของคุณ..." },
      send: "ส่งข้อความ",
      sending: "กำลังส่ง...",
      sent: "ส่งข้อความแล้ว! เราจะติดต่อกลับเร็วๆ นี้ ✓",
      book: "จองประชุม Google Meet",
      labels: { email: "อีเมล", phone: "โทรศัพท์", line: "Line", address: "ที่อยู่" },
    },
  },
};
