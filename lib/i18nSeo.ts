import { blogContent } from '@/data/blogContent';
import { getAllServiceSlugs, getServiceData } from '@/data/servicesData';
import {
  NonDefaultSeoLanguage,
  NON_DEFAULT_SEO_LANGUAGES,
  normalizeCanonicalPath,
} from '@/lib/seo';

export interface LocalizedMetaEntry {
  title: string;
  description: string;
  keywords?: string[];
  type?: 'website' | 'article';
  image?: string;
}

const STATIC_LOCALIZED_META: Record<
  string,
  Partial<Record<NonDefaultSeoLanguage, LocalizedMetaEntry>>
> = {
  '/': {
    ta: {
      title: 'LabVIEW, PLC தானியக்கம் & கிளவுட் பொறியியல்',
      description:
        'VEST Innovations உலகளாவிய நிறுவனங்களுக்கு LabVIEW சோதனை அமைப்புகள், PLC நிரலாக்கம், தொழில்துறை தானியக்கம், React/Next.js இணையதளங்கள் மற்றும் AWS/GCP கிளவுட் தீர்வுகளை வழங்குகிறது.',
      keywords: [
        'VEST Innovations',
        'LabVIEW மேம்பாடு',
        'PLC நிரலாக்கம்',
        'தொழில்துறை தானியக்கம்',
        'இணையதள மேம்பாடு',
        'கிளவுட் சேவைகள்',
      ],
    },
    de: {
      title: 'LabVIEW, SPS-Automation & Cloud-Engineering',
      description:
        'VEST Innovations entwickelt LabVIEW-Prüfsysteme, SPS-Programmierung, Industrieautomation, React/Next.js-Websites und AWS/GCP-Cloud-Lösungen weltweit.',
      keywords: [
        'VEST Innovations',
        'LabVIEW Entwicklung',
        'SPS-Programmierung',
        'Industrieautomation',
        'Website-Entwicklung',
        'Cloud-Services',
      ],
    },
    es: {
      title: 'LabVIEW, Automatización PLC e Ingeniería Cloud',
      description:
        'VEST Innovations desarrolla sistemas LabVIEW, programación PLC, automatización industrial, sitios web React/Next.js y soluciones Cloud en AWS/GCP globalmente.',
      keywords: [
        'VEST Innovations',
        'Desarrollo LabVIEW',
        'Programación PLC',
        'Automatización Industrial',
        'Desarrollo Web',
        'Servicios en la Nube',
      ],
    },
    ar: {
      title: 'تطوير LabVIEW وأتمتة PLC والخدمات السحابية',
      description:
        'تقدم VEST Innovations أنظمة اختبار LabVIEW وبرمجة PLC والأتمتة الصناعية وتطوير مواقع React/Next.js وحلول السحابة عبر AWS وGCP عالمياً.',
      keywords: [
        'VEST Innovations',
        'تطوير LabVIEW',
        'برمجة PLC',
        'الأتمتة الصناعية',
        'تطوير المواقع',
        'الخدمات السحابية',
      ],
    },
    fr: {
      title: 'Développement LabVIEW, Automates PLC & Cloud',
      description:
        'VEST Innovations conçoit des bancs de test LabVIEW, programmation PLC, automatisation industrielle, sites React/Next.js et architectures Cloud AWS/GCP.',
      keywords: [
        'VEST Innovations',
        'Développement LabVIEW',
        'Programmation PLC',
        'Automatisation industrielle',
        'Développement Web',
        'Services Cloud',
      ],
    },
    zh: {
      title: 'LabVIEW 开发、PLC 自动化、网站建设与云服务',
      description:
        'VEST Innovations 为全球企业提供 LabVIEW 自动化测试系统、PLC 工业控制、React/Next.js 网站开发及 AWS/GCP 云端工程方案。',
      keywords: [
        'VEST Innovations',
        'LabVIEW 开发',
        'PLC 编程',
        '工业自动化',
        '网站开发',
        '云计算服务',
      ],
    },
    ja: {
      title: 'LabVIEW 開発・PLC 自動化・Web・クラウド開発',
      description:
        'VEST Innovations は世界中の企業向けに LabVIEW 自動検査システム、PLC 制御、React/Next.js Web 開発、AWS/GCP クラウド基盤を提供しています。',
      keywords: [
        'VEST Innovations',
        'LabVIEW 開発',
        'PLC プログラミング',
        '産業オートメーション',
        'Webサイト制作',
        'クラウド開発',
      ],
    },
    ko: {
      title: 'LabVIEW 개발, PLC 자동화, 웹 및 클라우드 엔지니어링',
      description:
        'VEST Innovations는 글로벌 기업을 위한 LabVIEW 자동화 테스트 시스템, PLC 제어, React/Next.js 웹 개발 및 AWS/GCP 클라우드 솔루션을 제공합니다.',
      keywords: [
        'VEST Innovations',
        'LabVIEW 개발',
        'PLC 프로그래밍',
        '산업 자동화',
        '웹사이트 개발',
        '클라우드 서비스',
      ],
    },
    nl: {
      title: 'LabVIEW-ontwikkeling, PLC-automatisering, Web & Cloud',
      description:
        'VEST Innovations levert LabVIEW-testsystemen, PLC-programmering, industriële automatisering, React/Next.js-websites en AWS/GCP-cloudoplossingen wereldwijd.',
      keywords: [
        'VEST Innovations',
        'LabVIEW Engineering',
        'PLC-programmering',
        'Industriële automatisering',
        'Website-ontwikkeling',
        'Cloudservices',
      ],
    },
    pt: {
      title: 'Desenvolvimento LabVIEW, Automação PLC, Web e Cloud',
      description:
        'A VEST Innovations oferece engenharia LabVIEW, programação PLC, automação industrial, sites React/Next.js e soluções em nuvem AWS/GCP globalmente.',
      keywords: [
        'VEST Innovations',
        'Desenvolvimento LabVIEW',
        'Programação PLC',
        'Automação Industrial',
        'Desenvolvimento Web',
        'Serviços em Nuvem',
      ],
    },
    it: {
      title: 'Sviluppo LabVIEW, Automazione PLC, Web e Cloud',
      description:
        'VEST Innovations progetta sistemi di collaudo LabVIEW, programmazione PLC, automazione industriale, siti React/Next.js e architetture Cloud AWS/GCP nel mondo.',
      keywords: [
        'VEST Innovations',
        'Ingegneria LabVIEW',
        'Programmazione PLC',
        'Automazione Industriale',
        'Sviluppo Web',
        'Servizi Cloud',
      ],
    },
  },
  '/about': {
    ta: {
      title: 'VEST Innovations பற்றி — சென்னை & மெக்சிகோ பொறியியல் மையம்',
      description:
        'சென்னை தாம்பரம் மற்றும் மெக்சிகோ மையங்களில் இருந்து LabVIEW, PLC, AI மற்றும் மென்பொருள் பொறியியல் சேவைகள்.',
    },
    de: {
      title: 'Über VEST Innovations | Engineering & Automation',
      description:
        'Lernen Sie VEST Innovations kennen — globales Team für LabVIEW-Testsysteme, SPS-Automation, Custom Software und Cloud-Plattformen in Indien und Mexiko.',
    },
    es: {
      title: 'Sobre VEST Innovations | Ingeniería y Automatización',
      description:
        'Conozca a VEST Innovations: ingeniería global de sistemas LabVIEW, automatización PLC, software a medida y plataformas cloud en India y México.',
    },
    ar: {
      title: 'عن VEST Innovations | الهندسة والأتمتة الصناعية',
      description:
        'تعرف على VEST Innovations: فريق هندسي عالمي لأنظمة LabVIEW وأتمتة PLC والبرمجيات المخصصة والحلول السحابية.',
    },
    fr: {
      title: 'À Propos de VEST Innovations | Ingénierie & IA',
      description:
        'Découvrez VEST Innovations : équipe internationale d’ingénierie LabVIEW, automatisme PLC, logiciels sur mesure et solutions Cloud.',
    },
  },
  '/services': {
    de: {
      title: 'Leistungen: LabVIEW, SPS, Web & Cloud',
      description:
        'Alle Ingenieur- und Softwareleistungen von VEST Innovations: LabVIEW-Entwicklung, SPS-Automation, Next.js-Webentwicklung und AWS/GCP-Cloud-Services.',
    },
    es: {
      title: 'Servicios: LabVIEW, PLC, Desarrollo Web y Cloud',
      description:
        'Catálogo completo de VEST Innovations en desarrollo LabVIEW, programación PLC, desarrollo web React/Next.js y arquitectura cloud en AWS/GCP.',
    },
    ar: {
      title: 'خدماتنا: LabVIEW وPLC وتطوير المواقع والسحابة',
      description:
        'خدمات VEST Innovations الهندسية والبرمجية: تطوير LabVIEW وأتمتة PLC وتطوير مواقع Next.js والحلول السحابية عبر AWS وGCP.',
    },
    fr: {
      title: 'Services : LabVIEW, PLC, Web & Cloud',
      description:
        'Découvrez les services VEST Innovations : développement LabVIEW, automatisation PLC, développement web Next.js et architecture Cloud AWS/GCP.',
    },
  },
  '/services/labview-engineering': {
    ta: {
      title: 'LabVIEW மென்பொருள் & சோதனை அமைப்பு பொறியியல் — சென்னை, இந்தியா',
      description:
        'சென்னை மற்றும் இந்தியா முழுவதும் LabVIEW DQMH, Actor Framework, CompactDAQ, CompactRIO, PXI மற்றும் TestStand ஆட்டோமேஷன் சேவைகள்.',
    },
    de: {
      title: 'LabVIEW-Entwicklung & Prüfsystem-Engineering',
      description:
        'Professionelle LabVIEW-Programmierung, DQMH & Actor Framework, CompactDAQ, CompactRIO FPGA, PXI-Prüfstände und Remote-LabVIEW-Beratung von VEST Innovations.',
    },
    es: {
      title: 'Desarrollo LabVIEW e Ingeniería de Pruebas',
      description:
        'Programación LabVIEW profesional, arquitecturas DQMH y Actor Framework, CompactDAQ, CompactRIO FPGA, PXI y consultoría remota por VEST Innovations.',
    },
    ar: {
      title: 'خدمات تطوير وهندسة أنظمة LabVIEW',
      description:
        'تطوير تطبيقات LabVIEW الاحترافية وهندسة أنظمة الاختبار الآلية CompactDAQ وCompactRIO وPXI والاستشارات عن بُعد من VEST Innovations.',
    },
    fr: {
      title: 'Développement LabVIEW & Bancs de Test',
      description:
        'Programmation LabVIEW, architectures DQMH et Actor Framework, CompactDAQ, CompactRIO FPGA, PXI et conseil à distance par VEST Innovations.',
    },
  },
  '/services/systems': {
    ta: {
      title: 'LabVIEW + AI & தொழில்துறை ஆட்டோமேஷன் — இந்தியா',
      description:
        'LabVIEW + AI ஒருங்கிணைப்பு, AI விஷன் ஆய்வு, SCADA/HMI மற்றும் ஸ்மார்ட் தொழிற்சாலை ஆட்டோமேஷன் தீர்வுகள்.',
    },
    de: {
      title: 'LabVIEW + KI & Industrielle Automation',
      description:
        'LabVIEW-KI-Integration, SPS-Programmierung, SCADA/HMI, Edge-Vision-Prüfung und Industrial IoT für Smart Factories von VEST Innovations.',
    },
    es: {
      title: 'LabVIEW + IA y Automatización Industrial',
      description:
        'Integración de LabVIEW con IA, programación PLC, SCADA/HMI, visión artificial e IoT industrial para fábricas inteligentes por VEST Innovations.',
    },
    ar: {
      title: 'تكامل LabVIEW والذكاء الاصطناعي والأتمتة الصناعية',
      description:
        'دمج LabVIEW مع الذكاء الاصطناعي وبرمجة PLC وأنظمة SCADA والفحص البصري وإنترنت الأشياء الصناعي من VEST Innovations.',
    },
    fr: {
      title: 'LabVIEW + IA & Automatisation Industrielle',
      description:
        'Intégration LabVIEW + IA, programmation PLC, SCADA/HMI, vision industrielle et IIoT pour usines intelligentes par VEST Innovations.',
    },
  },
  '/services/systems/plc-automation': {
    ta: {
      title: 'PLC புரோகிராமிங் & SCADA ஆட்டோமேஷன் — சென்னை',
      description:
        'சென்னை மற்றும் உலகளாவிய Siemens, Allen-Bradley, Schneider, Omron & Mitsubishi PLC, HMI/SCADA மற்றும் LabVIEW ஒருங்கிணைப்பு.',
    },
    de: {
      title: 'SPS-Programmierung & Automatisierungssysteme',
      description:
        'Industrielle SPS-Programmierung (Siemens TIA Portal, Allen-Bradley, Omron, Schneider, Mitsubishi), HMI/SCADA und SPS-LabVIEW-Integration von VEST Innovations.',
    },
    es: {
      title: 'Programación PLC y Automatización Industrial',
      description:
        'Programación PLC IEC 61131-3 en Siemens TIA Portal, Allen-Bradley Studio 5000, Omron y Schneider, pantallas HMI/SCADA e integración con LabVIEW.',
    },
    ar: {
      title: 'برمجة PLC وأنظمة التحكم الصناعي',
      description:
        'خدمات برمجة PLC احترافية لأنظمة Siemens وAllen-Bradley وSchneider وOmron وتطوير واجهات HMI/SCADA والتكامل مع LabVIEW.',
    },
    fr: {
      title: 'Programmation PLC & Automatisme Industriel',
      description:
        'Programmation automates IEC 61131-3 Siemens TIA Portal, Allen-Bradley, Schneider, Omron, IHM/SCADA et intégration PLC-LabVIEW par VEST Innovations.',
    },
  },
  '/services/technology': {
    de: {
      title: 'Software-, Web-, Mobile- & Cloud-Lösungen',
      description:
        'Individuelle Unternehmenssoftware, Next.js-Webentwicklung, Cloud-Infrastruktur (AWS/GCP) und KI-Automatisierung von VEST Innovations.',
    },
    es: {
      title: 'Software, Web, Móvil y Soluciones Cloud',
      description:
        'Software empresarial a medida, desarrollo web Next.js, infraestructura cloud (AWS/GCP) y automatización con IA por VEST Innovations.',
    },
    ar: {
      title: 'حلول البرمجيات وتطوير الويب والسحابة',
      description:
        'تطوير البرمجيات المخصصة ومواقع Next.js وتطبيقات الجوال والبنية التحتية السحابية عبر AWS وGCP من VEST Innovations.',
    },
    fr: {
      title: 'Logiciels, Web, Mobile & Architecture Cloud',
      description:
        'Développement logiciel sur mesure, sites React/Next.js, applications mobiles et infrastructure Cloud AWS/GCP par VEST Innovations.',
    },
  },
  '/services/technology/website-development': {
    de: {
      title: 'Website-Entwicklung, React & Next.js',
      description:
        'Professionelle Unternehmenswebsites, React & Next.js Web-Applikationen, E-Commerce und technisches SEO von VEST Innovations.',
    },
    es: {
      title: 'Desarrollo Web, React y Next.js a Medida',
      description:
        'Desarrollo de sitios web corporativos, aplicaciones web en React y Next.js, comercio electrónico y SEO técnico por VEST Innovations.',
    },
    ar: {
      title: 'تطوير المواقع الإلكترونية وتطبيقات React وNext.js',
      description:
        'تطوير مواقع الشركات وتطبيقات الويب الاحترافية باستخدام React وNext.js والتجارة الإلكترونية وتحسين محركات البحث من VEST Innovations.',
    },
    fr: {
      title: 'Développement Web, React & Next.js',
      description:
        'Création de sites web sur mesure, applications web React & Next.js, e-commerce et SEO technique par VEST Innovations.',
    },
  },
  '/services/technology/cloud-ai': {
    de: {
      title: 'Cloud-Services, AWS, GCP & KI-Integration',
      description:
        'Cloud Computing Services, AWS & Google Cloud Infrastruktur, cloudbasiertes Industrie-Monitoring und angewandte KI von VEST Innovations.',
    },
    es: {
      title: 'Servicios Cloud en AWS, GCP e IA Industrial',
      description:
        'Servicios de computación en la nube, infraestructura AWS y Google Cloud, monitoreo industrial en la nube e IA aplicada por VEST Innovations.',
    },
    ar: {
      title: 'الخدمات السحابية AWS وGCP والذكاء الاصطناعي',
      description:
        'خدمات الحوسبة السحابية والبنية التحتية عبر AWS وGoogle Cloud ومراقبة المصانع سحابياً وتطبيقات الذكاء الاصطناعي من VEST Innovations.',
    },
    fr: {
      title: 'Services Cloud AWS, GCP & IA Industrielle',
      description:
        'Services Cloud, infrastructure AWS et Google Cloud, supervision industrielle dans le cloud et intelligence artificielle par VEST Innovations.',
    },
  },
  '/services/technology/software-development': {
    de: {
      title: 'Individuelle Software & Enterprise Web-Apps',
      description:
        'Maßgeschneiderte Industriesoftware, Full-Stack-Webanwendungen, VEST ERP, Datenbanklösungen und Cloud-APIs von VEST Innovations.',
    },
    es: {
      title: 'Desarrollo de Software a Medida y ERP',
      description:
        'Desarrollo de software industrial y empresarial a medida, aplicaciones full-stack, VEST ERP y APIs en la nube por VEST Innovations.',
    },
    ar: {
      title: 'تطوير البرمجيات المخصصة وتطبيقات المؤسسات',
      description:
        'تطوير برمجيات المؤسسات والصناعة المخصصة ونظام VEST ERP وقواعد البيانات وواجهات البرمجة السحابية من VEST Innovations.',
    },
    fr: {
      title: 'Développement Logiciel & Applications Métier',
      description:
        'Développement de logiciels sur mesure, applications full-stack, VEST ERP et APIs cloud par VEST Innovations.',
    },
  },
  '/services/technology/mobile-app-development': {
    de: {
      title: 'Mobile App-Entwicklung für iOS & Android',
      description:
        'Native und plattformübergreifende iOS- und Android-Apps mit Cloud-Backend-Synchronisation und Industrie-Telemetrie von VEST Innovations.',
    },
    es: {
      title: 'Desarrollo de Apps Móviles iOS y Android',
      description:
        'Aplicaciones móviles iOS y Android conectadas a backends en la nube y telemetría industrial desarrolladas por VEST Innovations.',
    },
    ar: {
      title: 'تطوير تطبيقات الجوال لنظامي iOS وAndroid',
      description:
        'تطوير تطبيقات الجوال الاحترافية المتصلة بالخوادم السحابية ولوحات المراقبة الصناعية من VEST Innovations.',
    },
    fr: {
      title: 'Développement d’Applications Mobiles iOS/Android',
      description:
        'Applications mobiles natives et multiplateformes connectées aux APIs cloud et à la télémétrie industrielle par VEST Innovations.',
    },
  },
  '/services/technology/digital-marketing': {
    de: {
      title: 'Technisches SEO & Digitales B2B-Marketing',
      description:
        'Globales technisches SEO, Suchanalyse und datengestützte B2B-Wachstumsstrategien für Industrie- und Technologieunternehmen.',
    },
    es: {
      title: 'SEO Técnico y Marketing Digital B2B',
      description:
        'SEO técnico internacional, analítica de búsqueda y generación de demanda B2B para empresas industriales y tecnológicas.',
    },
    ar: {
      title: 'تحسين محركات البحث التقني والتسويق الرقمي',
      description:
        'استراتيجيات تحسين محركات البحث SEO وتحليل البيانات والنمو الرقمي لشركات التكنولوجيا والصناعة من VEST Innovations.',
    },
    fr: {
      title: 'SEO Technique & Marketing Digital B2B',
      description:
        'SEO technique international, analytique de recherche et acquisition B2B pour entreprises industrielles et technologiques.',
    },
  },
  '/services/engineering': {
    de: {
      title: 'Bauwesen, Stahlbau-Detailing & CAD',
      description:
        '3D-Stahlbau-Detailing, Nebeneisenkonstruktion, Tiefbau-CAD-Planung und präzise Stücklisten (BOM) durch VEST Innovations.',
    },
    es: {
      title: 'Ingeniería Estructural, Civil y Detallado 3D',
      description:
        'Modelado estructural en acero 3D, ingeniería civil CAD, planos de taller y listas de materiales BOM por VEST Innovations.',
    },
    ar: {
      title: 'الهندسة الإنشائية والمدنية وتفاصيل الفولاذ',
      description:
        'تصميم الهياكل الفولاذية ثلاثية الأبعاد والهندسة المدنية ومخططات CAD وقوائم المواد من VEST Innovations.',
    },
    fr: {
      title: 'Ingénierie Structurelle, Génie Civil & CAO',
      description:
        'Modélisation acier 3D, ingénierie civile, plans de fabrication et nomenclatures BOM par VEST Innovations.',
    },
  },
  '/products': {
    de: {
      title: 'NI DAQ-Hardware & VEST Softwareprodukte',
      description:
        'CompactDAQ, CompactRIO, PXI, NI TestStand und VEST-Softwareprodukte wie VEST ERP, RepairSync und LPGConnect.',
    },
    es: {
      title: 'Hardware NI DAQ y Software de VEST Innovations',
      description:
        'CompactDAQ, CompactRIO, PXI, NI TestStand y plataformas de software VEST ERP, RepairSync y LPGConnect.',
    },
    ar: {
      title: 'أجهزة NI DAQ ومنتجات برمجيات VEST Innovations',
      description:
        'أنظمة CompactDAQ وCompactRIO وPXI وNI TestStand إلى جانب برمجيات VEST ERP وRepairSync وLPGConnect.',
    },
    fr: {
      title: 'Matériel NI DAQ & Logiciels VEST Innovations',
      description:
        'Plateformes CompactDAQ, CompactRIO, PXI, NI TestStand et suites logicielles VEST ERP, RepairSync et LPGConnect.',
    },
  },
  '/projects': {
    de: {
      title: 'Projekt-Fallstudien | ATE, HIL, SPS & Cloud',
      description:
        'Praxisbeispiele für automatisierte Teststände, HIL-Prüfstände, SPS/HMI-Zellen, KI-Vision und Cloud-Dashboards von VEST Innovations.',
    },
    es: {
      title: 'Casos de Éxito | ATE, HIL, PLC y Cloud',
      description:
        'Proyectos entregados en bancos de prueba automatizados, HIL, celdas PLC/HMI, visión con IA y plataformas cloud.',
    },
    ar: {
      title: 'مشاريع ودراسات حالة | ATE وPLC والسحابة',
      description:
        'نماذج مشاريعنا المنفذة في محطات الاختبار الآلي وHIL وأنظمة PLC والرؤية بالذكاء الاصطناعي ولوحات السحابة.',
    },
    fr: {
      title: 'Études de Cas | ATE, HIL, PLC & Cloud',
      description:
        'Projets livrés en bancs de test automatisés, validation HIL, cellules PLC/IHM, vision par IA et plateformes Cloud.',
    },
  },
  '/blogs': {
    de: {
      title: 'Technik-Blog | LabVIEW, SPS & Cloud-Guides',
      description:
        'Fundierte Fachartikel zu LabVIEW-Entwicklung, LabVIEW vs. SPS, Edge-KI, Industrial IoT, Cloud-Monitoring und Web-Technologien.',
    },
    es: {
      title: 'Blog Técnico | Guías de LabVIEW, PLC y Cloud',
      description:
        'Guías técnicas sobre desarrollo LabVIEW, LabVIEW vs PLC, integración con IA, monitoreo industrial en la nube e IIoT.',
    },
    ar: {
      title: 'المدونة التقنية | أدلة LabVIEW وPLC والسحابة',
      description:
        'مقالات وأدلة هندسية متخصصة في تطوير LabVIEW والمقارنة مع PLC وتكامل الذكاء الاصطناعي ومراقبة المصانع السحابية.',
    },
    fr: {
      title: 'Blog Technique | Guides LabVIEW, PLC & Cloud',
      description:
        'Guides techniques approfondis sur le développement LabVIEW, LabVIEW vs PLC, intégration IA, supervision cloud et IIoT.',
    },
  },
  '/industries': {
    de: {
      title: 'Branchen: Automotive, Luftfahrt, Halbleiter & Energie',
      description:
        'Automatisierung und Prüftechnik für Elektromobilität, Luft- und Raumfahrt, Halbleiter, Medizintechnik und Industriefertigung.',
    },
    es: {
      title: 'Industrias: Automotriz, Aeroespacial y Energía',
      description:
        'Automatización y pruebas para vehículos eléctricos, aeroespacial, semiconductores, dispositivos médicos y manufactura.',
    },
    ar: {
      title: 'القطاعات الصناعية | السيارات والطيران والطاقة',
      description:
        'حلول الأتمتة والاختبار لقطاعات السيارات الكهربائية والطيران وأشباه الموصلات والطب والتصنيع الصناعي.',
    },
    fr: {
      title: 'Secteurs : Automobile, Aérospatial & Énergie',
      description:
        'Solutions de test et d’automatisation pour l’automobile électrique, l’aérospatiale, les semi-conducteurs et l’industrie.',
    },
  },
  '/faq': {
    de: {
      title: 'Häufige Fragen (FAQ) zu LabVIEW & Automation',
      description:
        'Antworten zu LabVIEW-Architekturen, NI-Hardware, SPS-Integration, Cloud-Konnektivität und Projektmodellen mit VEST Innovations.',
    },
    es: {
      title: 'Preguntas Frecuentes sobre LabVIEW y PLC',
      description:
        'Respuestas técnicas sobre desarrollo LabVIEW, hardware NI, integración PLC, nube y modelos de trabajo con VEST Innovations.',
    },
    ar: {
      title: 'الأسئلة الشائعة حول LabVIEW والأتمتة الصناعية',
      description:
        'إجابات تقنية حول تطوير LabVIEW وأجهزة NI وبرمجة PLC والتكامل السحابي مع VEST Innovations.',
    },
    fr: {
      title: 'Questions Fréquentes (FAQ) LabVIEW & PLC',
      description:
        'Réponses techniques sur les architectures LabVIEW, matériel NI, automatisme PLC et connectivité Cloud.',
    },
  },
  '/pricing': {
    de: {
      title: 'Preise & Projektmodelle | VEST Innovations',
      description:
        'Flexible Festpreis- und Sprint-Modelle für LabVIEW-Entwicklung, SPS-Automation, Web-Entwicklung und Cloud-Services.',
    },
    es: {
      title: 'Precios y Modelos de Contratación | VEST Innovations',
      description:
        'Planes llave en mano y por sprint para desarrollo LabVIEW, automatización PLC, desarrollo web y servicios cloud.',
    },
    ar: {
      title: 'الأسعار ونماذج التعاون | VEST Innovations',
      description:
        'خطط مرنة لمشاريع تطوير LabVIEW وأتمتة PLC وتطوير المواقع والخدمات السحابية من VEST Innovations.',
    },
    fr: {
      title: 'Tarifs & Modèles d’Engagement | VEST Innovations',
      description:
        'Forfaits clé en main ou en sprints pour le développement LabVIEW, automatisme PLC, développement web et Cloud.',
    },
  },
  '/book': {
    de: {
      title: 'Technische Beratung & Angebot anfordern',
      description:
        'Vereinbaren Sie eine technische Erstberatung für Ihr LabVIEW-, SPS-, Web- oder Cloud-Projekt mit VEST Innovations.',
    },
    es: {
      title: 'Solicitar Consulta Técnica y Cotización',
      description:
        'Programe una sesión técnica de alcance para su proyecto de LabVIEW, PLC, desarrollo web o nube con VEST Innovations.',
    },
    ar: {
      title: 'احجز استشارة هندسية واطلب عرض سعر',
      description:
        'احجز جلسة استشارة تقنية لمشروع LabVIEW أو PLC أو تطوير الويب والسحابة مع مهندسي VEST Innovations.',
    },
    fr: {
      title: 'Planifier un Briefing Technique & Devis',
      description:
        'Réservez une session technique pour votre projet LabVIEW, PLC, développement web ou Cloud avec VEST Innovations.',
    },
  },
  '/contact': {
    de: {
      title: 'Kontakt | VEST Innovations Global',
      description:
        'Kontaktieren Sie die Ingenieurteams von VEST Innovations weltweit für LabVIEW, SPS-Programmierung, Web- und Cloud-Projekte.',
    },
    es: {
      title: 'Contacto | VEST Innovations Global',
      description:
        'Comuníquese con los equipos de ingeniería de VEST Innovations en India, México y proyectos remotos globales.',
    },
    ar: {
      title: 'تواصل معنا | VEST Innovations العالمية',
      description:
        'تواصل مع فريق VEST Innovations الهندسي لاستفسارات مشاريع LabVIEW وPLC والويب والخدمات السحابية.',
    },
    fr: {
      title: 'Contact | VEST Innovations International',
      description:
        'Contactez les équipes d’ingénierie VEST Innovations pour vos projets LabVIEW, PLC, Web et Cloud.',
    },
  },
};

