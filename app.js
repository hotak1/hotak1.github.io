// HOTAK1.COM - World-Class Multi-Language & Multi-Currency Engine
const CURRENCY_RATES = {
  EUR: { symbol: '€', rate: 1.0, threshold: 80 },
  USD: { symbol: '$', rate: 1.08, threshold: 90 },
  GBP: { symbol: '£', rate: 0.86, threshold: 75 },
  HKD: { symbol: 'HK$', rate: 8.45, threshold: 680 }
};

let currentCurrency = 'EUR';
let currentLang = 'en';

// 國際化三語字典 (English, 繁體中文, 简体中文)
const I18N = {
  en: {
    brand_tagline: "IMPERIAL ORIENTAL HERITAGE",
    nav_home: "Home",
    nav_collection: "Artisan Treasures",
    nav_craft: "Heritage & Origin",
    nav_reviews: "European Collectors",
    nav_shipping: "EU Shipping & Duties",
    search_placeholder: "Search tea, ceramics, silk, incense...",
    hero_badge: "AUTHENTIC ORIENTAL CRAFTSMANSHIP",
    hero_title: "Timeless Eastern Art, <br><span class=\"gradient-gold\">Curated for European Homes</span>",
    hero_desc: "Bringing thousands of years of imperial porcelain, Yixing clay tea-ware, master-woven mulberry silks, and rare agarwood incense directly from ancestral workshops in the East to Paris, Brussels, Amsterdam and beyond.",
    hero_cta_explore: "Explore Masterpieces →",
    hero_cta_origin: "Our Authenticity Guarantee",
    hero_badge_1_title: "Direct EU Logistics",
    hero_badge_1_sub: "DHL / PostNL Express (5-8 days)",
    hero_badge_2_title: "Certificate of Origin",
    hero_badge_2_sub: "Master Artisan Hand-Signed",
    hero_badge_3_title: "Zero Hidden Duties",
    hero_badge_3_sub: "IOSS Pre-Cleared for Europe",
    hero_featured_badge: "MASTERWORK OF THE MONTH",
    hero_featured_cat: "Intangible Cultural Heritage",
    hero_featured_title: "Handcrafted Yixing Zisha Purple Clay Teapot (Xishi)",
    hero_featured_desc: "Made by Certified Master Lin with 30-year aged raw ore clay from Huanglong Mountain.",
    btn_add_treasury: "Add to Treasury",
    trust_1_title: "Jingdezhen & Yixing Kilns",
    trust_1_desc: "Sourced directly from historical imperial kilns, not mass-produced industrial replicas.",
    trust_2_title: "Shockproof Museum Packing",
    trust_2_desc: "Triple-cushioned reinforced air-casing guarantees safe arrival across Europe.",
    trust_3_title: "EU Customs & VAT Cleared",
    trust_3_desc: "No surprise customs fees on delivery — smooth clearance throughout the EU.",
    trust_4_title: "100% Pure Natural Materials",
    trust_4_desc: "Lead-free, food-grade glazed porcelain, organic mulberry silk, natural botanicals.",
    pay_strip_title: "Guaranteed Secure European & Global Checkout:",
    catalog_sub: "CURATED IMPERIAL CATALOGUE",
    catalog_title: "Imperial Arts & Everyday Elegance",
    catalog_desc: "Each artifact bridges ancient craftsmanship and modern European interior aesthetics.",
    tab_all: "All Treasures (12)",
    tab_tea: "Gongfu Tea & Ceramics",
    tab_silk: "Pure Mulberry Silk",
    tab_incense: "Incense & Zen Decor",
    tab_calligraphy: "Scholars' Studio",
    story_sub: "CULTURAL ESSENCE",
    story_title: "The Art of Serenity: <br>Elevate Your Daily Rituals",
    story_desc: "In traditional Eastern philosophy, preparing a pot of high-mountain oolong tea or lighting a stick of Hainan agarwood is an invitation to pause and harmonize one’s inner world. HOTAK1 brings these mindful rituals into your European living room.",
    story_f1: "Hand-turned ceramics",
    story_f2: "Traditional wood-fired kilns",
    story_f3: "Certified ethical artisans",
    reviews_sub: "CUSTOMER VOICES",
    reviews_title: "Loved by Collectors Across Europe",
    review_1_text: "\"The Song celadon tea set arrived in Brussels in under 6 days. The packaging was remarkable — like an antique artifact from a museum. The jade-like glaze is breathtaking in morning light.\"",
    review_1_loc: "Brussels, Belgium · Architect",
    review_2_text: "\"I ordered the Mulberry Silk Scarf as a gift. The double-sided Su embroidery detail is sublime. Paid with Bancontact and no customs hassle with French Post. Outstanding service from hotak1.com.\"",
    review_2_loc: "Paris, France · Gallery Curator",
    review_3_text: "\"The Yixing Zisha teapot completely transformed my daily Gongfu tea sessions. Genuine purple clay with certificates of origin included. Checked out smoothly with iDEAL in seconds.\"",
    review_3_loc: "Amsterdam, Netherlands · Designer",
    faq_sub: "QUESTIONS & ANSWERS",
    faq_title: "European Shipping, Duties & Payment FAQs",
    faq_q1: "How long does delivery take to Belgium, France, Germany and the EU?",
    faq_a1: "Orders are dispatched within 24–48 hours via dedicated air express (DHL Express / PostNL / Colissimo). Typical transit time to Western Europe is <strong>5 to 8 business days</strong> with full door-to-door tracking.",
    faq_q2: "Will I have to pay unexpected EU import customs or VAT?",
    faq_a2: "No. We operate under the <strong>IOSS (Import One-Stop Shop)</strong> system. VAT is pre-cleared, meaning your package will be delivered directly to your doorstep without surprise clearance charges at local post offices.",
    faq_q3: "Which European payment methods are supported?",
    faq_a3: "We support PayPal, Klarna (Pay in 3 / 30-day pay later), iDEAL (Netherlands), Bancontact (Belgium), Apple Pay, Google Pay, and international Credit Cards (Visa, Mastercard, Amex).",
    faq_q4: "How do you ensure delicate porcelain or teapots arrive undamaged?",
    faq_a4: "We use custom shockproof foam molds, multi-ply corrugated armor boxes, and air-cushioned outer envelopes tested to withstand international air transit. In the rare event of transit damage, we offer a 100% free immediate replacement or full refund.",
    footer_bio: "Connecting Eastern heritage arts with European connoisseurs. Every piece is an ode to patience, culture, and craftsmanship.",
    footer_col_1: "Collection",
    footer_col_2: "Trust & Policy",
    footer_col_3: "Contact Concierge",
    cart_title: "Your Treasury",
    cart_empty: "Your collection treasury is empty.",
    btn_discover: "Discover Treasures",
    cart_subtotal: "Subtotal",
    btn_checkout: "Proceed to Secure Checkout",
    btn_clear_cart: "Clear Treasury",
    checkout_modal_title: "Complete Your Order · HOTAK1 Europe",
    checkout_summary_title: "Order Summary",
    checkout_total_label: "Total Amount:",
    checkout_tax_note: "✓ Included EU VAT & Customs handling. No hidden fees.",
    checkout_shipping_title: "Delivery Information",
    form_name: "Full Name",
    form_email: "Email (for DHL tracking)",
    form_country: "Country / Destination",
    form_postcode: "Postal Code & City",
    form_address: "Street Address",
    checkout_pay_method_title: "Select Payment Method (European & Global)",
    btn_confirm_order: "Confirm & Place Order",
    btn_add_to_cart: "+ Add to Treasury",
    announcement_free_ship: "🎉 <strong>Complimentary Tracked Express Shipping Unlocked</strong> to Europe! 🚚",
    announcement_add_more: "🚚 Add <strong>{diff}</strong> more for Free Express Delivery to Europe"
  },
  tc: {
    brand_tagline: "浩德東方非遺 · 宮廷雅玩",
    nav_home: "首頁",
    nav_collection: "非遺藏品",
    nav_craft: "源流與匠心",
    nav_reviews: "歐洲藏家見證",
    nav_shipping: "歐盟物流與關稅",
    search_placeholder: "搜尋茶道、瓷器、蘇繡、沉香、文房...",
    hero_badge: "正統東方匠心傳承",
    hero_title: "千年東方雅韻，<br><span class=\"gradient-gold\">歐洲名流雅仕典藏首選</span>",
    hero_desc: "將千年傳承的景德鎮名窯瓷器、宜興原礦紫砂壺、蘇州雙面刺繡純桑蠶絲與海南沉香，自東方歷史名坊直達布魯塞爾、巴黎、阿姆斯特丹與全球藏家案頭。",
    hero_cta_explore: "探索非遺名作 →",
    hero_cta_origin: "名家親簽防偽保障",
    hero_badge_1_title: "歐盟空運專線",
    hero_badge_1_sub: "DHL / 歐洲郵政特快 (5-8天直達)",
    hero_badge_2_title: "官方源產地證書",
    hero_badge_2_sub: "國家級非遺大師親簽印鑑",
    hero_badge_3_title: "零隱藏清關稅費",
    hero_badge_3_sub: "IOSS 預繳增值稅，送貨免補稅",
    hero_featured_badge: "本月特選典藏",
    hero_featured_cat: "國家非物質文化遺產",
    hero_featured_title: "林大師手作原礦黃龍山紫砂西施壺 (200ml)",
    hero_featured_desc: "特選黃龍山老坑底槽青泥料，名家手工全手工拉坯，水色沉穩透氣。",
    btn_add_treasury: "收入珍藏閣",
    trust_1_title: "景德鎮與宜興原產",
    trust_1_desc: "嚴選歷史名窯原產手作，絕非工業流水線仿製品。",
    trust_2_title: "博物館級防震保護",
    trust_2_desc: "三層定製氣囊與加厚蜂窩抗壓箱，確保跨洲運送萬無一失。",
    trust_3_title: "歐盟海關 IOSS 認證",
    trust_3_desc: "直接配送上門，無需於當地郵局繳納繁瑣關稅手續費。",
    trust_4_title: "100% 天然純粹材質",
    trust_4_desc: "食品級天然草木灰釉料、純正有機桑蠶絲與純天然植物草本香。",
    pay_strip_title: "支援歐洲及全球主流安全支付體系：",
    catalog_sub: "非遺臻選名錄",
    catalog_title: "宮廷雅玩 · 現代美學生活",
    catalog_desc: "每一件器物均凝聚東方千古匠心，融入歐洲當代生活空間。",
    tab_all: "全部珍藏 (12)",
    tab_tea: "工夫茶道與名瓷",
    tab_silk: "100% 頂級桑蠶絲",
    tab_incense: "沉香香道與禪意",
    tab_calligraphy: "文房四寶與雅翫",
    story_sub: "文化意境",
    story_title: "靜心之美：<br>昇華您的每日生活儀式",
    story_desc: "在傳統東方哲學中，沖泡一壺高山烏龍，或是點燃一柱海南沉香，皆是對心靈沉澱的邀約。HOTAK1 將這份平靜優雅的生活藝術帶進歐洲客廳。",
    story_f1: "純手工名師拉坯",
    story_f2: "傳統柴窯高溫燒製",
    story_f3: "非遺傳承人親筆認證",
    reviews_sub: "藏家見證",
    reviews_title: "歐洲資深收藏家的一致讚譽",
    review_1_text: "\"宋代青瓷茶具不到 6 天就送達布魯塞爾。包裝宛如博物館館藏般考究，晨光下的梅子青釉色令人嘆為觀止！\"",
    review_1_loc: "比利時布魯塞爾 · 建築師",
    review_2_text: "\"買了這條蘇繡真絲長巾作為贈禮。雙面繡工藝精妙絕倫，用 Bancontact 結帳毫無障礙，順利送抵巴黎。\"",
    review_2_loc: "法國巴黎 · 畫廊策展人",
    review_3_text: "\"這把宜興紫砂壺徹底改變了我的品茶日常。真正的紫砂泥料，附帶認證證書。用荷蘭 iDEAL 付款極其方便。\"",
    review_3_loc: "荷蘭阿姆斯特丹 · 設計師",
    faq_sub: "常見問題",
    faq_title: "歐洲配送、海關清關與付款方式解答",
    faq_q1: "配送到比利時、法國、德國等歐盟國家需要多久？",
    faq_a1: "訂單會在 24–48 小時內發出，採用 DHL Express / PostNL 等航空專線直達。通常 <strong>5 至 8 個工作天</strong>即可送達，全程提供即時物流追蹤碼。",
    faq_q2: "收貨時是否需要額外繳納歐盟進口關稅或 VAT？",
    faq_a2: "不需要。我們接入歐盟 <strong>IOSS（進口一站式申報）</strong>系統，增值稅已在系統內預先清算，包裹將直接派送到您的門口，絕無意外附加稅費。",
    faq_q3: "支援哪些歐洲本地熱門付款方式？",
    faq_a3: "完整支援 PayPal、Klarna（3期免息分期或後付）、荷蘭 iDEAL、比利時 Bancontact、Apple Pay、Google Pay 及各國信用卡（Visa, Mastercard, Amex）。",
    faq_q4: "易碎瓷器或紫砂壺在國際運送中如何保證完好？",
    faq_a4: "我們採用訂製高密度防震海綿模具、加固瓦楞裝甲箱與多層氣柱囊包裝。萬一運送途中發生破損，我們提供 100% 免費補發或全額退款保證。",
    footer_bio: "架構東方千古文脈與歐洲當代品味的橋樑。每一件作品，皆是對時間、文化與極致手作的致敬。",
    footer_col_1: "珍藏品類",
    footer_col_2: "購物保障與條款",
    footer_col_3: "尊榮客服諮詢",
    cart_title: "您的珍藏閣",
    cart_empty: "珍藏閣內目前空空如也。",
    btn_discover: "挑選東方珍品",
    cart_subtotal: "小計金額",
    btn_checkout: "前往安全結帳",
    btn_clear_cart: "清空珍藏閣",
    checkout_modal_title: "完成訂單 · HOTAK1 歐洲總部",
    checkout_summary_title: "訂單詳情摘要",
    checkout_total_label: "合計金額：",
    checkout_tax_note: "✓ 已包含歐盟 VAT 增值稅與海關通關費，無任何附加隱藏費用。",
    checkout_shipping_title: "配送地址資料",
    form_name: "收件人姓名",
    form_email: "電子郵箱 (接收 DHL 追蹤通知)",
    form_country: "國家 / 地區",
    form_postcode: "郵遞區號與城市",
    form_address: "詳細街區門牌地址",
    checkout_pay_method_title: "選擇付款方式 (歐洲本地與全球)",
    btn_confirm_order: "確認並提交訂單",
    btn_add_to_cart: "+ 收入珍藏閣",
    announcement_free_ship: "🎉 <strong>已達到免運費門檻！</strong>尊享全單歐洲航空特快包郵 🚚",
    announcement_add_more: "🚚 還差 <strong>{diff}</strong> 即可享全歐洲免運費直達"
  },
  sc: {
    brand_tagline: "浩德东方非遗 · 宫廷雅玩",
    nav_home: "首页",
    nav_collection: "非遗藏品",
    nav_craft: "源流与匠心",
    nav_reviews: "欧洲藏家见证",
    nav_shipping: "欧盟物流与关税",
    search_placeholder: "搜索茶道、瓷器、苏绣、沉香、文房...",
    hero_badge: "正统东方匠心传承",
    hero_title: "千年东方雅韵，<br><span class=\"gradient-gold\">欧洲名流雅士典藏首选</span>",
    hero_desc: "将千年传承的景德镇名窑瓷器、宜兴原矿紫砂壶、苏州双面刺绣纯桑蚕丝与海南沉香，自东方历史名坊直达布鲁塞尔、巴黎、阿姆斯特丹与全球藏家案头。",
    hero_cta_explore: "探索非遗名作 →",
    hero_cta_origin: "名家亲签防伪保障",
    hero_badge_1_title: "欧盟空运专线",
    hero_badge_1_sub: "DHL / 欧洲邮政特快 (5-8天直达)",
    hero_badge_2_title: "官方原产地证书",
    hero_badge_2_sub: "国家级非遗大师亲签印鉴",
    hero_badge_3_title: "零隐藏清关税费",
    hero_badge_3_sub: "IOSS 预缴增值税，送货免补税",
    hero_featured_badge: "本月特选典藏",
    hero_featured_cat: "国家非物质文化遗产",
    hero_featured_title: "林大师手作原矿黄龙山紫砂西施壶 (200ml)",
    hero_featured_desc: "特选黄龙山老坑底槽青泥料，名家手工全手工拉坯，水色沉稳透气。",
    btn_add_treasury: "收入珍藏阁",
    trust_1_title: "景德镇与宜兴原产",
    trust_1_desc: "严选历史名窑原产手作，绝非工业流水线仿制品。",
    trust_2_title: "博物馆级防震保护",
    trust_2_desc: "三层定制气囊与加厚蜂窝抗压箱，确保跨洲运送万无一失。",
    trust_3_title: "欧盟海关 IOSS 认证",
    trust_3_desc: "直接配送上门，无需于当地邮局缴纳繁琐关税手续费。",
    trust_4_title: "100% 天然纯粹材质",
    trust_4_desc: "食品级天然草木灰釉料、纯正有机桑蚕丝与纯天然植物草本香。",
    pay_strip_title: "支持欧洲及全球主流安全支付体系：",
    catalog_sub: "非遗臻选名录",
    catalog_title: "宫廷雅玩 · 现代美学生活",
    catalog_desc: "每一件器物均凝聚东方千古匠心，融入欧洲当代生活空间。",
    tab_all: "全部珍藏 (12)",
    tab_tea: "工夫茶道与名瓷",
    tab_silk: "100% 顶级桑蚕丝",
    tab_incense: "沉香香道与禅意",
    tab_calligraphy: "文房四宝与雅玩",
    story_sub: "文化意境",
    story_title: "静心之美：<br>升华您的每日生活仪式",
    story_desc: "在传统东方哲学中，冲泡一壶高山乌龙，或是点燃一柱海南沉香，皆是对心灵沉淀的邀约。HOTAK1 将这份平静优雅的生活艺术带进欧洲客厅。",
    story_f1: "纯手工名师拉坯",
    story_f2: "传统柴窑高温烧制",
    story_f3: "非遗传承人亲笔认证",
    reviews_sub: "藏家见证",
    reviews_title: "欧洲资深收藏家的一致赞誉",
    review_1_text: "\"宋代青瓷茶具不到 6 天就送达布鲁塞尔。包装宛如博物馆馆藏般考究，晨光下的梅子青釉色令人叹为观止！\"",
    review_1_loc: "比利时布鲁塞尔 · 建筑师",
    review_2_text: "\"买了这条苏绣真丝长巾作为赠礼。双面绣工艺精妙绝伦，用 Bancontact 结账毫无障碍，顺利送抵巴黎。\"",
    review_2_loc: "法国巴黎 · 画廊策展人",
    review_3_text: "\"这把宜兴紫砂壶彻底改变了我的品茶日常。真正的紫砂泥料，附带认证证书。用荷兰 iDEAL 付款极其方便。\"",
    review_3_loc: "荷兰阿姆斯特丹 · 设计师",
    faq_sub: "常见问题",
    faq_title: "欧洲配送、海关清关与付款方式解答",
    faq_q1: "配送到比利时、法国、德国等欧盟国家需要多久？",
    faq_a1: "订单会在 24–48 小时内发出，采用 DHL Express / PostNL 等航空专线直达。通常 <strong>5 至 8 个工作日</strong>即可送达，全程提供即时物流追踪码。",
    faq_q2: "收货时是否需要额外缴纳欧盟进口关税或 VAT？",
    faq_a2: "不需要。我们接入欧盟 <strong>IOSS（进口一站式申报）</strong>系统，增值税已在系统内预先清算，包裹将直接派送到您的门口，绝无意外附加税费。",
    faq_q3: "支持哪些欧洲本地热门付款方式？",
    faq_a3: "完整支持 PayPal、Klarna（3期免息分期或后付）、荷兰 iDEAL、比利时 Bancontact、Apple Pay、Google Pay 及各国信用卡（Visa, Mastercard, Amex）。",
    faq_q4: "易碎瓷器或紫砂壶在国际运送中如何保证完好？",
    faq_a4: "我们采用定制高密度防震海绵模具、加固瓦楞装甲箱与多层气柱囊包装。万一运送途中发生破损，我们提供 100% 免费补发或全额退款保证。",
    footer_bio: "架设东方千古文脉与欧洲当代品味的桥梁。每一件作品，皆是对时间、文化与极致手作的致敬。",
    footer_col_1: "珍藏品类",
    footer_col_2: "购物保障与条款",
    footer_col_3: "尊贵客服咨询",
    cart_title: "您的珍藏阁",
    cart_empty: "珍藏阁内目前空空如也。",
    btn_discover: "挑选东方珍品",
    cart_subtotal: "小计金额",
    btn_checkout: "前往安全结账",
    btn_clear_cart: "清空珍藏阁",
    checkout_modal_title: "完成订单 · HOTAK1 欧洲总部",
    checkout_summary_title: "订单详情摘要",
    checkout_total_label: "合计金额：",
    checkout_tax_note: "✓ 已包含欧盟 VAT 增值税与海关通关费，无任何附加隐藏费用。",
    checkout_shipping_title: "配送地址资料",
    form_name: "收件人姓名",
    form_email: "电子邮箱 (接收 DHL 追踪通知)",
    form_country: "国家 / 地区",
    form_postcode: "邮政编码与城市",
    form_address: "详细街区门牌地址",
    checkout_pay_method_title: "选择付款方式 (欧洲本地与全球)",
    btn_confirm_order: "确认并提交订单",
    btn_add_to_cart: "+ 收入珍藏阁",
    announcement_free_ship: "🎉 <strong>已达到免运费门槛！</strong>尊享全单欧洲航空特快包邮 🚚",
    announcement_add_more: "🚚 还差 <strong>{diff}</strong> 即可享全欧洲免运费直达"
  }
};

