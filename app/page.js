"use client";
import { useEffect, useRef, useState } from "react";

const WHATSAPP_NUMBER = "918217328664"; // TODO: update to the cafe's own number
const PHONE_DISPLAY = "+91 82173 28664";
const OPEN_HOUR = 11; // 11 AM
const CLOSE_HOUR = 23; // 11 PM

const HERO_IMG =
  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1600&q=70";

const menuEN = [
  { cat: "Fries", items: [["French Fries", 60], ["Spicy Peri Fries", 70], ["Cheesy Fries", 70], ["Tandoori Fries", 70], ["Pizza Fries", 100]] },
  { cat: "Quick Bites", items: [["Garlic Crunchers", 60], ["Ring O Crunch", 65], ["Veg Cheesy Stix", 80], ["Cheese Bombs", 80], ["Cheese N Nachos", 80], ["Loaded Nachos Feast", 100]] },
  { cat: "Burger", items: [["Veggie Burger", 60], ["Bombay Tikki Burger", 70], ["Spinach n Corn Burger", 80], ["Peppy Paneer Burger", 90]] },
  { cat: "Sandwiches", items: [["Veg Sandwich", 70], ["American Corn Sandwich", 80], ["Peri Peri Veg Sandwich", 80], ["Garlic n Mushroom Sandwich", 80], ["Paneer Sandwich", 100]] },
  { cat: "Pizzas", items: [["Margherita Pizza", 80], ["Cheese n Corn", 90], ["Veggie Deluxe Pizza", 100], ["Peppy Paneer", 130], ["Chef Special Pizza", 150], ["Flavor Fusion 4 Pizza", 189]] },
  { cat: "Pasta", items: [["Red Hot Pasta", 80], ["Creamy Delight Pasta", 100]] },
  { cat: "Desserts", items: [["Gulab Jamun", 40], ["Jamun Gudbud", 70], ["Triple Choco Brownie", 70], ["Brownie Ice Burst", 80], ["Choco Ramberry", 80], ["Death by Chocolate (DBC)", 100]] },
  { cat: "Moctails", items: [["Virgin Mojito", 50], ["Fruit Punch", 60], ["Hangover", 60], ["Guava Chilly", 60], ["Tango Twist", 60], ["Blueberry Punch", 80], ["Pina Colada", 80]] },
  { cat: "Lassis", items: [["Lassi Masti", 40], ["Badam Blast", 60], ["Pista Treat", 60], ["Dry Fruit Delight", 70]] },
  { cat: "Milkshakes", items: [["Vanilla Treat", 60], ["Strawberry Shake", 60], ["Choco Rush", 80], ["Oreo Cookie Crush", 80], ["KitKat Kraze", 80]] },
  { cat: "Cold Coffee", items: [["Cold Coffee", 60], ["Choco Cold Coffee", 80], ["Oreo Cold Coffee", 80]] },
  {
    cat: "Combos",
    items: [
      ["Burger Combo — Veggie Burger, Peri Fries, Coke", 139],
      ["Pizza Combo — Veggie Deluxe Pizza, French Fries, Blueberry Punch", 199],
      ["Family Combo — Cheese n Corn Pizza, Bombay Tikki Burger, Cheese Bombs, Choco Rush, French Fries, Triple Choco Brownie", 389],
    ],
  },
];