const LANG_LABEL_SUFFIX: Record<NonDefaultSeoLanguage, string> = {
  ta: 'தமிழ்',
  de: 'Deutsch',
  es: 'Español',
  ar: 'العربية',
  fr: 'Français',
  zh: '中文',
  ja: '日本語',
  ko: '한국어',
  nl: 'Nederlands',
  pt: 'Português',
  it: 'Italiano',
};

const LANG_SERVICE_PREFIX: Record<NonDefaultSeoLanguage, string> = {
  ta: 'பொறியியல் சேவை:',
  de: 'Technischer Service:',
  es: 'Servicio técnico:',
  ar: 'خدمة هندسية:',
  fr: 'Service technique :',
  zh: '工程技术服务：',
  ja: 'エンジニアリングサービス：',
  ko: '엔지니어링 서비스:',
  nl: 'Technische dienst:',
  pt: 'Serviço técnico:',
  it: 'Servizio tecnico:',
};

const LANG_PRODUCT_PREFIX: Record<NonDefaultSeoLanguage, string> = {
  ta: 'தளம் & தயாரிப்பு:',
  de: 'Plattform & Produkt:',
  es: 'Plataforma y producto:',
  ar: 'المنتج والمنصة:',
  fr: 'Plateforme et produit :',
  zh: '平台与产品：',
  ja: 'プラットフォーム＆製品：',
  ko: '플랫폼 및 제품:',
  nl: 'Platform en product:',
  pt: 'Plataforma e produto:',
  it: 'Piattaforma e prodotto:',
};

