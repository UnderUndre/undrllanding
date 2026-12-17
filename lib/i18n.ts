export type Language = "ru" | "en" | "uk" | "hy";

export type TranslationKey = keyof typeof translations["ru"];

/**
 * Single-choke-point resolver for LocalizedText primitives (spec 004 FR-010, spec 010 FR-004).
 * Fallback precedence: lang -> en -> ru -> "".
 */
export function pick(
  text?: { ru: string; en: string; uk?: string; hy?: string } | null,
  lang: Language = "ru"
): string {
  if (!text) return "";
  if (lang === "hy") return text.hy || text.en || text.ru || "";
  if (lang === "uk") return text.uk || text.en || text.ru || "";
  if (lang === "en") return text.en || text.ru || "";
  return text.ru || text.en || "";
}

const ru = {
    // Header
    nav_reserve: "Забронировать место",
    nav_pricing: "Тарифы",
    nav_features: "Возможности",
    nav_how: "Как работает",
    nav_manifest: "Манифест",
    breadcrumb_home: "Главная",
    breadcrumb_econ: "Экономика и Манифест",

    // UnderUndre brand nav/footer (spec 003 T-004 — ported from hardcoded branches)
    nav_audit: "SpecKit Discovery",
    nav_stack: "FOSS-Стек",
    nav_comparison: "Сравнение",
    nav_services: "Услуги · Ереван",
    nav_faq: "Вопросы",
    nav_cta_audit: "Discovery за $350",
    footer_uu_tagline:
      "Личный хаб Андрея: продуктовая инженерия (SpecKit Discovery, FOSS-системы без лицензионных поборов) плюс локальные и онлайн-услуги в Ереване.",
    footer_uu_refer:
      "Refer & Save — $50 за клиента",
    footer_uu_prompts:
      "Бесплатные промпты — мини-аудит своими руками",
    footer_uu_products: "Продукты",
    footer_uu_product0: "Продукт 0: SpecKit Discovery ($350 пилот)",
    footer_uu_product_a: "Спринт А: FOSS-Офис ($3.5k)",
    footer_uu_services: "Личные и ереванские услуги (сайты/боты, репетитор, ПК, доставка, минивен)",
    footer_uu_custom: "Кастомная разработка — через бриф",
    footer_uu_escrow: "Оплата и Эскроу",
    footer_uu_escrow_upwork: "Upwork Эскроу (5% комиссия)",
    footer_uu_ip: "100% прав на кастомные доработки",
    footer_uu_nace: "Стандарт EU NACE 62.01",
    footer_privacy: "Политика конфиденциальности",
    footer_terms: "Условия обслуживания",
    footer_manifest: "Инженерный манифест",

    // Hero
    hero_badge_alpha: "Закрытый Альфа-Набор",
    hero_badge_offer: "Первым 50 — $0 / 6 мес",
    // H1 A/B — A: outcome/speed · B: fee/risk
    // Pattern: title_1 + accent (orange) + title_2 — no empty keys
    hero_title_1: "Свой брендированный магазин —",
    hero_title_accent: "живой",
    hero_title_2: "за один деплой",
    hero_subtitle:
      "Medusa 2.0 + ваш бренд + Paddle/крипта. Без налога 0% с прямых продаж. Альфа: 50 мест бесплатно за честный кейс.",
    hero_b_title_1: "0% комиссии с продаж.",
    hero_b_title_accent: "Магазин под ключ",
    hero_b_title_2: "за $0 в альфе",
    hero_b_subtitle:
      "Не платите налог платформе с оборота. Альфа: 50 мест бесплатно 6 месяцев — Paddle, крипта, свой бренд. Один email, без карты.",
    hero_stat_alpha: "занято в альфе",
    hero_stat_cost: "0% GMV fee",
    hero_stat_engine: "Paddle · crypto · SSL",
    hero_btn_manifest: "Манифест 0% комиссии",
    hero_trust_1: "0% комиссии с прямых продаж",
    hero_trust_2: "Без карты на waitlist",
    hero_trust_3: "1-click PaaS · SSL · свой домен",
    counter_label: "Альфа-места",
    counter_remaining: "Осталось {n} из 50",
    counter_full: "Альфа заполнена — waitlist открыт",
    counter_full_short: "Альфа full",
    sticky_cta: "В waitlist — 1 email",
    sticky_sub: "Альфа $0 · живой счётчик",
    story_tag: "Как это выглядит для клиента",
    story_title: "От заявки до витрины — три кадра",
    story_sub: "Тот же wow, который вы сможете продать своим клиентам на своём лендинге.",
    story_1_title: "1 · Заявка",
    story_1_desc: "Email → бронь места. Без карты, без 12 полей.",
    story_2_title: "2 · Деплой",
    story_2_desc: "Medusa + Postgres + Redis + TLS. Манифест уходит в undevops.",
    story_3_title: "3 · Витрина",
    story_3_desc: "Свой бренд, каталог, checkout. Вы — владелец данных.",

    // Guarantee vs Engineering Benchmark Note
    stats_guarantee_note: "🔒 Экономические условия (0% комиссии, $0 Альфа) зафиксированы на 100%. Технические метрики скоростей — целевые инженерные ориентиры, тестируемые в Альфе.",

    // Economics Page Translations
    econ_tag: "Манифест честной коммерции",
    econ_title: "Полный разбор экономики Undrlla",
    econ_sub: "Мы верим, что платформа не должна брать налог с прибыли вашего бизнеса. Читайте, как устроены наши 0% комиссии, закрытая Альфа на 50 мест, кэшбэк кастомизации, доменная политика и трансляция товаров в единый Хаб по API.",

    econ_guarantee_title: "🔒 Гарантии Экономики vs Инженерные Ориентиры",
    econ_guarantee_desc: "Все финансовые правила (0.0% комиссии с прямых продаж, 6 месяцев $0 для первых 50 создателей, 100% кэшбэк кастомизации и 20% RevShare) зафиксированы на 100% и НЕ подлежат ухудшению. Технические и инфраструктурные метрики (скорость автодеплоя, пиковая нагрузка) — это наши текущие целевые инженерные ориентиры, которые будут нагружаться и уточняться во время Альфа-тестирования.",

    econ_b1_tag: "01 • Закрытый Альфа-Набор (0 / 50 мест)",
    econ_b1_title: "6 Месяцев БЕСПЛАТНО для первых 50 создателей",
    econ_b1_desc: "Мы только выходим на рынок и формируем первую закрытую альфа-группу из 50 маркетплейсов. Первые 50 участников получают полностью развернутый сервер Medusa 2.0, SSL-домен и приём карт (Paddle/Stripe) и крипты (SHKeeper) 100% бесплатно на 6 месяцев.",
    econ_b1_cond: "Единственное условие: развернутый честный отзыв и кейс использования по истечении 30 дней.",

    econ_b2_tag: "02 • Zero GMV Tax",
    econ_b2_title: "0.0% комиссии с вашего оборота. Вся прибыль — вам.",
    econ_b2_desc1: "Традиционные сервисы (Shopify, Sharetribe) взимают от 0.5% до 2.9% с каждой вашей продажи. Если ваш маркетплейс делает $100,000 в месяц, вы отдаете им до $2,900 просто за факт транзакции!",
    econ_b2_desc2: "В Undrlla комиссия платформы за прямые транзакции равна 0.0%. Вы платите фиксированные $29/мес только за реальный PaaS-хостинг (`undevops`), базы данных Postgres и обновляемый сервер.",

    econ_b3_tag: "03 • FDE Rebate Model (Кастомизация под ключ)",
    econ_b3_title: "Почему за кастомный дизайн берётся плата и как работает 100% кэшбэк",
    econ_b3_desc1: "Каждому серьезному бизнесу нужен уникальный брендинг, подбор цветов, шрифтов и кастомная верстка Next.js 15 лендинга, а не стандартный штампованный шаблон. Для этого с вами проводится персональный диалог в Telegram. Разовая плата за доработку под ключ составляет $150 (из расчёта $25/час).",
    econ_b3_desc2: "Но самое главное: 100% уплаченных $150 возвращаются вам обратно! Каждые $25 списываются в виде скидки на вашу ежемесячную подписку в течение 6 месяцев. В итоге индивидуальная разработка и брендинг становятся по факту БЕСПЛАТНЫМИ.",

    econ_b4_tag: "05 • Undrlla Central Hub & API Traffic Stream",
    econ_b4_title: "Трансляция каталога на главный портал Undrlla по API (list_on_hub)",
    econ_b4_desc1: "Вы получаете не просто изолированный автономный сайт `myshop.com`. По умолчанию включены опции `list_on_hub` и `share_catalog_to_hub`.",
    econ_b4_desc2: "Ваши товары и услуги автоматически индексируются и выставляются в едином поиске и каталоге на главном портале Undrlla Flagship Hub с авто-пересчетом валют. Прямые переходы на ваш сайт = 0% комиссии; покупки внутри единого эскроу Хаба = 3.5% комиссии.",

    econ_b5_tag: "06 • Affiliate & RevShare",
    econ_b5_title: "2-в-1 Рефералка: Скидки для клиентов или USDT для аффилиатов",
    econ_btn_claim: "🚀 Забронировать 1 из 50 бесплатных мест",

    // Waitlist Form
    waitlist_tag: "Wave-1 · ранний доступ",
    waitlist_title: "Один email — место в альфе",
    waitlist_sub: "Дальше сами решите, давать ли Telegram. Спама не будет.",
    waitlist_email_label: "Рабочий email",
    waitlist_email_placeholder: "ceo@mycompany.com",
    waitlist_tg_label: "Telegram",
    waitlist_tg_placeholder: "@username",
    waitlist_tg_hint: "Нужен для 1-on-1 онбординга бренда — можно добавить после.",
    waitlist_socials_label: "Ещё контакты",
    waitlist_socials_optional: "(необязательно)",
    waitlist_more_contacts: "Добавить Telegram / соцсети",
    waitlist_hide_contacts: "Скрыть доп. поля",
    waitlist_submit: "Забронировать место",
    waitlist_submitting: "Бронируем…",
    waitlist_success_title: "Вы в списке",
    waitlist_success_pos: "Номер в очереди:",
    waitlist_success_contact: "Напишем, когда откроется слот. Можно сразу кинуть @ в Telegram — ответим быстрее.",
    waitlist_no_spam: "Без спама",
    waitlist_no_card: "Без карты",
    waitlist_auto_domain: "Домен + SSL",
    waitlist_proof_gmv: "0% GMV",
    waitlist_proof_alpha: "Alpha 50 free",
    waitlist_proof_paddle: "Paddle · crypto",

    // Hub Stream Feature
    hub_title: "Единый Хаб Undrlla & Органический трафик по API",
    hub_desc:
      "Вы получаете не только свой автономный сайт `myshop.com` с 0% комиссии. Ваши товары по умолчанию транслируются в центральный каталог Undrlla (list_on_hub) с авто-пересчетом валют, принося вам бесплатный целевой трафик!",

    // Demo Component
    demo_tag: "⚡ Интерактивный конструктор",
    demo_title: "Создайте ваш уникальный маркетплейс за 10 секунд",
    demo_engine: "Движок: Medusa 2.0 + SHKeeper + Undevops PaaS",
    demo_name_label: "Название маркетплейса",
    demo_domain_label: "Доменное имя",
    demo_theme_label: "Цветовая тема брендинга",
    demo_btn_deploy: "⚡ Симулировать 1-Click Деплой",
    demo_btn_deploying: "Разворачиваем контейнеры Medusa + SHKeeper + TLS...",
    demo_preview_live: "Live Preview",
    demo_banner_tag: "Официальный магазин",
    demo_banner_title: "Эксклюзивные товары",
    demo_banner_desc: "Автономный каталог на Medusa 2.0 с доставкой и приёмом Paddle/Stripe + SHKeeper (крипта).",
    demo_prod_a: "Флагманский Товар A",
    demo_prod_b: "Премиум Подписка",
    demo_add_cart: "+ В корзину",
    demo_deploy_success: "🚀 Контейнер Medusa + Postgres + SHKeeper успешно развернут на PaaS Undevops!",

    // Features & Showcase
    features_tag: "Всё под капотом вашего маркетплейса",
    features_title: "Платформа, построенная для автономных продаж",
    features_sub: "Исследуйте ключевые узлы архитектуры Undrlla в интерактивном режиме.",
    tab_storefront: "Фронтенд нового поколения",
    tab_medusa: "E-Commerce Движок",
    tab_payments: "Мультивалютные платежи",
    tab_telegram: "Telegram Mini App",

    // Stats
    stats_tag: "Архитектурное преимущество",
    stats_title: "Построено для свободы вашего бизнеса",
    stat_1_val: "0.0%",
    stat_1_lbl: "Комиссия с прямых продаж",
    stat_1_desc: "Никаких налогов на ваш GMV оборот при покупке на вашем сайте. Вся прибыль остается у вас.",
    stat_2_val: "100%",
    stat_2_lbl: "Владение данными",
    stat_2_desc: "Полный доступ к Postgres базе данных, клиентам и коду без залока.",
    stat_3_val: "< 10 сек",
    stat_3_lbl: "Автодеплой маркетплейса",
    stat_3_desc: "Целевой ориентир: контейнеры Medusa 2.0, Redis и SSL подготавливаются автоматически.",
    stat_4_val: "4+",
    stat_4_lbl: "Платежные рельсы",
    stat_4_desc: "Прямой прием карт через Paddle MoR / Stripe и крипты через SHKeeper.",

    // Pricing & RevShare
    pricing_tag: "Прозрачная экономика без комиссий с продаж",
    pricing_title: "Простые тарифы. 0% комиссии с вашего оборота.",
    pricing_sub: "В отличие от других платформ, мы не берём налог с ваших прямых продаж. Вы платите только за реальный PaaS-хостинг.",
    pricing_manifest_link: "📘 Читать подробный манифест экономики и 0% комиссии",
    card_alpha_badge: "Бесплатно",
    card_alpha_tag: "Альфа-Когорта",
    card_alpha_title: "Первые 50 мест",
    card_alpha_desc: "Для первых создателей за развернутый отзыв и кейс.",
    card_alpha_price: "$0",
    card_alpha_period: " / мес на 6 месяцев",
    card_alpha_btn: "🔥 Занять 1 из 50 мест",

    card_starter_tag: "Публичный запуск",
    card_starter_title: "Starter Lite",
    card_starter_desc: "Идеально для запуска своего первого магазина.",
    card_starter_price: "$29",
    card_starter_period: " / мес",
    card_starter_btn: "Вступить в Waitlist",

    card_rebate_tag: "Rebate Оффер",
    card_rebate_title: "Кастомизация под ключ",
    card_rebate_desc: "Живой 1-on-1 диалог в Telegram с дизайнером. 100% кешбэк на подписку.",
    card_rebate_price: "$150",
    card_rebate_period: " разово (100% кэшбэк)",
    card_rebate_btn: "Заказать кастомизацию",

    // CTA Bottom
    cta_tag: "Первая волна запускных мест ограничена",
    cta_title: "Готовы открыть свой автономный маркетплейс?",
    cta_sub: "Присоединяйтесь к вейтлисту создателей. Первые 100 участников получают бесплатный персональный домен и нулевую комиссию платформы.",
    cta_btn: "🚀 Вступить в Waitlist прямо сейчас",

    // Footer
    footer_desc: "Платформа создания автономных маркетплейсов с уникальным брендингом и 0% комиссией на базе Medusa 2.0.",
    footer_rights: "Все права защищены.",
  };

