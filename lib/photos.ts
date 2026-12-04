import type { Locale, PhotoKey } from "./i18n/types";

/* Licensed stand-in photographs from Unsplash (Unsplash License: free for commercial use, no permission needed),
   kept in public/assets/photos at 1600, 960 and 500 wide. Replace a file with the client's own photograph of the
   same subject and keep its name. `id` is the Unsplash photo id the file came from. */

type Photo = { id: string; w: number; h: number; alt: Record<Locale, string> };

export const photos: Record<PhotoKey, Photo> = {
  meeting: { id: "1517048676732-d65bc937f952", w: 1600, h: 1066, alt: { en: "A team around a wooden table in a meeting, notebooks and a laptop open", ar: "فريق حول طاولة خشبية في اجتماع، ودفاتر وحاسوب مفتوح" } },
  deal: { id: "1600880292203-757bb62b4baf", w: 1600, h: 1066, alt: { en: "Two colleagues high-five across a desk in a bright office", ar: "زميلان يتصافحان بحماس فوق مكتب في مكتب مضيء" } },
  strategy: { id: "1552664730-d307ca884978", w: 1600, h: 1066, alt: { en: "A product team planning at a wall of sticky notes", ar: "فريق منتج يخطط أمام جدار من الملاحظات اللاصقة" } },
  team: { id: "1551434678-e076c223a692", w: 1600, h: 1066, alt: { en: "Two colleagues working side by side at large monitors", ar: "زميلان يعملان جنباً إلى جنب أمام شاشات كبيرة" } },
  dashboard: { id: "1551288049-bebda4e38f71", w: 1600, h: 1066, alt: { en: "A laptop showing an analytics dashboard with charts", ar: "حاسوب محمول يعرض لوحة تحليلات ورسوماً بيانية" } },
  circuit: { id: "1550751827-4bd374c3f58b", w: 1600, h: 1068, alt: { en: "A close view of a glowing circuit diagram on a dark screen", ar: "منظر قريب لمخطط دوائر مضيء على شاشة داكنة" } },
  servers: { id: "1573164713988-8665fc963095", w: 1600, h: 1068, alt: { en: "An engineer with a laptop walking past server racks", ar: "مهندسة تحمل حاسوباً تسير بجوار خوادم" } },
  code: { id: "1555066931-4365d14bab8c", w: 1600, h: 1066, alt: { en: "Code on a laptop screen in a dark room", ar: "شيفرة برمجية على شاشة حاسوب في غرفة مظلمة" } },
  phone: { id: "1512941937669-90a1b58e7e9c", w: 1600, h: 1066, alt: { en: "A smartphone home screen full of apps, lying on a desk", ar: "شاشة هاتف ذكي مليئة بالتطبيقات على مكتب" } },
  "laptop-phone": { id: "1563986768609-322da13575f3", w: 1600, h: 1066, alt: { en: "Someone checking email on a phone in front of an open laptop", ar: "شخص يتفقد بريده على الهاتف أمام حاسوب مفتوح" } },
  office: { id: "1559136555-9303baea8ebd", w: 1600, h: 1066, alt: { en: "An open-plan office with long desks and exposed brick", ar: "مكتب مفتوح بطاولات طويلة وجدران من الطوب" } },
  dubai: { id: "1512453979798-5ea266f8880c", w: 1600, h: 1066, alt: { en: "The Dubai skyline at dusk, with highways curving between towers", ar: "أفق دبي عند الغروب، وطرق سريعة تلتف بين الأبراج" } },
  pairing: { id: "1531482615713-2afd69097998", w: 1600, h: 1066, alt: { en: "Two developers looking at code together on a laptop", ar: "مطوران ينظران معاً إلى شيفرة على حاسوب محمول" } },
  analytics: { id: "1460925895917-afdab827c52f", w: 1600, h: 1140, alt: { en: "A laptop on a glass desk showing sales charts", ar: "حاسوب على مكتب زجاجي يعرض رسوماً بيانية للمبيعات" } },
};

export const src = (k: PhotoKey, w = 1600) => `/assets/photos/${k}-${w}.webp`;
export const srcSet = (k: PhotoKey) => `${src(k, 500)} 500w, ${src(k, 960)} 960w, ${src(k, 1600)} 1600w`;