const LANG_BLOG_PREFIX: Record<NonDefaultSeoLanguage, string> = {
  ta: 'தொழில்நுட்ப வழிகாட்டி:',
  de: 'Fachartikel:',
  es: 'Guía técnica:',
  ar: 'مقال تقني:',
  fr: 'Guide technique :',
  zh: '技术指南：',
  ja: '技術ガイド：',
  ko: '기술 가이드:',
  nl: 'Technische gids:',
  pt: 'Guia técnico:',
  it: 'Guida tecnica:',
};

const ROUTE_FALLBACK_ENGLISH_TITLES: Record<string, string> = {
  '/about': 'About Us — Global Engineering & Automation Team',
  '/services': 'Engineering, LabVIEW, PLC, Web & Cloud Services',
  '/services/labview-engineering': 'LabVIEW Development Services India & Chennai',
  '/services/systems': 'Industrial Automation India, AI Vision & LabVIEW + AI',
  '/services/systems/plc-automation': 'PLC Automation Chennai & PLC SCADA Integration',
  '/services/engineering': 'Structural, Civil Engineering & Steel Detailing Services',
  '/services/structural-engineering': 'Structural Steel Detailing & 3D Connection Engineering',
  '/services/civil-engineering': 'Civil Engineering, Layouts & Technical CAD Drafting',
  '/services/miscellaneous-steel-detailing': 'Miscellaneous Steel Detailing & Fabrication Drawings',
  '/services/bom-material-documentation': 'BOM Schedules & Material Take-Off Documentation',
  '/services/technology': 'Website, Enterprise Software, Mobile & Cloud AI Solutions',
  '/services/technology/website-development': 'Website, React & Next.js Development Services',
  '/services/technology/software-development': 'Custom Software, ERP & Enterprise Web Applications',
  '/services/technology/mobile-app-development': 'Mobile App Development — iOS, Android & Field Telemetry',
  '/services/technology/cloud-ai': 'Cloud Computing (AWS & GCP) & Applied AI Vision Solutions',
  '/services/technology/digital-marketing': 'Industrial B2B Digital Marketing & Technical SEO',
  '/products': 'Hardware & Software Products — CompactDAQ, CompactRIO, PXI, VEST ERP',
  '/projects': 'Industrial Automation, LabVIEW & Software Case Studies',
  '/blogs': 'Engineering Blog — LabVIEW, PLC, AI & Cloud Guides',
  '/industries': 'Industries Served — Automotive, EV, Aerospace & Manufacturing',
  '/faq': 'Frequently Asked Questions — LabVIEW, PLC, IP & Turnkey Delivery',
  '/pricing': 'Engagement Models & Pricing — VEST Innovations',
  '/book': 'Book Engineering Consultation & Request a Quote',
  '/careers': 'Careers at VEST Innovations — Chennai & Global Engineering Roles',
  '/contact': 'Contact VEST Innovations Chennai & Mexico Engineering Teams',
  '/sitemap': 'HTML Sitemap Directory — VEST Innovations',
  '/privacy-policy': 'Privacy Policy — VEST Innovations',
  '/cookies': 'Cookie Policy — VEST Innovations',
  '/terms-and-conditions': 'Terms and Conditions — VEST Innovations',
  '/return-policy': 'Return and Refund Policy — VEST Innovations',
};