const en = {
    // Header
    nav_reserve: "Reserve Spot",
    nav_pricing: "Pricing",
    nav_features: "Features",
    nav_how: "How it works",
    nav_manifest: "Manifest",
    breadcrumb_home: "Home",
    breadcrumb_econ: "Economics & Manifest",

    // UnderUndre brand nav/footer (spec 003 T-004 — ported from hardcoded branches)
    nav_audit: "SpecKit Discovery",
    nav_stack: "FOSS Stack",
    nav_comparison: "Comparison",
    nav_services: "Services · Yerevan",
    nav_faq: "FAQ",
    nav_cta_audit: "Discovery for $350",
    footer_uu_tagline:
      "Andrei's Personal Hub: productized engineering (SpecKit Discovery, zero-seat-fee FOSS systems) plus personal online and Yerevan local services.",
    footer_uu_refer:
      "Refer & Save — $50 per client",
    footer_uu_prompts:
      "Free prompts — run a mini-audit yourself",
    footer_uu_products: "Product Ladder",
    footer_uu_product0: "Product 0: SpecKit Discovery ($350 pilot)",
    footer_uu_product_a: "Sprint A: FOSS Office ($3.5k)",
    footer_uu_services: "Personal & Yerevan Services (Web/Bots, Tutoring, PC, Courier, Minivan)",
    footer_uu_custom: "Custom Dev — via brief",
    footer_uu_escrow: "Payments & Escrow",
    footer_uu_escrow_upwork: "Upwork Escrow (5% fee)",
    footer_uu_ip: "100% IP on Custom Work",
    footer_uu_nace: "EU NACE 62.01 Standard",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Service",
    footer_manifest: "Engineering Manifesto",

    // Hero
    hero_badge_alpha: "Closed Alpha Cohort",
    hero_badge_offer: "First 50 — $0 / 6 mo",
    // H1 A/B — A: outcome/speed · B: fee/risk
    // Pattern: title_1 + accent (orange) + title_2 — no empty keys
    hero_title_1: "Your branded store —",
    hero_title_accent: "live",
    hero_title_2: "in one deploy",
    hero_subtitle:
      "Medusa 2.0 + your brand + Paddle/crypto. 0% tax on direct sales. Alpha: 50 free seats for a real case study.",
    hero_b_title_1: "0% platform tax on sales.",
    hero_b_title_accent: "Turnkey store",
    hero_b_title_2: "at $0 in alpha",
    hero_b_subtitle:
      "No GMV cut on direct sales. Alpha: 50 seats free for 6 months — Paddle, crypto, your brand. One email, no card.",
    hero_stat_alpha: "claimed in alpha",
    hero_stat_cost: "0% GMV fee",
    hero_stat_engine: "Paddle · crypto · SSL",
    hero_btn_manifest: "0% fee manifesto",
    hero_trust_1: "0% fee on direct sales",
    hero_trust_2: "No card for waitlist",
    hero_trust_3: "1-click PaaS · SSL · own domain",
    counter_label: "Alpha seats",
    counter_remaining: "{n} of 50 left",
    counter_full: "Alpha full — waitlist still open",
    counter_full_short: "Alpha full",
    sticky_cta: "Join waitlist — 1 email",
    sticky_sub: "Alpha $0 · live counter",
    story_tag: "What your customers will feel",
    story_title: "From claim to storefront — three frames",
    story_sub: "The same wow you can sell on your own landing later.",
    story_1_title: "1 · Claim",
    story_1_desc: "Email → seat reserved. No card, no 12-field form.",
    story_2_title: "2 · Deploy",
    story_2_desc: "Medusa + Postgres + Redis + TLS. Manifest hits undevops.",
    story_3_title: "3 · Storefront",
    story_3_desc: "Your brand, catalog, checkout. You own the data.",

    // Guarantee vs Engineering Benchmark Note
    stats_guarantee_note: "🔒 Economic rules (0% fee, $0 Alpha) are 100% locked. Technical speed metrics are target benchmarks tested in Alpha.",

    // Economics Page Translations
    econ_tag: "Manifest of Honest Commerce",
    econ_title: "Full Breakdown of Undrlla Economics",
    econ_sub: "We believe a platform should not tax your business revenue. Learn how our 0% transaction fee, 50-spot Alpha cohort, setup cashback, domain options, and API catalog hub streaming work.",

    econ_guarantee_title: "🔒 Economic Guarantee vs Engineering Benchmarks",
    econ_guarantee_desc: "All financial rules (0.0% direct sales fee, 6 months $0 for initial 50 creators, 100% setup cashback, and 20% RevShare) are 100% locked permanently. Technical infrastructure metrics (auto-deploy speed, peak load) are current target engineering goals that will be benchmarked and refined during Alpha testing.",

    econ_b1_tag: "01 • Closed Alpha Cohort (0 / 50 spots)",
    econ_b1_title: "6 Months FREE for the First 50 Creators",
    econ_b1_desc: "We are entering the market and inviting our first closed alpha cohort of 50 marketplaces. The first 50 creators receive a fully provisioned Medusa 2.0 server, SSL domain, card payments (Paddle/Stripe), and crypto (SHKeeper) 100% free for 6 months.",
    econ_b1_cond: "Sole condition: a detailed honest review and case study after 30 days of operation.",

    econ_b2_tag: "02 • Zero GMV Tax",
    econ_b2_title: "0.0% Transaction Fee. Keep 100% of your profits.",
    econ_b2_desc1: "Legacy platforms (Shopify, Sharetribe) tax 0.5% to 2.9% on every sale. If your store does $100,000/mo, you pay them up to $2,900 just for transaction processing!",
    econ_b2_desc2: "At Undrlla, platform fees for direct sales equal 0.0%. You pay a flat $29/mo strictly for real PaaS hosting (`undevops`), Postgres databases, and updated server nodes.",

    econ_b3_tag: "03 • FDE Rebate Model (Turnkey Customization)",
    econ_b3_title: "Why Turnkey Customization has a Setup Fee & How 100% Cashback Works",
    econ_b3_desc1: "Every serious business requires custom branding, tailored color schemes, fonts, and custom Next.js 15 landing layouts rather than a generic template. For this, our engineers & designers conduct 1-on-1 human onboarding with you in Telegram. The one-time setup fee is $150 ($25/hr rate).",
    econ_b3_desc2: "Crucially: 100% of the $150 setup fee is credited back to you! $25/mo is automatically deducted as subscription discounts for 6 months. In the end, custom onboarding & design is effectively FREE.",

    econ_b4_tag: "05 • Undrlla Central Hub & API Traffic Stream",
    econ_b4_title: "Catalog Streaming to Undrlla Flagship Hub via API (list_on_hub)",
    econ_b4_desc1: "You don't just get a standalone website `myshop.com`. By default, `list_on_hub` and `share_catalog_to_hub` flags are enabled.",
    econ_b4_desc2: "Your products and services are automatically indexed and displayed in central search on Undrlla Flagship Hub with auto-currency conversion. Direct site links = 0% fee; flagship in-hub escrow purchases = 3.5% fee.",

    econ_b5_tag: "06 • Affiliate & RevShare",
    econ_b5_title: "2-in-1 Affiliate: Discounts for Merchants or USDT for Promoters",
    econ_btn_claim: "🚀 Reserve 1 of 50 Free Alpha Spots",

    // Waitlist Form
    waitlist_tag: "Wave-1 · early access",
    waitlist_title: "One email — alpha seat",
    waitlist_sub: "Add Telegram later if you want. No spam.",
    waitlist_email_label: "Work email",
    waitlist_email_placeholder: "ceo@mycompany.com",
    waitlist_tg_label: "Telegram",
    waitlist_tg_placeholder: "@username",
    waitlist_tg_hint: "Best for 1-on-1 brand onboarding — optional now.",
    waitlist_socials_label: "More contacts",
    waitlist_socials_optional: "(optional)",
    waitlist_more_contacts: "Add Telegram / socials",
    waitlist_hide_contacts: "Hide extra fields",
    waitlist_submit: "Reserve my seat",
    waitlist_submitting: "Reserving…",
    waitlist_success_title: "You're on the list",
    waitlist_success_pos: "Queue position:",
    waitlist_success_contact: "We'll ping when a slot opens. Drop a Telegram @ if you want faster setup.",
    waitlist_no_spam: "No spam",
    waitlist_no_card: "No card",
    waitlist_auto_domain: "Domain + SSL",
    waitlist_proof_gmv: "0% GMV",
    waitlist_proof_alpha: "Alpha 50 free",
    waitlist_proof_paddle: "Paddle · crypto",

    // Hub Stream Feature
    hub_title: "Undrlla Central Hub & API Traffic Stream",
    hub_desc:
      "You don't just get your standalone website `myshop.com` with 0% fee. Your products stream by default into the central Undrlla directory (list_on_hub) with auto-currency conversion, bringing free organic buyers!",

    // Demo Component
    demo_tag: "⚡ Interactive Builder",
    demo_title: "Create your unique marketplace in 10 seconds",
    demo_engine: "Engine: Medusa 2.0 + SHKeeper + Undevops PaaS",
    demo_name_label: "Marketplace Name",
    demo_domain_label: "Domain Name",
    demo_theme_label: "Branding Color Theme",
    demo_btn_deploy: "⚡ Simulate 1-Click Deploy",
    demo_btn_deploying: "Provisioning Medusa + SHKeeper + TLS containers...",
    demo_preview_live: "Live Preview",
    demo_banner_tag: "Official Store",
    demo_banner_title: "Exclusive Products",
    demo_banner_desc: "Autonomous catalog on Medusa 2.0 with delivery & Paddle/Stripe + SHKeeper (crypto).",
    demo_prod_a: "Flagship Product A",
    demo_prod_b: "Premium Subscription",
    demo_add_cart: "+ Add to Cart",
    demo_deploy_success: "🚀 Medusa + Postgres + SHKeeper container deployed on Undevops PaaS!",

    // Features & Showcase
    features_tag: "Under the hood of your marketplace",
    features_title: "A platform built for autonomous sales",
    features_sub: "Explore core nodes of Undrlla architecture interactively.",
    tab_storefront: "Next-Gen Storefront",
    tab_medusa: "E-Commerce Core",
    tab_payments: "Multi-Currency Payments",
    tab_telegram: "Telegram Mini App",

    // Stats
    stats_tag: "Architectural Advantage",
    stats_title: "Built for your business freedom",
    stat_1_val: "0.0%",
    stat_1_lbl: "Direct Transaction Fee",
    stat_1_desc: "Zero taxes on your GMV revenue when customers buy on your site. Keep 100% of profits.",
    stat_2_val: "100%",
    stat_2_lbl: "Data Ownership",
    stat_2_desc: "Full access to Postgres DB, customer data, and code without lock-in.",
    stat_3_val: "1-Click",
    stat_3_lbl: "PaaS Auto-Deploy",
    stat_3_desc: "Target benchmark: Medusa 2.0 containers, Redis cache, and SSL certs provisioned automatically.",
    stat_4_val: "4+",
    stat_4_lbl: "Payment Rails",
    stat_4_desc: "Direct card processing via Paddle MoR / Stripe & crypto via SHKeeper.",

    // Pricing & RevShare
    pricing_tag: "Transparent Economics with Zero Platform Tax",
    pricing_title: "Simple pricing. 0% transaction fee.",
    pricing_sub: "Unlike other platforms, we don't tax your revenue. Pay only for real PaaS hosting.",
    pricing_manifest_link: "📘 Read full manifest of economics and 0% transaction fee",
    card_alpha_badge: "Free",
    card_alpha_tag: "Alpha Cohort",
    card_alpha_title: "First 50 Spots",
    card_alpha_desc: "For initial creators in exchange for a detailed review & case study.",
    card_alpha_price: "$0",
    card_alpha_period: " / mo for 6 months",
    card_alpha_btn: "🔥 Claim 1 of 50 Spots",

    card_starter_tag: "Public Launch",
    card_starter_title: "Starter Lite",
    card_starter_desc: "Ideal for launching your first online store.",
    card_starter_price: "$29",
    card_starter_period: " / mo",
    card_starter_btn: "Join Waitlist",

    card_rebate_tag: "Rebate Offer",
    card_rebate_title: "Turnkey Customization",
    card_rebate_desc: "Human 1-on-1 Telegram dialogue with a designer. 100% subscription cashback.",
    card_rebate_price: "$150",
    card_rebate_period: " one-time (100% cashback)",
    card_rebate_btn: "Order Customization",

    // CTA Bottom
    cta_tag: "First wave launch spots are limited",
    cta_title: "Ready to launch your autonomous marketplace?",
    cta_sub: "Join the creator waitlist. First 100 members get a free custom domain and zero platform tax.",
    cta_btn: "🚀 Join Waitlist Right Now",

    // Footer
    footer_desc: "Platform for creating autonomous marketplaces with custom branding and 0% transaction fee on Medusa 2.0.",
    footer_rights: "All rights reserved.",
  };

