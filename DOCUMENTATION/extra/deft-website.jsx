import { useState, useEffect } from "react";

const C = {
  bg: "#F7F6F2", white: "#FFFFFF", teal: "#0F766E", tealFaint: "#E4F4F1",
  tealDark: "#0A5450", gold: "#B07D1B", goldFaint: "#FBF0DA",
  text: "#1C1917", muted: "#6B6560", border: "#E5E2D9", dark: "#292524",
};

const CONTENT = {
  en: {
    nav: { links: ["Home","Services","How It Works","About","Contact"], ids: ["hero","pricing","how","about","contact"], cta: "Book Free Call" },
    hero: {
      badge: "Professional Web Design · Bangkok",
      line1: "Your Business,", line2: "Beautifully Online.",
      sub: "We build fast, modern websites for Thai businesses. Affordable pricing, clean design, and real monthly support — handled by a real developer.",
      cta1: "Book a Free Call", cta2: "View Plans",
      stats: [{ val:"฿2,000", label:"Starting at" },{ val:"7 Days", label:"Live in" },{ val:"Monthly", label:"Ongoing support" }],
    },
    video: { title:"See How Easy It Is", sub:"Watch how we transform a local Thai business into a professional online presence — fast, affordable, and built to last." },
    how: {
      title:"How It Works", sub:'Three steps from "no website" to "growing online."',
      steps: [
        { n:"01", title:"We Find You", body:"We reach out to local businesses directly, or you contact us. We review your current online presence and identify exactly what's missing." },
        { n:"02", title:"We Build Your Site", body:"Within days, your custom website is designed, developed, and refined — mobile-first, fast-loading, and built for real customers." },
        { n:"03", title:"You Grow Online", body:"We launch, collect feedback, and stay on every month to keep everything updated, secure, and running perfectly." },
      ],
    },
    pricing: {
      title:"Simple, Honest Pricing", sub:"No hidden fees. No confusing contracts. Pick the plan that fits your business.", popular:"Most Popular", upfront:"upfront", month:"/ month",
      plans: [
        { name:"Starter", tagline:"For shops just getting started", up:"฿2,000", mo:"฿200", desc:"A clean, professional online presence that builds trust with new customers.", features:["3–5 page website","Mobile-friendly design","Contact form","Google Maps embed","Basic SEO setup","1 revision round"], cta:"Get Started" },
        { name:"Growth", tagline:"For expanding businesses", up:"฿4,500", mo:"฿600", desc:"A full-featured website with backend functionality to help your business grow online.", features:["Up to 10 pages","Gallery / Blog section","Supabase backend","Booking & inquiry forms","SEO optimisation","2 revision rounds","Priority response"], cta:"Get Growing", featured:true },
        { name:"Premium", tagline:"For serious businesses", up:"฿15,000", mo:"฿1,500", desc:"A fully custom digital solution for businesses that take their online presence seriously.", features:["Unlimited pages","Custom design system","Admin dashboard","Payment integration","Advanced SEO","Unlimited revisions","Dedicated monthly support"], cta:"Go Premium" },
      ],
    },
    testi: {
      title:"What Our Clients Say", sub:"Feedback from Thai business owners we've worked with.",
      items: [
        { q:"Before Deft, I had no website at all. Now customers find me on Google every week and I get new orders regularly. Very fair price for what I received.", name:"Khun Somchai P.", biz:"Street Food Stall · Silom" },
        { q:"My old website looked terrible on mobile. Deft redesigned it in just a few days — fast, professional, and they explained everything clearly.", name:"Khun Nattaya R.", biz:"Beauty Salon · Thonglor" },
        { q:"Aditya showed me a working demo before I paid anything. Now I have three times the booking inquiries every month. Highly recommended.", name:"Khun Chaiwat M.", biz:"Auto Repair Shop · On Nut" },
      ],
    },
    about: {
      title:"About Deft",
      p1:"Deft is run by Aditya Bharti, a Computer Science Engineering student specialising in AI-assisted web development. Based on Sukhumvit, Bangkok, Aditya has a deep understanding of what Thai businesses need to establish a trusted, credible presence online.",
      p2:"Using the latest development tools, Deft delivers websites faster and more affordably than traditional agencies — without cutting corners. Every site is built from scratch, mobile-first, and supported month after month.",
      p3:"It started with Emporium Tailors, a renowned tailor shop on Sukhumvit Road. That first project taught us exactly what local Thai business owners need: something easy to manage, beautiful to look at, and trusted by customers.",
      tags:["Fast Delivery","Affordable Pricing","Genuine Support"],
      founder:"Aditya Bharti", founderRole:"Founder & Developer",
      details:["B.Tech CSE · AI & Robotics · VIT Chennai","Based on Sukhumvit, Bangkok","AI-assisted development · Fast delivery","First project: Emporium Tailors, Sukhumvit"],
    },
    contact: {
      title:"Get In Touch", sub:"Have a question, or want a free demo built for your business? Reach out — no commitment required.",
      fields:{ name:"Your Name", email:"Email Address", biz:"Business Name", msg:"Tell us about your business..." },
      send:"Send Message", sending:"Sending...", sent:"Message sent! We'll be in touch soon. ✓",
      book:"Book a Google Meet", labels:{ email:"Email", phone:"Phone", line:"Line", address:"Address" },
      modal:{
        title:"Book a Free Consultation", sub:"30-minute call via Google Meet — free, no commitment.",
        steps:["Email us at work.adityabharti@gmail.com with your preferred date and time.","Or message us on Line ID: aditya_bharti to schedule instantly.","We'll send you a Google Meet link within a few hours."],
        close:"Close",
      },
    },
    footer:{ tagline:"Your business, beautifully online.", rights:"© 2025 Deft. All rights reserved.", by:"Designed & built by Aditya Bharti" },
  },
  th: {
    nav: { links:["หน้าแรก","บริการ","วิธีการทำงาน","เกี่ยวกับเรา","ติดต่อ"], ids:["hero","pricing","how","about","contact"], cta:"จองการโทรฟรี" },
    hero: {
      badge:"ออกแบบเว็บไซต์มืออาชีพ · กรุงเทพฯ",
      line1:"ธุรกิจของคุณ", line2:"สวยงามบนโลกออนไลน์",
      sub:"เราสร้างเว็บไซต์ที่รวดเร็วและทันสมัยสำหรับธุรกิจไทย ราคาเหมาะสม ดีไซน์สะอาดงาม และบริการดูแลรายเดือนจากนักพัฒนาจริงๆ",
      cta1:"จองการโทรฟรี", cta2:"ดูแพ็กเกจ",
      stats:[{ val:"฿2,000", label:"เริ่มต้นที่" },{ val:"7 วัน", label:"เสร็จภายใน" },{ val:"รายเดือน", label:"บริการดูแล" }],
    },
    video:{ title:"ดูว่าง่ายแค่ไหน", sub:"ชมวิดีโอสั้นๆ ว่าเราเปลี่ยนธุรกิจไทยท้องถิ่นให้มีตัวตนออนไลน์ที่เป็นมืออาชีพได้อย่างไร — รวดเร็ว ราคาเหมาะสม" },
    how:{
      title:"วิธีการทำงาน", sub:"สามขั้นตอนง่ายๆ จากไม่มีเว็บไซต์ สู่การเติบโตออนไลน์",
      steps:[
        { n:"01", title:"เราค้นหาธุรกิจของคุณ", body:"เราติดต่อธุรกิจท้องถิ่นโดยตรง หรือคุณติดต่อเรา เราตรวจสอบตัวตนออนไลน์ปัจจุบันและระบุสิ่งที่ขาดหายไป" },
        { n:"02", title:"เราสร้างเว็บไซต์ให้คุณ", body:"ภายในไม่กี่วัน เว็บไซต์เฉพาะตัวของคุณได้รับการออกแบบและพัฒนา รองรับมือถือ โหลดเร็ว สร้างมาเพื่อลูกค้าจริงๆ" },
        { n:"03", title:"ธุรกิจของคุณเติบโตออนไลน์", body:"เราเปิดตัวเว็บไซต์ รับฟีดแบ็ก และดูแลรักษาทุกเดือนให้ทุกอย่างอัปเดต ปลอดภัย และทำงานได้ดีเสมอ" },
      ],
    },
    pricing:{
      title:"ราคาชัดเจน ไม่มีค่าใช้จ่ายซ่อนเร้น", sub:"ไม่มีค่าธรรมเนียมซ่อน ไม่มีสัญญายุ่งยาก เลือกแพ็กเกจที่เหมาะกับธุรกิจของคุณ", popular:"ยอดนิยม", upfront:"ค่าเริ่มต้น", month:"/ เดือน",
      plans:[
        { name:"Starter", tagline:"สำหรับธุรกิจที่เพิ่งเริ่มต้น", up:"฿2,000", mo:"฿200", desc:"ตัวตนออนไลน์ที่สะอาดและเป็นมืออาชีพ สร้างความเชื่อถือให้ลูกค้าใหม่", features:["เว็บไซต์ 3–5 หน้า","ดีไซน์รองรับมือถือ","ฟอร์มติดต่อ","ฝัง Google Maps","SEO พื้นฐาน","แก้ไข 1 รอบ"], cta:"เริ่มต้น" },
        { name:"Growth", tagline:"สำหรับธุรกิจที่กำลังขยาย", up:"฿6,000", mo:"฿600", desc:"เว็บไซต์ครบฟีเจอร์พร้อม backend เพื่อช่วยให้ธุรกิจเติบโตออนไลน์", features:["สูงสุด 10 หน้า","แกลเลอรี / บล็อก","Supabase backend","ฟอร์มจองคิว & สอบถาม","ปรับแต่ง SEO","แก้ไข 2 รอบ","ตอบกลับด่วน"], cta:"เริ่มเติบโต", featured:true },
        { name:"Premium", tagline:"สำหรับธุรกิจจริงจัง", up:"฿15,000", mo:"฿1,500", desc:"โซลูชันดิจิทัลครบชุดเฉพาะตัว สำหรับธุรกิจที่ให้ความสำคัญกับตัวตนออนไลน์อย่างจริงจัง", features:["หน้าไม่จำกัด","ระบบดีไซน์เฉพาะตัว","แดชบอร์ดแอดมิน","รับชำระเงินออนไลน์","SEO ขั้นสูง","แก้ไขไม่จำกัด","ดูแลรายเดือนโดยตรง"], cta:"เลือก Premium" },
      ],
    },
    testi:{
      title:"ลูกค้าพูดถึงเรา", sub:"ความคิดเห็นจากเจ้าของธุรกิจไทยที่เราเคยร่วมงานด้วย",
      items:[
        { q:"ก่อนใช้บริการ Deft ผมไม่มีเว็บไซต์เลย ตอนนี้ลูกค้าหาผมเจอบน Google ทุกสัปดาห์และได้ออเดอร์ใหม่ประจำ ราคาสมเหตุสมผลมากสำหรับสิ่งที่ได้รับ", name:"คุณสมชาย พ.", biz:"ร้านอาหารริมทาง · สีลม" },
        { q:"เว็บไซต์เก่าดูแย่มากบนมือถือ Deft ออกแบบใหม่ให้ภายในไม่กี่วัน รวดเร็ว เป็นมืออาชีพ และอธิบายทุกอย่างให้เข้าใจง่ายมาก", name:"คุณณัฐยา ร.", biz:"ร้านเสริมสวย · ทองหล่อ" },
        { q:"อาทิตย์ทำ demo ให้ดูก่อนที่จะจ่ายเงิน ตอนนี้มีคนจองเพิ่มขึ้นสามเท่าต่อเดือน แนะนำอย่างยิ่ง", name:"คุณชัยวัฒน์ ม.", biz:"อู่ซ่อมรถ · อ่อนนุช" },
      ],
    },
    about:{
      title:"เกี่ยวกับ Deft",
      p1:"Deft บริหารโดย Aditya Bharti นักศึกษาวิศวกรรมคอมพิวเตอร์ที่เชี่ยวชาญด้าน AI และการพัฒนาเว็บไซต์สมัยใหม่ ตั้งอยู่บนถนนสุขุมวิทในกรุงเทพฯ Aditya มีความเข้าใจอย่างลึกซึ้งเกี่ยวกับสิ่งที่ธุรกิจไทยต้องการเพื่อสร้างตัวตนออนไลน์ที่น่าเชื่อถือ",
      p2:"ด้วยเครื่องมือพัฒนาล่าสุด Deft ส่งมอบเว็บไซต์ได้รวดเร็วกว่าและราคาถูกกว่าเอเจนซี่ทั่วไป โดยไม่ลดคุณภาพ ทุกเว็บไซต์สร้างจากศูนย์ รองรับมือถือ และได้รับการดูแลทุกเดือน",
      p3:"จุดเริ่มต้นคือการสร้างเว็บไซต์ให้ Emporium Tailors ร้านตัดเสื้อชื่อดังบนถนนสุขุมวิท โปรเจกต์แรกนั้นสอนเราว่าเจ้าของธุรกิจไทยต้องการอะไร: สิ่งที่จัดการง่าย สวยงาม และสร้างความเชื่อมั่นให้ลูกค้า",
      tags:["ส่งมอบรวดเร็ว","ราคาเหมาะสม","บริการจริงใจ"],
      founder:"Aditya Bharti", founderRole:"ผู้ก่อตั้งและนักพัฒนา",
      details:["B.Tech CSE · AI & Robotics · VIT Chennai","ตั้งอยู่บนถนนสุขุมวิท กรุงเทพฯ","พัฒนาเว็บด้วย AI · ส่งมอบรวดเร็ว","โปรเจกต์แรก: Emporium Tailors, สุขุมวิท"],
    },
    contact:{
      title:"ติดต่อเรา", sub:"มีคำถาม หรืออยากดู demo ฟรีสำหรับธุรกิจของคุณ? ติดต่อเราได้เลย ไม่มีพันธะใดๆ",
      fields:{ name:"ชื่อของคุณ", email:"อีเมล", biz:"ชื่อธุรกิจ", msg:"บอกเราเกี่ยวกับธุรกิจของคุณ..." },
      send:"ส่งข้อความ", sending:"กำลังส่ง...", sent:"ส่งข้อความแล้ว! เราจะติดต่อกลับเร็วๆ นี้ ✓",
      book:"จองประชุม Google Meet", labels:{ email:"อีเมล", phone:"โทรศัพท์", line:"Line", address:"ที่อยู่" },
      modal:{
        title:"จองการปรึกษาฟรี", sub:"นัดคุย 30 นาทีผ่าน Google Meet — ฟรี ไม่มีพันธะ",
        steps:["ส่งอีเมลมาที่ work.adityabharti@gmail.com พร้อมวันเวลาที่สะดวก","หรือทัก Line ID: aditya_bharti เพื่อนัดหมายทันที","เราจะส่งลิงก์ Google Meet ให้ภายในไม่กี่ชั่วโมง"],
        close:"ปิด",
      },
    },
    footer:{ tagline:"ธุรกิจของคุณ สวยงามบนโลกออนไลน์", rights:"© 2025 Deft สงวนลิขสิทธิ์", by:"ออกแบบและพัฒนาโดย Aditya Bharti" },
  },
};