// 豐富的 12 款精選東方非遺文化代表作
const PRODUCTS = [
  {
    id: 1,
    name: "Master Lin Handcrafted Yixing Zisha Purple Clay Teapot (Xishi)",
    name_tc: "林大師手作原礦黃龍山紫砂西施壺 (200ml)",
    name_sc: "林大师手作原矿黄龙山紫砂西施壶 (200ml)",
    category: "tea",
    basePriceEUR: 185.00,
    rating: 4.9,
    reviews: 84,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=700&auto=format&fit=crop&q=80",
    tag: "Masterpiece",
    tag_tc: "非遺名作",
    tag_sc: "非遗名作"
  },
  {
    id: 2,
    name: "Song Dynasty Longquan Celadon Ceramic Gaiwan & Tasting Cups Set",
    name_tc: "宋代龍泉青瓷梅子青蓋碗品茗杯茶具套裝",
    name_sc: "宋代龙泉青瓷梅子青盖碗品茗杯茶具套装",
    category: "tea",
    basePriceEUR: 110.00,
    rating: 4.8,
    reviews: 62,
    image: "https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?w=700&auto=format&fit=crop&q=80",
    tag: "Best Seller",
    tag_tc: "熱門推薦",
    tag_sc: "热门推荐"
  },
  {
    id: 3,
    name: "100% Raw Mulberry Silk Hand-Embroidered Scarf (Suzhou Heritage)",
    name_tc: "蘇州非遺雙面繡 100% 桑蠶絲真絲手工絲巾 (水墨荷花)",
    name_sc: "苏州非遗双面绣 100% 桑蚕丝真丝手工丝巾 (水墨荷花)",
    category: "silk",
    basePriceEUR: 145.00,
    rating: 5.0,
    reviews: 97,
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=700&auto=format&fit=crop&q=80",
    tag: "Imperial Silk",
    tag_tc: "蘇繡珍品",
    tag_sc: "苏绣珍品"
  },
  {
    id: 4,
    name: "Wild Hainan Pure Agarwood Incense Sticks & Brass Burner Kit",
    name_tc: "野生海南純沉香線香禮盒與純銅仿古香爐套裝",
    name_sc: "野生海南纯沉香线香礼盒与纯铜仿古香炉套装",
    category: "incense",
    basePriceEUR: 78.00,
    rating: 4.9,
    reviews: 53,
    image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=700&auto=format&fit=crop&q=80",
    tag: "Zen Ritual",
    tag_tc: "靜心雅賞",
    tag_sc: "静心雅赏"
  },
  {
    id: 5,
    name: "Jingdezhen Hand-Painted Blue & White Porcelain Floral Vase",
    name_tc: "景德鎮傳統工藝手繪青花纏枝蓮紋賞瓶",
    name_sc: "景德镇传统工艺手绘青花缠枝莲纹赏瓶",
    category: "tea",
    basePriceEUR: 240.00,
    rating: 4.9,
    reviews: 38,
    image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?w=700&auto=format&fit=crop&q=80",
    tag: "Rare Kiln",
    tag_tc: "名窯手作",
    tag_sc: "名窑手作"
  },
  {
    id: 6,
    name: "Pure Heavyweight Silk Jacquard Kimono-style Lounge Robe",
    name_tc: "重磅真絲提花東方美學居家休閒長袍",
    name_sc: "重磅真丝提花东方美学居家休闲长袍",
    category: "silk",
    basePriceEUR: 220.00,
    rating: 4.7,
    reviews: 41,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&auto=format&fit=crop&q=80",
    tag: "Haute Silk",
    tag_tc: "奢雅真絲",
    tag_sc: "奢雅真丝"
  },
  {
    id: 7,
    name: "Natural Green Hetian Nephrite Jade Teacup (Imperial Grade)",
    name_tc: "新疆天然和田碧玉雕刻茶盞 (附鑑定證書)",
    name_sc: "新疆天然和田碧玉雕刻茶盏 (附鉴定证书)",
    category: "tea",
    basePriceEUR: 320.00,
    rating: 5.0,
    reviews: 29,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700&auto=format&fit=crop&q=80",
    tag: "Certified Jade",
    tag_tc: "特選美玉",
    tag_sc: "特选美玉"
  },
  {
    id: 8,
    name: "Scholar's Four Treasures Calligraphy Gift Set (Hui Ink & Xuan Paper)",
    name_tc: "文房四寶典藏套裝 (徽墨·善璉湖筆·端硯·特淨宣紙)",
    name_sc: "文房四宝典藏套装 (徽墨·善琏湖笔·端砚·特净宣纸)",
    category: "calligraphy",
    basePriceEUR: 95.00,
    rating: 4.8,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=700&auto=format&fit=crop&q=80",
    tag: "Heritage",
    tag_tc: "文房雅玩",
    tag_sc: "文房雅玩"
  },
  {
    id: 9,
    name: "Raw Ore Dahongpao Clay Flat Pot (Master Artisan Engraved)",
    name_tc: "宜興原礦大紅袍泥料石瓢壺 (名師銘刻版)",
    name_sc: "宜兴原矿大红袍泥料石瓢壶 (名师铭刻版)",
    category: "tea",
    basePriceEUR: 215.00,
    rating: 4.9,
    reviews: 46,
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=700&auto=format&fit=crop&q=80",
    tag: "Rare Clay",
    tag_tc: "原礦紅袍",
    tag_sc: "原矿红袍"
  },
  {
    id: 10,
    name: "Sandalwood Incense Coil with Floating Cloud Lotus Holder",
    name_tc: "老山老檀盤香禮盒與青瓷蓮花承盤套裝",
    name_sc: "老山老檀盘香礼盒与青瓷莲花承盘套装",
    category: "incense",
    basePriceEUR: 65.00,
    rating: 4.8,
    reviews: 58,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&auto=format&fit=crop&q=80",
    tag: "Peaceful Mind",
    tag_tc: "清心靜氣",
    tag_sc: "清心静气"
  },
  {
    id: 11,
    name: "Hand-Spun Natural Raw Silk Bedding Pillowcases (Pack of 2)",
    name_tc: "100% 天然雙宮桑蠶絲手工枕套兩件套",
    name_sc: "100% 天然双宫桑蚕丝手工枕套两件套",
    category: "silk",
    basePriceEUR: 130.00,
    rating: 4.9,
    reviews: 73,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=700&auto=format&fit=crop&q=80",
    tag: "Pure Rest",
    tag_tc: "親膚奢護",
    tag_sc: "亲肤奢护"
  },
  {
    id: 12,
    name: "Imperial Ru Kiln Tianqing Glaze Ceremonial Tea Pitcher",
    name_tc: "仿宋汝窯天青釉開片公道杯與六茶盞套裝",
    name_sc: "仿宋汝窑天青釉开片公道杯与六茶盏套装",
    category: "tea",
    basePriceEUR: 160.00,
    rating: 5.0,
    reviews: 35,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=700&auto=format&fit=crop&q=80",
    tag: "Ru Kiln",
    tag_tc: "汝窯天青",
    tag_sc: "汝窑天青"
  }
];