const uk = {
  // Inherit full English dictionary as baseline
  ...en,

  // Header
    nav_reserve: "Забронювати місце",
    nav_pricing: "Тарифи",
    nav_features: "Можливості",
    nav_how: "Як працює",
    nav_manifest: "Маніфест",
    breadcrumb_home: "Головна",
    breadcrumb_econ: "Економіка та Маніфест",

    // UnderUndre brand nav/footer fallback
    nav_audit: "SpecKit Discovery",
    nav_stack: "FOSS-Стек",
    nav_comparison: "Порівняння",
    nav_services: "Послуги · Єреван",
    nav_faq: "Питання",
    nav_cta_audit: "Discovery за $350",
    footer_uu_tagline:
      "Інженерне продуктове бюро — SpecKit Discovery, специфікації OpenAPI та приватні FOSS-системи з нульовими ліцензійними поборами.",
    footer_uu_refer:
      "Refer & Save — $50 per client",
    footer_uu_prompts:
      "Free prompts — run a mini-audit yourself",
    footer_uu_products: "Продукти",
    footer_uu_product0: "Продукт 0: SpecKit Discovery ($350 пілот)",
    footer_uu_product_a: "Спринт А: FOSS-Офіс ($3.5k)",
    footer_uu_services: "Особисті та єреванські послуги",
    footer_uu_custom: "Кастомна розробка — через бриф",
    footer_uu_escrow: "Оплата та Ескроу",
    footer_uu_escrow_upwork: "Upwork Ескроу (5% комісія)",
    footer_uu_ip: "100% прав на кастомні доробки",
    footer_uu_nace: "Стандарт EU NACE 62.01",
    footer_privacy: "Політика конфіденційності",
    footer_terms: "Умови обслуговування",
    footer_manifest: "Інженерний маніфест",

    // Common Fallbacks (inheriting English copy)
    hero_badge_alpha: "Closed Alpha Cohort",
    hero_badge_offer: "First 50 — $0 / 6 mo",
    hero_title_1: "Your branded store —",
    hero_title_accent: "live",
    hero_title_2: "in one deploy",
    hero_subtitle:
      "Medusa 2.0 + your brand + Paddle/crypto. 0% tax on direct sales.",
    hero_b_title_1: "0% platform tax on sales.",
    hero_b_title_accent: "Turnkey store",
    hero_b_title_2: "at $0 in alpha",
    hero_b_subtitle:
      "No GMV cut on direct sales. Alpha: 50 seats free for 6 months — Paddle, crypto, your brand.",
    hero_stat_alpha: "claimed in alpha",
    hero_stat_cost: "0% GMV fee",
    hero_stat_engine: "Paddle · crypto · SSL",
    hero_btn_manifest: "0% fee manifesto",
    hero_trust_1: "0% fee on direct sales",
    hero_trust_2: "No card for waitlist",
    hero_trust_3: "1-click PaaS · SSL · own domain",
    counter_label: "Alpha seats",
    counter_remaining: "{n} of 50 left",
    counter_full: "Alpha full — waitlist still open",
    counter_full_short: "Alpha full",
    sticky_cta: "Join waitlist — 1 email",
    sticky_sub: "Alpha $0 · live counter",
    story_tag: "What your customers will feel",
    story_title: "From claim to storefront — three frames",
    story_sub: "The same wow you can sell on your own landing later.",
    story_1_title: "1 · Claim",
    story_1_desc: "Email → seat reserved. No card, no 12-field form.",
    story_2_title: "2 · Deploy",
    story_2_desc: "Medusa + Postgres + Redis + TLS. Manifest hits undevops.",
    story_3_title: "3 · Storefront",
    story_3_desc: "Your brand, catalog, checkout. You own the data.",
    stats_guarantee_note: "🔒 Economic rules are locked. Target benchmarks tested in Alpha.",
    econ_tag: "Manifest of Honest Commerce",
    econ_title: "Full Breakdown of Undrlla Economics",
    econ_sub: "Platform should not tax your business revenue.",
    econ_guarantee_title: "🔒 Economic Guarantee vs Engineering Benchmarks",
    card_alpha_btn: "🔥 Claim 1 of 50 Spots",
    card_starter_tag: "Public Launch",
    card_starter_title: "Starter Lite",
    card_starter_desc: "Ideal for launching your first online store.",
    card_starter_price: "$29",
    card_starter_period: " / mo",
    card_starter_btn: "Join Waitlist",
    card_rebate_tag: "Rebate Offer",
    card_rebate_title: "Turnkey Customization",
    card_rebate_desc: "Human 1-on-1 Telegram dialogue with a designer. 100% subscription cashback.",
    card_rebate_price: "$150",
    card_rebate_period: " one-time (100% cashback)",
    card_rebate_btn: "Order Customization",
    cta_tag: "First wave launch spots are limited",
    cta_title: "Ready to launch your autonomous marketplace?",
    cta_sub: "Join the creator waitlist.",
    cta_btn: "🚀 Join Waitlist Right Now",
    footer_desc: "Platform for creating autonomous marketplaces with custom branding and 0% transaction fee on Medusa 2.0.",
    footer_rights: "Всі права захищені.",
  };

