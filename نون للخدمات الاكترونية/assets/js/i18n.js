/* NOON — bilingual dictionary + language engine (Arabic default, instant switch) */
(function () {
  var DICT = {
    ar: {
      "brand.sub": "نوّن للخدمات الإلكترونية",
      "brand.aria": "نوّن للخدمات الإلكترونية — الصفحة الرئيسية",
      "nav.aria": "التنقل الرئيسي",
      "nav.home": "الرئيسية",
      "nav.services": "خدماتنا",
      "nav.packages": "الباقات والأسعار",
      "nav.about": "من نحن",
      "nav.contact": "تواصل معنا",

      "a11y.skip": "تخطَّ إلى المحتوى الرئيسي",
      "a11y.menu": "فتح القائمة",
      "a11y.menuClose": "إغلاق القائمة",
      "a11y.lang": "تبديل اللغة",
      "a11y.theme": "تبديل الوضع الليلي والنهاري",
      "a11y.close": "إغلاق",
      "a11y.whatsapp": "تواصل معنا عبر واتساب",
      "a11y.tiktok": "حساب نوّن على تيك توك",
      "a11y.top": "العودة إلى الأعلى",

      "actions.explore": "استكشف خدماتنا",
      "actions.packages": "استعرض الباقات",
      "actions.whatsapp": "تواصل عبر واتساب",
      "actions.allServices": "عرض كل الخدمات",
      "actions.allPackages": "عرض جميع الباقات",
      "actions.viewService": "تفاصيل الخدمة",
      "actions.about": "تعرّف علينا",
      "actions.order": "اطلب الآن",
      "actions.customize": "خصص طلبك",
      "actions.quote": "اطلب هذه الخدمة",
      "actions.addPhoto": "أضف التصوير في الطلب",
      "actions.openWhatsapp": "فتح واتساب",
      "actions.orderService": "اطلب خدمتك",
      "actions.orderNowHero": "اطلب خدمتك الآن",
      "actions.startProject": "ابدأ مشروعك مع نون",
      "actions.viewAddons": "شاهد الإضافات المدفوعة",

      "wa.default": "مرحبًا نوّن، أرغب في الاستفسار عن خدماتكم.",

      "home.hero.eyebrow": "نوّن للخدمات الإلكترونية | NOON",
      "home.hero.title.pre": "لأن الإبداع لا يأتي من ",
      "home.hero.title.hl": "طريق واحد",
      "home.hero.title.post": ".",
      "home.hero.desc":
        "مواقع إلكترونية، تصميم، مطبوعات، دعوات إلكترونية، ومونتاج فيديو — بخطوات واضحة من الفكرة إلى التنفيذ.",
      "home.hero.note": "الأسعار بالريال السعودي · الطلب عبر واتساب",
      "home.visual.web": "موقع إلكتروني",
      "home.visual.design": "تصميم إبداعي",
      "home.visual.invite": "دعوة إلكترونية",
      "home.visual.video": "مونتاج فيديو",
      "home.visual.print": "تصاميم مطبوعات",
      "home.visual.caption": "فكرة واحدة · أشكال متعددة",

      "home.statement1.kicker": "رسالتنا",
      "home.statement1.pre": "نؤمن بأن الأفكار ",
      "home.statement1.hl": "العظيمة",
      "home.statement1.post": " تستحق أن ترى النور.",

      "home.statement2.kicker": "فلسفتنا",
      "home.statement2.pre": "نؤمن بأن الإبداع لا يقتصر على طريقة واحدة، وأن لكل فكرة ",
      "home.statement2.hl": "طرقًا متعددة",
      "home.statement2.post": " لتصبح واقعًا.",
      "home.statement2.body":
        "لهذا تجمع نوّن المواقع والتصميم والمطبوعات والدعوات الإلكترونية والفيديو تحت سقف إبداعي واحد؛ كل خدمة طريق مختلف نحو الهدف نفسه: أن تأخذ فكرتك الشكل الذي تستحقه.",
      "home.statement2.p1": "تنوّع الخدمات",
      "home.statement2.p2": "تخصيص كامل",
      "home.statement2.p3": "تنفيذ متقن",

      "home.services.kicker": "خدماتنا",
      "home.services.title": "كل فكرة لها شكلها",
      "home.services.desc":
        "من الفكرة الإبداعية إلى التنفيذ، اختر الخدمة التي تناسب مشروعك — والمواقع الإلكترونية هي نقطة البداية الأكثر طلبًا.",

      "home.why.kicker": "مزايا العمل معنا",
      "home.why.title": "لماذا نوّن؟",
      "home.why.desc": "خمس نقاط تختصر طريقة عملنا معك.",
      "home.why.1.t": "حلول رقمية متنوعة",
      "home.why.1.d": "مواقع وتصميم ومطبوعات ودعوات وفيديو في مكان واحد.",
      "home.why.2.t": "تصاميم متناسقة مع هوية العميل",
      "home.why.2.d": "الألوان والخطوط والتفاصيل تُضبط لتلائم علامتك.",
      "home.why.3.t": "خيارات تخصيص مرنة",
      "home.why.3.d": "اختر النمط واللغة والمظهر والإضافات التي تناسب مشروعك.",
      "home.why.4.t": "اهتمام بالتفاصيل وتجربة المستخدم",
      "home.why.4.d": "بنية واضحة وخطوط مقروءة وتنقل مريح على كل شاشة.",
      "home.why.5.t": "سهولة التواصل وطلب الخدمات",
      "home.why.5.d": "اختر الباقة، واملأ نموذجًا قصيرًا، وأكمل على واتساب بكل التفاصيل.",

      "home.packages.kicker": "الباقات",
      "home.packages.title": "باقات تبدأ من فكرتك",
      "home.packages.desc": "أسعار واضحة بالريال السعودي، وخيارات تخصيص مرنة، وإضافات اختيارية.",
      "home.packages.note":
        "الأسعار المعروضة تبدأ من القيمة المذكورة، ويُحدد السعر النهائي وفق نطاق العمل والاتفاق.",

      "home.cta.title": "جاهز لتحويل فكرتك إلى واقع؟",
      "home.cta.desc": "أرسل لنا تفاصيل مشروعك على واتساب، وسنراجع الطلب ونتفق على الخطوات.",
      "home.cta.start.title": "فكرتك التالية تستحق أن تبدأ الآن.",
      "home.cta.start.desc": "أخبرنا بفكرتك، وسنساعدك على تحويلها إلى مشروع ملموس بخطوات واضحة.",

      "services.hero.kicker": "خدماتنا",
      "services.hero.title": "خدماتنا الرقمية",
      "services.hero.lead":
        "نمنح أفكارك أشكالًا متعددة من الإبداع، من المواقع الإلكترونية إلى التصاميم والمناسبات والمحتوى المرئي.",
      "services.quote": "كل فكرة لها أسلوبها، وكل إبداع له طريقه.",
      "services.itemsLabel": "ماذا تشمل الخدمة",

      "packages.hero.kicker": "الباقات والأسعار",
      "packages.hero.title": "الباقات والأسعار",
      "packages.hero.lead": "اختر الباقة المناسبة، وخصص طلبك، ثم راجع رسالتك في واتساب قبل الإرسال.",
      "packages.hero.note": "جميع الأسعار بالريال السعودي. السعر النهائي يُحدد وفق نطاق العمل والاتفاق.",
      "packages.jump.websites": "باقات المواقع",
      "packages.jump.events": "باقات المناسبات",
      "packages.jump.addons": "الإضافات",
      "packages.jump.aria": "أقسام الباقات",
      "packages.websites.title": "باقات المواقع الإلكترونية",
      "packages.websites.desc": "أربع باقات، من صفحة تعريفية واحدة إلى موقع شركة كامل.",
      "packages.events.title": "باقات المناسبات",
      "packages.events.desc": "دعوات وتصاميم ومونتاج، من باقة أساسية إلى مناسبة متكاملة.",
      "packages.printNote":
        "التصميم رقمي فقط، والطباعة تتم بالتنسيق مع مطبعة متعاونة وتُحسب تكلفتها بشكل منفصل.",
      "packages.addons.title": "إضافات تمنح طلبك مساحة أكبر للإبداع",
      "packages.addons.desc": "اختيارية بالكامل، ولا تُضاف تلقائيًا إلى سعر الباقة.",
      "packages.addons.note":
        "الإضافات غير المسعرة تُحدد حسب الطلب، وتظهر ضمن رسالة واتساب بعد اختيارها.",
      "packages.photo.title": "إضافة تصوير المناسبة",
      "packages.photo.text":
        "يمكن طلب التصوير عبر مصوّرة متعاونة مع نوّن، ويشمل تصوير تفاصيل الديكور والتوزيعات، وتصويرًا فوتوغرافيًا للمناسبة، وتغطية فيديو قصيرة وفق الاتفاق.",
      "packages.photo.note":
        "يُحدد السعر بحسب المدينة والمدة ونوع التغطية، ويُتفق مسبقًا على مدة التصوير وعدد الصور وموعد التسليم.",
      "packages.photo.b1": "تصوير تفاصيل الديكور والتوزيعات",
      "packages.photo.b2": "تصوير فوتوغرافي للمناسبة",
      "packages.photo.b3": "تغطية فيديو قصيرة وفق الاتفاق",
      "packages.photo.cta": "أضف التصوير إلى الطلب",
      "packages.photo.optional": "اختياري",

      "pkg.options": "خيارات التخصيص",
      "pkg.paidExtras": "إضافات مدفوعة",
      "pkg.upgrades": "ترقيات مدفوعة",
      "pkg.prints": "التصاميم المتاحة",
      "pkg.note": "ملاحظة",
      "common.price": "السعر",
      "common.priceOnRequest": "يُحدد السعر حسب الطلب",
      "common.optional": "اختياري",

      "order.kicker": "طلب خدمة",
      "order.title": "اطلب الباقة",
      "order.titleCustom": "خصص طلبك",
      "order.subtitle": "املأ ما يناسبك، ثم راجع الرسالة في واتساب قبل الإرسال.",
      "order.packageLabel": "الباقة المختارة",
      "order.priceLabel": "السعر المعروض",
      "order.name": "اسم العميل",
      "order.namePh": "الاسم الكامل",
      "order.idea": "وصف الفكرة أو الطلب",
      "order.ideaPh": "اكتب وصفًا مختصرًا لما تحتاجه…",
      "order.notes": "ملاحظات إضافية (اختياري)",
      "order.notesShort": "ملاحظات إضافية",
      "order.notesPh": "أي تفاصيل أخرى تود إضافتها",
      "order.addons": "الإضافات المطلوبة",
      "order.addonsHint": "اختيارية — تُسعّر بشكل منفصل ولا تُضاف تلقائيًا إلى سعر الباقة.",
      "order.submit": "متابعة عبر واتساب",
      "order.cancel": "إلغاء",
      "order.choose": "اختر…",
      "order.errName": "الرجاء كتابة الاسم قبل المتابعة.",
      "order.noSend":
        "لا يتم إرسال الطلب أو تأكيده أو الدفع تلقائيًا. ستُفتح محادثة واتساب برسالة جاهزة لتراجعها وترسلها بنفسك.",
      "order.ready": "تم تجهيز الرسالة. راجعها في واتساب ثم أرسلها بنفسك.",
      "order.open": "فتح واتساب",
      "order.msgHello": "مرحبًا نوّن، أرغب في طلب",
      "order.msgPrice": "السعر المعروض",
      "order.msgClosing": "أرغب في معرفة التفاصيل النهائية والتكلفة ومدة التنفيذ.",
      "order.msgAddonsPrice": "تُسعّر الإضافات بشكل منفصل.",
      "order.msgMode": "نوع الطلب: تخصيص كامل للباقة.",

      "of.siteType": "نوع الموقع المطلوب",
      "of.pages": "عدد الصفحات التقريبي",
      "of.siteLang": "لغة الموقع",
      "of.theme": "المظهر",
      "of.style": "نمط التصميم",
      "of.colors": "الألوان",
      "of.eventType": "نوع المناسبة",
      "of.eventDate": "تاريخ المناسبة",
      "of.printCount": "عدد تصاميم المطبوعات",
      "of.wantsPage": "هل ترغب في صفحة إلكترونية؟",
      "of.wantsVideo": "هل ترغب في مونتاج فيديو؟",
      "of.wantsPhoto": "هل ترغب في تصوير المناسبة؟",
      "ph.colors": "هوية العميل أو ألوان مقترحة",

      "opt.profile": "صفحة تعريفية / Link in Bio",
      "opt.personalSite": "موقع شخصي",
      "opt.businessSite": "موقع شركة أو أعمال",
      "opt.restaurantSite": "مطعم أو كافيه",
      "opt.other": "أخرى",
      "opt.p1": "صفحة واحدة",
      "opt.p35": "3 – 5 صفحات",
      "opt.p58": "5 – 8 صفحات",
      "opt.p8plus": "أكثر من 8 صفحات",
      "opt.unsure": "لم أحدد بعد",
      "opt.ar": "العربية",
      "opt.arEn": "العربية والإنجليزية",
      "opt.light": "فاتح",
      "opt.lightDark": "فاتح مع الوضع الليلي",
      "opt.minimal": "بسيط وهادئ",
      "opt.modern": "عصري",
      "opt.creative": "إبداعي",
      "opt.formal": "رسمي",
      "opt.graduation": "تخرج",
      "opt.birthday": "عيد ميلاد",
      "opt.henna": "ملكة",
      "opt.wedding": "زواج",
      "opt.newborn": "مولود جديد",
      "opt.special": "مناسبة خاصة",
      "opt.soft": "ناعم",
      "opt.luxury": "فاخر",
      "opt.fun": "مرح",
      "opt.childish": "طفولي",
      "opt.yes": "نعم",
      "opt.no": "لا",
      "opt.three": "3 تصاميم",
      "opt.five": "5 تصاميم",
      "opt.eight": "8 تصاميم",
      "opt.otherCount": "عدد آخر (يُحدد بالاتفاق)",

      "about.hero.kicker": "من نحن",
      "about.hero.title": "نوّن للخدمات الإلكترونية",
      "about.hero.lead":
        "مشروع يقدّم خدمات رقمية وإبداعية متكاملة، ويبني كل طلب حول هوية العميل واحتياجه.",
      "about.story.title": "كيف نعمل",
      "about.story.p1":
        "نوّن للخدمات الإلكترونية مشروع يقدّم خدمات رقمية وإبداعية متكاملة: مواقع إلكترونية، تصميم وعروض تقديمية، مطبوعات، دعوات إلكترونية، ومونتاج فيديو وموشن جرافيك.",
      "about.story.p2":
        "نعمل مع الأفراد والشركات وأصحاب المشاريع والمطاعم والكافيهات ومنظمي المناسبات في المملكة العربية السعودية، ونبني كل طلب حول هوية العميل واحتياجه الفعلي.",
      "about.story.p3":
        "نؤمن بأن لكل فكرة أسلوبها، ولذلك نبدأ من فهم الفكرة قبل اختيار الشكل: الألوان، الخطوط، اللغة، وطريقة العرض.",
      "about.values.title": "ما نلتزم به",
      "about.values.desc": "مبادئ واضحة تحكم طريقة تنفيذ كل طلب.",
      "about.quote":
        "نؤمن بأن الإبداع لا يقتصر على طريقة واحدة، وأن لكل فكرة طرقًا متعددة لتُصبح واقعًا.",
      "about.quoteBy": "فلسفة نوّن",

      "contact.hero.kicker": "تواصل معنا",
      "contact.hero.title": "لنتحدث عن فكرتك",
      "contact.hero.lead":
        "راسلنا على واتساب للاستفسار أو لطلب خدمة، وتابع أحدث الأعمال على تيك توك.",
      "contact.wa.title": "واتساب",
      "contact.wa.text":
        "للاستفسار أو طلب خدمة، راسلنا مباشرة على واتساب وسنراجع طلبك ونتفق على التفاصيل.",
      "contact.wa.cta": "ابدأ محادثة",
      "contact.tt.title": "تيك توك",
      "contact.tt.text": "شاهد أحدث الأعمال والمقاطع على حسابنا في تيك توك.",
      "contact.tt.cta": "زيارة الحساب",
      "contact.note.title": "ملاحظة مهمة",
      "contact.note.text":
        "لا يوجد نموذج إرسال أو قاعدة بيانات على هذا الموقع. تتم الطلبات عبر واتساب، ولا يتم تأكيد أي طلب أو دفع تلقائيًا.",
      "contact.steps.kicker": "الباقات",
      "contact.steps.title": "كيف تطلب؟",
      "contact.s1.t": "اختر الباقة",
      "contact.s1.d": "تصفح الباقات والأسعار واختر ما يناسب مشروعك.",
      "contact.s2.t": "املأ النموذج",
      "contact.s2.d": "أضف اسمك وتفاصيل طلبك والإضافات المطلوبة.",
      "contact.s3.t": "أرسل عبر واتساب",
      "contact.s3.d": "راجع الرسالة الجاهزة وأرسلها بنفسك.",
      "contact.steps.cta": "الذهاب إلى الباقات",

      "footer.about":
        "خدمات رقمية وإبداعية: مواقع إلكترونية، تصميم، مطبوعات، دعوات إلكترونية، ومونتاج فيديو وموشن جرافيك.",
      "footer.links": "روابط سريعة",
      "footer.services": "الخدمات",
      "footer.contact": "تواصل",
      "footer.rights": "© 2026 نوّن للخدمات الإلكترونية. جميع الحقوق محفوظة.",
      "footer.sar": "الأسعار بالريال السعودي",
      "footer.backTop": "العودة إلى الأعلى",

      "meta.home.title": "نوّن للخدمات الإلكترونية | مواقع، تصميم، دعوات ومونتاج فيديو",
      "meta.home.desc":
        "نمنح أفكارك أشكالًا متعددة من الإبداع: مواقع إلكترونية، تصميم وعروض تقديمية، مطبوعات، دعوات إلكترونية، ومونتاج فيديو وموشن جرافيك في السعودية.",
      "meta.services.title": "خدماتنا الرقمية | نوّن للخدمات الإلكترونية",
      "meta.services.desc":
        "خدمات نوّن: مواقع إلكترونية، تصميم وعروض تقديمية، تصاميم مطبوعات، دعوات إلكترونية، ومونتاج فيديو وموشن جرافيك.",
      "meta.packages.title": "الباقات والأسعار | نوّن للخدمات الإلكترونية",
      "meta.packages.desc":
        "باقات مواقع إلكترونية من 199 ر.س، وباقات مناسبات من 50 ر.س، وإضافات اختيارية — الأسعار بالريال السعودي.",
      "meta.about.title": "من نحن | نوّن للخدمات الإلكترونية",
      "meta.about.desc":
        "تعرّف على نوّن للخدمات الإلكترونية: حلول رقمية وإبداعية متنوعة للأفراد والشركات والمطاعم ومنظمي المناسبات.",
      "meta.contact.title": "تواصل معنا | نوّن للخدمات الإلكترونية",
      "meta.contact.desc":
        "تواصل مع نوّن عبر واتساب على 966531519814، وتابع أعمالنا على تيك توك @noon.svc."
    },

    en: {
      "brand.sub": "Digital Services",
      "brand.aria": "NOON Digital Services — Home",
      "nav.aria": "Main navigation",
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.packages": "Packages & Pricing",
      "nav.about": "About",
      "nav.contact": "Contact",

      "a11y.skip": "Skip to main content",
      "a11y.menu": "Open menu",
      "a11y.menuClose": "Close menu",
      "a11y.lang": "Switch language",
      "a11y.theme": "Toggle dark and light mode",
      "a11y.close": "Close",
      "a11y.whatsapp": "Contact us on WhatsApp",
      "a11y.tiktok": "NOON on TikTok",
      "a11y.top": "Back to top",

      "actions.explore": "Explore our services",
      "actions.packages": "View packages",
      "actions.whatsapp": "Chat on WhatsApp",
      "actions.allServices": "View all services",
      "actions.allPackages": "View all packages",
      "actions.viewService": "Service details",
      "actions.about": "About us",
      "actions.order": "Order now",
      "actions.customize": "Customize your order",
      "actions.quote": "Request this service",
      "actions.addPhoto": "Add photography to the order",
      "actions.openWhatsapp": "Open WhatsApp",
      "actions.orderService": "Start your order",
      "actions.orderNowHero": "Order your service now",
      "actions.startProject": "Start your project with NOON",
      "actions.viewAddons": "See paid add-ons",

      "wa.default": "Hello NOON, I would like to ask about your services.",

      "home.hero.eyebrow": "NOON | Digital Services",
      "home.hero.title.pre": "Because creativity never takes just ",
      "home.hero.title.hl": "one road",
      "home.hero.title.post": ".",
      "home.hero.desc":
        "Websites, design, print, digital invitations, and video editing — clear steps from idea to delivery.",
      "home.hero.note": "Prices in SAR · Orders via WhatsApp",
      "home.visual.web": "Website",
      "home.visual.design": "Creative design",
      "home.visual.invite": "Digital invitation",
      "home.visual.video": "Video edit",
      "home.visual.print": "Print design",
      "home.visual.caption": "One idea · many forms",

      "home.statement1.kicker": "Our message",
      "home.statement1.pre": "We believe ",
      "home.statement1.hl": "great ideas",
      "home.statement1.post": " deserve to see the light.",

      "home.statement2.kicker": "Our philosophy",
      "home.statement2.pre": "We believe creativity is never limited to one path, and that every idea has ",
      "home.statement2.hl": "many ways",
      "home.statement2.post": " to become real.",
      "home.statement2.body":
        "That is why NOON brings websites, design, print, digital invitations, and video together under one creative roof — each service a different route to the same goal: giving your idea the form it deserves.",
      "home.statement2.p1": "Diverse services",
      "home.statement2.p2": "Full customization",
      "home.statement2.p3": "Careful delivery",

      "home.services.kicker": "Services",
      "home.services.title": "Every idea has its own form",
      "home.services.desc":
        "From the creative idea to delivery, choose the service that fits your project — websites are the most requested starting point.",

      "home.why.kicker": "What you get",
      "home.why.title": "Why NOON?",
      "home.why.desc": "Five points that sum up how we work with you.",
      "home.why.1.t": "Diverse digital solutions",
      "home.why.1.d": "Websites, design, print, invitations, and video in one place.",
      "home.why.2.t": "Designs aligned with your identity",
      "home.why.2.d": "Colors, fonts, and details are set to match your brand.",
      "home.why.3.t": "Flexible customization",
      "home.why.3.d": "Choose the style, language, theme, and extras that fit your project.",
      "home.why.4.t": "Detail and UX focus",
      "home.why.4.d": "Clear structure, readable type, and comfortable navigation on every screen.",
      "home.why.5.t": "Easy contact and ordering",
      "home.why.5.d": "Pick a package, fill a short form, and continue on WhatsApp with everything ready.",

      "home.packages.kicker": "Packages",
      "home.packages.title": "Packages that start with your idea",
      "home.packages.desc": "Clear prices in SAR, flexible customization, and optional add-ons.",
      "home.packages.note":
        "Listed prices start from the stated amount; the final price is set by the agreed scope of work.",

      "home.cta.title": "Ready to bring your idea to life?",
      "home.cta.desc":
        "Send us your project details on WhatsApp, and we will review the request and agree on the next steps.",
      "home.cta.start.title": "Your next idea deserves to start now.",
      "home.cta.start.desc":
        "Tell us your idea, and we will help you turn it into a real project, step by step.",

      "services.hero.kicker": "Services",
      "services.hero.title": "Our Digital Services",
      "services.hero.lead":
        "We give your ideas many forms of creativity, from websites to design, events, and visual content.",
      "services.quote": "Every idea has its own style, and every creative spark has its own path.",
      "services.itemsLabel": "What's included",

      "packages.hero.kicker": "Packages & Pricing",
      "packages.hero.title": "Packages & Pricing",
      "packages.hero.lead":
        "Choose the right package, customize your order, then review your message in WhatsApp before sending.",
      "packages.hero.note": "All prices are in SAR. The final price is set by the agreed scope of work.",
      "packages.jump.websites": "Website packages",
      "packages.jump.events": "Event packages",
      "packages.jump.addons": "Add-ons",
      "packages.jump.aria": "Package sections",
      "packages.websites.title": "Website Packages",
      "packages.websites.desc": "Four packages, from a single profile page to a full company website.",
      "packages.events.title": "Event Packages",
      "packages.events.desc": "Invitations, designs, and video edits, from a basic package to a complete event.",
      "packages.printNote":
        "Design is digital only. Printing is arranged with a partner print house and is priced separately.",
      "packages.addons.title": "Add-ons that give your order more room to create",
      "packages.addons.desc": "Fully optional, and never added to the package price automatically.",
      "packages.addons.note":
        "Add-ons without a fixed price are quoted per request and appear in your WhatsApp message once selected.",
      "packages.photo.title": "Event photography add-on",
      "packages.photo.text":
        "Photography can be requested through a partner photographer, covering decor and giveaway details, event photography, and short video coverage as agreed.",
      "packages.photo.note":
        "Pricing depends on the city, duration, and coverage type. Shooting time, number of photos, and delivery date are agreed in advance.",
      "packages.photo.b1": "Photography of decor and giveaway details",
      "packages.photo.b2": "Event photography",
      "packages.photo.b3": "Short video coverage as agreed",
      "packages.photo.cta": "Add photography to the order",
      "packages.photo.optional": "Optional",

      "pkg.options": "Customization options",
      "pkg.paidExtras": "Paid extras",
      "pkg.upgrades": "Paid upgrades",
      "pkg.prints": "Available print designs",
      "pkg.note": "Note",
      "common.price": "Price",
      "common.priceOnRequest": "Priced per request",
      "common.optional": "Optional",

      "order.kicker": "Service request",
      "order.title": "Order package",
      "order.titleCustom": "Customize your order",
      "order.subtitle": "Fill in what suits you, then review the message in WhatsApp before sending.",
      "order.packageLabel": "Selected package",
      "order.priceLabel": "Listed price",
      "order.name": "Your name",
      "order.namePh": "Full name",
      "order.idea": "Idea or request details",
      "order.ideaPh": "Tell us briefly what you need…",
      "order.notes": "Additional notes (optional)",
      "order.notesShort": "Additional notes",
      "order.notesPh": "Anything else you would like to add",
      "order.addons": "Requested add-ons",
      "order.addonsHint": "Optional — priced separately and never added to the package price automatically.",
      "order.submit": "Continue to WhatsApp",
      "order.cancel": "Cancel",
      "order.choose": "Select…",
      "order.errName": "Please enter your name before continuing.",
      "order.noSend":
        "No order is sent, confirmed, or paid automatically. A WhatsApp chat opens with a ready message for you to review and send yourself.",
      "order.ready": "Your message is ready. Review it in WhatsApp and send it yourself.",
      "order.open": "Open WhatsApp",
      "order.msgHello": "Hello NOON, I would like to order",
      "order.msgPrice": "Listed price",
      "order.msgClosing": "I would like to know the final details, cost, and delivery time.",
      "order.msgAddonsPrice": "Add-ons are priced separately.",
      "order.msgMode": "Request type: full package customization.",

      "of.siteType": "Website type",
      "of.pages": "Approximate pages",
      "of.siteLang": "Website language",
      "of.theme": "Appearance",
      "of.style": "Design style",
      "of.colors": "Colors",
      "of.eventType": "Occasion type",
      "of.eventDate": "Occasion date",
      "of.printCount": "Number of print designs",
      "of.wantsPage": "Would you like a digital page?",
      "of.wantsVideo": "Would you like a video edit?",
      "of.wantsPhoto": "Would you like event photography?",
      "ph.colors": "Your brand colors or a suggested palette",

      "opt.profile": "Profile page / Link in bio",
      "opt.personalSite": "Personal website",
      "opt.businessSite": "Company or business website",
      "opt.restaurantSite": "Restaurant or café",
      "opt.other": "Other",
      "opt.p1": "One page",
      "opt.p35": "3 – 5 pages",
      "opt.p58": "5 – 8 pages",
      "opt.p8plus": "More than 8 pages",
      "opt.unsure": "Not sure yet",
      "opt.ar": "Arabic",
      "opt.arEn": "Arabic and English",
      "opt.light": "Light",
      "opt.lightDark": "Light and dark mode",
      "opt.minimal": "Calm and minimal",
      "opt.modern": "Modern",
      "opt.creative": "Creative",
      "opt.formal": "Formal",
      "opt.graduation": "Graduation",
      "opt.birthday": "Birthday",
      "opt.henna": "Henna night",
      "opt.wedding": "Wedding",
      "opt.newborn": "Newborn",
      "opt.special": "Special occasion",
      "opt.soft": "Soft",
      "opt.luxury": "Luxury",
      "opt.fun": "Fun",
      "opt.childish": "Playful",
      "opt.yes": "Yes",
      "opt.no": "No",
      "opt.three": "3 designs",
      "opt.five": "5 designs",
      "opt.eight": "8 designs",
      "opt.otherCount": "Other (agreed later)",

      "about.hero.kicker": "About",
      "about.hero.title": "NOON Digital Services",
      "about.hero.lead":
        "A studio offering complete digital and creative services, building every request around the client's identity and real needs.",
      "about.story.title": "How we work",
      "about.story.p1":
        "NOON Digital Services is a project offering complete digital and creative services: websites, design and presentations, print, digital invitations, and video editing and motion graphics.",
      "about.story.p2":
        "We work with individuals, companies, project owners, restaurants and cafés, and event organizers across Saudi Arabia, and we build every request around the client's identity and actual need.",
      "about.story.p3":
        "We believe every idea has its own style, so we start by understanding the idea before choosing the form: colors, fonts, language, and presentation.",
      "about.values.title": "What we commit to",
      "about.values.desc": "Clear principles that guide how every request is delivered.",
      "about.quote":
        "We believe creativity is never limited to a single approach, and that every idea has many paths to becoming real.",
      "about.quoteBy": "The NOON philosophy",

      "contact.hero.kicker": "Contact",
      "contact.hero.title": "Let's talk about your idea",
      "contact.hero.lead":
        "Message us on WhatsApp to ask a question or request a service, and follow our latest work on TikTok.",
      "contact.wa.title": "WhatsApp",
      "contact.wa.text":
        "For questions or service requests, message us directly on WhatsApp and we will review your request and agree on the details.",
      "contact.wa.cta": "Start a chat",
      "contact.tt.title": "TikTok",
      "contact.tt.text": "See our latest work and clips on TikTok.",
      "contact.tt.cta": "Visit profile",
      "contact.note.title": "Important note",
      "contact.note.text":
        "There is no contact form or database on this website. Requests are handled on WhatsApp, and no order or payment is confirmed automatically.",
      "contact.steps.kicker": "Packages",
      "contact.steps.title": "How to order",
      "contact.s1.t": "Choose a package",
      "contact.s1.d": "Browse the packages and prices, and pick what fits your project.",
      "contact.s2.t": "Fill the form",
      "contact.s2.d": "Add your name, request details, and any add-ons you need.",
      "contact.s3.t": "Send on WhatsApp",
      "contact.s3.d": "Review the ready message and send it yourself.",
      "contact.steps.cta": "Go to packages",

      "footer.about":
        "Digital and creative services: websites, design, print, digital invitations, video editing, and motion graphics.",
      "footer.links": "Quick links",
      "footer.services": "Services",
      "footer.contact": "Contact",
      "footer.rights": "© 2026 NOON Digital Services. All rights reserved.",
      "footer.sar": "Prices in SAR",
      "footer.backTop": "Back to top",

      "meta.home.title": "NOON Digital Services | Websites, Design, Invitations & Video",
      "meta.home.desc":
        "We turn ideas into websites, creative design, print, digital invitations, video editing, and motion graphics — serving clients across Saudi Arabia.",
      "meta.services.title": "Our Digital Services | NOON",
      "meta.services.desc":
        "NOON services: websites, creative design and presentations, print designs, digital invitations, video editing, and motion graphics.",
      "meta.packages.title": "Packages & Pricing | NOON",
      "meta.packages.desc":
        "Website packages from SAR 199, event packages from SAR 50, and optional add-ons — all prices in SAR.",
      "meta.about.title": "About | NOON Digital Services",
      "meta.about.desc":
        "Learn about NOON Digital Services: diverse digital and creative solutions for individuals, companies, restaurants, and event organizers.",
      "meta.contact.title": "Contact | NOON Digital Services",
      "meta.contact.desc":
        "Contact NOON on WhatsApp at 966531519814, and follow our work on TikTok @noon.svc."
    }
  };

  function getLang() {
    return document.documentElement.getAttribute("data-lang") === "en" ? "en" : "ar";
  }

  function t(key) {
    var lang = getLang();
    var value = DICT[lang] && DICT[lang][key];
    if (value == null) value = DICT.ar[key];
    return value == null ? key : value;
  }

  function L(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[getLang()] != null ? obj[getLang()] : obj.ar || "";
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute("content", value);
  }

  function apply() {
    var lang = getLang();

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (value) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr")
        .split(",")
        .forEach(function (pair) {
          var idx = pair.indexOf(":");
          if (idx < 0) return;
          var attr = pair.slice(0, idx).trim();
          var key = pair.slice(idx + 1).trim();
          if (attr && key) el.setAttribute(attr, t(key));
        });
    });

    var page = document.body.getAttribute("data-page");
    if (page) {
      document.title = t("meta." + page + ".title");
      setMeta('meta[name="description"]', t("meta." + page + ".desc"));
      setMeta('meta[property="og:title"]', t("meta." + page + ".title"));
      setMeta('meta[property="og:description"]', t("meta." + page + ".desc"));
      setMeta('meta[property="og:locale"]', lang === "ar" ? "ar_SA" : "en_US");
    }

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-set-lang") === lang));
    });

    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });

    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("data-lang", lang);
  }

  function setLang(lang) {
    lang = lang === "en" ? "en" : "ar";
    try {
      localStorage.setItem("noon:lang", lang);
    } catch (e) {}

    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("data-lang", lang);

    apply();
    document.dispatchEvent(new CustomEvent("noon:lang", { detail: { lang: lang } }));
  }

  window.NOON = window.NOON || {};
  window.NOON.t = t;
  window.NOON.L = L;
  window.NOON.lang = getLang;
  window.NOON.applyI18n = apply;
  window.NOON.setLang = setLang;
  window.NOON.dict = DICT;
})();