const PRODUCT_TITLE_MAP: Record<string, string> = {
  compactdaq: 'NI CompactDAQ Integration & Data Acquisition',
  compactrio: 'NI CompactRIO FPGA & Real-Time Control',
  pxi: 'NI PXI High-Speed Automated Test Platform',
  'labview-suite': 'LabVIEW+ Suite Test & Measurement Software',
  teststand: 'NI TestStand Automated Test Management',
  repairsync: 'RepairSync Repair Shop Management Platform',
  lpgconnect: 'LPGConnect Cylinder Distribution & Safety SaaS',
  erp: 'VEST ERP Enterprise Resource Planning',
  'auto-posting': 'n8n Automated Social & Content Workflows',
  puro: 'Puro Ceramic & Industrial Firing Telemetry',
  'cellpulse-eol': 'CellPulse EOL — Automated Battery Cell Validation Bench',
  'ai-vision-tester': 'AI Vision PCB Inspection Tester',
  'ecu-functional-tester': 'ECU Functional Tester for Automotive & EV',
  'end-of-line-tester': 'End-of-Line (EOL) PCBA Test System',
  'radio-frequency-tester': 'Radio Frequency (RF) Test Chamber ATE',
  'vehicle-test-bench': 'Vehicle Subsystem & HIL Test Bench',
};

