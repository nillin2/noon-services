/* ============================================================
   NOON — Central content data
   Edit services, packages, prices and add-ons from this file only.
   Every text node is bilingual: { ar: "...", en: "..." }
   ============================================================ */
window.NOON_DATA = {
  site: {
    name: { ar: "نوّن للخدمات الإلكترونية", en: "NOON Digital Services" },
    shortName: "NOON",
    whatsapp: "966531519814",
    whatsappDisplay: "+966 53 151 9814",
    whatsappUrl: "https://wa.me/966531519814",
    tiktok: "https://www.tiktok.com/@noon.svc",
    tiktokHandle: "@noon.svc"
  },

  /* ---------------------------------------------------------- */
  services: [
    {
      id: "websites",
      num: "01",
      icon: "monitor",
      featured: true,
      title: { ar: "المواقع الإلكترونية", en: "Websites" },
      tag: { ar: "الرئيسية", en: "Core service" },
      short: {
        ar: "مواقع معرض الأعمال والملفات المهنية، والمواقع الشخصية والتعريفية، ومواقع المطاعم والكافيهات وصفحات الروابط.",
        en: "Portfolio and professional profile sites, personal and company websites, restaurant and café sites, and link-in-bio pages."
      },
      items: {
        ar: [
          "مواقع معرض الأعمال والملفات المهنية",
          "المواقع الشخصية",
          "المواقع التعريفية للشركات",
          "مواقع المطاعم والكافيهات",
          "صفحات الروابط التعريفية Link in Bio"
        ],
        en: [
          "Portfolio and professional profile websites",
          "Personal websites",
          "Company profile websites",
          "Restaurant and café websites",
          "Link-in-bio pages"
        ]
      },
      packagesAnchor: "websites",
      waText: {
        ar: "مرحبًا نوّن، أرغب في الاستفسار عن خدمة المواقع الإلكترونية.",
        en: "Hello NOON, I would like to ask about your website service."
      }
    },
    {
      id: "design",
      num: "02",
      icon: "palette",
      title: { ar: "التصميم والعروض التقديمية", en: "Creative Design & Presentations" },
      short: {
        ar: "إعلانات الدورات والندوات والفعاليات، وتصميم العروض التقديمية التي توصل فكرتك بوضوح.",
        en: "Ads for courses, seminars and events, plus presentation design that delivers your message clearly."
      },
      items: {
        ar: [
          "إعلانات الدورات التدريبية",
          "إعلانات الندوات والفعاليات",
          "تصميم العروض التقديمية"
        ],
        en: [
          "Course advertisements",
          "Seminar and event advertisements",
          "Presentation design"
        ]
      },
      waText: {
        ar: "مرحبًا نوّن، أرغب في الاستفسار عن خدمة التصميم والعروض التقديمية.",
        en: "Hello NOON, I would like to ask about creative design and presentations."
      }
    },
    {
      id: "print",
      num: "03",
      icon: "printer",
      title: { ar: "تصاميم المطبوعات", en: "Print Designs" },
      short: {
        ar: "كروت الطاولة والمناديل والأكواب، مراوح المناسبات وتعليقات العبوات، والاستكرات وكروت التوزيعات.",
        en: "Table cards, napkin and cup designs, event fans and bottle tags, stickers and giveaway cards."
      },
      items: {
        ar: [
          "كروت الطاولة وتصاميم المناديل والأكواب",
          "مراوح المناسبات وتعليقات عبوات الماء",
          "كروت المشروبات",
          "استكرات وكروت التوزيعات",
          "تعليقات الأبواب"
        ],
        en: [
          "Table cards, napkin and cup designs",
          "Event fans and water bottle tags",
          "Drink cards",
          "Stickers and giveaway cards",
          "Door tags"
        ]
      },
      note: {
        ar: "التصميم رقمي فقط. الطباعة تتم بالتنسيق مع مطبعة متعاونة، وتُحسب تكلفتها بشكل منفصل.",
        en: "Design is digital only. Printing is arranged with a partner print house and is priced separately."
      },
      waText: {
        ar: "مرحبًا نوّن، أرغب في الاستفسار عن خدمة تصاميم المطبوعات.",
        en: "Hello NOON, I would like to ask about print designs."
      }
    },
    {
      id: "invitations",
      num: "04",
      icon: "mail",
      title: { ar: "الدعوات الإلكترونية", en: "Digital Invitations" },
      short: {
        ar: "دعوات الحفلات وأعياد الميلاد والتخرج والمناسبات الخاصة، على هيئة رابط قابل للمشاركة.",
        en: "Invitations for parties, birthdays, graduations and special occasions — shared as a simple link."
      },
      items: {
        ar: [
          "دعوات الحفلات وأعياد الميلاد",
          "دعوات التخرج والمناسبات الخاصة",
          "دعوات إلكترونية على هيئة رابط قابل للمشاركة"
        ],
        en: [
          "Party and birthday invitations",
          "Graduation and special occasion invitations",
          "Digital invitations as a shareable link"
        ]
      },
      packagesAnchor: "events",
      waText: {
        ar: "مرحبًا نوّن، أرغب في الاستفسار عن خدمة الدعوات الإلكترونية.",
        en: "Hello NOON, I would like to ask about digital invitations."
      }
    },
    {
      id: "video",
      num: "05",
      icon: "video",
      title: { ar: "مونتاج الفيديو والموشن جرافيك", en: "Video Editing & Motion Graphics" },
      short: {
        ar: "مونتاج مقاطع الجوال والمناسبات، ومقاطع TikTok وInstagram Reels، وفيديوهات موشن جرافيك للإعلانات.",
        en: "Editing mobile clips and events, TikTok and Instagram Reels, and motion graphics for ads and service intros."
      },
      items: {
        ar: [
          "مونتاج مقاطع الجوال",
          "مونتاج الحفلات والمناسبات",
          "مقاطع TikTok وInstagram Reels",
          "فيديوهات الموشن جرافيك للإعلانات والتعريف بالخدمات"
        ],
        en: [
          "Mobile clip editing",
          "Party and event editing",
          "TikTok and Instagram Reels",
          "Motion graphics videos for ads and service intros"
        ]
      },
      packagesAnchor: "events",
      waText: {
        ar: "مرحبًا نوّن، أرغب في الاستفسار عن خدمة مونتاج الفيديو والموشن جرافيك.",
        en: "Hello NOON, I would like to ask about video editing and motion graphics."
      }
    }
  ],

  /* ---------------------------------------------------------- */
  packages: [
    {
      id: "digital-presence",
      group: "websites",
      form: "website",
      name: { ar: "باقة الحضور الرقمي", en: "Digital Presence" },
      desc: {
        ar: "صفحة تعريفية أنيقة تجمع معلومات العميل وروابطه في مكان واحد.",
        en: "An elegant one-page profile that gathers your information and links in one place."
      },
      price: { ar: "تبدأ من 199 ر.س", en: "From SAR 199" },
      features: {
        ar: [
          "صفحة تعريفية متناسقة مع هوية العميل",
          "نبذة تعريفية وصورة أو شعار يقدمه العميل",
          "روابط منصات التواصل الاجتماعي",
          "زر واتساب",
          "روابط الخدمات أو الأعمال",
          "تصميم متجاوب مع الجوال"
        ],
        en: [
          "A profile page aligned with your identity",
          "Intro text with a photo or logo you provide",
          "Social media links",
          "WhatsApp button",
          "Service or work links",
          "Mobile-responsive design"
        ]
      },
      options: {
        ar: [
          "التصميم: بسيط وهادئ، عصري، إبداعي، أو رسمي",
          "عرض الروابط: أزرار كبيرة، بطاقات، أو أيقونات",
          "الألوان: هوية العميل أو ألوان مقترحة",
          "اللغة: العربية، مع خيار إضافة الإنجليزية",
          "المظهر: فاتح، مع خيار إضافة الوضع الليلي",
          "زر إضافي: طلب خدمة، حجز موعد، أو مشاهدة الأعمال"
        ],
        en: [
          "Design: calm minimal, modern, creative, or formal",
          "Link display: large buttons, cards, or icons",
          "Colors: your brand or a suggested palette",
          "Language: Arabic, with optional English",
          "Appearance: light, with optional dark mode",
          "Extra button: request a service, book an appointment, or view work"
        ]
      },
      note: {
        ar: "الحجز والدفع الإلكتروني ليسا مشمولين تلقائيًا، ووظيفة الزر تُنفذ وفق الاتفاق.",
        en: "Online booking and payments are not included by default; the button's function is implemented as agreed."
      }
    },
    {
      id: "personal",
      group: "websites",
      form: "website",
      name: { ar: "باقة الموقع الشخصي", en: "Personal Website" },
      desc: {
        ar: "موقع شخصي من 3 إلى 5 صفحات لعرض عملك ومهاراتك ووسائل التواصل.",
        en: "A 3–5 page personal website for your work, skills, and contact."
      },
      price: { ar: "499 – 699 ر.س", en: "SAR 499 – 699" },
      features: {
        ar: [
          "موقع من 3 إلى 5 صفحات",
          "صفحة رئيسية تعريفية",
          "صفحة خدمات أو مهارات",
          "معرض أعمال ومشاريع",
          "صفحة تواصل ونموذج إرسال",
          "تصميم متوافق مع مختلف الشاشات"
        ],
        en: [
          "A 3–5 page website",
          "Introductory home page",
          "Services or skills page",
          "Work and projects gallery",
          "Contact page with a send form",
          "Design that adapts to all screens"
        ]
      },
      options: {
        ar: [
          "نمط مهني أو إبداعي أو أكاديمي أو شخصي",
          "معرض أعمال بصور أو بطاقات مشاريع أو روابط",
          "عرض المهارات بأيقونات أو تصنيفات",
          "التواصل عبر واتساب أو البريد الإلكتروني أو نموذج تواصل",
          "العربية أو العربية والإنجليزية",
          "الوضع الفاتح أو الفاتح والليلي",
          "انتقالات بسيطة عند ملاءمتها للتصميم"
        ],
        en: [
          "Professional, creative, academic, or personal style",
          "Work gallery with images, project cards, or links",
          "Skills shown with icons or categories",
          "Contact via WhatsApp, email, or a contact form",
          "Arabic, or Arabic and English",
          "Light mode, or light and dark mode",
          "Simple transitions when they suit the design"
        ]
      },
      extras: {
        ar: [
          "صفحة إضافية",
          "كتابة وصياغة المحتوى التعريفي",
          "قسم آراء العملاء أو شهاداتهم",
          "صور وأغلفة مخصصة للموقع"
        ],
        en: [
          "An extra page",
          "Writing and editing the profile content",
          "A client reviews or testimonials section",
          "Custom images and covers for the site"
        ]
      }
    },
    {
      id: "business",
      group: "websites",
      form: "website",
      name: { ar: "باقة الأعمال الاحترافية", en: "Business Website" },
      desc: {
        ar: "موقع تعريفي للشركات من 5 إلى 8 صفحات، مبني حول هوية الشركة.",
        en: "A 5–8 page company website built around your brand identity."
      },
      price: { ar: "699 – 999 ر.س", en: "SAR 699 – 999" },
      features: {
        ar: [
          "موقع تعريفي من 5 إلى 8 صفحات",
          "واجهة رئيسية متوافقة مع هوية الشركة",
          "صفحات الخدمات ومن نحن ومعرض الأعمال والتواصل",
          "نموذج تواصل وأزرار واتساب",
          "تصميم متجاوب مع الجوال والكمبيوتر",
          "خيار العربية والإنجليزية",
          "خيار الوضع الليلي والفاتح"
        ],
        en: [
          "A 5–8 page company website",
          "Home page aligned with your brand identity",
          "Services, About, Work, and Contact pages",
          "Contact form and WhatsApp buttons",
          "Responsive on mobile and desktop",
          "Arabic and English option",
          "Light and dark mode option"
        ]
      },
      options: {
        ar: [
          "بطاقات خدمات تفاعلية",
          "صفحات مستقلة للخدمات حسب العدد المتفق عليه",
          "معرض صور ومشاريع وروابط معاينة",
          "الأسئلة الشائعة",
          "آراء العملاء",
          "شركاء النجاح والشعارات التي يقدمها العميل",
          "زر طلب عرض سعر",
          "أيقونات وعناصر بصرية متناسقة",
          "خرائط Google ومعلومات التواصل"
        ],
        en: [
          "Interactive service cards",
          "Standalone service pages as agreed",
          "Image, project, and preview-link gallery",
          "Frequently asked questions",
          "Client reviews",
          "Success partners and logos you provide",
          "Request-a-quote button",
          "Consistent icons and visual elements",
          "Google Maps and contact details"
        ]
      },
      extras: {
        ar: [
          "صياغة محتوى صفحات الموقع",
          "صفحات إضافية",
          "تحديثات دورية للمحتوى وفق اتفاق منفصل"
        ],
        en: [
          "Writing the website page content",
          "Additional pages",
          "Periodic content updates under a separate agreement"
        ]
      }
    },
    {
      id: "restaurant",
      group: "websites",
      form: "website",
      name: { ar: "باقة المطاعم والكافيهات", en: "Restaurant & Café Website" },
      desc: {
        ar: "موقع يعكس هوية مطعمك أو كافيهك ويعرض قائمتك بشكل أنيق.",
        en: "A website that reflects your restaurant or café and presents your menu beautifully."
      },
      price: { ar: "750 – 1,199 ر.س", en: "SAR 750 – 1,199" },
      features: {
        ar: [
          "واجهة تعكس هوية المطعم أو الكافيه",
          "قائمة طعام مصنفة",
          "صور وأسماء وأسعار يقدمها العميل",
          "معلومات التواصل والموقع وساعات العمل",
          "زر طلب أو استفسار عبر واتساب"
        ],
        en: [
          "A home page that reflects your restaurant or café identity",
          "A categorized menu",
          "Photos, item names, and prices you provide",
          "Contact details, location, and opening hours",
          "Order or inquiry button via WhatsApp"
        ]
      },
      options: {
        ar: [
          "ستايل فاخر أو عصري أو شبابي أو كلاسيكي",
          "قائمة مصورة أو مصنفة حسب نوع الطعام أو مختصرة",
          "العربية أو العربية والإنجليزية",
          "الوضع الفاتح أو الفاتح والليلي",
          "أقسام الإفطار والحلويات والمشروبات والعروض",
          "واتساب أو الاتصال أو رابط الموقع على الخرائط",
          "قسم للعروض الموسمية والمنتجات الجديدة"
        ],
        en: [
          "Luxury, modern, youthful, or classic style",
          "Photo menu, category-based menu, or compact menu",
          "Arabic, or Arabic and English",
          "Light mode, or light and dark mode",
          "Breakfast, desserts, drinks, and offers sections",
          "WhatsApp, phone call, or map link",
          "A section for seasonal offers and new items"
        ]
      },
      extras: {
        ar: [
          "قائمة طعام رقمية منفصلة",
          "رمز QR يفتح القائمة",
          "صور وأغلفة للأقسام",
          "صفحات للفروع أو قوائم إضافية"
        ],
        en: [
          "A separate digital menu",
          "A QR code that opens the menu",
          "Section images and covers",
          "Branch pages or additional menus"
        ]
      }
    },

    {
      id: "event-essentials",
      group: "events",
      form: "event",
      printOptions: ["3"],
      name: { ar: "باقة تفاصيل المناسبة", en: "Event Essentials" },
      desc: {
        ar: "دعوة إلكترونية مخصصة وثلاثة تصاميم مطبوعات لمناسبتك.",
        en: "A custom e-invitation and three print designs for your occasion."
      },
      price: { ar: "50 – 70 ر.س", en: "SAR 50 – 70" },
      features: {
        ar: [
          "دعوة إلكترونية مخصصة",
          "3 تصاميم للمطبوعات",
          "توحيد ألوان وخطوط المناسبة",
          "جولتا تعديل"
        ],
        en: [
          "A custom digital invitation",
          "3 print designs",
          "Unified colors and fonts for the occasion",
          "Two revision rounds"
        ]
      },
      options: {
        ar: [
          "تخرج، عيد ميلاد، ملكة، زواج، مولود جديد، أو مناسبة خاصة",
          "ستايل ناعم أو فاخر أو مرح أو طفولي أو عصري",
          "الألوان التي يحددها العميل أو يقترحها نوّن",
          "دعوة ثابتة أو صفحة إلكترونية",
          "الاسم والتاريخ والوقت والموقع وعبارة ترحيبية"
        ],
        en: [
          "Graduation, birthday, henna, wedding, newborn, or a special occasion",
          "Soft, luxury, fun, childish, or modern style",
          "Colors chosen by you or suggested by NOON",
          "A still invitation or a digital page",
          "Name, date, time, location, and a welcome line"
        ]
      },
      note: {
        ar: "يمكن طلب صفحة إلكترونية برابط قابل للمشاركة برسوم إضافية.",
        en: "A digital page with a shareable link can be requested for an additional fee."
      },
      prints: {
        ar: [
          "كرت طاولة",
          "استكر توزيعات",
          "تصميم علبة مناديل",
          "تعليق عبوة ماء",
          "كرت مشروبات",
          "كرت التوزيعات",
          "تصاميم الأكواب",
          "تاق توزيعات وشكر بشكل المروحة",
          "تعليق باب"
        ],
        en: [
          "Table card",
          "Giveaway sticker",
          "Tissue box design",
          "Water bottle tag",
          "Drink card",
          "Giveaway card",
          "Cup designs",
          "Fan-shaped giveaway and thank-you tag",
          "Door tag"
        ]
      }
    },
    {
      id: "noon-memories",
      group: "events",
      form: "event",
      printOptions: ["5"],
      name: { ar: "باقة ذكرى نوّن", en: "NOON Memories" },
      desc: {
        ar: "دعوة إلكترونية وخمسة تصاميم مطبوعات، مع مونتاج قصير من صورك ومقاطعك.",
        en: "An e-invitation, five print designs, and a short edit from your own photos and clips."
      },
      price: { ar: "100 – 150 ر.س", en: "SAR 100 – 150" },
      features: {
        ar: [
          "دعوة إلكترونية مخصصة",
          "5 تصاميم للمطبوعات والتوزيعات",
          "مونتاج من صور ومقاطع العميل، بمدة مقترحة من 30 إلى 60 ثانية وفق الاتفاق",
          "تنسيق بصري موحد",
          "جولتا تعديل"
        ],
        en: [
          "A custom digital invitation",
          "5 print and giveaway designs",
          "An edit from your photos and clips, suggested length 30–60 seconds as agreed",
          "Unified visual styling",
          "Two revision rounds"
        ]
      },
      options: {
        ar: [
          "اختيار نمط الدعوة والألوان والخطوط",
          "عبارة إهداء أو تهنئة",
          "ترتيب الصور زمنيًا",
          "إضافة أسماء وتواريخ وعبارات قصيرة",
          "نمط فيديو عاطفي أو مرح أو هادئ أو احتفالي",
          "اختيار 5 تصاميم من قائمة المطبوعات",
          "إضافة رابط الموقع على الخرائط",
          "رمز QR إذا كانت له وجهة محددة"
        ],
        en: [
          "Choose the invitation style, colors, and fonts",
          "A dedication or congratulation line",
          "Chronological photo arrangement",
          "Add names, dates, and short lines",
          "Emotional, fun, calm, or celebratory video style",
          "Choose 5 designs from the print list",
          "Add a map location link",
          "A QR code when it has a specific destination"
        ]
      },
      extras: {
        ar: [
          "فيديو أطول أو نسخة بمقاس مختلف",
          "موشن جرافيك مخصص",
          "تصميم مطبوعة إضافية",
          "تجهيز الملفات وفق اشتراطات المطبعة"
        ],
        en: [
          "A longer video or a different-size version",
          "Custom motion graphics",
          "An extra print design",
          "Preparing files to the print house requirements"
        ]
      },
      prints: {
        ar: [
          "كرت طاولة",
          "استكر توزيعات",
          "تصميم علبة مناديل",
          "تعليق عبوة ماء",
          "كرت مشروبات",
          "كرت التوزيعات",
          "تصاميم الأكواب",
          "تاق توزيعات وشكر بشكل المروحة",
          "تعليق باب"
        ],
        en: [
          "Table card",
          "Giveaway sticker",
          "Tissue box design",
          "Water bottle tag",
          "Drink card",
          "Giveaway card",
          "Cup designs",
          "Fan-shaped giveaway and thank-you tag",
          "Door tag"
        ]
      }
    },
    {
      id: "complete-event",
      group: "events",
      form: "event",
      printOptions: ["8"],
      photoCallout: true,
      name: { ar: "باقة المناسبة المتكاملة", en: "Complete Event" },
      desc: {
        ar: "دعوة أو صفحة مناسبة، حتى 8 تصاميم مطبوعات، مونتاج فيديو، وموشن جرافيك بسيط.",
        en: "An invitation or event page, up to 8 print designs, a video edit, and simple motion graphics."
      },
      price: { ar: "200 – 250 ر.س", en: "SAR 200 – 250" },
      features: {
        ar: [
          "دعوة إلكترونية أو صفحة مناسبة برابط",
          "حتى 8 تصاميم للمطبوعات والتوزيعات",
          "مونتاج فيديو من المواد المرسلة",
          "فيديو موشن جرافيك بسيط وقصير ضمن نطاق متفق عليه",
          "غلاف مخصص للفيديو",
          "هوية بصرية موحدة للمناسبة",
          "3 جولات تعديل مجمعة"
        ],
        en: [
          "A digital invitation or event page with a link",
          "Up to 8 print and giveaway designs",
          "A video edit from the materials you send",
          "A short, simple motion graphics video within an agreed scope",
          "A custom video cover",
          "A unified visual identity for the occasion",
          "Three combined revision rounds"
        ]
      },
      options: {
        ar: [
          "معلومات المناسبة وموقعها",
          "زر تأكيد الحضور عند الاتفاق على آلية التأكيد",
          "واجهة مناسبة متناسقة مع المطبوعات",
          "اختيار الطابع البصري"
        ],
        en: [
          "Occasion details and location",
          "An RSVP button once the confirmation method is agreed",
          "An event page consistent with the print designs",
          "Choose the visual character"
        ]
      },
      extras: {
        ar: [
          "تصوير المناسبة بسعر خاص (اختياري)",
          "تصميم مطبوعة إضافية",
          "فيديو أطول أو نسخة إضافية",
          "موشن جرافيك إضافي"
        ],
        en: [
          "Event photography at a special rate (optional)",
          "An extra print design",
          "A longer video or an additional version",
          "Extra motion graphics"
        ]
      },
      prints: {
        ar: [
          "كروت الطاولة والمشروبات",
          "تعليقات عبوات الماء",
          "استكرات وكروت التوزيعات",
          "تصاميم الأكواب والمناديل",
          "مراوح المناسبات وتعليقات الأبواب"
        ],
        en: [
          "Table and drink cards",
          "Water bottle tags",
          "Stickers and giveaway cards",
          "Cup and napkin designs",
          "Event fans and door tags"
        ]
      }
    }
  ],

  /* ---------------------------------------------------------- */
  addons: [
    {
      id: "extra-print",
      icon: "printer",
      groups: ["events"],
      title: { ar: "إضافة تصميم مطبوعة", en: "Extra Print Design" },
      desc: {
        ar: "تصميم إضافي خارج العدد المشمول في الباقة.",
        en: "An additional design beyond the number included in the package."
      }
    },
    {
      id: "extra-revision",
      icon: "refresh",
      groups: ["websites", "events"],
      title: { ar: "تعديل إضافي", en: "Extra Revision" },
      desc: {
        ar: "جولة تعديل إضافية بعد الجولات المتفق عليها.",
        en: "An additional revision round after the agreed rounds."
      }
    },
    {
      id: "express",
      icon: "zap",
      groups: ["websites", "events"],
      title: { ar: "تنفيذ مستعجل", en: "Express Delivery" },
      desc: {
        ar: "تنفيذ مستعجل بحسب وقت التسليم وإمكانية التنفيذ.",
        en: "Faster delivery depending on the deadline and availability."
      }
    },
    {
      id: "print-delivery",
      icon: "truck",
      groups: ["events"],
      title: { ar: "الطباعة والتوصيل", en: "Printing & Delivery" },
      desc: {
        ar: "بالتنسيق مع مطبعة متعاونة، وتُحدد التكلفة بصورة منفصلة.",
        en: "Arranged with a partner print house; cost is quoted separately."
      }
    },
    {
      id: "photography",
      icon: "camera",
      groups: ["events"],
      title: { ar: "تصوير المناسبة", en: "Event Photography" },
      desc: {
        ar: "عبر مصوّرة متعاونة، بحسب المدينة والمدة ونوع التغطية.",
        en: "Through a partner photographer, based on city, duration, and coverage type."
      }
    },
    {
      id: "video-coverage",
      icon: "video",
      groups: ["events"],
      title: { ar: "تغطية فيديو", en: "Video Coverage" },
      desc: {
        ar: "تصوير وتغطية فيديو وفق نطاق الخدمة المتفق عليه.",
        en: "Video shooting and coverage within the agreed scope."
      }
    },
    {
      id: "extra-motion",
      icon: "sparkles",
      groups: ["events"],
      title: { ar: "فيديو موشن إضافي", en: "Extra Motion Graphics" },
      desc: {
        ar: "تسعير بحسب مدة الفيديو ومستوى الحركة والتفاصيل المطلوبة.",
        en: "Priced by video length and the level of motion and detail required."
      }
    },
    {
      id: "extra-version",
      icon: "copy",
      groups: ["websites", "events"],
      title: { ar: "نسخة إضافية", en: "Additional Version" },
      desc: {
        ar: "مقاس أو صيغة أخرى من التصميم أو الفيديو.",
        en: "Another size or format of the design or video."
      }
    }
  ]
};
