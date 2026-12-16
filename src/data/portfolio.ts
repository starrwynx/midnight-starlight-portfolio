// Saytdagi barcha ma'lumotlar shu faylda. Matn, havola yoki loyihani o'zgartirish uchun faqat shu faylni tahrirlang.
import {
  Atom,
  Braces,
  Cable,
  CloudSun,
  FileCode2,
  FolderGit2,
  GitBranch,
  LayoutGrid,
  ListChecks,
  MonitorSmartphone,
  Palette,
  ShoppingBag,
  SquareTerminal,
  UtensilsCrossed,
  Wind,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Vafoyeva Malika",
  role: "Frontend dasturchi",
  greeting: "Salom, men",
  intro:
    "\"Al-Xorazmiy vorislari\" loyihasida frontend dasturlashni o'rganayotgan talabaman. Zamonaviy, qulay va chiroyli veb saytlar yaratishni yaxshi ko'raman.",
  about:
    "Hozirda \"Al-Xorazmiy vorislari\" loyihasida frontend dasturlash bo'yicha ta'lim olyapman. HTML, CSS va JavaScript asoslarini o'zlashtirib, hozir React bilan ishlashni o'rganyapman. Har kuni yangi narsa o'rganishga va bilimlarimni amaliy loyihalarda sinab ko'rishga harakat qilaman. Maqsadim — tajribali frontend dasturchi bo'lib, foydalanuvchilar uchun qulay mahsulotlar yaratish.",
  education: {
    label: "O'qish joyi",
    place: "\"Al-Xorazmiy vorislari\" loyihasi",
    track: "Frontend dasturlash yo'nalishi",
  },
  email: "starwynxx@gmail.com",
  telegram: "starrwynxx",
};

export const contactLinks = {
  email: `mailto:${profile.email}`,
  telegram: `https://t.me/${profile.telegram}`,
};

export const sections = {
  about: { id: "about", nav: "Men haqimda", title: "Men haqimda", eyebrow: "Tanishuv" },
  skills: { id: "skills", nav: "Ko'nikmalar", title: "Ko'nikmalar", eyebrow: "Nimalarni bilaman" },
  projects: { id: "projects", nav: "Loyihalar", title: "Loyihalar", eyebrow: "Ishlarim" },
  contact: { id: "contact", nav: "Aloqa", title: "Aloqa", eyebrow: "Bog'lanish" },
} as const;

export const navLinks = Object.values(sections).map(({ id, nav }) => ({ id, label: nav }));

export const heroButtons = {
  projects: "Loyihalarim",
  contact: "Bog'lanish",
};

export type Skill = { name: string; icon: LucideIcon };

export const skills: Skill[] = [
  { name: "HTML5", icon: FileCode2 },
  { name: "CSS3", icon: Palette },
  { name: "JavaScript (ES6+)", icon: Braces },
  { name: "React.js", icon: Atom },
  { name: "Tailwind CSS", icon: Wind },
  { name: "Bootstrap", icon: LayoutGrid },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: FolderGit2 },
  { name: "Responsive dizayn", icon: MonitorSmartphone },
  { name: "REST API bilan ishlash", icon: Cable },
  { name: "VS Code", icon: SquareTerminal },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  /** src/styles.css dagi gradient o'zgaruvchisi */
  gradient: string;
  demoUrl: string;
  codeUrl: string;
};

export const projects: Project[] = [
  {
    title: "Ob-havo ilovasi",
    description:
      "Shahar nomini kiritib, joriy ob-havo va 5 kunlik prognozni ko'rsatadigan ilova.",
    tags: ["React", "REST API", "CSS"],
    icon: CloudSun,
    gradient: "var(--gradient-project-1)",
    demoUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Vazifalar ro'yxati (Todo App)",
    description:
      "Vazifa qo'shish, bajarilgan deb belgilash, o'chirish va filtrlash. Ma'lumotlar brauzerda saqlanadi.",
    tags: ["JavaScript", "LocalStorage", "CSS"],
    icon: ListChecks,
    gradient: "var(--gradient-project-2)",
    demoUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Onlayn do'kon sahifasi",
    description: "Mahsulotlar katalogi, qidiruv va savatcha funksiyasi bilan.",
    tags: ["React", "Tailwind CSS"],
    icon: ShoppingBag,
    gradient: "var(--gradient-project-3)",
    demoUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Restoran lending sahifasi",
    description: "Menyu, galereya va bron qilish formasi bor responsive sahifa.",
    tags: ["HTML", "CSS", "JavaScript"],
    icon: UtensilsCrossed,
    gradient: "var(--gradient-project-4)",
    demoUrl: "#",
    codeUrl: "#",
  },
];

export const projectButtons = { demo: "Ko'rish", code: "Kod" };

export const contactText = {
  lead: "Savol yoki taklifingiz bo'lsa, menga yozing — albatta javob beraman.",
  emailLabel: "Email",
  telegramLabel: "Telegram",
  form: {
    name: "Ism",
    namePlaceholder: "Ismingiz",
    email: "Email",
    emailPlaceholder: "siz@example.com",
    message: "Xabar",
    messagePlaceholder: "Xabaringizni yozing...",
    submit: "Yuborish",
    success: "Xabaringiz yuborildi!",
  },
  errors: {
    name: "Iltimos, ismingizni kiriting.",
    email: "Iltimos, emailingizni kiriting.",
    emailInvalid: "Email manzili noto'g'ri ko'rinadi.",
    message: "Iltimos, xabaringizni yozing.",
  },
};

export const menuText = { open: "Menyuni ochish", close: "Menyuni yopish" };

export const footerText = { rights: "Barcha huquqlar himoyalangan." };