const hy = {
  // Inherit full English dictionary as baseline for B2B engineering fallbacks
  ...en,

  // Header & Navigation (Armenian UI chrome for underundre Personal Hub)
  nav_reserve: "Ամրագրել տեղ",
  nav_pricing: "Սակագներ",
  nav_features: "Հնարավորություններ",
  nav_how: "Ինչպես է աշխատում",
  nav_manifest: "Մանիֆեստ",
  breadcrumb_home: "Գլխավոր",
  breadcrumb_econ: "Տնտեսագիտություն և Մանիֆեստ",

  // UnderUndre brand nav/footer in Armenian
  nav_audit: "SpecKit Discovery",
  nav_stack: "FOSS ստեկ",
  nav_comparison: "Համեմատություն",
  nav_services: "Ծառայություններ · Երևան",
  nav_faq: "Հարցեր",
  nav_cta_audit: "Discovery $350-ով",
  footer_uu_tagline:
    "Անդրեյի անձնական հաբը․ ինժեներական համակարգեր (SpecKit Discovery, բաց կոդով FOSS լուծումներ) և անձնական ու երևանյան ծառայություններ։",
  footer_uu_refer: "Խորհուրդ տվեք և ստացեք $50",
  footer_uu_prompts: "Անվճար հրահանգներ (Prompt Pack)",
  footer_uu_products: "Ծառայություններ",
  footer_uu_product0: "SpecKit Discovery ($350 պիլոտ)",
  footer_uu_product_a: "Սպրինտ A․ FOSS գրասենյակ ($3.5k)",
  footer_uu_services: "Անձնական և երևանյան ծառայություններ (կայքեր, դասեր, ԱՀ, առաքում, մինիվեն)",
  footer_uu_custom: "Անհատական մշակում — հայտով",
  footer_uu_escrow: "Վճարում և երաշխիք",
  footer_uu_escrow_upwork: "Upwork Escrow (5% միջնորդավճար)",
  footer_uu_ip: "100% մտավոր սեփականություն հատուկ կոդի համար",
  footer_uu_nace: "EU NACE 62.01 ստանդարտ",
  footer_privacy: "Գաղտնիության քաղաքականություն",
  footer_terms: "Օգտագործման պայմաններ",
  footer_manifest: "Ինժեներական մանիֆեստ",
  footer_rights: "Բոլոր իրավունքները պաշտպանված են։",
};

export const translations = {
  ru,
  en,
  uk,
  hy,
};