const menuKN = [
  { cat: "ಫ್ರೈಸ್", items: [["ಫ್ರೆಂಚ್ ಫ್ರೈಸ್", 60], ["ಸ್ಪೈಸಿ ಪೆರಿ ಫ್ರೈಸ್", 70], ["ಚೀಸಿ ಫ್ರೈಸ್", 70], ["ತಂದೂರಿ ಫ್ರೈಸ್", 70], ["ಪಿಜ್ಜಾ ಫ್ರೈಸ್", 100]] },
  { cat: "ಕ್ವಿಕ್ ಬೈಟ್ಸ್", items: [["ಗಾರ್ಲಿಕ್ ಕ್ರಂಚರ್ಸ್", 60], ["ರಿಂಗ್ O ಕ್ರಂಚ್", 65], ["ವೆಜ್ ಚೀಸಿ ಸ್ಟಿಕ್ಸ್", 80], ["ಚೀಸ್ ಬಾಂಬ್ಸ್", 80], ["ಚೀಸ್ N ನಾಚೋಸ್", 80], ["ಲೋಡೆಡ್ ನಾಚೋಸ್ ಫೀಸ್ಟ್", 100]] },
  { cat: "ಬರ್ಗರ್", items: [["ವೆಜ್ಜಿ ಬರ್ಗರ್", 60], ["ಬಾಂಬೆ ಟಿಕ್ಕಿ ಬರ್ಗರ್", 70], ["ಸ್ಪಿನಾಚ್ N ಕಾರ್ನ್ ಬರ್ಗರ್", 80], ["ಪೆಪ್ಪಿ ಪನೀರ್ ಬರ್ಗರ್", 90]] },
  { cat: "ಸ್ಯಾಂಡ್‌ವಿಚ್", items: [["ವೆಜ್ ಸ್ಯಾಂಡ್‌ವಿಚ್", 70], ["ಅಮೆರಿಕನ್ ಕಾರ್ನ್ ಸ್ಯಾಂಡ್‌ವಿಚ್", 80], ["ಪೆರಿ ಪೆರಿ ವೆಜ್ ಸ್ಯಾಂಡ್‌ವಿಚ್", 80], ["ಗಾರ್ಲಿಕ್ N ಮಶ್ರೂಮ್ ಸ್ಯಾಂಡ್‌ವಿಚ್", 80], ["ಪನೀರ್ ಸ್ಯಾಂಡ್‌ವಿಚ್", 100]] },
  { cat: "ಪಿಜ್ಜಾ", items: [["ಮಾರ್ಗರಿಟಾ ಪಿಜ್ಜಾ", 80], ["ಚೀಸ್ N ಕಾರ್ನ್", 90], ["ವೆಜ್ಜಿ ಡಿಲಕ್ಸ್ ಪಿಜ್ಜಾ", 100], ["ಪೆಪ್ಪಿ ಪನೀರ್", 130], ["ಚೆಫ್ ಸ್ಪೆಷಲ್ ಪಿಜ್ಜಾ", 150], ["ಫ್ಲೇವರ್ ಫ್ಯೂಷನ್ 4 ಪಿಜ್ಜಾ", 189]] },
  { cat: "ಪಾಸ್ತಾ", items: [["ರೆಡ್ ಹಾಟ್ ಪಾಸ್ತಾ", 80], ["ಕ್ರೀಮಿ ಡಿಲೈಟ್ ಪಾಸ್ತಾ", 100]] },
  { cat: "ಡಿಸರ್ಟ್ಸ್", items: [["ಗುಲಾಬ್ ಜಾಮೂನ್", 40], ["ಜಾಮೂನ್ ಗುಡ್‌ಬಡ್", 70], ["ಟ್ರಿಪಲ್ ಚಾಕೊ ಬ್ರೌನಿ", 70], ["ಬ್ರೌನಿ ಐಸ್ ಬರ್ಸ್ಟ್", 80], ["ಚಾಕೊ ರಾಂಬೆರ್ರಿ", 80], ["ಡೆತ್ ಬೈ ಚಾಕೊಲೇಟ್ (DBC)", 100]] },
  { cat: "ಮಾಕ್ಟೈಲ್ಸ್", items: [["ವರ್ಜಿನ್ ಮೊಜಿಟೊ", 50], ["ಫ್ರೂಟ್ ಪಂಚ್", 60], ["ಹ್ಯಾಂಗ್‌ಓವರ್", 60], ["ಗುವಾವ ಚಿಲ್ಲಿ", 60], ["ಟ್ಯಾಂಗೋ ಟ್ವಿಸ್ಟ್", 60], ["ಬ್ಲೂಬೆರ್ರಿ ಪಂಚ್", 80], ["ಪಿನಾ ಕೊಲಾಡಾ", 80]] },
  { cat: "ಲಸ್ಸಿ", items: [["ಲಸ್ಸಿ ಮಸ್ತಿ", 40], ["ಬಾದಾಮ್ ಬ್ಲಾಸ್ಟ್", 60], ["ಪಿಸ್ತಾ ಟ್ರೀಟ್", 60], ["ಡ್ರೈ ಫ್ರೂಟ್ ಡಿಲೈಟ್", 70]] },
  { cat: "ಮಿಲ್ಕ್‌ಶೇಕ್", items: [["ವೆನಿಲ್ಲಾ ಟ್ರೀಟ್", 60], ["ಸ್ಟ್ರಾಬೆರ್ರಿ ಶೇಕ್", 60], ["ಚಾಕೊ ರಶ್", 80], ["ಓರಿಯೋ ಕುಕಿ ಕ್ರಶ್", 80], ["ಕಿಟ್‌ಕ್ಯಾಟ್ ಕ್ರೇಜ್", 80]] },
  { cat: "ಕೋಲ್ಡ್ ಕಾಫಿ", items: [["ಕೋಲ್ಡ್ ಕಾಫಿ", 60], ["ಚಾಕೊ ಕೋಲ್ಡ್ ಕಾಫಿ", 80], ["ಓರಿಯೋ ಕೋಲ್ಡ್ ಕಾಫಿ", 80]] },
  {
    cat: "ಕಾಂಬೋ",
    items: [
      ["ಬರ್ಗರ್ ಕಾಂಬೋ — ವೆಜ್ಜಿ ಬರ್ಗರ್, ಪೆರಿ ಫ್ರೈಸ್, ಕೋಕ್", 139],
      ["ಪಿಜ್ಜಾ ಕಾಂಬೋ — ವೆಜ್ಜಿ ಡಿಲಕ್ಸ್ ಪಿಜ್ಜಾ, ಫ್ರೆಂಚ್ ಫ್ರೈಸ್, ಬ್ಲೂಬೆರ್ರಿ ಪಂಚ್", 199],
      ["ಫ್ಯಾಮಿಲಿ ಕಾಂಬೋ — ಚೀಸ್ N ಕಾರ್ನ್ ಪಿಜ್ಜಾ, ಬಾಂಬೆ ಟಿಕ್ಕಿ ಬರ್ಗರ್, ಚೀಸ್ ಬಾಂಬ್ಸ್, ಚಾಕೊ ರಶ್, ಫ್ರೆಂಚ್ ಫ್ರೈಸ್, ಟ್ರಿಪಲ್ ಚಾಕೊ ಬ್ರೌನಿ", 389],
    ],
  },
];

