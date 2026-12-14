import type { T } from "@/lib/i18n";

export type GlyphKind = "cable" | "pipe" | "road" | "frame" | "beam" | "joinery";

export type Service = {
  slug: string;
  /** Route for the division. Domo has its own page. */
  path: string;
  glyph: GlyphKind;
  name: T;
  /** One plain line that explains the division to a non-engineer. */
  intro: T;
  lead: T;
  scope: T[];
  standards: T[];
  /** A real sequence, shown as a method diagram. */
  method?: { title: T; body: T }[];
  /** Short glossary hints for terms a reviewer may not know. */
  glossary?: { term: T; meaning: T }[];
  testing: T[];
  /** Case-study slugs. Empty means we say so honestly. */
  projects: string[];
  /** Generated cover image (illustrative); the real site photos are in `gallery`. */
  hero: string;
  heroAlt: T;
  gallery: { src: string; alt: T }[];
};

export const services: Service[] = [
  {
    slug: "electrical-networks",
    path: "/services/electrical-networks",
    glyph: "cable",
    name: { ar: "شبكات الكهرباء", en: "Electrical networks" },
    intro: {
      ar: "نمدّ شبكات توزيع الكهرباء من مسار الكابل حتى توصيل العداد وتشغيله.",
      en: "We build power distribution networks from the cable route to an energised meter.",
    },
    lead: {
      ar: "فرق فنية مؤهلة تنفّذ شبكات الجهد المتوسط والمنخفض، وتركّب المحطات والمحولات وأعمدة الإنارة، وتلتزم بمتطلبات السلامة والجودة لدى جهة المرافق في كل مرحلة.",
      en: "Qualified crews deliver medium- and low-voltage networks, substations, transformers and street lighting, working to the utility’s safety and quality requirements at every stage.",
    },
    scope: [
      { ar: "شبكات الجهد المتوسط 13.8 ك.ف و33 ك.ف", en: "Medium-voltage networks, 13.8 kV and 33 kV" },
      { ar: "شبكات توزيع الجهد المنخفض", en: "Low-voltage distribution networks" },
      { ar: "تمديد الكابلات الأرضية", en: "Underground power cable laying" },
      { ar: "تركيب المحطات ومحولات التوزيع", en: "Substations and distribution transformers" },
      { ar: "أعمدة وشبكات إنارة الشوارع", en: "Street-lighting poles and lighting networks" },
      {
        ar: "التوصيلات وتركيب العدادات بالتنسيق مع الجهات المختصة",
        en: "Service connections and meter installation, coordinated with the authorities",
      },
    ],
    standards: [
      { ar: "مواصفات ومتطلبات جهة توزيع الكهرباء", en: "Specifications of the power distribution utility" },
      { ar: "اشتراطات السلامة الكهربائية والعزل والإقفال", en: "Electrical safety, isolation and lock-out/tag-out" },
    ],
    method: [
      { title: { ar: "المسار", en: "Route" }, body: { ar: "مسح المرافق القائمة واعتماد مسار الكابل.", en: "Survey existing utilities and approve the cable route." } },
      { title: { ar: "الحفر", en: "Excavate" }, body: { ar: "حفر الخنادق بتصاريح وحماية جوانب.", en: "Permit-controlled trenching with edge protection." } },
      { title: { ar: "التمديد", en: "Lay" }, body: { ar: "فرش الرمل وتمديد الكابلات والشريط التحذيري.", en: "Sand bedding, cable laying and warning tape." } },
      { title: { ar: "الاختبار", en: "Test" }, body: { ar: "اختبارات العزل والاستمرارية قبل التوصيل.", en: "Insulation and continuity tests before connection." } },
      { title: { ar: "الإعادة", en: "Reinstate" }, body: { ar: "الردم والدمك وإعادة السطح كما كان.", en: "Backfill, compact and restore the surface." } },
    ],
    glossary: [
      { term: { ar: "ك.ف", en: "kV" }, meaning: { ar: "كيلوفولت، وحدة قياس الجهد الكهربائي.", en: "Kilovolt, the unit of electrical voltage." } },
      {
        term: { ar: "الجهد المتوسط", en: "Medium voltage (MV)" },
        meaning: { ar: "الشبكة التي تنقل الكهرباء بين المحطات والأحياء (13.8 و33 ك.ف).", en: "The network that carries power between substations and districts (13.8 and 33 kV)." },
      },
      {
        term: { ar: "الجهد المنخفض", en: "Low voltage (LV)" },
        meaning: { ar: "الشبكة التي تصل إلى المباني والعدادات.", en: "The network that reaches buildings and meters." },
      },
    ],
    testing: [
      { ar: "اختبار مقاومة العزل لكل كابل", en: "Insulation resistance test on every cable" },
      { ar: "اختبار الاستمرارية والتسلسل", en: "Continuity and phasing checks" },
      { ar: "تسجيل نتائج الاختبار وتسليمها مع المخططات النهائية", en: "Test records handed over with as-built drawings" },
    ],
    projects: [],
    hero: "/images/site/hero-electrical.jpg",
    heroAlt: { ar: "فنيّان يتفقدان محطة توزيع كهرباء عند الغروب", en: "Two technicians inspecting a distribution substation at sunset" },
    gallery: [
      { src: "/images/site/elec-switchgear-crew.jpg", alt: { ar: "فريق العمل أمام لوحات الجهد المتوسط", en: "Crew at the medium-voltage switchgear" } },
      { src: "/images/site/elec-rmu-panel.jpg", alt: { ar: "فني يعمل على لوحة توزيع جهد متوسط", en: "Technician working on a medium-voltage ring main unit" } },
      { src: "/images/site/elec-feeder-pillar.jpg", alt: { ar: "تركيب لوحة توزيع في الموقع", en: "Feeder pillar installation on site" } },
      { src: "/images/site/elec-cabinet-wiring.jpg", alt: { ar: "توصيلات داخل خزانة كهربائية", en: "Wiring inside an electrical cabinet" } },
    ],
  },
  {
    slug: "water-sewerage",
    path: "/services/water-sewerage",
    glyph: "pipe",
    name: { ar: "شبكات المياه والصرف الصحي", en: "Water & sewerage networks" },
    intro: {
      ar: "ننفّذ شبكات المياه والصرف من الحفر حتى الاختبار والتسليم لشركة المياه الوطنية.",
      en: "We build water and wastewater networks from excavation to testing and handover to the National Water Company.",
    },
    lead: {
      ar: "شبكات مضغوطة للمياه والري والحريق، وشبكات انسيابية للصرف الصحي وتصريف الأمطار، تُنفَّذ وفق مواصفات شركة المياه الوطنية ومالكي المشاريع.",
      en: "Pressurised networks for potable water, irrigation and firefighting, and gravity networks for sewerage and stormwater, built to the specifications of the National Water Company and project owners.",
    },
    scope: [
      { ar: "الشبكات المضغوطة: مياه الشرب والري والحريق", en: "Pressurised networks: potable water, irrigation and firefighting" },
      { ar: "الشبكات الانسيابية: الصرف الصحي وتصريف الأمطار", en: "Gravity networks: sewerage and stormwater drainage" },
      { ar: "الحفر وتمديد الأنابيب بأقطار مختلفة", en: "Excavation and pipe laying across a range of diameters" },
      { ar: "غرف التفتيش وغرف المحابس والقطع", en: "Manholes, valve chambers, valves and fittings" },
      { ar: "الربط على الشبكات القائمة", en: "Tie-ins to existing networks" },
      { ar: "الاختبار والتشغيل والردم وإعادة السطح", en: "Testing, commissioning, backfilling and reinstatement" },
    ],
    standards: [
      { ar: "مواصفات شركة المياه الوطنية", en: "National Water Company standards and specifications" },
      { ar: "اشتراطات البلدية لإعادة الشوارع", en: "Municipal requirements for road reinstatement" },
    ],
    method: [
      { title: { ar: "الحفر", en: "Excavate" }, body: { ar: "خنادق محمية مع تحديد المرافق القائمة.", en: "Supported trenches with existing utilities located." } },
      { title: { ar: "الفرشة", en: "Bed" }, body: { ar: "طبقة فرش مدموكة بالمنسوب التصميمي.", en: "Compacted bedding to design level." } },
      { title: { ar: "التمديد", en: "Lay" }, body: { ar: "تمديد الأنابيب وضبط الميول وغرف التفتيش.", en: "Pipes laid to falls, with manholes set." } },
      { title: { ar: "الاختبار", en: "Test" }, body: { ar: "اختبار الضغط أو الانسياب قبل الردم.", en: "Pressure or flow test before backfill." } },
      { title: { ar: "الإعادة", en: "Reinstate" }, body: { ar: "الردم على طبقات وإعادة السطح كما كان.", en: "Layered backfill and surface restored." } },
    ],
    glossary: [
      {
        term: { ar: "شبكة انسيابية", en: "Gravity network" },
        meaning: { ar: "شبكة يجري فيها الماء بالميل دون مضخات، مثل الصرف الصحي.", en: "A network where water flows by slope, without pumps, such as sewerage." },
      },
      {
        term: { ar: "شبكة مضغوطة", en: "Pressurised network" },
        meaning: { ar: "شبكة تعمل تحت ضغط، مثل مياه الشرب والحريق.", en: "A network that runs under pressure, such as potable water and firefighting." },
      },
    ],
    testing: [
      { ar: "اختبار الضغط الهيدروستاتيكي للشبكات المضغوطة", en: "Hydrostatic pressure testing of pressurised lines" },
      { ar: "اختبار الانسياب والتسرب للشبكات الانسيابية", en: "Flow and leakage testing of gravity lines" },
      { ar: "اختبارات الدمك المعملية للردم", en: "Laboratory compaction tests on backfill" },
      { ar: "توثيق التقدم بصور ذات إحداثيات جغرافية", en: "Progress documented with geo-tagged photographs" },
    ],
    projects: ["al-zulfi-water-sewerage"],
    hero: "/images/site/hero-water.jpg",
    heroAlt: { ar: "مهندس موقع يراجع المخططات على حافة خندق أنابيب", en: "Site engineer checking drawings at the edge of a pipe trench" },
    gallery: [
      { src: "/images/site/water-trench-pipe.jpg", alt: { ar: "خط أنابيب في الخندق قبل الردم", en: "Pipeline in the trench before backfill" } },
      { src: "/images/site/water-manhole-precast.jpg", alt: { ar: "غرفة تفتيش مسبقة الصب في الخندق", en: "Precast manhole set in the trench" } },
      { src: "/images/site/water-manhole-lift.jpg", alt: { ar: "رفع حلقة غرفة تفتيش إلى موقعها", en: "Lifting a manhole ring into position" } },
      { src: "/images/site/water-trench-narrow.jpg", alt: { ar: "خندق أنابيب موثق بإحداثيات الموقع", en: "Pipe trench documented with site coordinates" } },
    ],
  },
  {
    slug: "roads-asphalt",
    path: "/services/roads-asphalt",
    glyph: "road",
    name: { ar: "الطرق والردم والأسفلت", en: "Roads, earthworks & asphalt" },
    intro: {
      ar: "نبني الطريق طبقةً فوق طبقة، من تجهيز التربة حتى سطح الأسفلت النهائي.",
      en: "We build roads layer by layer, from prepared soil to the final asphalt surface.",
    },
    lead: {
      ar: "مهندسون وفرق متخصصة بمعدات رصف مخصصة، مع اختبارات معملية وضبط جودة لكل طبقة، لطرق تتحمل وتدوم.",
      en: "Engineers and specialised crews with dedicated paving equipment, laboratory testing and quality control on every layer, for pavements that last.",
    },
    scope: [
      { ar: "معالجة التربة وتجهيز القاعدة", en: "Soil treatment and formation preparation" },
      { ar: "الردم والتسوية والدمك على طبقات", en: "Backfilling, grading and layered compaction" },
      { ar: "طبقة الأساس الحصوية بالمناسيب المعتمدة", en: "Aggregate base course to approved levels" },
      { ar: "طبقتا الأسفلت الرابطة والسطحية", en: "Asphalt base and wearing courses" },
      { ar: "إعادة الشوارع بعد أعمال المرافق", en: "Road reinstatement after utility works" },
    ],
    standards: [
      { ar: "مواصفات البلديات والجهات المالكة للطرق", en: "Municipal and road-owner specifications" },
      { ar: "اختبارات معملية معتمدة للتربة والأسفلت", en: "Accredited laboratory testing of soils and asphalt" },
    ],
    method: [
      { title: { ar: "التربة", en: "Subgrade" }, body: { ar: "معالجة التربة وتجهيز القاعدة.", en: "Soil treatment and formation." } },
      { title: { ar: "الردم", en: "Backfill" }, body: { ar: "ردم وتسوية ودمك على طبقات.", en: "Backfill, grading, layered compaction." } },
      { title: { ar: "الأساس", en: "Base course" }, body: { ar: "طبقة حصوية بالمناسيب المعتمدة.", en: "Aggregate base to approved levels." } },
      { title: { ar: "الأسفلت", en: "Asphalt" }, body: { ar: "الطبقة الرابطة ثم السطحية.", en: "Base course, then wearing course." } },
      { title: { ar: "التحقق", en: "Verify" }, body: { ar: "اختبارات معملية وضبط جودة واستلام.", en: "Lab tests, QC and acceptance." } },
    ],
    glossary: [
      {
        term: { ar: "طبقة الأساس", en: "Base course" },
        meaning: { ar: "طبقة حصوية مدموكة تحمل الأسفلت وتوزع الأحمال.", en: "A compacted aggregate layer that carries the asphalt and spreads loads." },
      },
      {
        term: { ar: "الطبقة السطحية", en: "Wearing course" },
        meaning: { ar: "الطبقة العليا من الأسفلت التي تسير عليها المركبات.", en: "The top asphalt layer that vehicles drive on." },
      },
    ],
    testing: [
      { ar: "اختبار الكثافة الحقلية لكل طبقة ردم", en: "Field density test on every fill layer" },
      { ar: "فحص المناسيب بالمساحة قبل كل طبقة", en: "Survey level checks before each layer" },
      { ar: "اختبارات خلطة الأسفلت وسماكته", en: "Asphalt mix and thickness tests" },
    ],
    projects: [],
    hero: "/images/site/hero-roads.jpg",
    heroAlt: { ar: "هرّاسة وعمّال يدمكون طبقة أسفلت جديدة عند الغروب", en: "Roller and crew compacting a fresh asphalt layer at sunset" },
    gallery: [
      { src: "/images/site/roads-paver-fleet.jpg", alt: { ar: "أسطول الفرد والدمك في الموقع", en: "Paving and compaction fleet on site" } },
      { src: "/images/site/roads-asphalt-rollers.jpg", alt: { ar: "هراسات تدمك طبقة الأسفلت", en: "Rollers compacting the asphalt layer" } },
      { src: "/images/site/roads-base-course.jpg", alt: { ar: "فرش طبقة الأساس قبل الأسفلت", en: "Base course laid before asphalt" } },
      { src: "/images/site/roads-milling.jpg", alt: { ar: "كشط الطبقة القديمة وتحميلها", en: "Milling the old surface into a truck" } },
    ],
  },
  {
    slug: "civil-fit-out",
    path: "/services/civil-fit-out",
    glyph: "frame",
    name: { ar: "الأعمال المدنية والتشطيبات", en: "Civil works & fit-out" },
    intro: {
      ar: "نسلّم المنشأة التجارية جاهزة للتشغيل، من الهيكل حتى الواجهة التي تحمل هوية العلامة.",
      en: "We hand over commercial spaces ready to operate, from the structure to a façade that carries the brand.",
    },
    lead: {
      ar: "ينفّذ قسم الأعمال المدنية والتشطيبات المنشآت التجارية والمطاعم بالكامل، بما فيها الديكور الداخلي والخارجي والواجهات المعمارية، تحت مسؤولية مقاول واحد.",
      en: "Our civil and finishing division delivers commercial facilities and restaurants end to end, including interior and exterior decoration and architectural façades, under one contractor.",
    },
    scope: [
      { ar: "الأعمال المدنية والإنشائية", en: "Civil and structural works" },
      { ar: "التشطيبات المعمارية والديكور الداخلي والخارجي", en: "Architectural finishes, interior and exterior decoration" },
      { ar: "واجهات تعكس هوية العلامة التجارية", en: "Façades that carry the brand’s identity" },
      { ar: "تجهيز المطاعم ومحلات التجزئة", en: "Restaurant and retail fit-out" },
      { ar: "تنسيق الأعمال الكهروميكانيكية واختبارها وتسليمها", en: "MEP coordination, testing and handover" },
      { ar: "الجاهزية للتشغيل", en: "Readiness for operation" },
    ],
    standards: [
      { ar: "اشتراطات البلدية والدفاع المدني", en: "Municipal and Civil Defense requirements" },
      { ar: "دليل هوية العلامة التجارية للعميل", en: "The client’s brand guidelines" },
    ],
    method: [
      { title: { ar: "الأساسات", en: "Foundations" }, body: { ar: "حفر وصبّ القواعد والميدات بعد اعتماد المخططات.", en: "Footings and ground beams cast to approved drawings." } },
      { title: { ar: "الهيكل", en: "Structure" }, body: { ar: "الأعمدة والبلاطات والجدران الحاملة.", en: "Columns, slabs and load-bearing walls." } },
      { title: { ar: "الغلاف", en: "Envelope" }, body: { ar: "الجدران والعزل والواجهات الزجاجية والسقف.", en: "Walls, insulation, glazing and roof." } },
      { title: { ar: "الخدمات", en: "Services" }, body: { ar: "تمديدات الكهرباء والتكييف والسباكة وإطفاء الحريق.", en: "Power, HVAC, plumbing and fire protection runs." } },
      { title: { ar: "التشطيب", en: "Finishes" }, body: { ar: "الديكور والأرضيات وواجهة العلامة، ثم الاستلام.", en: "Interiors, floors and the brand façade, then acceptance." } },
    ],
    testing: [
      { ar: "اختبار الأنظمة الكهروميكانيكية قبل التسليم", en: "MEP systems tested before handover" },
      { ar: "قائمة ملاحظات واستلام موقّعة مع العميل", en: "Snag list and signed acceptance with the client" },
    ],
    projects: ["restaurant-chains", "nawah-center-dammam"],
    hero: "/images/site/hero-fitout.jpg",
    heroAlt: { ar: "صالة مطعم بعد اكتمال أعمال التشطيب", en: "Restaurant dining hall after fit-out" },
    gallery: [
      { src: "/images/site/fitout-sultan-delight.jpg", alt: { ar: "فرع سلطان دي لايت برجر", en: "Sultan Delight Burger branch" } },
      { src: "/images/site/fitout-bunbastic.jpg", alt: { ar: "واجهة مطعم بنباستك ليلًا", en: "Bunbastic restaurant façade at night" } },
      { src: "/images/site/fitout-kabeer-interior.jpg", alt: { ar: "صالة طعام بعد التجهيز", en: "Dining hall after fit-out" } },
      { src: "/images/site/fitout-tndr-facade.jpg", alt: { ar: "واجهة فرع تندر", en: "TNDR branch façade" } },
    ],
  },
  {
    slug: "industrial",
    path: "/services/industrial",
    glyph: "beam",
    name: { ar: "المقاولات الصناعية", en: "Industrial contracting" },
    intro: {
      ar: "نبني المنشآت الصناعية حول طريقة تشغيلها، ليبدأ العميل الإنتاج يوم الاستلام.",
      en: "We build industrial facilities around how they will run, so production can start on handover.",
    },
    lead: {
      ar: "ننشئ ونشطّب المباني الصناعية ومرافق دعم الإنتاج، حيث تحدد المتطلبات الفنية والتشغيلية كل قرار، من مواد الأرضيات حتى مسارات الخدمات.",
      en: "We construct and finish industrial and production-support buildings where technical and operational requirements drive every decision, from floor finishes to service routes.",
    },
    scope: [
      { ar: "المباني الصناعية: الأعمال المدنية والإنشائية والغلاف", en: "Industrial buildings: civil, structural and envelope works" },
      { ar: "مناطق دعم الإنتاج والمرافق والخدمات", en: "Production-support areas, utilities and service zones" },
      { ar: "تشطيبات وأنظمة تلبي متطلبات التشغيل والنظافة", en: "Finishes and systems for operational and hygiene needs" },
      { ar: "الاختبار والتنسيق والتسليم لبدء التشغيل", en: "Testing, coordination and handover for start-up" },
    ],
    standards: [
      { ar: "متطلبات التشغيل والسلامة الغذائية لدى العميل", en: "The client’s operational and food-safety requirements" },
      { ar: "اشتراطات المدن الصناعية والجهات المختصة", en: "Industrial-city and authority requirements" },
    ],
    method: [
      { title: { ar: "القواعد", en: "Bases" }, body: { ar: "البلاطة الأرضية وقواعد المعدات بالمناسيب المطلوبة.", en: "Floor slab and equipment plinths to required levels." } },
      { title: { ar: "الهيكل", en: "Frame" }, body: { ar: "الهيكل الإنشائي بفتحات تخدم مسار الإنتاج.", en: "Structural frame with spans that serve the production flow." } },
      { title: { ar: "الغلاف", en: "Envelope" }, body: { ar: "تغليف الجدران والسقف بعزل يناسب التشغيل.", en: "Wall and roof cladding insulated for operation." } },
      { title: { ar: "التجهيز", en: "Fit-out" }, body: { ar: "تشطيبات صحية ومسارات خدمات وتركيب المعدات.", en: "Hygienic finishes, service routes and equipment installed." } },
      { title: { ar: "التشغيل", en: "Start-up" }, body: { ar: "اختبار المرافق والتسليم لبدء الإنتاج.", en: "Utilities tested and handed over for production." } },
    ],
    testing: [
      { ar: "فحص التشطيبات وفق متطلبات النظافة", en: "Finishes inspected against hygiene requirements" },
      { ar: "اختبار الخدمات والمرافق قبل التشغيل", en: "Utilities and services tested before start-up" },
    ],
    projects: ["sultan-food-facility", "nawah-center-dammam"],
    hero: "/images/site/hero-industrial.jpg",
    heroAlt: { ar: "صالة إنتاج غذائي بتجهيزات من الستانلس قبل التسليم", en: "Food production hall with stainless fittings before handover" },
    gallery: [
      { src: "/images/site/ind-food-kitchen.jpg", alt: { ar: "مطبخ مركزي في منشأة غذائية", en: "Central kitchen in a food facility" } },
      { src: "/images/site/ind-food-line.jpg", alt: { ar: "خط تجهيز في منشأة غذائية", en: "Preparation line in a food facility" } },
      { src: "/images/site/nawah-lab.jpg", alt: { ar: "مساحة عمل في نموذج مركز نواة", en: "Workspace in the Nawah Center mock-up" } },
      { src: "/images/site/nawah-corridor.jpg", alt: { ar: "ممر بواجهات زجاجية وإنارة خطية", en: "Glazed corridor with linear lighting" } },
    ],
  },
];

export const domoDivision = {
  slug: "domo",
  path: "/domo",
  glyph: "joinery" as GlyphKind,
  name: { ar: "دومو للأثاث والأخشاب", en: "Domo Furniture & Wood" } satisfies T,
  intro: {
    ar: "مصنعنا الخاص للأثاث والأعمال الخشبية، من التصميم حتى التركيب.",
    en: "Our own furniture and woodwork factory, from design to installation.",
  } satisfies T,
};

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** All six divisions in profile order, for indexes and navigation. */
export const divisions = [
  ...services.map((s) => ({ slug: s.slug, path: s.path, glyph: s.glyph, name: s.name, intro: s.intro, cover: s.hero })),
  { ...domoDivision, cover: "/images/site/hero-villa-alt.jpg" },
];
