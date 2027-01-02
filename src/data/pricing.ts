// ============================================================
// DYNAMIC PRICING CONFIG — Edit this file to change all plans.
// No need to touch any component code.
// ============================================================

export type PlanLocale = {
  name: string;
  tagline: string;
  upfront: string;
  monthly: string;
  description: string;
  features: string[];
  cta: string;
};

export type Plan = {
  id: string;
  featured?: boolean;
  stripeLink: string;
  en: PlanLocale;
  th: PlanLocale;
};

export type PricingLabels = {
  title: string;
  subtitle: string;
  popularBadge: string;
  upfrontLabel: string;
  monthLabel: string;
  promises: { title: string; body: string }[];
  bookDemoLabel: string;
  bookDemoCta: string;
};

export type PricingConfig = {
  en: PricingLabels;
  th: PricingLabels;
  plans: Plan[];
};

export const PRICING: PricingConfig = {
  en: {
    title: "One fee to launch, one to keep it running.",
    subtitle:
      "Your demo comes first and it is free. You only choose a plan once you have seen it.",
    popularBadge: "Our pick for most shops",
    upfrontLabel: "upfront",
    monthLabel: "/ month",
    promises: [
      { title: "Don't like it? We redo it.", body: "Ask for any change, as many times as you need. We work through them one at a time, and it's all covered by the monthly fee, along with maintenance and keeping your site up and running." },
      { title: "Have a domain? Hand it over.", body: "Tell us your domains and we manage them for you: setup, renewals and SEO. No registrar dashboards for you to learn." },
    ],
    bookDemoLabel: "Pay for a year of Get Booked or Run It All and one month is free. Ad spend, LINE message plans and domain fees are paid separately, at cost.",
    bookDemoCta: "Book a Free Demo",
  },
  th: {
    title: "ราคาชัดเจน ไม่มีค่าใช้จ่ายซ่อนเร้น",
    subtitle:
      "ไม่มีค่าธรรมเนียมซ่อน ไม่มีสัญญายุ่งยาก เลือกแพ็กเกจที่เหมาะกับธุรกิจของคุณ",
    popularBadge: "ยอดนิยม",
    upfrontLabel: "ค่าเริ่มต้น",
    monthLabel: "/ เดือน",
    promises: [],
    bookDemoLabel: "ยังไม่แน่ใจว่าแพ็กเกจไหนเหมาะกับคุณ? ดู demo เว็บไซต์ของคุณก่อน — ฟรี",
    bookDemoCta: "จอง Demo ฟรี",
  },

  plans: [
    {
      id: "starter",
      stripeLink: "https://buy.stripe.com/00w4gz6xwcIC4Jv1X7b7y06",
      en: {
        name: "Get Online",
        tagline: "A proper website, so people who look you up find you.",
        upfront: "฿2,000",
        monthly: "฿200",
        description:
          "A clean, fast website with your details on it.",
        features: [
          "3–5 page website",
          "English and Thai",
          "Contact form and map",
          "Basic SEO setup",
          "Unlimited changes",
        ],
        cta: "Start with a demo",
      },
      th: {
        name: "Starter",
        tagline: "สำหรับธุรกิจที่เพิ่งเริ่มต้น",
        upfront: "฿2,000",
        monthly: "฿200",
        description:
          "ตัวตนออนไลน์ที่สะอาดและเป็นมืออาชีพ สร้างความเชื่อถือให้ลูกค้าใหม่",
        features: [
          "เว็บไซต์ 3–5 หน้า",
          "ดีไซน์รองรับมือถือ",
          "ฟอร์มติดต่อ",
          "ฝัง Google Maps",
          "SEO พื้นฐาน",
          "แก้ไข 1 รอบ",
        ],
        cta: "เริ่มต้น",
      },
    },
    {
      id: "growth",
      featured: true,
      stripeLink: "https://buy.stripe.com/cNi6oHaNM6ke0tf31bb7y08",
      en: {
        name: "Get Booked",
        tagline: "A website that takes bookings, plus Google and LINE to bring people to it.",
        upfront: "฿9,900",
        monthly: "฿3,500",
        description:
          "A booking website with Google and LINE looked after every month.",
        features: [
          "Website of up to 10 pages",
          "Online booking and enquiries",
          "Gallery or blog",
          "Google profile set up and kept fresh",
          "Replies to your Google reviews",
          "LINE account and menu set up",
          "4 LINE broadcasts a month",
          "Unlimited changes",
        ],
        cta: "Start with a demo",
      },
      th: {
        name: "Growth",
        tagline: "สำหรับธุรกิจที่กำลังขยาย",
        upfront: "฿6,000",
        monthly: "฿600",
        description:
          "เว็บไซต์ครบฟีเจอร์พร้อม backend เพื่อช่วยให้ธุรกิจเติบโตออนไลน์",
        features: [
          "สูงสุด 10 หน้า",
          "แกลเลอรี / บล็อก",
          "Supabase backend",
          "ฟอร์มจองคิว & สอบถาม",
          "ปรับแต่ง SEO",
          "แก้ไข 2 รอบ",
          "ตอบกลับด่วน",
        ],
        cta: "เริ่มเติบโต",
      },
    },
    {
      id: "premium",
      stripeLink: "https://buy.stripe.com/cNi9AT4po382a3PbxHb7y07",
      en: {
        name: "Run It All",
        tagline: "Your whole online side, done for you every month.",
        upfront: "฿21,900",
        monthly: "฿21,900",
        description:
          "Website, search, social, reels and ads in one plan.",
        features: [
          "Everything in Get Booked",
          "Dashboard and online payments",
          "12 Facebook and Instagram posts",
          "4 reels, filmed and edited",
          "Facebook and Instagram ads",
          "Local SEO every month",
          "Unlimited changes",
        ],
        cta: "Start with a demo",
      },
      th: {
        name: "Premium",
        tagline: "สำหรับธุรกิจจริงจัง",
        upfront: "฿15,000",
        monthly: "฿1,500",
        description:
          "โซลูชันดิจิทัลครบชุดเฉพาะตัว สำหรับธุรกิจที่ให้ความสำคัญกับตัวตนออนไลน์อย่างจริงจัง",
        features: [
          "หน้าไม่จำกัด",
          "ระบบดีไซน์เฉพาะตัว",
          "แดชบอร์ดแอดมิน",
          "รับชำระเงินออนไลน์",
          "SEO ขั้นสูง",
          "แก้ไขไม่จำกัด",
          "ดูแลรายเดือนโดยตรง",
        ],
        cta: "เลือก Premium",
      },
    },
  ],
};

