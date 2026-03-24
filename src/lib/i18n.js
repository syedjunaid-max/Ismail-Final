// Simple i18n implementation - no external libraries needed
const translations = {
  en: {
    nav: { home: "Home", about: "About", contact: "Contact" },
    hero: {
      greeting: "Hello, I'm",
      role: "Researcher & Project Originator - Aquarenew Dynamics Project - Innovator of FEPR Systems",
      description: "Turning sewage wastewater into clean electricity—driving sustainable growth through smart reuse and circular innovation",
      cta_contact: "Let's Talk",
      cta_resume: "Download Resume",
    },
    about: {
      title: "About Aquarenew Dynamics",
      bio: "In India, millions of liters of untreated waste sewage water are discharged into rivers every day, severely degrading water quality and aquatic life. Major rivers such as the Ganga, Yamuna, and Godavari are increasingly burdened by domestic and industrial effluents. This uncontrolled discharge threatens public health, agriculture, and biodiversity while wasting a potential resource. Coal and nuclear power cause serious environmental and social harm—coal releases greenhouse gases and toxic pollutants that damage air, water, land, and human health, while nuclear power creates long-lasting radioactive waste, carries accident and security risks, and is extremely costly to build and maintain. Both rely on heavy water use, harm ecosystems, and leave behind dangerous residues. The Aquarenew Dynamics Project transforms this sewage flow into opportunity through a four-stage system of filtration, energy generation, purification, and reuse (FEPR). The project aims to protect rivers, generate clean energy, and supply reusable water for daily and industrial needs—turning pollution into sustainable progress.",
    },
    contact: {
      title: "Get In Touch",
      subtitle: "Have something in mind?",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send Message",
      sending: "Sending...",
    },
  },
  hi: {
    nav: { home: "होम", about: "मेरे बारे में", contact: "संपर्क" },
    hero: {
      greeting: "नमस्ते, मैं हूँ",
      role: "रिसर्चर और प्रोजेक्ट उत्पत्तिकर्ता - एक्वारेन्यू डायनामिक्स प्रोजेक्ट",
      description: "सीवेज अपशिष्ट जल को स्वच्छ बिजली में बदलना—स्मार्ट पुनः उपयोग और परिपत्र नवाचार के माध्यम से टिकाऊ विकास को आगे बढ़ाना",
      cta_contact: "बात करें",
      cta_resume: "रिज्यूमे डाउनलोड करें",
    },
    about: {
      title: "एक्वारेन्यू डायनामिक्स के बारे में",
      bio: "भारत में, हर दिन लाखों लीटर अनुपचारित सीवेज पानी नदियों में छोड़ा जाता है, जिससे जल गुणवत्ता और जलीय जीवन बुरी तरह प्रभावित होता है। एक्वारेन्यू डायनामिक्स प्रोजेक्ट इस सीवेज प्रवाह को चार-चरणीय प्रणाली के माध्यम से अवसर में बदलता है।",
    },
    contact: {
      title: "संपर्क करें",
      subtitle: "क्या आपके मन में कुछ है?",
      name: "नाम",
      email: "ईमेल",
      message: "संदेश",
      send: "संदेश भेजें",
      sending: "भेज रहा है...",
    },
  },
  ur: {
    nav: { home: "ہوم", about: "میرے بارے میں", contact: "رابطہ" },
    hero: {
      greeting: "ہیلو، میں ہوں",
      role: "محقق اور پروجیکٹ آغاز کار - ایکوارینیو ڈائنامکس پروجیکٹ",
      description: "گندے پانی کو صاف بجلی میں تبدیل کرنا—سرکلر اختراع کے ذریعے پائیدار ترقی کو فروغ دینا",
      cta_contact: "آئیے بات کریں",
      cta_resume: "ریزیومے ڈاؤن لوڈ کریں",
    },
    about: {
      title: "ایکوارینیو ڈائنامکس کے بارے میں",
      bio: "ہندوستان میں، ہر روز لاکھوں لیٹر غیر علاج شدہ سیوریج پانی دریاؤں میں چھوڑا جاتا ہے۔ ایکوارینیو ڈائنامکس پروجیکٹ اس سیوریج کو چار مرحلوں کے نظام کے ذریعے موقع میں بدلتا ہے۔",
    },
    contact: {
      title: "رابطہ کریں",
      subtitle: "کیا آپ کے ذہن میں کچھ ہے؟",
      name: "نام",
      email: "ای میل",
      message: "پیغام",
      send: "پیغام بھیجیں",
      sending: "بھیج رہا ہے...",
    },
  },
};

export function t(lang, key) {
  const keys = key.split(".");
  let val = translations[lang] || translations.en;
  for (const k of keys) {
    val = val?.[k];
  }
  return val || key;
}

export default translations;