const dict = {
  en: {
    nav: ["Home", "Menu", "About Us", "Contact"],
    heroTitle: "For the love of",
    heroTitle2: "sip n slice.",
    cta: "Order on WhatsApp",
    menuTitle: "Our Menu",
    aboutEyebrow: "About Us",
    aboutTitle: "Siddu's Cafe",
    aboutBody: "A cosy corner for fries, sandwiches, pizzas, pasta, shakes and cold coffee — made fresh, served with a smile. Drop by, or order straight to your door on WhatsApp.",
    contactEyebrow: "Get in touch",
    contactTitle: "Craving something? Order now.",
    contactBtn: "Order on WhatsApp",
    callBtn: "Call Now",
    open: "Open Now",
    closed: "Closed Now",
    hours: "Open daily · 11:00 AM – 11:00 PM",
    footer: "Siddu's Cafe · For the love of sip n slice",
  },
  kn: {
    nav: ["ಮುಖಪುಟ", "ಮೆನು", "ನಮ್ಮ ಬಗ್ಗೆ", "ಸಂಪರ್ಕ"],
    heroTitle: "sip n slice",
    heroTitle2: "ಪ್ರೀತಿಗಾಗಿ.",
    cta: "WhatsApp‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ",
    menuTitle: "ನಮ್ಮ ಮೆನು",
    aboutEyebrow: "ನಮ್ಮ ಬಗ್ಗೆ",
    aboutTitle: "ಸಿದ್ದುಸ್ ಕೆಫೆ",
    aboutBody: "ಫ್ರೈಸ್, ಸ್ಯಾಂಡ್‌ವಿಚ್, ಪಿಜ್ಜಾ, ಪಾಸ್ತಾ, ಶೇಕ್ ಮತ್ತು ಕೋಲ್ಡ್ ಕಾಫಿಗೆ ಒಂದು ಆರಾಮದಾಯಕ ಜಾಗ — ತಾಜಾ ಆಗಿ ತಯಾರಿಸಿ, ನಗುಮುಖದಿಂದ ಬಡಿಸ್ತೀವಿ. ಬನ್ನಿ, ಅಥವಾ WhatsApp‌ನಲ್ಲಿ ನೇರ ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲಿಗೆ ಆರ್ಡರ್ ಮಾಡಿ.",
    contactEyebrow: "ಸಂಪರ್ಕಿಸಿ",
    contactTitle: "ಏನಾದ್ರೂ ಬಯಕೆ ಆಗ್ತಿದ್ಯಾ? ಈಗಲೇ ಆರ್ಡರ್ ಮಾಡಿ.",
    contactBtn: "WhatsApp‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ",
    callBtn: "ಈಗಲೇ ಕರೆ ಮಾಡಿ",
    open: "ಈಗ ತೆರೆದಿದೆ",
    closed: "ಈಗ ಮುಚ್ಚಿದೆ",
    hours: "ಪ್ರತಿದಿನ ತೆರೆದಿರುತ್ತೆ · ಬೆಳಿಗ್ಗೆ 11:00 – ರಾತ್ರಿ 11:00",
    footer: "ಸಿದ್ದುಸ್ ಕೆಫೆ · For the love of sip n slice",
  },
};

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("in"); io.unobserve(el); } },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
function Reveal({ children, className = "" }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export default function Home() {
  const [lang, setLang] = useState("en");
  const [isOpen, setIsOpen] = useState(true);
  const t = dict[lang];
  const menu = lang === "en" ? menuEN : menuKN;

  useEffect(() => {
    const hour = new Date().getHours();
    setIsOpen(hour >= OPEN_HOUR && hour < CLOSE_HOUR);
  }, []);

  const waMsg = encodeURIComponent(
    lang === "en"
      ? "Hi, I'd like to place an order from Siddu's Cafe."
      : "ನಮಸ್ಕಾರ, ಸಿದ್ದುಸ್ ಕೆಫೆಯಿಂದ ಆರ್ಡರ್ ಮಾಡಬೇಕಿತ್ತು."
  );

  return (
    <main className="min-h-screen">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-40 bg-cream/90 backdrop-blur-md border-b border-brown/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-display text-2xl font-semibold text-brown">
            {lang === "en" ? "Siddu's Cafe" : "ಸಿದ್ದುಸ್ ಕೆಫೆ"}
          </span>
          <nav className="hidden md:flex gap-7 font-body text-sm text-brown/80">
            <a href="#home" className="hover:text-brown2 transition-colors">{t.nav[0]}</a>
            <a href="#menu" className="hover:text-brown2 transition-colors">{t.nav[1]}</a>
            <a href="#about" className="hover:text-brown2 transition-colors">{t.nav[2]}</a>
            <a href="#contact" className="hover:text-brown2 transition-colors">{t.nav[3]}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang("kn")} className={`px-2.5 py-1 rounded-full text-xs border transition-colors ${lang === "kn" ? "bg-brown text-cream border-brown" : "border-brown/30 text-brown/70 hover:border-brown"}`}>KN</button>
            <button onClick={() => setLang("en")} className={`px-2.5 py-1 rounded-full text-xs border transition-colors ${lang === "en" ? "bg-brown text-cream border-brown" : "border-brown/30 text-brown/70 hover:border-brown"}`}>EN</button>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`} target="_blank" className="ml-1 px-4 py-2 rounded-full bg-brown text-cream text-sm font-semibold hover:bg-brown2 transition-colors">
              {lang === "en" ? "Order" : "ಆರ್ಡರ್"}
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative h-[85vh] min-h-[520px] flex items-end">
        <img src={HERO_IMG} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brown via-brown/50 to-brown/10" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 pb-16 text-cream">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-sm text-sm">
            <span className={`w-2 h-2 rounded-full ${isOpen ? "bg-green-400" : "bg-red-400"}`} />
            {isOpen ? t.open : t.closed}
          </div>
          <h1 className="font-display text-5xl sm:text-6xl leading-[1.1]">
            {t.heroTitle}<br />
            <span className="text-peach2 italic">{t.heroTitle2}</span>
          </h1>
          <p className="mt-3 text-cream/80 text-sm">{t.hours}</p>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`} target="_blank" className="inline-block mt-8 px-7 py-3.5 rounded-full bg-peach2 text-brown font-semibold hover:bg-peach transition-colors">
            {t.cta}
          </a>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="px-6 max-w-6xl mx-auto py-24">
        <Reveal className="text-center mb-14">
          <h2 className="font-display text-4xl text-brown">{t.menuTitle}</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {menu.map((section, i) => (
            <Reveal key={section.cat} className={i % 3 === 1 ? "delay-150" : i % 3 === 2 ? "delay-300" : ""}>
              <h3 className="font-display text-xl text-brown2 border-b-2 border-peach2 pb-2 mb-4 inline-block">
                {section.cat}
              </h3>
              <ul className="space-y-2.5">
                {section.items.map(([name, price]) => (
                  <li key={name} className="flex justify-between gap-4 text-sm">
                    <span className="text-brown/80">{name}</span>
                    <span className="font-semibold text-brown whitespace-nowrap">₹{price}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-20 bg-peach/40">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="font-body text-brown2 text-sm tracking-widest uppercase mb-2">{t.aboutEyebrow}</p>
          <h2 className="font-display text-3xl text-brown mb-4">{t.aboutTitle}</h2>
          <p className="text-brown/75 leading-relaxed">{t.aboutBody}</p>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 max-w-4xl mx-auto py-24 text-center">
        <Reveal>
          <p className="font-body text-brown2 text-sm tracking-widest uppercase mb-2">{t.contactEyebrow}</p>
          <h2 className="font-display text-3xl text-brown mb-8">{t.contactTitle}</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`} target="_blank" className="px-7 py-3.5 rounded-full bg-brown text-cream font-semibold hover:bg-brown2 transition-colors">
              {t.contactBtn}
            </a>
            <a href={`tel:+${WHATSAPP_NUMBER}`} className="px-7 py-3.5 rounded-full border-2 border-brown text-brown font-semibold hover:bg-brown hover:text-cream transition-colors">
              {t.callBtn}
            </a>
          </div>
          <p className="mt-6 text-sm text-brown/60">{PHONE_DISPLAY}</p>
        </Reveal>
      </section>

      <footer className="px-6 py-8 text-center text-sm text-cream bg-brown">
        {t.footer}
      </footer>
    </main>
  );
}