let cart = JSON.parse(localStorage.getItem('hotak1_world_cart') || '[]');

// DOM 元素
const productGrid = document.getElementById('productGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartCount = document.getElementById('cartCount');
const drawerCartCount = document.getElementById('drawerCartCount');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartSubtotal = document.getElementById('cartSubtotal');
const shippingBanner = document.getElementById('shippingBanner');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutSummaryList = document.getElementById('checkoutSummaryList');
const checkoutGrandTotal = document.getElementById('checkoutGrandTotal');
const toastContainer = document.getElementById('toastContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const tabButtons = document.querySelectorAll('.tab-btn');
const currencySelect = document.getElementById('currencySelect');
const heroFeaturedPrice = document.getElementById('heroFeaturedPrice');
const langButtons = document.querySelectorAll('.lang-btn');

// 格式化貨幣
function formatPrice(eurAmount) {
  const c = CURRENCY_RATES[currentCurrency];
  const converted = eurAmount * c.rate;
  return `${c.symbol} ${converted.toFixed(2)}`;
}

// 根據當前語言獲取文字
function getLocalizedProduct(p) {
  if (currentLang === 'tc') {
    return { name: p.name_tc, tag: p.tag_tc };
  } else if (currentLang === 'sc') {
    return { name: p.name_sc, tag: p.tag_sc };
  }
  return { name: p.name, tag: p.tag };
}

// 更新整個頁面的文字 (i18n 引擎)
function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];

  // 更新所有帶有 data-i18n 的元素
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  // 更新 placeholder
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  // 更新按鈕 active 樣式
  langButtons.forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  renderProducts(PRODUCTS);
  updateCartUI();
}