// Everything that can be bought on its own. Shown on /pricing only, so
// "can you also do this?" always has a price next to it.
export const SERVICES: { group: string; items: { name: string; note?: string; price: string }[] }[] = [
  {
    group: "Every month",
    items: [
      { name: "Google Maps and reviews", note: "Profile updates, photos and review replies", price: "฿1,500" },
      { name: "LINE broadcasts", note: "4 a month, designed and sent", price: "฿1,900" },
      { name: "Facebook and Instagram ads", note: "Up to ฿20,000 ad spend, then 15% of the rest", price: "฿4,500" },
      { name: "Google ads", note: "Up to ฿20,000 ad spend, then 15% of the rest", price: "฿4,500" },
      { name: "Local SEO", note: "Pages and fixes that help you get found", price: "฿4,500" },
      { name: "Social posts", note: "12 a month on Facebook and Instagram", price: "฿4,900" },
      { name: "4 reels", note: "One filming visit, edited and posted", price: "฿7,500" },
      { name: "8 reels", note: "Two filming visits", price: "฿13,500" },
    ],
  },
  {
    group: "One-off",
    items: [
      { name: "Two trial reels", note: "Try us before you sign up for more", price: "฿3,500" },
      { name: "Google profile setup", price: "฿2,500" },
      { name: "LINE account and menu setup", price: "฿3,500" },
      { name: "Ad account and tracking setup", note: "In your own name, so you keep it", price: "฿3,500" },
      { name: "Extra landing page", price: "฿2,500" },
      { name: "Menu design with QR code", price: "฿2,500" },
      { name: "Logo and brand basics", price: "฿4,500" },
      { name: "Photo half-day", note: "Photographer included", price: "฿5,900" },
      { name: "Email on your own domain", price: "฿1,500" },
      { name: "Booking or ordering system", price: "from ฿6,500" },
      { name: "AI assistant for your site or LINE", note: "Then ฿1,500 a month", price: "฿9,000" },
    ],
  },
];

// Prices in the comparison come from SERVICES, so the two can never disagree.
function addOn(name: string, per = " a month") {
  const item = SERVICES.flatMap((g) => g.items).find((s) => s.name === name);
  if (!item) throw new Error(`No service called "${name}" in SERVICES`);
  return `Add ${item.price}${per}`;
}

// Plan comparison on /pricing. Cells follow the order of PRICING.plans.
export const COMPARE: { name: string; cells: [string, string, string] }[] = [
  { name: "Pages", cells: ["3–5", "Up to 10", "Up to 10"] },
  { name: "English and Thai", cells: ["Included", "Included", "Included"] },
  { name: "Unlimited changes", cells: ["Included", "Included", "Included"] },
  { name: "Gallery or blog", cells: ["Not included", "Included", "Included"] },
  { name: "Online booking", cells: [addOn("Booking or ordering system", " once"), "Included", "Included"] },
  { name: "Dashboard and online payments", cells: ["Not included", "Not included", "Included"] },
  { name: "Google profile and review replies", cells: [addOn("Google Maps and reviews"), "Included", "Included"] },
  { name: "LINE broadcasts", cells: [addOn("LINE broadcasts"), "4 a month", "4 a month"] },
  { name: "Local SEO every month", cells: [addOn("Local SEO"), addOn("Local SEO"), "Included"] },
  { name: "Facebook and Instagram posts", cells: [addOn("Social posts"), addOn("Social posts"), "12 a month"] },
  { name: "Reels, filmed and edited", cells: [addOn("4 reels"), addOn("4 reels"), "4 a month"] },
  { name: "Facebook and Instagram ads", cells: [addOn("Facebook and Instagram ads"), addOn("Facebook and Instagram ads"), "Included"] },
  { name: "Google ads", cells: [addOn("Google ads"), addOn("Google ads"), addOn("Google ads")] },
];
