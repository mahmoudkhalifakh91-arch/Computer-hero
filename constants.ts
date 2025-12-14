import { Category, ComputerPart } from './types';
import { 
  Keyboard, Mouse, Monitor, Printer, HardDrive, Cpu, 
  Headphones, Mic, Webcam, Speaker, Save, Scan,
  Gamepad2, Projector, MemoryStick, CircuitBoard, Pen, Disc,
  Router, Wifi, Network, Cable, Zap, Fan, Box
} from 'lucide-react';

// We map simple string keys to the actual Lucide components in the rendering layer
export const INITIAL_PARTS: ComputerPart[] = [
  // --- المستوى الأول: أساسيات ---
  {
    id: '1',
    name: 'لوحة المفاتيح',
    icon: 'Keyboard',
    category: Category.INPUT,
    description: 'تستخدم لكتابة النصوص وإعطاء الأوامر للحاسب.'
  },
  {
    id: '2',
    name: 'الفأرة',
    icon: 'Mouse',
    category: Category.INPUT,
    description: 'تستخدم لتحريك المؤشر والنقر على العناصر.'
  },
  {
    id: '3',
    name: 'الشاشة',
    icon: 'Monitor',
    category: Category.OUTPUT,
    description: 'تعرض النصوص والصور والفيديو للمستخدم.'
  },
  {
    id: '4',
    name: 'الطابعة',
    icon: 'Printer',
    category: Category.OUTPUT,
    description: 'تخرج المعلومات الموجودة في الحاسب على الورق.'
  },
  {
    id: '7',
    name: 'مكبر الصوت',
    icon: 'Speaker',
    category: Category.OUTPUT,
    description: 'يخرج الأصوات من الحاسب للمستخدم.'
  },

  // --- المستوى الثاني: مكونات المعالجة والتخزين والملحقات ---
  {
    id: '5',
    name: 'المعالج (CPU)',
    icon: 'Cpu',
    category: Category.PROCESSING_STORAGE,
    description: 'عقل الحاسب الذي يقوم بتنفيذ العمليات الحسابية.'
  },
  {
    id: '6',
    name: 'القرص الصلب',
    icon: 'HardDrive',
    category: Category.PROCESSING_STORAGE,
    description: 'وحدة تخزين البيانات والملفات بشكل دائم.'
  },
  {
    id: '8',
    name: 'اللاقط (الميكروفون)',
    icon: 'Mic',
    category: Category.INPUT,
    description: 'يستخدم لتسجيل الصوت وإدخاله للحاسب.'
  },
  {
    id: '9',
    name: 'الماسح الضوئي',
    icon: 'Scan',
    category: Category.INPUT,
    description: 'يحول الصور والاوراق الحقيقية إلى صور رقمية.'
  },
  {
    id: '10',
    name: 'ذاكرة الفلاش',
    icon: 'Save',
    category: Category.PROCESSING_STORAGE,
    description: 'وحدة تخزين صغيرة متنقلة.'
  },

  // --- المستوى الثالث: مكونات متقدمة (إضافات جديدة) ---
  {
    id: '11',
    name: 'عصا الألعاب',
    icon: 'Gamepad2',
    category: Category.INPUT,
    description: 'تستخدم للتحكم في الألعاب وتوجيه الحركة بدقة.'
  },
  {
    id: '12',
    name: 'جهاز العرض (Projector)',
    icon: 'Projector',
    category: Category.OUTPUT,
    description: 'يعرض شاشة الحاسب بحجم كبير جداً على الحائط.'
  },
  {
    id: '13',
    name: 'الذاكرة العشوائية (RAM)',
    icon: 'MemoryStick',
    category: Category.PROCESSING_STORAGE,
    description: 'ذاكرة سريعة جداً لتخزين المعلومات مؤقتاً أثناء العمل.'
  },
  {
    id: '14',
    name: 'اللوحة الأم',
    icon: 'CircuitBoard',
    category: Category.PROCESSING_STORAGE,
    description: 'اللوحة الرئيسية التي تتصل بها جميع قطع الحاسب.'
  },
  {
    id: '15',
    name: 'القلم الضوئي',
    icon: 'Pen',
    category: Category.INPUT,
    description: 'يشبه القلم ويستخدم للرسم أو الكتابة مباشرة على الشاشة.'
  },
  {
    id: '16',
    name: 'مشغل الأقراص',
    icon: 'Disc',
    category: Category.PROCESSING_STORAGE,
    description: 'جهاز لقراءة وتخزين البيانات على الأسطوانات (CD/DVD).'
  },

  // --- المستوى الرابع: الشبكات والاتصال ---
  {
    id: '17',
    name: 'الراوتر / المودم',
    icon: 'Router',
    category: Category.NETWORKING,
    description: 'الجهاز المسؤول عن ربط الحاسب بشبكة الإنترنت وتوزيع الإشارة.'
  },
  {
    id: '18',
    name: 'كيبل الشبكة',
    icon: 'Cable',
    category: Category.NETWORKING,
    description: 'سلك يستخدم لتوصيل الحاسب بالشبكة لنقل البيانات بسرعة وثبات.'
  },
  {
    id: '19',
    name: 'بطاقة الشبكة',
    icon: 'Network',
    category: Category.NETWORKING,
    description: 'قطعة داخلية تمكن الحاسب من الاتصال بالشبكات السلكية واللاسلكية.'
  },
  {
    id: '20',
    name: 'الواي فاي (Wi-Fi)',
    icon: 'Wifi',
    category: Category.NETWORKING,
    description: 'تقنية الاتصال اللاسلكي التي تربط الأجهزة بالإنترنت دون أسلاك.'
  },

  // --- المستوى الخامس: مكونات داخلية متقدمة ---
  {
    id: '21',
    name: 'مزود الطاقة (PSU)',
    icon: 'Zap',
    category: Category.PROCESSING_STORAGE,
    description: 'الوحدة المسؤولة عن تزويد جميع مكونات الحاسب بالكهرباء.'
  },
  {
    id: '22',
    name: 'مروحة التبريد',
    icon: 'Fan',
    category: Category.PROCESSING_STORAGE,
    description: 'تعمل على تبريد المكونات الداخلية ومنع ارتفاع درجة الحرارة.'
  },
  {
    id: '23',
    name: 'صندوق الحاسب (Case)',
    icon: 'Box',
    category: Category.PROCESSING_STORAGE,
    description: 'الهيكل الخارجي الذي يجمع ويحمي جميع القطع الداخلية للحاسب.'
  }
];

export const CATEGORY_LABELS: Record<Category, string> = {
  [Category.INPUT]: 'وحدات الإدخال',
  [Category.OUTPUT]: 'وحدات الإخراج',
  [Category.PROCESSING_STORAGE]: 'وحدات المعالجة والتخزين',
  [Category.NETWORKING]: 'الشبكات والاتصال',
};

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.INPUT]: 'bg-blue-100 border-blue-300 text-blue-800',
  [Category.OUTPUT]: 'bg-green-100 border-green-300 text-green-800',
  [Category.PROCESSING_STORAGE]: 'bg-purple-100 border-purple-300 text-purple-800',
  [Category.NETWORKING]: 'bg-orange-100 border-orange-300 text-orange-800',
};