// 渲染商品網格
function renderProducts(items) {
  const dict = I18N[currentLang];
  if (items.length === 0) {
    productGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: #6b7280;">
        <p style="font-size: 1.2rem;">${currentLang === 'en' ? 'No oriental treasures found matching your query 🏺' : '未找到符合條件的東方非遺珍品 🏺'}</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = items.map(p => {
    const loc = getLocalizedProduct(p);
    return `
      <div class="product-card" data-id="${p.id}">
        <div class="product-thumb">
          <span class="product-tag">${loc.tag}</span>
          <img src="${p.image}" alt="${loc.name}" loading="lazy">
        </div>
        <div class="product-details">
          <span class="product-cat">${p.category.toUpperCase()}</span>
          <h3 class="product-name" title="${loc.name}">${loc.name}</h3>
          <div class="product-rating">
            ★ ${p.rating} <span>(${p.reviews} ${currentLang === 'en' ? 'reviews' : '則評價'})</span>
          </div>
          <div class="product-footer">
            <span class="price-current">${formatPrice(p.basePriceEUR)}</span>
            <button class="btn-add-cart" onclick="addToCart(${p.id})">
              ${dict.btn_add_to_cart}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 更新購物車顯示
function updateCartUI() {
  const dict = I18N[currentLang];
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalEUR = cart.reduce((sum, item) => sum + (item.basePriceEUR * item.quantity), 0);
  const c = CURRENCY_RATES[currentCurrency];
  const convertedTotal = totalEUR * c.rate;

  cartCount.textContent = totalQty;
  drawerCartCount.textContent = totalQty;
  cartSubtotal.textContent = `${c.symbol} ${convertedTotal.toFixed(2)}`;

  if (convertedTotal >= c.threshold) {
    shippingBanner.innerHTML = dict.announcement_free_ship;
    shippingBanner.style.background = '#d1fae5';
    shippingBanner.style.color = '#065f46';
  } else {
    const diff = c.threshold - convertedTotal;
    const diffStr = `${c.symbol} ${diff.toFixed(2)}`;
    shippingBanner.innerHTML = dict.announcement_add_more.replace('{diff}', diffStr);
    shippingBanner.style.background = '#fef3c7';
    shippingBanner.style.color = '#92400e';
  }

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart-state">
        <div class="empty-icon">🪷</div>
        <p>${dict.cart_empty}</p>
        <button class="btn btn-sm btn-gold" style="margin-top: 15px;" onclick="closeCart(); location.href='#collection';">${dict.btn_discover}</button>
      </div>
    `;
    checkoutBtn.disabled = true;
    checkoutBtn.style.opacity = '0.6';
  } else {
    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = '1';
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.basePriceEUR)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
            <span style="font-weight: 600; font-size: 0.9rem;">${item.quantity}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">${currentLang === 'en' ? 'Remove' : '刪除'}</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  if (heroFeaturedPrice) {
    heroFeaturedPrice.textContent = formatPrice(185.00);
  }

  localStorage.setItem('hotak1_world_cart', JSON.stringify(cart));
}

// 加入購物車
window.addToCart = function(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;

  const loc = getLocalizedProduct(p);
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: p.id,
      name: loc.name,
      basePriceEUR: p.basePriceEUR,
      image: p.image,
      quantity: 1
    });
  }

  updateCartUI();
  showToast(`${currentLang === 'en' ? 'Added to Treasury' : '已收入珍藏閣'}: "${loc.name.slice(0, 22)}..." 🪷`);
  openCart();
};