export default function DeftSite() {
  const [lang, setLang] = useState("en");
  const [meetOpen, setMeetOpen] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", biz:"", msg:"" });
  const [fStatus, setFStatus] = useState("idle");

  useEffect(() => {
    const id = "deft-gfonts";
    if (!document.getElementById(id)) {
      const l = document.createElement("link");
      l.id = id; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Sarabun:wght@300;400;500;600;700&display=swap";
      document.head.appendChild(l);
    }
  }, []);

  const tx = CONTENT[lang];
  const isEn = lang === "en";

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const submit = () => {
    if (!form.name || !form.email) return;
    setFStatus("sending");
    const s = `Website Enquiry – ${form.biz || form.name}`;
    const b = `Name: ${form.name}\nEmail: ${form.email}\nBusiness: ${form.biz}\n\n${form.msg}`;
    window.open(`mailto:work.adityabharti@gmail.com?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`);
    setTimeout(() => setFStatus("sent"), 800);
  };

  const sf = { fontFamily: "'Sarabun', sans-serif" };
  const df = (w=400) => ({
    fontFamily: isEn ? "'Cormorant Garamond', serif" : "'Sarabun', sans-serif",
    fontWeight: isEn ? w : (w >= 600 ? 700 : 500),
  });

  const B = (v="primary") => {
    const base = { cursor:"pointer", border:"none", borderRadius:8, fontWeight:600, transition:"opacity 0.15s", display:"inline-flex", alignItems:"center", justifyContent:"center", gap:8, ...sf, letterSpacing:"0.01em" };
    return {
      primary: { ...base, background:C.teal, color:"#fff", padding:"13px 28px", fontSize:15 },
      outline:  { ...base, background:"transparent", color:C.teal, border:`1.5px solid ${C.teal}`, padding:"12px 26px", fontSize:15 },
      gold:     { ...base, background:C.gold, color:"#fff", padding:"13px 28px", fontSize:15 },
      sm:       { ...base, background:C.teal, color:"#fff", padding:"9px 18px", fontSize:13 },
      smGhost:  { ...base, background:"transparent", color:C.muted, padding:"7px 12px", fontSize:13 },
      smBorder: { ...base, background:"transparent", color:C.text, border:`1.5px solid ${C.border}`, padding:"7px 14px", fontSize:13 },
    }[v];
  };

  const inp = { width:"100%", padding:"12px 14px", border:`1.5px solid ${C.border}`, borderRadius:8, fontSize:15, ...sf, background:"#fff", color:C.text, boxSizing:"border-box", outline:"none" };
  const sT = (sz=44) => ({ ...df(isEn?300:600), fontSize:isEn?sz:sz*0.8, lineHeight:1.15, letterSpacing:isEn?"-0.02em":"0", color:C.text, margin:0 });

  return (
    <div style={{ background:C.bg, color:C.text, minHeight:"100vh", ...sf }}>

      {/* ── NAVBAR ── */}
      <nav style={{ position:"sticky", top:0, zIndex:100, background:"rgba(247,246,242,0.96)", backdropFilter:"blur(10px)", borderBottom:`1px solid ${C.border}`, padding:"0 40px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>
          <div onClick={() => scrollTo("hero")} style={{ ...df(600), fontSize:26, color:C.teal, letterSpacing:"-0.03em", cursor:"pointer", userSelect:"none" }}>Deft</div>
          <div style={{ display:"flex", gap:4, alignItems:"center", flexWrap:"wrap" }}>
            {tx.nav.links.map((l,i) => (
              <button key={i} onClick={() => scrollTo(tx.nav.ids[i])} style={B("smGhost")}>{l}</button>
            ))}
            <div style={{ width:1, height:18, background:C.border, margin:"0 6px" }} />
            <button onClick={() => setLang(isEn?"th":"en")} style={B("smBorder")}>
              {isEn ? "🇹🇭 ภาษาไทย" : "🇬🇧 English"}
            </button>
            <button onClick={() => scrollTo("contact")} style={B("sm")}>{tx.nav.cta}</button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" style={{ position:"relative", overflow:"hidden", padding:"104px 40px 88px", textAlign:"center" }}>
        {[720,500,300].map((sz,i) => (
          <div key={i} style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:sz, height:sz, borderRadius:"50%", border:`1px solid ${C.tealFaint}`, pointerEvents:"none", opacity:0.55-i*0.12 }} />
        ))}
        <div style={{ position:"relative", maxWidth:780, margin:"0 auto" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:C.tealFaint, color:C.tealDark, padding:"6px 18px", borderRadius:100, fontSize:13, fontWeight:600, marginBottom:28, ...sf }}>
            <span style={{ width:6, height:6, borderRadius:"50%", background:C.teal, display:"inline-block" }} />
            {tx.hero.badge}
          </div>
          <div style={{ width:40, height:2.5, background:C.gold, margin:"0 auto 22px", borderRadius:2 }} />
          <h1 style={{ ...sT(72), marginBottom:6 }}>{tx.hero.line1}</h1>
          <h1 style={{ ...sT(72), color:C.teal, fontWeight:isEn?600:700, marginBottom:28 }}>{tx.hero.line2}</h1>
          <p style={{ fontSize:18, color:C.muted, maxWidth:540, margin:"0 auto 40px", lineHeight:1.8 }}>{tx.hero.sub}</p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", marginBottom:56 }}>
            <button onClick={() => setMeetOpen(true)} style={{ ...B("primary"), fontSize:16, padding:"15px 36px" }}>{tx.hero.cta1}</button>
            <button onClick={() => scrollTo("pricing")} style={{ ...B("outline"), fontSize:16, padding:"14px 34px" }}>{tx.hero.cta2}</button>
          </div>
          <div style={{ display:"flex", justifyContent:"center", gap:52, flexWrap:"wrap" }}>
            {tx.hero.stats.map((s,i) => (
              <div key={i}>
                <div style={{ fontSize:26, fontWeight:700, color:C.teal, ...sf }}>{s.val}</div>
                <div style={{ fontSize:13, color:C.muted }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO ── */}
      <section style={{ background:C.white, padding:"80px 40px" }}>
        <div style={{ maxWidth:820, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ ...sT(), marginBottom:14 }}>{tx.video.title}</h2>
          <p style={{ fontSize:16, color:C.muted, maxWidth:560, margin:"0 auto 36px", lineHeight:1.8 }}>{tx.video.sub}</p>
          <div style={{ borderRadius:16, overflow:"hidden", border:`1px solid ${C.border}`, background:"#0E1918", minHeight:320, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:18, padding:40 }}>
            <div style={{ width:76, height:76, borderRadius:"50%", background:"rgba(255,255,255,0.07)", border:"2px solid rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
              <div style={{ width:0, height:0, borderTop:"15px solid transparent", borderBottom:"15px solid transparent", borderLeft:"24px solid rgba(255,255,255,0.8)", marginLeft:6 }} />
            </div>
            <div style={{ color:"rgba(255,255,255,0.35)", fontSize:13, fontStyle:"italic" }}>
              {isEn ? "Paste your Loom or YouTube demo URL here" : "วางลิงก์วิดีโอ Loom หรือ YouTube ของคุณที่นี่"}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" style={{ padding:"80px 40px" }}>
        <div style={{ maxWidth:1000, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ ...sT(), marginBottom:14 }}>{tx.how.title}</h2>
          <p style={{ fontSize:16, color:C.muted, marginBottom:52 }}>{tx.how.sub}</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))", gap:28 }}>
            {tx.how.steps.map((s,i) => (
              <div key={i} style={{ background:C.white, borderRadius:14, padding:"32px 28px", border:`1px solid ${C.border}`, textAlign:"left", position:"relative" }}>
                <div style={{ fontSize:54, fontWeight:800, color:C.tealFaint, lineHeight:1, marginBottom:18, ...sf }}>{s.n}</div>
                <h3 style={{ fontSize:19, fontWeight:700, marginBottom:12, ...sf }}>{s.title}</h3>
                <p style={{ fontSize:15, color:C.muted, lineHeight:1.8 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ background:C.white, padding:"80px 40px" }}>
        <div style={{ maxWidth:1080, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ ...sT(), marginBottom:14 }}>{tx.pricing.title}</h2>
          <p style={{ fontSize:16, color:C.muted, marginBottom:56 }}>{tx.pricing.sub}</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))", gap:24, alignItems:"start" }}>
            {tx.pricing.plans.map((p,i) => (
              <div key={i} style={{ borderRadius:16, padding:p.featured?"40px 30px":"32px 26px", background:p.featured?C.teal:C.white, border:p.featured?"none":`1.5px solid ${C.border}`, color:p.featured?"#fff":C.text, position:"relative", boxShadow:p.featured?"0 16px 48px rgba(15,118,110,0.22)":"none", transform:p.featured?"translateY(-10px)":"none", textAlign:"left" }}>
                {p.featured && (
                  <div style={{ position:"absolute", top:-16, left:"50%", transform:"translateX(-50%)", background:C.gold, color:"#fff", fontSize:12, fontWeight:700, padding:"5px 18px", borderRadius:100, whiteSpace:"nowrap", ...sf }}>
                    ★ {tx.pricing.popular}
                  </div>
                )}
                <div style={{ fontSize:21, fontWeight:700, marginBottom:4, ...sf }}>{p.name}</div>
                <div style={{ fontSize:13, color:p.featured?"rgba(255,255,255,0.6)":C.muted, marginBottom:22 }}>{p.tagline}</div>
                <div style={{ display:"flex", alignItems:"baseline", gap:6, marginBottom:4 }}>
                  <span style={{ fontSize:36, fontWeight:800, letterSpacing:"-0.02em", ...sf }}>{p.up}</span>
                  <span style={{ fontSize:13, color:p.featured?"rgba(255,255,255,0.55)":C.muted }}>{tx.pricing.upfront}</span>
                </div>
                <div style={{ fontSize:15, color:p.featured?"rgba(255,255,255,0.6)":C.muted, marginBottom:18 }}>{p.mo} {tx.pricing.month}</div>
                <p style={{ fontSize:14, color:p.featured?"rgba(255,255,255,0.78)":C.muted, lineHeight:1.65, marginBottom:22, borderBottom:`1px solid ${p.featured?"rgba(255,255,255,0.15)":C.border}`, paddingBottom:20 }}>{p.desc}</p>
                <ul style={{ listStyle:"none", padding:0, margin:"0 0 28px", display:"flex", flexDirection:"column", gap:11 }}>
                  {p.features.map((f,j) => (
                    <li key={j} style={{ display:"flex", gap:10, alignItems:"flex-start", fontSize:14, color:p.featured?"rgba(255,255,255,0.9)":C.text }}>
                      <span style={{ color:p.featured?C.goldFaint:C.teal, fontWeight:700, marginTop:1 }}>✓</span>{f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => scrollTo("contact")} style={{ ...B(p.featured?"gold":"primary"), width:"100%", padding:"13px 0" }}>{p.cta}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding:"80px 40px" }}>
        <div style={{ maxWidth:1000, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ ...sT(), marginBottom:14 }}>{tx.testi.title}</h2>
          <p style={{ fontSize:16, color:C.muted, marginBottom:52 }}>{tx.testi.sub}</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))", gap:24 }}>
            {tx.testi.items.map((t,i) => (
              <div key={i} style={{ background:C.white, borderRadius:14, padding:"28px 24px", border:`1px solid ${C.border}`, textAlign:"left" }}>
                <div style={{ color:C.gold, fontSize:42, lineHeight:1, marginBottom:12, fontFamily:"Georgia, serif", fontWeight:300 }}>"</div>
                <p style={{ fontSize:15, lineHeight:1.82, color:C.text, marginBottom:20 }}>{t.q}</p>
                <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:16 }}>
                  <div style={{ fontWeight:700, fontSize:14 }}>{t.name}</div>
                  <div style={{ fontSize:13, color:C.muted }}>{t.biz}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ background:C.white, padding:"80px 40px" }}>
        <div style={{ maxWidth:1000, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))", gap:64, alignItems:"start" }}>
          <div>
            <h2 style={{ ...sT(), marginBottom:28 }}>{tx.about.title}</h2>
            {[tx.about.p1, tx.about.p2, tx.about.p3].map((p,i) => (
              <p key={i} style={{ fontSize:15, color:C.muted, lineHeight:1.85, marginBottom:16 }}>{p}</p>
            ))}
            <div style={{ display:"flex", gap:10, flexWrap:"wrap", marginTop:24 }}>
              {tx.about.tags.map((tag,i) => (
                <span key={i} style={{ background:C.tealFaint, color:C.tealDark, fontSize:13, fontWeight:600, padding:"7px 17px", borderRadius:100 }}>{tag}</span>
              ))}
            </div>
          </div>
          <div style={{ background:C.bg, borderRadius:20, padding:36, border:`1px solid ${C.border}` }}>
            <div style={{ width:60, height:60, borderRadius:"50%", background:C.teal, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:22, fontWeight:700, marginBottom:20 }}>A</div>
            <div style={{ fontSize:21, fontWeight:700, marginBottom:4 }}>{tx.about.founder}</div>
            <div style={{ fontSize:14, color:C.teal, fontWeight:600, marginBottom:24 }}>{tx.about.founderRole} · Deft</div>
            {["🎓","📍","⚡","🏪"].map((icon,i) => (
              <div key={i} style={{ display:"flex", gap:14, alignItems:"flex-start", marginBottom:i<3?12:0 }}>
                <span style={{ fontSize:16, marginTop:2 }}>{icon}</span>
                <span style={{ fontSize:14, color:C.muted, lineHeight:1.6 }}>{tx.about.details[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding:"80px 40px" }}>
        <div style={{ maxWidth:1000, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <h2 style={{ ...sT(), marginBottom:14 }}>{tx.contact.title}</h2>
            <p style={{ fontSize:16, color:C.muted }}>{tx.contact.sub}</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))", gap:40 }}>
            <div style={{ background:C.white, borderRadius:16, padding:36, border:`1px solid ${C.border}` }}>
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                {[{k:"name",type:"text"},{k:"email",type:"email"},{k:"biz",type:"text"}].map(({k,type}) => (
                  <input key={k} type={type} placeholder={tx.contact.fields[k]} value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} style={inp} />
                ))}
                <textarea placeholder={tx.contact.fields.msg} value={form.msg} onChange={e => setForm({...form,msg:e.target.value})} rows={5} style={{ ...inp, resize:"vertical" }} />
                {fStatus === "sent" ? (
                  <div style={{ background:C.tealFaint, color:C.tealDark, padding:"13px 16px", borderRadius:8, fontSize:14, fontWeight:600 }}>{tx.contact.sent}</div>
                ) : (
                  <button onClick={submit} disabled={fStatus==="sending"} style={{ ...B("primary"), opacity:fStatus==="sending"?0.65:1 }}>
                    {fStatus==="sending" ? tx.contact.sending : tx.contact.send}
                  </button>
                )}
                <button onClick={() => setMeetOpen(true)} style={B("outline")}>📅 {tx.contact.book}</button>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
              <div style={{ borderRadius:14, overflow:"hidden", border:`1px solid ${C.border}` }}>
                <iframe
                  src="https://maps.google.com/maps?q=Emporium+Tailors+535+Sukhumvit+Rd+Bangkok+Thailand&output=embed"
                  width="100%" height="260" style={{ border:"none", display:"block" }} title="Deft Location" allowFullScreen
                />
              </div>
              <div style={{ background:C.white, borderRadius:14, padding:24, border:`1px solid ${C.border}`, display:"flex", flexDirection:"column", gap:16 }}>
                {[
                  {icon:"✉️", label:tx.contact.labels.email, val:"work.adityabharti@gmail.com"},
                  {icon:"📞", label:tx.contact.labels.phone, val:"+66 063 823 2303"},
                  {icon:"💬", label:tx.contact.labels.line, val:"aditya_bharti"},
                  {icon:"📍", label:tx.contact.labels.address, val:"535 Sukhumvit Rd, Watthana, Bangkok 10110"},
                ].map(({icon,label,val},i) => (
                  <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                    <span style={{ fontSize:17, marginTop:1 }}>{icon}</span>
                    <div>
                      <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:2 }}>{label}</div>
                      <div style={{ fontSize:14, color:C.text }}>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background:C.dark, color:"rgba(255,255,255,0.6)", padding:"52px 40px" }}>
        <div style={{ maxWidth:1000, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:24 }}>
          <div>
            <div style={{ ...df(600), fontSize:26, color:"#fff", marginBottom:8 }}>Deft</div>
            <div style={{ fontSize:14, color:"rgba(255,255,255,0.38)" }}>{tx.footer.tagline}</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.32)", marginBottom:4 }}>{tx.footer.rights}</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.32)" }}>{tx.footer.by}</div>
          </div>
        </div>
      </footer>

      {/* ── MEET MODAL ── */}
      {meetOpen && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.55)", zIndex:999, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }} onClick={() => setMeetOpen(false)}>
          <div style={{ background:C.white, borderRadius:20, padding:44, maxWidth:480, width:"100%", position:"relative" }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setMeetOpen(false)} style={{ position:"absolute", top:16, right:16, ...B("smGhost"), fontSize:20, padding:"4px 12px" }}>×</button>
            <div style={{ fontSize:40, marginBottom:14 }}>📅</div>
            <h3 style={{ ...sT(isEn?28:22), marginBottom:10 }}>{tx.contact.modal.title}</h3>
            <p style={{ fontSize:15, color:C.muted, marginBottom:30, lineHeight:1.7 }}>{tx.contact.modal.sub}</p>
            <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
              {tx.contact.modal.steps.map((step,i) => (
                <div key={i} style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                  <div style={{ width:28, height:28, minWidth:28, borderRadius:"50%", background:C.tealFaint, color:C.teal, fontSize:13, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", ...sf }}>{i+1}</div>
                  <p style={{ fontSize:14, color:C.text, lineHeight:1.75, marginTop:4 }}>{step}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setMeetOpen(false)} style={{ ...B("primary"), marginTop:32, width:"100%" }}>{tx.contact.modal.close}</button>
          </div>
        </div>
      )}
    </div>
  );
}
