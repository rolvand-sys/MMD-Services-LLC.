import type {
  CmsDensityOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const MMD_GOOGLE_PROFILE_URL = 'https://share.google/2B65cfAa1iepN1RgI';
export const MMD_FACEBOOK_URL = 'https://www.facebook.com/mmdservicesllc/';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: '5.0.0',
  updatedAt: '2026-12-30T15:00:00.000Z',
  theme: {
    primaryColor: '#D1B419',
    primaryDarkColor: '#A88F10',
    accentColor: '#ECD660',
    lightGreenColor: '#92C348',
    darkSurfaceColor: '#121410',
    darkCardColor: '#1E221B',
  },
  business: {
    businessName: 'MMD Services LLC',
    shortName: 'MMD Services',
    brandMonogram: 'MMD',
    ownerName: 'Thomas Dodrill',
    assistantName: 'Anya',
    primaryKeyword: {
      en: 'Mulch. Maintain. Demo.',
      es: 'Desbroce. Mantenimiento. Demolición.',
    },
    cityState: '4306 Chestnut Ave, Sarasota, FL 34234',
    serviceArea:
      'Sarasota, Bradenton, Venice, North Port, Palmetto, Parrish, Lakewood Ranch, Englewood & South / Southwest Florida',
    serviceCities: [
      'Sarasota',
      'Bradenton',
      'Venice',
      'North Port',
      'Lakewood Ranch',
      'Palmetto',
      'Parrish',
      'Englewood',
      'Sarasota County',
      'Manatee County',
      'South Florida',
    ],
    phone: '(941) 248-9690',
    phoneHref: 'tel:+19412489690',
    email: 'mmdservices18@gmail.com',
    operatingHours: {
      en: 'Mon–Fri · 7:00 AM – 5:00 PM',
      es: 'Lun–Vie · 7:00 AM – 5:00 PM',
    },
    googleRating: 5.0,
    googleReviewCount: 24,
    googleRatingLabel: {
      en: '100% Recommended · Facebook & Google',
      es: '100% Recomendado · Facebook y Google',
    },
    logoUrl: '/assets/mmd/logo.png',
    heroImageUrl: '/assets/mmd/08.jpg',
    assistantAvatarUrl: '/assets/mmd/anya-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 950,
    bulkDiscountRate: 0.15,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 de Acre',
        subtitleEn: 'Residential backyard, brush & fence line cleanup',
        subtitleEs: 'Patio residencial, maleza y linderos',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Forestry mulching, palmetto & pepper tree clearing',
        subtitleEs: 'Desbroce forestal, palmas y pepper trees',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full acre selective mulching & underbrushing',
        subtitleEs: 'Acre completo de desbroce selectivo',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Acreage trails, fence rows & pasture opening',
        subtitleEs: 'Senderos, cercas y apertura de terreno',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres (Bulk)',
        labelEs: '5+ Acres (Descuento)',
        subtitleEn: 'Large tracts & estates · 15% volume savings',
        subtitleEs: 'Grandes extensiones · 15% de ahorro',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Underbrushing',
        labelEs: 'Maleza Ligera y Sotobosque',
        descriptionEn: 'Tall grass, small saplings, light palmetto & fence row edge clearing.',
        descriptionEs: 'Pasto alto, brotes, palmas pequeñas y despeje de cercas.',
        fixedRates: {
          '0.25': [950, 1250],
          '0.50': [1200, 1550],
          '1.00': [1600, 2100],
          '2.00': [2850, 3750],
        },
        perAcreRange: [1350, 1800],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Moderate Brush & Pepper Trees',
        labelEs: 'Maleza Media y Pepper Trees',
        descriptionEn: 'Overgrown palmettos, Brazilian pepper trees, vines & selective oak thinning.',
        descriptionEs: 'Palmas densas, pepper trees invasores, enredaderas y robles.',
        fixedRates: {
          '0.25': [1250, 1650],
          '0.50': [1600, 2150],
          '1.00': [2150, 2850],
          '2.00': [3950, 5150],
        },
        perAcreRange: [1850, 2450],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Dense Overgrowth & Heavy Clearing',
        labelEs: 'Vegetación Densa y Pesada',
        descriptionEn: 'Thick unmanaged lots, dense pepper stands, downed storm limbs & root raking.',
        descriptionEs: 'Lotes cerrados, árboles caídos por tormenta y rastrillado de raíces.',
        fixedRates: {
          '0.25': [1650, 2150],
          '0.50': [2100, 2750],
          '1.00': [2800, 3700],
          '2.00': [5250, 6900],
        },
        perAcreRange: [2500, 3350],
      },
    ],
    addons: [
      {
        id: 'pepper-tree-eradication',
        icon: 'disc',
        price: 450,
        labelEn: 'Pepper Tree Eradication',
        labelEs: 'Erradicación de Pepper Tree',
        descriptionEn: 'Targeted mulching and removal of invasive Brazilian pepper stands.',
        descriptionEs: 'Desbroce y eliminación focalizada de pepper trees invasores.',
      },
      {
        id: 'root-raking-cleanup',
        icon: 'shovel',
        price: 550,
        labelEn: 'Root Raking & Debris Clean-Up',
        labelEs: 'Rastrillado de Raíces y Limpieza',
        descriptionEn: 'Clearing surface roots, downed limbs, and leftover brush piles.',
        descriptionEs: 'Retiro de raíces superficiales, ramas caídas y limpieza final.',
      },
      {
        id: 'light-demolition',
        icon: 'wrench',
        price: 850,
        labelEn: 'Light Demolition (Concrete / Shed)',
        labelEs: 'Demolición Ligera (Concreto / Galpón)',
        descriptionEn: 'Breakup & removal of concrete pads, driveways, sidewalks, or small structures.',
        descriptionEs: 'Demolición y retiro de losas, entradas, aceras o estructuras pequeñas.',
      },
      {
        id: 'storm-debris-cleanup',
        icon: 'truck',
        price: 650,
        labelEn: 'Storm Cleanup & Haul-Off',
        labelEs: 'Limpieza por Tormenta y Retiro',
        descriptionEn: 'Post-storm tree limbs, downed vegetation, and debris clean-up.',
        descriptionEs: 'Limpieza y acarreo de ramas y escombros tras tormentas.',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: '"Improving Everyday" · Est. 2018 · Sarasota & South Florida',
        es: '"Mejorando Cada Día" · Desde 2018 · Sarasota y Sur de Florida',
      },
      licensedLabel: {
        en: 'Land Services & Light Demolition · Sarasota, FL',
        es: 'Servicios de Terrenos y Demolición Ligera',
      },
      spanishBadge: {
        en: 'Free Quotes · Est. 2018',
        es: 'Cotizaciones Gratis · Est. 2018',
      },
      subheadline: {
        en: 'Looking for a company strong enough to remove what you don’t want, but delicate enough to leave what you do? Forestry mulching, underbrushing, Brazilian pepper tree eradication, root raking, and light demolition across Sarasota & South Florida.',
        es: '¿Buscas una empresa lo bastante fuerte para retirar lo que no quieres y lo bastante cuidadosa para conservar lo que valoras? Desbroce forestal, control de vegetación, pepper trees, rastrillado de raíces y demolición ligera en Sarasota y el Sur de Florida.',
      },
      ctaEstimate: {
        en: 'Instant Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Cobertura',
      },
      formTitle: {
        en: 'Get Your Free Consultation',
        es: 'Solicita Tu Consulta Gratis',
      },
      formSubtitle: {
        en: 'Quotes are always free. Tell Tommy & the crew about your property for honest, fast pricing.',
        es: 'Las cotizaciones siempre son gratis. Cuéntanos sobre tu terreno para recibir una propuesta clara y rápida.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Transparent Pricing · Always Free Quotes',
        es: 'Estimador Transparente · Cotización Gratis',
      },
      title: {
        en: 'Instant Mulching, Clearing & Demo Estimator',
        es: 'Calcula Tu Proyecto al Instante',
      },
      subtitle: {
        en: 'Enter any acreage size, choose vegetation density, and add optional pepper tree eradication, root raking, storm cleanup, or light demolition. 15% savings apply at 5+ acres.',
        es: 'Ingresa el tamaño de tu terreno, elige la densidad de maleza y agrega erradicación de pepper trees, rastrillado de raíces, limpieza por tormenta o demolición ligera. 15% de ahorro desde 5 acres.',
      },
      bulkDiscountBadge: {
        en: '15% Volume Discount Applied (5+ Acres)',
        es: '15% de Descuento por Volumen Aplicado',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures include equipment mobilization. Final pricing is confirmed free on site based on vegetation density, access width, and demolition scope.',
        es: 'Los montos son estimados preliminares. El costo final se confirma gratis en sitio según densidad de vegetación, accesos y alcance de demolición.',
      },
      lockFormTitle: {
        en: 'Lock Estimate & Book Free Quote',
        es: 'Fija Tu Estimado y Agenda Visita Gratis',
      },
      lockFormSubtitle: {
        en: 'Send your property specs directly to MMD Services LLC.',
        es: 'Envía los detalles de tu propiedad directamente a MMD Services LLC.',
      },
    },
    calendar: {
      kicker: {
        en: 'Live Walk-Through Calendar · Free On-Site Quotes',
        es: 'Agenda en Vivo · Evaluaciones Gratis',
      },
      title: {
        en: 'Schedule Your Free Consultation',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Pick an open weekday window so Thomas Dodrill and the MMD Services crew can walk your property, review what to clear or keep, and give you a clear quote.',
        es: 'Elige un día hábil disponible para que Thomas Dodrill y el equipo de MMD Services recorran tu terreno y te entreguen un presupuesto claro.',
      },
    },
    services: {
      kicker: {
        en: 'Mulch · Maintain · Demo · "Improving Everyday"',
        es: 'Desbroce · Mantenimiento · Demolición',
      },
      title: {
        en: 'Our Land Services & Light Demolition',
        es: 'Nuestros Servicios de Terrenos y Demolición',
      },
      subtitle: {
        en: 'Cost-effective forestry mulching, invasive pepper tree control, fence row clearing, root raking, concrete removal, and storm cleanup backed by heavy CAT HM315C mulching equipment.',
        es: 'Desbroce forestal eficiente, control de pepper trees invasores, despeje de cercas, rastrillado de raíces, demolición de concreto y limpieza tras tormentas con maquinaria CAT HM315C.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Published Project Photos · 12 Verified Shots',
        es: 'Trabajos Reales Publicados · 12 Fotos',
      },
      title: {
        en: 'Before & After Transformations in Florida',
        es: 'Transformaciones Reales en Florida',
      },
      subtitle: {
        en: 'Published photography straight from MMD Services LLC—featuring our CAT HM315C forestry mulcher, live-oak & palmetto underbrushing before-and-afters, action shots, and crew details.',
        es: 'Fotografía real publicada por MMD Services LLC: nuestra desbrozadora forestal CAT HM315C, antes y después en palmas y robles, acción en campo y detalles del servicio.',
      },
    },
    reviews: {
      kicker: {
        en: '100% Recommend · 24 Verified Facebook Reviews',
        es: '100% Recomendado · 24 Reseñas en Facebook',
      },
      title: {
        en: 'What Property Owners Say About Tommy & Crew',
        es: 'Lo Que Dicen Nuestros Clientes',
      },
      subtitle: {
        en: 'Real verified recommendations and feedback from local Sarasota-area homeowners and property owners—zero dates, 100% real voices.',
        es: 'Recomendaciones y opiniones reales de propietarios locales atendidos por MMD Services LLC.',
      },
      leaveReviewNote: {
        en: 'Connect with MMD Services LLC on Google & Facebook',
        es: 'Conecta con MMD Services LLC en Google y Facebook',
      },
    },
    faq: {
      kicker: {
        en: 'Straight Answers · Free Quotes Always',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Frequently Asked Questions',
        es: 'Dudas Comunes Sobre Nuestro Servicio',
      },
      subtitle: {
        en: 'Quick answers about forestry mulching, Brazilian pepper tree removal, light demolition, storm cleanup, and our Sarasota & South Florida coverage.',
        es: 'Respuestas claras sobre desbroce forestal, erradicación de pepper trees, demolición ligera, limpieza por tormentas y cobertura.',
      },
    },
    footer: {
      tagline: {
        en: '"Improving Everyday." Forestry mulching, underbrushing, pepper tree eradication, fence row clearing, root raking, storm cleanup & light demolition across Sarasota and South Florida since 2018.',
        es: '"Mejorando Cada Día." Desbroce forestal, control de vegetación, erradicación de pepper trees, linderos, rastrillado de raíces, limpieza por tormentas y demolición ligera en Sarasota y el Sur de Florida desde 2018.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        'Hi! I’m Anya with MMD Services LLC. Ask me about forestry mulching, pepper tree removal, underbrushing, root raking, or light demolition—or book your free consultation!',
      welcomeEs:
        '¡Hola! Soy Anya de MMD Services LLC. Pregúntame sobre desbroce forestal, pepper trees, limpieza de maleza, rastrillado de raíces o demolición ligera—¡o agenda tu consulta gratis!',
      extraInstructions:
        'MMD Services LLC ("Mulch, Maintain, Demo" — Motto: "Improving Everyday") is owned by Thomas Dodrill (Tommy), established February 2018 in Sarasota, FL (4306 Chestnut Ave, Sarasota, FL 34234). Phone: (941) 248-9690. Email: mmdservices18@gmail.com. Tagline: "Looking for a company strong enough to remove what you don\'t want, but delicate enough to leave what you do? Look no further." Core Services: (1) Forestry Mulching & Underbrushing using our CAT compact track loader equipped with a heavy-duty CAT HM315C forestry mulcher head, (2) Pepper Tree Eradication & Vegetation Control, (3) Fence Rows, Lot Lines & Environmental Maintenance, (4) Root Raking & Debris Clean-Up, (5) Light Demolition (Concrete Pads, Driveways, Sidewalks removed & Small Structure removal), (6) Storm Cleanup & Emergency Clearing. Service Area: Sarasota, Bradenton, Venice, North Port, Palmetto, Parrish, Lakewood Ranch, Englewood, Sarasota County, Manatee County & South Florida. Reviews & Social: 100% recommend across 24 Facebook reviews and 1,452 followers. Quotes and consultations are ALWAYS free. Verified Profiles: Google Business (https://share.google/2B65cfAa1iepN1RgI) and Facebook (https://www.facebook.com/mmdservicesllc/). IMPORTANT: NEVER mention or link to the legacy mmdservicesllc.com website URL.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching & Underbrushing',
      titleEs: 'Desbroce Forestal y Sotobosque',
      summaryEn:
        'Our CAT compact track loader with HM315C carbide mulcher head selectively clears saw palmettos, brush, and saplings while protecting mature live oaks and leaving nutrient-rich ground cover.',
      summaryEs:
        'Nuestra cargadora de orugas CAT con cabezal triturador HM315C despeja palmas, maleza y brotes de forma selectiva, protegiendo los robles maduros y dejando mantillo nutritivo.',
      highlightsEn: [
        'Preserves healthy oaks, pines & trees you want to keep',
        'Single-pass mulching with zero burn piles or soil tear-up',
        'Ideal for backyards, horse pastures, trails & acreage',
      ],
      highlightsEs: [
        'Conserva robles sanos y árboles que deseas mantener',
        'Trituración en una pasada sin quemas ni daño al suelo',
        'Ideal para patios, potreros, senderos y terrenos amplios',
      ],
    },
    {
      id: 'pepper-tree-control',
      number: '02',
      icon: 'shield',
      titleEn: 'Pepper Tree Eradication & Vegetation Control',
      titleEs: 'Erradicación de Pepper Tree y Maleza',
      summaryEn:
        'Pesky Brazilian pepper tree problems? We mulch, clear, and control aggressive invasive species and overgrown vegetation to restore clean, usable Florida land.',
      summaryEs:
        '¿Problemas con pepper trees brasileños invasores? Trituramos, retiramos y controlamos vegetación agresiva para recuperar tu terreno limpio y aprovechable.',
      highlightsEn: [
        'Targeted Brazilian pepper tree removal & mulching',
        'Invasive vine, brush & environmental maintenance',
        'Reclaim blocked sunlight, drainage & yard space',
      ],
      highlightsEs: [
        'Eliminación focalizada de pepper trees invasores',
        'Control de enredaderas y mantenimiento ambiental',
        'Recupera luz solar, drenaje y espacio útil',
      ],
    },
    {
      id: 'fence-lot-lines',
      number: '03',
      icon: 'layers',
      titleEn: 'Fence Rows & Lot Line Clearing',
      titleEs: 'Despeje de Cercas y Linderos',
      summaryEn:
        'Precision clearing along property boundaries, survey lines, driveways, and fence rows so you can inspect, build, or maintain fencing without tangled overgrowth.',
      summaryEs:
        'Limpieza precisa junto a linderos, líneas de mensura, entradas y cercas para inspeccionar, instalar o dar mantenimiento sin maleza acumulada.',
      highlightsEn: [
        'Clean survey corridors & perimeter access lanes',
        'Safe tight-space operation near existing fencing',
        'Front-yard opening, paths & equestrian trails',
      ],
      highlightsEs: [
        'Corredores limpios para topografía y cercas nuevas',
        'Operación segura en espacios junto a cercas existentes',
        'Apertura de patios, caminos y senderos ecuestres',
      ],
    },
    {
      id: 'root-raking-debris',
      number: '04',
      icon: 'shovel',
      titleEn: 'Root Raking & Debris Clean-Up',
      titleEs: 'Rastrillado de Raíces y Limpieza',
      summaryEn:
        'Thorough root raking and debris clean-up to finish cleared lots smoothly—removing stubborn root mats, tangled vines, and brush piles for a clean slate.',
      summaryEs:
        'Rastrillado minucioso de raíces y limpieza de escombros vegetales para dejar el terreno liso, retirando raíces superficiales y montones de maleza.',
      highlightsEn: [
        'Surface root & palmetto clump clearing',
        'Brush pile consolidation & clean final grade',
        'Preps lots for grass, fencing, or landscaping',
      ],
      highlightsEs: [
        'Retiro de raíces superficiales y macollas de palma',
        'Limpieza de pilas de maleza y acabado uniforme',
        'Prepara el lote para césped, cerca o paisajismo',
      ],
    },
    {
      id: 'light-demolition',
      number: '05',
      icon: 'wrench',
      titleEn: 'Light Demolition Services',
      titleEs: 'Demolición Ligera',
      summaryEn:
        'Efficient breakup and removal of unwanted concrete pads, cracked driveways, old sidewalks, and small outdoor structures—cleared cleanly so you can rebuild right away.',
      summaryEs:
        'Demolición y retiro eficiente de losas de concreto, entradas deterioradas, aceras antiguas y pequeñas estructuras para que puedas renovar de inmediato.',
      highlightsEn: [
        'Concrete pads, driveways & sidewalk removal',
        'Small structure & shed demolition',
        'Clean debris removal & site ready for next phase',
      ],
      highlightsEs: [
        'Retiro de losas, entradas vehiculares y aceras',
        'Demolición de cobertizos y estructuras pequeñas',
        'Retiro limpio dejando el sitio listo para obra',
      ],
    },
    {
      id: 'storm-cleanup',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Storm Cleanup & Property Maintenance',
      titleEs: 'Limpieza por Tormentas y Mantenimiento',
      summaryEn:
        'Fast, dependable storm response and ongoing property upkeep—clearing downed trees, hurricane limbs, and heavy debris to restore safe driveways and clean yards.',
      summaryEs:
        'Respuesta rápida ante tormentas y mantenimiento continuo de propiedades: despeje de árboles caídos, ramas y escombros para recuperar accesos seguros.',
      highlightsEn: [
        'Post-storm branch, limb & brush cleanup',
        'Driveway, fence & yard safety restoration',
        'Seasonal & recurring land upkeep options',
      ],
      highlightsEs: [
        'Limpieza de ramas y escombros tras tormentas',
        'Recuperación segura de accesos, cercas y patios',
        'Opciones de mantenimiento estacional continuo',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'mmd-cat-hero',
      url: '/assets/mmd/08.jpg',
      titleEn: 'CAT Track Loader Forestry Mulcher',
      titleEs: 'Desbrozadora Forestal CAT en Campo',
      locationEn: 'Sarasota, FL',
      locationEs: 'Sarasota, FL',
      captionEn:
        'Our dedicated compact track loader and heavy-duty mulching attachment staged under clear Florida skies, ready for selective clearing.',
      captionEs:
        'Nuestra cargadora de orugas CAT con cabezal triturador lista bajo el cielo de Florida para trabajos selectivos.',
    },
    {
      id: 'mmd-palmetto-before-after',
      url: '/assets/mmd/04.jpg',
      titleEn: 'Before & After: Saw Palmetto Clearing',
      titleEs: 'Antes y Después: Limpieza de Palmas',
      locationEn: 'Sarasota Area, FL',
      locationEs: 'Área de Sarasota, FL',
      captionEn:
        'Dense saw palmetto and underbrush completely cleared from beneath mature oaks—leaving every shade tree intact and the yard wide open.',
      captionEs:
        'Palmas enanas y sotobosque denso completamente despejados bajo robles maduros, conservando intactos los árboles de sombra.',
    },
    {
      id: 'mmd-mulching-action',
      url: '/assets/mmd/06.jpg',
      titleEn: 'High-Speed Mulching in Action',
      titleEs: 'Desbroce Forestal en Acción',
      locationEn: 'South Florida',
      locationEs: 'Sur de Florida',
      captionEn:
        'Watch thick Florida brush shred directly into protective organic mulch on contact—fast, clean, and zero burn piles.',
      captionEs:
        'Maleza densa triturada al instante en mantillo orgánico protector: rápido, limpio y sin quemas.',
    },
    {
      id: 'mmd-fern-before-after',
      url: '/assets/mmd/05.jpg',
      titleEn: 'Before & After: Woodland Floor Opening',
      titleEs: 'Antes y Después: Apertura de Terreno',
      locationEn: 'Sarasota County, FL',
      locationEs: 'Condado de Sarasota, FL',
      captionEn:
        'Overgrown ferns, tangled undergrowth, and palmetto clumps transformed into a sunlit, walkable shaded grove in one pass.',
      captionEs:
        'Helechos densos y maleza enredada transformados en un espacio limpio, luminoso y transitable.',
    },
    {
      id: 'mmd-moss-before-after',
      url: '/assets/mmd/11.jpg',
      titleEn: 'Before & After: Oak Hammock & Bamboo Edge',
      titleEs: 'Antes y Después: Borde de Robles y Bambú',
      locationEn: 'Sarasota & Manatee Area',
      locationEs: 'Área de Sarasota y Manatee',
      captionEn:
        'Invasive bamboo and heavy overgrowth pushed back cleanly beneath Spanish-moss live oaks to reclaim usable backyard acreage.',
      captionEs:
        'Bambú invasor y vegetación pesada retirados bajo robles con musgo español para recuperar el patio trasero.',
    },
    {
      id: 'mmd-cat-3quarter',
      url: '/assets/mmd/01.jpg',
      titleEn: 'CAT HM315C Mulcher — Ready to Roll',
      titleEs: 'Cabezal Forestal CAT HM315C',
      locationEn: 'Sarasota, FL',
      locationEs: 'Sarasota, FL',
      captionEn:
        'Three-quarter view of our CAT HM315C forestry mulcher—sized right for residential gates yet powerful enough for dense acreage.',
      captionEs:
        'Vista de nuestra desbrozadora CAT HM315C: compacta para accesos residenciales y potente para terrenos densos.',
    },
    {
      id: 'mmd-drum-closeup',
      url: '/assets/mmd/03.jpg',
      titleEn: 'Carbide Tooth Drum Detail',
      titleEs: 'Detalle del Rotor con Dientes de Carburo',
      locationEn: 'Sarasota, FL',
      locationEs: 'Sarasota, FL',
      captionEn:
        'Close-up of the sharp carbide cutting teeth on our CAT HM315C drum built to chew through Brazilian pepper trees and stubborn brush.',
      captionEs:
        'Acercamiento a los dientes de carburo del tambor CAT HM315C, diseñados para triturar pepper trees y maleza gruesa.',
    },
    {
      id: 'mmd-side-profile-sky',
      url: '/assets/mmd/10.jpg',
      titleEn: 'Field-Proven Mulching Machine',
      titleEs: 'Maquinaria Lista Para Campo',
      locationEn: 'Sarasota, FL',
      locationEs: 'Sarasota, FL',
      captionEn:
        'Side profile of our tracked mulcher built for low ground pressure and steady traction across sandy and damp Florida terrain.',
      captionEs:
        'Perfil lateral de nuestro equipo sobre orugas, ideal para baja compactación en suelos arenosos de Florida.',
    },
    {
      id: 'mmd-side-pasture',
      url: '/assets/mmd/02.jpg',
      titleEn: 'Fence Line & Pasture Staged Setup',
      titleEs: 'Equipo en Linderos y Potreros',
      locationEn: 'South Florida',
      locationEs: 'Sur de Florida',
      captionEn:
        'Staged along an open Florida fence row for lot-line maintenance, brush control, and pasture clearing.',
      captionEs:
        'Preparado junto a un lindero abierto en Florida para limpieza de cercas, maleza y potreros.',
    },
    {
      id: 'mmd-wide-oak-shot',
      url: '/assets/mmd/07.jpg',
      titleEn: 'Sarasota Oak Clearing Rig',
      titleEs: 'Equipo en Propiedad con Robles',
      locationEn: 'Sarasota, FL',
      locationEs: 'Sarasota, FL',
      captionEn:
        'Wide shot of the MMD Services mulching rig framed by cleared Florida live oaks after finishing the property.',
      captionEs:
        'Toma amplia de nuestra unidad enmarcada por robles vivos despejados al finalizar el trabajo.',
    },
    {
      id: 'mmd-business-card',
      url: '/assets/mmd/09.jpg',
      titleEn: 'Thomas Dodrill · Owner Card',
      titleEs: 'Thomas Dodrill · Contacto Directo',
      locationEn: 'Sarasota, FL',
      locationEs: 'Sarasota, FL',
      captionEn:
        'MMD Services — Mulch Maintain Demo. "Improving Everyday." Direct owner contact: Thomas Dodrill · (941) 248-9690 · mmdservices18@gmail.com.',
      captionEs:
        'MMD Services — Mulch Maintain Demo. "Mejorando Cada Día." Contacto directo del propietario: Thomas Dodrill · (941) 248-9690.',
    },
    {
      id: 'mmd-improving-everyday',
      url: '/assets/mmd/12.jpg',
      titleEn: 'MMD Services LLC — "Improving Everyday"',
      titleEs: 'MMD Services LLC — "Mejorando Cada Día"',
      locationEn: 'Sarasota & South FL',
      locationEs: 'Sarasota y Sur de FL',
      captionEn:
        'Official brand showcase title frame from MMD Services LLC’s published field video highlighting land services and light demolition.',
      captionEs:
        'Presentación oficial del video publicado de MMD Services LLC destacando servicios de terrenos y demolición ligera.',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      author: 'Trudy McDonald',
      locationEn: 'Verified Facebook Recommendation',
      locationEs: 'Recomendación Verificada en Facebook',
      serviceEn: 'Forestry Mulching & Clearing',
      serviceEs: 'Desbroce y Limpieza',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Highly recommend Tommy ! He cleared and mulched our property. Did a fantastic job!!',
      textEs:
        '¡Recomiendo muchísimo a Tommy! Limpió y desbrozó toda nuestra propiedad. ¡¡Hizo un trabajo fantástico!!',
    },
    {
      id: 'rev-2',
      author: 'Katie Casey',
      locationEn: 'Verified Facebook Recommendation',
      locationEs: 'Recomendación Verificada en Facebook',
      serviceEn: 'Backyard & Horse Land Clearing',
      serviceEs: 'Limpieza de Patio y Potreros',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'The transformation to my backyard in one day was astonishing. Tommy and his crew do an incredible job. I am going to bring him back to open up more land for our horses.',
      textEs:
        'La transformación de mi patio trasero en un solo día fue asombrosa. Tommy y su equipo hacen un trabajo increíble. Voy a volver a llamarlo para abrir más terreno para nuestros caballos.',
    },
    {
      id: 'rev-3',
      author: 'Jessica Stellish',
      locationEn: 'Verified Facebook Recommendation',
      locationEs: 'Recomendación Verificada en Facebook',
      serviceEn: 'Front Clearing & Trail Creation',
      serviceEs: 'Limpieza Frontal y Senderos',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Tommy at MMD Services was very friendly and professional. Him and his crew did an excellent job clearing out the front portion and making a path on our property. It looks so nice and saved us so much time. We also had some issues externally and he handled it like a pro. Highly recommended!',
      textEs:
        'Tommy en MMD Services fue muy amable y profesional. Él y su equipo hicieron un excelente trabajo despejando el frente y abriendo un camino en nuestra propiedad. Quedó precioso y nos ahorró muchísimo tiempo. Además resolvió inconvenientes externos como un profesional. ¡Altamente recomendado!',
    },
    {
      id: 'rev-4',
      author: 'Melissa Masiello',
      locationEn: 'Verified Facebook Client',
      locationEs: 'Cliente Verificada en Facebook',
      serviceEn: 'Repeat Land Services',
      serviceEs: 'Cliente Frecuente',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn: "Tommy's the man! Have used him several times.",
      textEs: '¡Tommy es el mejor! Lo hemos contratado varias veces.',
    },
    {
      id: 'rev-5',
      author: 'America Jones',
      locationEn: 'Verified Facebook Client',
      locationEs: 'Cliente Verificada en Facebook',
      serviceEn: 'Backyard Clearing',
      serviceEs: 'Limpieza de Patio Trasero',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn: 'Thank you for clearing up our backyard 💚',
      textEs: 'Gracias por despejar nuestro patio trasero 💚',
    },
    {
      id: 'rev-6',
      author: 'William Quevedo',
      locationEn: 'Verified Facebook Client',
      locationEs: 'Cliente Verificado en Facebook',
      serviceEn: 'Property Transformation',
      serviceEs: 'Transformación de Propiedad',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn: 'Total transformation',
      textEs: 'Transformación total',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      questionEn: 'What does "Mulch, Maintain, Demo" mean at MMD Services LLC?',
      questionEs: '¿Qué servicios incluye "Mulch, Maintain, Demo"?',
      answerEn:
        'Mulch covers forestry mulching, underbrushing, Brazilian pepper tree eradication, fence rows, lot lines, and root raking. Maintain covers vegetation control, property upkeep, and storm cleanup. Demo covers light demolition including concrete pads, driveways, sidewalks, and small structures.',
      answerEs:
        'Mulch incluye desbroce forestal, sotobosque, erradicación de pepper trees, linderos y rastrillado de raíces. Maintain cubre control vegetal, mantenimiento y limpieza por tormentas. Demo cubre demolición ligera de losas de concreto, entradas, aceras y pequeñas estructuras.',
    },
    {
      id: 'faq-2',
      questionEn: 'Which areas do you serve?',
      questionEs: '¿Qué zonas atienden?',
      answerEn:
        'Based in Sarasota, FL, we proudly serve Sarasota County, Manatee County, and the surrounding South & Southwest Florida region—including Sarasota, Bradenton, Venice, North Port, Lakewood Ranch, Palmetto, Parrish, and Englewood.',
      answerEs:
        'Con base en Sarasota, FL, atendemos Sarasota County, Manatee County y el Sur y Suroeste de Florida, incluyendo Sarasota, Bradenton, Venice, North Port, Lakewood Ranch, Palmetto, Parrish y Englewood.',
    },
    {
      id: 'faq-3',
      questionEn: 'Are estimates and quotes free?',
      questionEs: '¿Las cotizaciones y consultas son gratuitas?',
      answerEn:
        'Yes—quotes and consultations are always free. Call Thomas Dodrill directly at (941) 248-9690, email mmdservices18@gmail.com, ask Anya in our live chat, or pick an open weekday window on the calendar above.',
      answerEs:
        'Sí, las cotizaciones y consultas siempre son gratis. Llama directo a Thomas Dodrill al (941) 248-9690, escribe a mmdservices18@gmail.com, consulta con Anya en el chat o elige un horario en nuestro calendario.',
    },
    {
      id: 'faq-4',
      questionEn: 'Can you remove Brazilian pepper trees and thick palmettos without hurting my oaks?',
      questionEs: '¿Pueden eliminar pepper trees y palmas sin dañar mis robles?',
      answerEn:
        'Absolutely. Our tagline is "strong enough to remove what you don’t want, delicate enough to leave what you do." Our CAT HM315C forestry mulcher clears invasive pepper trees and saw palmettos right up to mature oak trunks while leaving healthy trees protected.',
      answerEs:
        'Por supuesto. Nuestro equipo CAT HM315C elimina pepper trees invasores y palmas densas muy cerca de los troncos sin dañar tus robles sanos ni alterar el suelo.',
    },
    {
      id: 'faq-5',
      questionEn: 'What types of light demolition do you handle?',
      questionEs: '¿Qué trabajos de demolición ligera realizan?',
      answerEn:
        'We break up and remove concrete pads, old driveways, cracked sidewalks, and small outdoor structures or sheds, leaving the footprint clean and ready for your next project.',
      answerEs:
        'Demolemos y retiramos losas de concreto, entradas deterioradas, aceras antiguas y pequeñas estructuras o cobertizos, dejando el área limpia y lista.',
    },
    {
      id: 'faq-6',
      questionEn: 'Do you handle storm cleanup after heavy weather?',
      questionEs: '¿Realizan limpieza tras tormentas?',
      answerEn:
        'Yes. We assist property owners with post-storm cleanup of downed limbs, fallen brush, and storm debris to reopen driveways, fence rows, and yards quickly and safely.',
      answerEs:
        'Sí. Apoyamos a propietarios con limpieza de ramas caídas, maleza y escombros tras tormentas para despejar accesos, cercas y patios con rapidez y seguridad.',
    },
  ],
};

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    if (!lot.isFivePlus && lot.pricingMode === 'fixed' && density.fixedRates[lot.id]) {
      anchors.push({
        acres: lot.acres,
        range: density.fixedRates[lot.id],
      });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  if (anchors.length === 0) {
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((safeAcres * density.perAcreRange[0]) / 25) * 25
    );
    const max = Math.max(min, Math.round((safeAcres * density.perAcreRange[1]) / 25) * 25);
    return [min, max];
  }

  for (const anchor of anchors) {
    if (Math.abs(safeAcres - anchor.acres) < 0.001) {
      return [anchor.range[0], anchor.range[1]];
    }
  }

  if (safeAcres < anchors[0].acres) {
    const ratio = safeAcres / anchors[0].acres;
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((anchors[0].range[0] * ratio) / 25) * 25
    );
    const max = Math.max(
      min,
      Math.round((anchors[0].range[1] * ratio) / 25) * 25
    );
    return [min, max];
  }

  const lastAnchor = anchors[anchors.length - 1];
  if (safeAcres <= lastAnchor.acres) {
    for (let i = 0; i < anchors.length - 1; i++) {
      const low = anchors[i];
      const high = anchors[i + 1];
      if (safeAcres >= low.acres && safeAcres <= high.acres) {
        const t = (safeAcres - low.acres) / Math.max(0.001, high.acres - low.acres);
        const min = Math.round((low.range[0] + t * (high.range[0] - low.range[0])) / 25) * 25;
        const max = Math.round((low.range[1] + t * (high.range[1] - low.range[1])) / 25) * 25;
        return [Math.max(pricing.minimumMobilizationFee, min), Math.max(min, max)];
      }
    }
  }

  const extraAcres = safeAcres - lastAnchor.acres;
  const minRaw = lastAnchor.range[0] + extraAcres * density.perAcreRange[0];
  const maxRaw = lastAnchor.range[1] + extraAcres * density.perAcreRange[1];
  const minRounded = Math.max(
    pricing.minimumMobilizationFee,
    Math.round(minRaw / 25) * 25
  );
  const maxRounded = Math.max(minRounded, Math.round(maxRaw / 25) * 25);
  return [minRounded, maxRounded];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));
  const density =
    pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0];

  const [baseMin, baseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const hasBulkDiscount = safeAcres >= 5 - 0.001;

  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = addonIds.reduce((sum, id) => {
    const found = pricing.addons.find((item) => item.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: hasBulkDiscount,
    isPerAcreRate: safeAcres >= 5 - 0.001,
    perAcreRange: density.perAcreRange,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const matchedLot = pricing.lotSizes.find((l) => l.id === lotSizeId);
  return calculateCustomAcreageEstimate(
    pricing,
    matchedLot?.acres ?? 1,
    densityId,
    addonIds
  );
}

export function createStarterTemplateCms(): SiteCmsData {
  const base = structuredClone(defaultSiteCms);
  base.updatedAt = new Date().toISOString();
  base.business.businessName = 'Your Land Services Co.';
  base.business.shortName = 'Your Land Co.';
  base.business.brandMonogram = 'YLS';
  base.business.ownerName = 'Owner Name';
  base.business.assistantName = 'Anya';
  base.business.cityState = 'Your City, FL';
  base.business.serviceArea = 'Your County & Surrounding Florida';
  base.business.serviceCities = ['Your City', 'Nearby Town', 'County Area'];
  base.business.phone = '(555) 000-0000';
  base.business.phoneHref = 'tel:+15550000000';
  base.business.email = '';
  base.business.logoUrl = '';
  base.business.heroImageUrl = '';
  base.business.assistantAvatarUrl = '';
  return base;
}