window.changeQty = function(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  updateCartUI();
};

window.removeFromCart = function(productId) {
  cart = cart.filter(i => i.id !== productId);
  updateCartUI();
  showToast(currentLang === 'en' ? "Item removed from treasury" : "已自珍藏閣移除");
};

function openCart() {
  cartDrawer.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}
window.closeCart = closeCart;

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>✓</span> <div>${message}</div>`;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// 結帳 Modal
function openCheckoutModal() {
  if (cart.length === 0) return;
  closeCart();

  const c = CURRENCY_RATES[currentCurrency];
  const totalEUR = cart.reduce((sum, item) => sum + (item.basePriceEUR * item.quantity), 0);
  const convertedTotal = totalEUR * c.rate;
  const shipping = convertedTotal >= c.threshold ? 0 : (12 * c.rate);
  const grandTotal = convertedTotal + shipping;

  checkoutSummaryList.innerHTML = cart.map(i => `
    <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
      <span>${i.name.slice(0, 25)}... × ${i.quantity}</span>
      <strong>${c.symbol} ${(i.basePriceEUR * c.rate * i.quantity).toFixed(2)}</strong>
    </div>
  `).join('') + `
    <div style="display: flex; justify-content: space-between; margin-top: 10px; color: #4b5563;">
      <span>${currentLang === 'en' ? 'European Air Express Shipping (DHL)' : '歐盟航空特快直郵 (DHL/郵政)'}</span>
      <strong>${shipping === 0 ? (currentLang === 'en' ? 'FREE' : '全免') : `${c.symbol} ${shipping.toFixed(2)}`}</strong>
    </div>
  `;

  checkoutGrandTotal.textContent = `${c.symbol} ${grandTotal.toFixed(2)}`;
  checkoutModal.classList.add('active');
}

function closeCheckoutModal() {
  checkoutModal.classList.remove('active');
}

// 事件綁定
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage('en');

  // 貨幣切換
  currencySelect.addEventListener('change', (e) => {
    currentCurrency = e.target.value;
    renderProducts(PRODUCTS);
    updateCartUI();
    showToast(`Currency updated to ${currentCurrency}`);
  });

  // 語言切換
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-lang');
      applyLanguage(selected);
      showToast(selected === 'en' ? "Language: English" : selected === 'tc' ? "語言已切換為：繁體中文" : "语言已切换为：简体中文");
    });
  });

  // 購物車按鈕
  openCartBtn.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  clearCartBtn.addEventListener('click', () => {
    if (confirm(currentLang === 'en' ? "Clear all items in your treasury?" : "確定清空珍藏閣內所有商品嗎？")) {
      cart = [];
      updateCartUI();
      showToast(currentLang === 'en' ? "Treasury cleared" : "珍藏閣已清空");
    }
  });

  // 分類篩選
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-category');
      if (cat === 'all') {
        renderProducts(PRODUCTS);
      } else {
        renderProducts(PRODUCTS.filter(p => p.category === cat));
      }
    });
  });

  // 搜尋
  const handleSearch = () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      renderProducts(PRODUCTS);
      return;
    }
    const filtered = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.name_tc.includes(q) ||
      p.name_sc.includes(q) ||
      p.category.toLowerCase().includes(q)
    );
    renderProducts(filtered);
    location.href = '#collection';
  };

  searchBtn.addEventListener('click', handleSearch);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSearch();
  });

  // 結帳 Modal
  checkoutBtn.addEventListener('click', openCheckoutModal);
  closeModalBtn.addEventListener('click', closeCheckoutModal);

  // 結帳表單送出（支援 PayPal、Klarna、iDEAL、Bancontact、信用卡）
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    closeCheckoutModal();
    const selectedPay = document.querySelector('input[name="payment"]:checked').value;
    const orderRef = 'HTK-EU-' + Math.floor(100000 + Math.random() * 900000);

    let payText = "Credit Card (Stripe)";
    if (selectedPay === 'paypal') payText = "PayPal Express";
    if (selectedPay === 'ideal') payText = "iDEAL (Netherlands Bank)";
    if (selectedPay === 'bancontact') payText = "Bancontact (Belgium)";
    if (selectedPay === 'klarna') payText = "Klarna (Pay in 3 Installments)";

    if (currentLang === 'en') {
      alert(`🎉 Order Confirmed!\n\nOrder Reference: ${orderRef}\nPayment Provider: ${payText}\n\nThank you for choosing HOTAK1 Oriental Heritage. A confirmation invoice with DHL express tracking has been dispatched to your email.\n\nEstimated delivery to Europe: 5-8 business days.`);
    } else if (currentLang === 'tc') {
      alert(`🎉 恭喜！訂單已成功建立！\n\n訂單編號：${orderRef}\n付款方式：${payText}\n\n感謝您選擇 HOTAK1 浩德東方非遺。包含 DHL 航空特快追蹤碼的電子帳單已發送至您的郵箱。\n\n預計歐盟直達時效：5-8 個工作天。`);
    } else {
      alert(`🎉 恭喜！订单已成功建立！\n\n订单编号：${orderRef}\n付款方式：${payText}\n\n感谢您选择 HOTAK1 浩德东方非遗。包含 DHL 航空特快追踪码的电子账单已发送至您的邮箱。\n\n预计欧盟直达时效：5-8 个工作日。`);
    }

    cart = [];
    updateCartUI();
  });
});