const PROJECT_TITLE_MAP: Record<string, string> = {
  '1': 'Automated Functional Test Station',
  '2': 'Hardware-in-the-Loop (HIL) Test Bench',
  '3': 'Industrial Machine Automation with HMI',
  '4': 'Production Monitoring & SCADA Data Logging',
  '5': 'Predictive Maintenance & DAQ Analytics',
  '6': 'AI Machine Vision Inspection System',
  '7': 'Structural Steel Detailing Package',
  '8': 'Miscellaneous Steel & BOM Documentation',
  '9': 'Industrial Field Telemetry Mobile App',
  '10': 'Modular Enterprise ERP Platform',
};

export function getLocalizedMeta(
  lang: NonDefaultSeoLanguage,
  rawPath: string
): LocalizedMetaEntry {
  const path = normalizeCanonicalPath(rawPath);

  if (STATIC_LOCALIZED_META[path]?.[lang]) {
    return STATIC_LOCALIZED_META[path][lang]!;
  }

  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const service = getServiceData(slug);
    if (service) {
      const cleanTitle = service.meta.title
        .replace(/\s*[|–—-]\s*VEST Innovation(s)?\s*$/i, '')
        .trim();
      return {
        title: `${cleanTitle} (${LANG_LABEL_SUFFIX[lang]})`,
        description: `${LANG_SERVICE_PREFIX[lang]} ${service.meta.description}`,
        keywords: service.meta.keywords
          ? service.meta.keywords.split(',').map((k) => k.trim()).filter(Boolean)
          : undefined,
      };
    }
  }

  if (path.startsWith('/blogs/')) {
    const slug = path.replace('/blogs/', '');
    const post = blogContent[slug];
    if (post) {
      const cleanTitle = post.metaTitle
        .replace(/\s*[|–—-]\s*VEST Innovation(s)?\s*$/i, '')
        .trim();
      return {
        title: `${cleanTitle} (${LANG_LABEL_SUFFIX[lang]})`,
        description: `${LANG_BLOG_PREFIX[lang]} ${post.metaDescription}`,
        keywords: post.tags,
        type: 'article',
        image: post.coverImage,
      };
    }
  }

  if (path.startsWith('/products/')) {
    const id = path.replace('/products/', '');
    const productTitle = PRODUCT_TITLE_MAP[id] || id.toUpperCase();
    return {
      title: `${productTitle} (${LANG_LABEL_SUFFIX[lang]})`,
      description: `${LANG_PRODUCT_PREFIX[lang]} ${productTitle} — NI & VEST Innovations enterprise hardware & software.`,
    };
  }

  if (path.startsWith('/projects/')) {
    const id = path.replace('/projects/', '');
    const projectTitle = PROJECT_TITLE_MAP[id] || `Case Study #${id}`;
    return {
      title: `${projectTitle} (${LANG_LABEL_SUFFIX[lang]})`,
      description: `${LANG_SERVICE_PREFIX[lang]} ${projectTitle} — VEST Innovations engineering & automation case study.`,
    };
  }

  const homeFallback = STATIC_LOCALIZED_META['/'][lang]!;
  const pageLabel = ROUTE_FALLBACK_ENGLISH_TITLES[path];
  if (pageLabel) {
    return {
      title: `${pageLabel} (${LANG_LABEL_SUFFIX[lang]})`,
      description: `${LANG_SERVICE_PREFIX[lang]} ${pageLabel}. ${homeFallback.description}`,
    };
  }

  return {
    title: homeFallback.title,
    description: homeFallback.description,
  };
}

export const PRODUCT_IDS = [
  'compactdaq',
  'compactrio',
  'pxi',
  'labview-suite',
  'teststand',
  'repairsync',
  'lpgconnect',
  'erp',
  'auto-posting',
  'puro',
  'cellpulse-eol',
  'ai-vision-tester',
  'ecu-functional-tester',
  'end-of-line-tester',
  'radio-frequency-tester',
  'vehicle-test-bench',
] as const;

export const PROJECT_IDS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] as const;

export function getAllLocalizableSubPaths(): string[] {
  const staticSubPaths = [
    'about',
    'book',
    'careers',
    'contact',
    'cookies',
    'faq',
    'industries',
    'pricing',
    'privacy-policy',
    'return-policy',
    'terms-and-conditions',
    'sitemap',
    'products',
    'projects',
    'blogs',
    'services',
    'services/labview-engineering',
    'services/systems',
    'services/systems/plc-automation',
    'services/engineering',
    'services/structural-engineering',
    'services/civil-engineering',
    'services/miscellaneous-steel-detailing',
    'services/bom-material-documentation',
    'services/technology',
    'services/technology/website-development',
    'services/technology/software-development',
    'services/technology/mobile-app-development',
    'services/technology/cloud-ai',
    'services/technology/digital-marketing',
  ];

  const dynamicServices = getAllServiceSlugs().map((s) => `services/${s}`);
  const dynamicProducts = PRODUCT_IDS.map((id) => `products/${id}`);
  const dynamicProjects = PROJECT_IDS.map((id) => `projects/${id}`);
  const dynamicBlogs = Object.keys(blogContent).map((slug) => `blogs/${slug}`);

  return Array.from(
    new Set([
      ...staticSubPaths,
      ...dynamicServices,
      ...dynamicProducts,
      ...dynamicProjects,
      ...dynamicBlogs,
    ])
  );
}

export function getAllLocalizedStaticParams(): Array<{
  lang: NonDefaultSeoLanguage;
  slug: string[];
}> {
  const subPaths = getAllLocalizableSubPaths();
  const params: Array<{ lang: NonDefaultSeoLanguage; slug: string[] }> = [];

  for (const lang of NON_DEFAULT_SEO_LANGUAGES) {
    for (const subPath of subPaths) {
      params.push({
        lang,
        slug: subPath.split('/'),
      });
    }
  }

  return params;
}
