// CASA CELADON - European Luxury Oriental Heritage Gallery (Official Portal: hotak1.com)
// Exclusively accepting PayPal & Stripe

const SITE_CONFIG = {
  brandName: "CASA CELADON",
  logoEmblem: "CC",
  faviconPath: "favicon.svg",
  heroImage: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&auto=format&fit=crop&q=80",
  freeShippingThresholdEUR: 80
};

const CURRENCY_RATES = {
  EUR: { symbol: '€', rate: 1.0, threshold: 80 },
  GBP: { symbol: '£', rate: 0.85, threshold: 70 },
  CHF: { symbol: 'CHF ', rate: 0.94, threshold: 75 },
  USD: { symbol: '$', rate: 1.08, threshold: 90 }
};

let currentCurrency = 'EUR';
let currentLang = 'en';
let activeCoupon = null; // { code: 'CELADON15', type: 'percent', value: 0.15 } or { code: 'CELADON20', type: 'fixedEUR', value: 20 }

// European Quad-Language Dictionary (EN, FR, NL, DE)
const I18N = {
  en: {
    mkt_urgency_text: "Autumn European Exhibition: 15% Collector Privilege with code <strong>[CELADON15]</strong> ends in:",
    mkt_claimed_text: "4 private invitations remaining today",
    brand_tagline: "PARIS · BRUSSELS · AMSTERDAM",
    nav_home: "Atelier",
    nav_collection: "Curated Catalogue",
    nav_craft: "Provenance & Kilns",
    nav_reviews: "European Patrons",
    nav_shipping: "EU Customs & Concierge",
    search_placeholder: "Search teaware, celadon, silk, incense...",
    hero_badge: "HAUTE ARTISANAT & PROVENANCE CERTIFIED",
    hero_title: "Fine Eastern Antiquities, <br><span class=\"gradient-gold\">Curated for European Interiors</span>",
    hero_desc: "Casa Celadon bridges historical imperial kilns and contemporary European living. Discover certified Yixing stoneware, Song Dynasty celadon, couture mulberry silks, and rare botanical incense—delivered duty-paid to Brussels, Paris, Amsterdam, Berlin, and London.",
    hero_cta_explore: "Explore the Collection →",
    hero_cta_origin: "Provenance & Authenticity",
    hero_badge_1_title: "Priority EU Air Express",
    hero_badge_1_sub: "DHL / bpost / Colissimo (5-8 days)",
    hero_badge_2_title: "Signed Provenance",
    hero_badge_2_sub: "Numbered Atelier Certificate",
    hero_badge_3_title: "EU IOSS Duty-Paid",
    hero_badge_3_sub: "100% VAT Included · No Post Fees",
    hero_featured_badge: "CURATOR'S SELECTION · LOT N° 01",
    hero_featured_cat: "Master Atelier Edition",
    hero_featured_title: "Master Lin Handcrafted Yixing Zisha Stoneware Teapot (Xishi)",
    hero_featured_desc: "Wheel-thrown and hand-finished using 30-year aged Huanglong Mountain raw ore purple clay.",
    mkt_stock_xishi: "Only 2 numbered pieces remaining in autumn firing",
    btn_add_treasury: "Acquire Piece",
    trust_1_title: "Ancestral Kilns & Ateliers",
    trust_1_desc: "Direct acquisition from master ceramicists in Jingdezhen and Yixing—never industrial reproductions.",
    trust_2_title: "Museum-Grade Crating",
    trust_2_desc: "Bespoke high-density shockproof molds and insured air transit across all 27 EU member states.",
    trust_3_title: "EU IOSS Customs Cleared",
    trust_3_desc: "All European VAT and import duties are settled at checkout. Direct doorstep delivery with zero surcharges.",
    trust_4_title: "EU Food-Safe & Pure",
    trust_4_desc: "Lead-free mineral glazes compliant with European safety standards, pure mulberry silk, and wild botanicals.",
    pay_strip_title: "Guaranteed Encrypted Checkout Exclusively via:",
    catalog_sub: "IMPERIAL CELADON & ORIENTAL HERITAGE",
    catalog_title: "Curated Song Celadon & Oriental Antiquities",
    catalog_desc: "Selected from imperial kiln traditions for tactile beauty and architectural harmony within refined European homes.",
    tab_all: "All Imperial Treasures (12)",
    tab_celadon: "Song Celadon & Kilns",
    tab_tea: "Zisha & Ceremonial Teaware",
    tab_silk: "Couture Mulberry Silk",
    tab_incense: "Botanical Incense & Bronzes",
    tab_calligraphy: "Scholar's Cabinet",
    lm_badge: "PRIVATE COLLECTOR INVITATION",
    lm_title: "Join the Casa Celadon Salon & Receive a €20 Acquisition Privilege",
    lm_desc: "Receive private previews of seasonal kiln openings, provenance dossiers, and priority invitations to our European pop-up exhibitions.",
    lm_btn: "Receive €20 Privilege",
    lm_privacy: "🔒 GDPR Compliant. Private privilege code [CELADON20] dispatched immediately.",
    story_sub: "L'ART DE VIVRE",
    story_title: "The Architecture of Stillness: <br>Slow Rituals for Modern Europe",
    story_desc: "From the historic townhouses of Antwerp and Brussels to Parisian apartments, European collectors are embracing the meditative tactile beauty of raw mineral stoneware, celadon glazes, and pure botanical agarwood.",
    story_f1: "Hand-thrown mineral stoneware",
    story_f2: "Traditional wood-fired kilns",
    story_f3: "Signed atelier provenance",
    reviews_sub: "PATRON TESTIMONIALS",
    reviews_title: "Acclaimed by Collectors Across Europe",
    faq_sub: "CLIENT CONCIERGE",
    faq_title: "European Delivery, IOSS Customs & Payment Security",
    faq_q3: "Which payment methods are accepted?",
    faq_a3: "For maximum buyer security, we exclusively process transactions via <strong>PayPal</strong> (with full European Buyer Protection) and <strong>Stripe</strong> (supporting Visa, Mastercard, American Express, and Apple Pay with 3D-Secure encryption).",
    cart_title: "Your Private Selection",
    cart_empty: "Your acquisition portfolio is currently empty.",
    btn_discover: "Explore the Catalogue",
    cart_subtotal: "Subtotal (Incl. EU VAT)",
    coupon_ph: "Privilege code (e.g. CELADON15)",
    btn_apply: "Apply",
    btn_checkout: "Proceed to Encrypted Checkout",
    btn_clear_cart: "Clear Portfolio",
    checkout_modal_title: "Private Acquisition Checkout · Casa Celadon",
    checkout_summary_title: "Acquisition Summary",
    checkout_total_label: "Total (All EU Taxes Included):",
    checkout_tax_note: "✓ EU IOSS VAT & Customs pre-cleared. Zero fees upon delivery.",
    checkout_shipping_title: "European Delivery Destination",
    form_name: "Full Name",
    form_email: "Email (for DHL Express tracking)",
    form_country: "European Country / Destination",
    form_postcode: "Postal Code & City",
    form_address: "Street Address & Number",
    checkout_pay_method_title: "Select Payment Gateway (PayPal or Stripe)",
    btn_confirm_order: "Complete Acquisition",
    btn_add_to_cart: "+ Acquire Piece",
    announcement_free_ship: "🇪🇺 <strong>Complimentary DHL Express Delivery Unlocked</strong> across Europe!",
    announcement_add_more: "🇪🇺 Add <strong>{diff}</strong> more for Complimentary DHL Express across Europe"
  },
  fr: {
    mkt_urgency_text: "Salon d'Automne Europe : -15% Privilège Collectionneur avec le code <strong>[CELADON15]</strong> :",
    mkt_claimed_text: "4 invitations privées restantes aujourd'hui",
    brand_tagline: "PARIS · BRUXELLES · AMSTERDAM",
    nav_home: "L'Atelier",
    nav_collection: "Catalogue Curaté",
    nav_craft: "Provenance & Fours",
    nav_reviews: "Mécènes Européens",
    nav_shipping: "Douanes UE & Conciergerie",
    search_placeholder: "Rechercher théière, céladon, soie, encens...",
    hero_badge: "HAUT ARTISANAT & PROVENANCE CERTIFIÉE",
    hero_title: "Haute Antiquité d'Orient, <br><span class=\"gradient-gold\">Curatée pour les Intérieurs Européens</span>",
    hero_desc: "Casa Celadon relie les fours impériaux historiques à l'art de vivre européen. Découvrez nos grès Yixing certifiés, céladons Song, soies de mûrier et encens botaniques—livrés toutes taxes comprises à Bruxelles, Paris, Amsterdam et Genève.",
    hero_cta_explore: "Explorer la Collection →",
    hero_cta_origin: "Garantie d'Authenticité",
    hero_badge_1_title: "Express Aérien UE",
    hero_badge_1_sub: "DHL / Colissimo / bpost (5-8 jours)",
    hero_badge_2_title: "Certificat d'Origine",
    hero_badge_2_sub: "Signé et Numéroté par l'Artisan",
    hero_badge_3_title: "TVA IOSS Acquittée",
    hero_badge_3_sub: "Aucun Frais de Douane à la Livraison",
    hero_featured_badge: "SÉLECTION DU CONSERVATEUR · LOT N° 01",
    hero_featured_cat: "Édition d'Atelier Numérotée",
    hero_featured_title: "Théière Yixing Zisha Façonnée Main par Maître Lin (Xishi)",
    hero_featured_desc: "Tournée à la main à partir d'argile pourpre brute de Huanglong vieillie 30 ans.",
    mkt_stock_xishi: "Seulement 2 pièces numérotées disponibles",
    btn_add_treasury: "Acquérir l'Œuvre",
    trust_1_title: "Fours Historiques & Ateliers",
    trust_1_desc: "Acquisition directe auprès des maîtres céramistes de Jingdezhen et Yixing.",
    trust_2_title: "Emballage Musée Anti-Choc",
    trust_2_desc: "Coffrets moulés haute densité et transport aérien assuré à 100% dans toute l'UE.",
    trust_3_title: "Dédouanement UE IOSS Inclus",
    trust_3_desc: "TVA européenne réglée à la commande. Livraison directe sans frais postaux surprises.",
    trust_4_title: "Matériaux 100% Naturels",
    trust_4_desc: "Émaux minéraux sans plomb conformes aux normes UE, soie biologique et encens sauvage.",
    pay_strip_title: "Paiement Crypté Exclusivement via PayPal & Stripe :",
    catalog_sub: "EXPOSITION AUTOMNE / HIVER",
    catalog_title: "Objets d'Art & Luxe Silencieux",
    catalog_desc: "Chaque pièce est sélectionnée pour son harmonie avec l'architecture intérieure européenne.",
    tab_all: "Toutes les Œuvres (12)",
    tab_celadon: "Céladon Impérial des Song",
    tab_tea: "Grès Zisha & Cérémonie du Thé",
    tab_silk: "Haute Soie de Mûrier",
    tab_incense: "Encens & Bronzes",
    tab_calligraphy: "Cabinet de Lettré",
    lm_badge: "INVITATION SALON PRIVÉ",
    lm_title: "Rejoignez le Cercle Casa Celadon & Recevez 20 € de Privilège",
    lm_desc: "Accédez en avant-première aux ouvertures de fours, dossiers de provenance et expositions à Paris et Bruxelles.",
    lm_btn: "Recevoir 20 € de Privilège",
    lm_privacy: "🔒 Conforme RGPD. Code privilège [CELADON20] envoyé instantanément.",
    story_sub: "L'ART DE VIVRE",
    story_title: "L'Architecture du Calme : <br>Rituels Précieux pour l'Europe Moderne",
    story_desc: "Des hôtels particuliers de Bruxelles aux appartements haussmanniens de Paris, les collectionneurs européens adoptent la beauté tactile du grès minéral et du céladon.",
    story_f1: "Grès minéral façonné main",
    story_f2: "Cuisson traditionnelle au bois",
    story_f3: "Provenance d'atelier certifiée",
    reviews_sub: "TÉMOIGNAGES DE MÉCÈNES",
    reviews_title: "Plébiscité par les Collectionneurs Européens",
    faq_sub: "CONCIERGERIE PRIVÉE",
    faq_title: "Livraison Europe, Douanes IOSS & Paiements",
    faq_q3: "Quels modes de paiement acceptez-vous ?",
    faq_a3: "Nous acceptons exclusivement <strong>PayPal</strong> (avec Protection des Achats) et <strong>Stripe</strong> (Cartes bancaires Visa, Mastercard, Amex et Apple Pay avec sécurité 3D-Secure).",
    cart_title: "Votre Sélection Privée",
    cart_empty: "Votre sélection d'acquisitions est actuellement vide.",
    btn_discover: "Découvrir le Catalogue",
    cart_subtotal: "Sous-total (TVA UE Incluse)",
    coupon_ph: "Code privilège (ex. CELADON15)",
    btn_apply: "Appliquer",
    btn_checkout: "Passer au Paiement Sécurisé",
    btn_clear_cart: "Vider la Sélection",
    checkout_modal_title: "Validation d'Acquisition · Casa Celadon",
    checkout_summary_title: "Résumé de la Commande",
    checkout_total_label: "Total (Toutes Taxes UE Incluses) :",
    checkout_tax_note: "✓ TVA UE IOSS et dédouanement inclus. Aucun frais à la réception.",
    checkout_shipping_title: "Adresse de Livraison Européenne",
    form_name: "Nom Complet",
    form_email: "E-mail (pour suivi DHL Express)",
    form_country: "Pays de Destination",
    form_postcode: "Code Postal & Ville",
    form_address: "Adresse & Numéro",
    checkout_pay_method_title: "Choisir PayPal ou Stripe",
    btn_confirm_order: "Confirmer l'Acquisition",
    btn_add_to_cart: "+ Acquérir l'Œuvre",
    announcement_free_ship: "🇪🇺 <strong>Livraison Express DHL Offerte</strong> débloquée pour l'Europe !",
    announcement_add_more: "🇪🇺 Ajoutez <strong>{diff}</strong> pour la livraison DHL Express Offerte"
  },
  nl: {
    mkt_urgency_text: "Europese Herfstsalon: 15% Verzamelaarsvoordeel met code <strong>[CELADON15]</strong> eindigt over:",
    mkt_claimed_text: "Nog 4 privé-uitnodigingen beschikbaar vandaag",
    brand_tagline: "PARIJS · BRUSSEL · AMSTERDAM",
    nav_home: "Atelier",
    nav_collection: "Collectie",
    nav_craft: "Herkomst & Ovens",
    nav_reviews: "Europese Verzamelaars",
    nav_shipping: "EU Douane & Verzending",
    search_placeholder: "Zoek theepot, celadon, zijde, wierook...",
    hero_badge: "AUTHENTIEK AMBACHT & HERKOMST GECERTIFICEERD",
    hero_title: "Verfijnde Oosterse Kunst, <br><span class=\"gradient-gold\">Gecureerd voor Europese Interieurs</span>",
    hero_desc: "Casa Celadon verbindt historische keramiekovens met hedendaags Europees wonen. Ontdek gecertificeerd Yixing aardewerk, Song celadon en pure moerbeizijde—volledig belastingvrij (IOSS) geleverd in Brussel, Antwerpen, Amsterdam en Rotterdam.",
    hero_cta_explore: "Bekijk de Collectie →",
    hero_cta_origin: "Echtheidsgarantie",
    hero_badge_1_title: "EU Express Luchtvracht",
    hero_badge_1_sub: "DHL / PostNL / bpost (5-8 dagen)",
    hero_badge_2_title: "Certificaat van Herkomst",
    hero_badge_2_sub: "Handgetekend door de Meester",
    hero_badge_3_title: "EU IOSS Inklaring",
    hero_badge_3_sub: "100% BTW Inbegrepen · Geen Inklaringskosten",
    hero_featured_badge: "KEUZE VAN DE CURATOR · LOT NR. 01",
    hero_featured_cat: "Genummerde Atelier Editie",
    hero_featured_title: "Meester Lin Handgemaakte Yixing Zisha Klei Theepot (Xishi)",
    hero_featured_desc: "Met de hand gevormd uit 30 jaar gerijpte Huanglongshan paarse ertsklei.",
    mkt_stock_xishi: "Slechts 2 genummerde stukken resterend",
    btn_add_treasury: "Stuk Verwerven",
    trust_1_title: "Historische Ovens & Ateliers",
    trust_1_desc: "Rechtstreeks verworven bij meester-keramisten in Jingdezhen en Yixing.",
    trust_2_title: "Museumkwaliteit Verpakking",
    trust_2_desc: "Schokbestendige maatwerkkoffers, 100% verzekerd verzonden binnen de hele EU.",
    trust_3_title: "Geen Verrassingen bij Douane",
    trust_3_desc: "Alle EU BTW is vooraf voldaan via IOSS. Geen extra kosten bij PostNL of bpost.",
    trust_4_title: "100% Zuivere Materialen",
    trust_4_desc: "Loodvrij mineraalglazuur volgens EU-normen, biologische zijde en wilde agarhout.",
    pay_strip_title: "Veilig Betalen uitsluitend via PayPal & Stripe:",
    catalog_sub: "HERFST / WINTER COLLECTIE",
    catalog_title: "Curated Objects of Quiet Luxury",
    catalog_desc: "Elk stuk is geselecteerd voor tijdloze harmonie in Belgische en Nederlandse interieurs.",
    tab_all: "Alle Kunstwerken (12)",
    tab_celadon: "Song Celadon & Ovens",
    tab_tea: "Zisha & Ceremoniële Thee",
    tab_silk: "Pure Moerbeizijde",
    tab_incense: "Botanische Wierook & Brons",
    tab_calligraphy: "Geleerdenkabinet",
    lm_badge: "PRIVÉ SALON UITNODIGING",
    lm_title: "Word Lid van Casa Celadon & Ontvang €20 Welkomstvoordeel",
    lm_desc: "Ontvang als eerste toegang tot nieuwe oven-openingen en exclusieve collectiestukken.",
    lm_btn: "Claim €20 Voordeelcode",
    lm_privacy: "🔒 AVG / GDPR-conform. Code [CELADON20] direct beschikbaar.",
    story_sub: "L'ART DE VIVRE",
    story_title: "De Architectuur van Stilte: <br>Rustgevende Rituelen voor Thuis",
    story_desc: "Van monumentale panden in Amsterdam en Antwerpen tot moderne lofts in Brussel: Europese fijnproevers waarderen de tactiele schoonheid van handgedraaid steengoed.",
    story_f1: "Handgedraaid mineraal steengoed",
    story_f2: "Traditioneel houtgestookt",
    story_f3: "Inclusief atelier-certificaat",
    reviews_sub: "ERVARINGEN VAN VERZAMELAARS",
    reviews_title: "Geliefd bij Fijnproevers in België & Nederland",
    faq_sub: "KLANTENSERVICE",
    faq_title: "Verzending naar BE/NL, IOSS Douane & Betaling",
    faq_q3: "Welke betaalmethoden worden geaccepteerd?",
    faq_a3: "Voor maximale veiligheid accepteren wij uitsluitend <strong>PayPal</strong> en <strong>Stripe</strong> (Visa, Mastercard, American Express & Apple Pay).",
    cart_title: "Uw Privé Selectie",
    cart_empty: "Uw collectie-selectie is momenteel leeg.",
    btn_discover: "Collectie Bekijken",
    cart_subtotal: "Subtotaal (Incl. EU BTW)",
    coupon_ph: "Voordeelcode (bijv. CELADON15)",
    btn_apply: "Toepassen",
    btn_checkout: "Veilig Afrekenen (PayPal / Stripe)",
    btn_clear_cart: "Selectie Wissen",
    checkout_modal_title: "Veilig Afrekenen · Casa Celadon",
    checkout_summary_title: "Overzicht van Uw Bestelling",
    checkout_total_label: "Totaalbedrag (Incl. EU BTW):",
    checkout_tax_note: "✓ EU BTW & Inklaring voldaan via IOSS. Geen kosten aan de deur.",
    checkout_shipping_title: "Europees Afleveradres",
    form_name: "Volledige Naam",
    form_email: "E-mailadres (voor DHL Track & Trace)",
    form_country: "Land van Bestemming",
    form_postcode: "Postcode & Plaats",
    form_address: "Straatnaam & Huisnummer",
    checkout_pay_method_title: "Kies Betaalmethode (PayPal of Stripe)",
    btn_confirm_order: "Bestelling Voltooien",
    btn_add_to_cart: "+ Toevoegen aan Selectie",
    announcement_free_ship: "🇪🇺 <strong>Gratis DHL Express Verzending</strong> binnen Europa ontgrendeld!",
    announcement_add_more: "🇪🇺 Voeg nog <strong>{diff}</strong> toe voor Gratis DHL Express Verzending"
  },
  de: {
    mkt_urgency_text: "Europäischer Herbstsalon: 15% Sammler-Privileg mit Code <strong>[CELADON15]</strong> endet in:",
    mkt_claimed_text: "Heute nur noch 4 private Einladungen verfügbar",
    brand_tagline: "PARIS · BRÜSSEL · AMSTERDAM",
    nav_home: "Atelier",
    nav_collection: "Kuratierter Katalog",
    nav_craft: "Provenienz & Brennöfen",
    nav_reviews: "Europäische Sammler",
    nav_shipping: "EU-Zoll & Versand",
    search_placeholder: "Teekanne, Seladon, Seide, Räucherwerk suchen...",
    hero_badge: "MEISTERHANDWERK & ZERTIFIZIERTE PROVENIENZ",
    hero_title: "Edle Östliche Kunstwerke, <br><span class=\"gradient-gold\">Kuratiert für Europäische Interieurs</span>",
    hero_desc: "Casa Celadon verbindet historische kaiserliche Brennöfen mit zeitgenössischer europäischer Wohnkultur. Entdecken Sie zertifiziertes Yixing-Steinzeug, Song-Seladon und Maulbeerseide – zollfrei (IOSS) geliefert nach Deutschland, Österreich, Belgien und in die Schweiz.",
    hero_cta_explore: "Kollektion Entdecken →",
    hero_cta_origin: "Echtheitszertifikat",
    hero_badge_1_title: "EU-Luftfracht Express",
    hero_badge_1_sub: "DHL Express (5-8 Werktage)",
    hero_badge_2_title: "Signierte Provenienz",
    hero_badge_2_sub: "Nummeriertes Atelier-Zertifikat",
    hero_badge_3_title: "EU IOSS Zollfrei",
    hero_badge_3_sub: "Inkl. MwSt. · Keine Nachgebühren",
    hero_featured_badge: "KURATOREN-AUSWAHL · LOS NR. 01",
    hero_featured_cat: "Limitierte Atelier-Edition",
    hero_featured_title: "Meister Lin Handgefertigte Yixing Zisha Teekanne (Xishi)",
    hero_featured_desc: "Von Hand gefertigt aus 30 Jahre gereiftem Huanglongshan Purpur-Roherzton.",
    mkt_stock_xishi: "Nur noch 2 nummerierte Exemplare aus dem Herbstbrand",
    btn_add_treasury: "Werk Erwerben",
    trust_1_title: "Historische Brennöfen",
    trust_1_desc: "Direkter Erwerb von Meisterkeramikern in Jingdezhen und Yixing.",
    trust_2_title: "Museumsreife Verpackung",
    trust_2_desc: "Maßgefertigte stoßfeste Polsterung und 100% versicherter Versand in ganz Europa.",
    trust_3_title: "EU-Zollabfertigung Inklusive",
    trust_3_desc: "Alle Einfuhrabgaben sind über IOSS abgegolten. Direktlieferung ohne Zollgebühren.",
    trust_4_title: "100% Reine Naturmaterialien",
    trust_4_desc: "Bleifreie Mineralglasuren nach EU-Norm, Bio-Maulbeerseide und wildes Adlerholz.",
    pay_strip_title: "Sichere Zahlung exklusiv über PayPal & Stripe:",
    catalog_sub: "HERBST / WINTER AUSSTELLUNG",
    catalog_title: "Objekte Stiller Eleganz",
    catalog_desc: "Jedes Exponat wird für architektonische Harmonie in europäischen Wohnräumen ausgewählt.",
    tab_all: "Alle Exponate (12)",
    tab_celadon: "Song Seladon & Brennöfen",
    tab_tea: "Zisha & Teekultur",
    tab_silk: "Couture Maulbeerseide",
    tab_incense: "Räucherwerk & Bronzen",
    tab_calligraphy: "Gelehrtenkabinett",
    lm_badge: "PRIVATE SAMMLER-EINLADUNG",
    lm_title: "Treten Sie dem Casa Celadon Salon bei & Erhalten Sie 20 € Privileg",
    lm_desc: "Erhalten Sie Vorabzugang zu limitierten Ofenöffnungen und Provenienz-Dossiers.",
    lm_btn: "20 € Privileg Sichern",
    lm_privacy: "🔒 DSGVO-konform. Code [CELADON20] sofort verfügbar.",
    story_sub: "L'ART DE VIVRE",
    story_title: "Architektur der Stille: <br>Achtsame Rituale für Moderne Räume",
    story_desc: "Von Berliner Altbauwohnungen bis nach Zürich und Brüssel schätzen europäische Sammler die Haptik von unglasiertem Steinzeug und Seladon.",
    story_f1: "Handgedrehtes Mineralsteinzeug",
    story_f2: "Traditioneller Holzbrand",
    story_f3: "Signierte Atelier-Provenienz",
    reviews_sub: "SAMMLERSTIMMEN",
    reviews_title: "Geschätzt von Kunstkennern in Ganz Europa",
    faq_sub: "CONCIERGE-SERVICE",
    faq_title: "EU-Versand, IOSS-Zoll & Zahlungssicherheit",
    faq_q3: "Welche Zahlungsmethoden werden akzeptiert?",
    faq_a3: "Für höchste Sicherheit akzeptieren wir ausschließlich <strong>PayPal</strong> sowie <strong>Stripe</strong> (Visa, Mastercard, American Express & Apple Pay).",
    cart_title: "Ihre Private Auswahl",
    cart_empty: "Ihr Sammler-Portfolio ist derzeit leer.",
    btn_discover: "Katalog Entdecken",
    cart_subtotal: "Zwischensumme (Inkl. EU-MwSt.)",
    coupon_ph: "Privileg-Code (z.B. CELADON15)",
    btn_apply: "Einlösen",
    btn_checkout: "Sicher zur Kasse (PayPal / Stripe)",
    btn_clear_cart: "Auswahl Leeren",
    checkout_modal_title: "Sammler-Kasse · Casa Celadon",
    checkout_summary_title: "Bestellübersicht",
    checkout_total_label: "Gesamtbetrag (Inkl. MwSt.):",
    checkout_tax_note: "✓ EU-MwSt. & Zoll über IOSS beglichen. Keine Gebühren bei Zustellung.",
    checkout_shipping_title: "Europäische Lieferadresse",
    form_name: "Vollständiger Name",
    form_email: "E-Mail (für DHL Express Sendungsverfolgung)",
    form_country: "Lieferland",
    form_postcode: "PLZ & Ort",
    form_address: "Straße & Hausnummer",
    checkout_pay_method_title: "Zahlungsmethode Wählen (PayPal oder Stripe)",
    btn_confirm_order: "Erwerb Abschließen",
    btn_add_to_cart: "+ Werk Erwerben",
    announcement_free_ship: "🇪🇺 <strong>Kostenloser DHL Express Versand</strong> nach Europa freigeschaltet!",
    announcement_add_more: "🇪🇺 Noch <strong>{diff}</strong> bis zum kostenlosen DHL Express Versand"
  }
};

// 12 Curated Luxury Objects
const PRODUCTS = [
  {
    id: 1,
    name: "Master Lin Handcrafted Yixing Zisha Stoneware Teapot (Xishi · 200ml)",
    category: "tea",
    basePriceEUR: 185.00,
    rating: 4.9,
    reviews: 84,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=700&auto=format&fit=crop&q=80",
    tag: "Zisha Stoneware"
  },
  {
    id: 2,
    name: "Song Dynasty Longquan Celadon Gaiwan & Tasting Cups Service",
    category: "celadon",
    basePriceEUR: 110.00,
    rating: 4.9,
    reviews: 68,
    image: "https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?w=700&auto=format&fit=crop&q=80",
    tag: "Plum-Green Celadon"
  },
  {
    id: 3,
    name: "Longquan Celadon Phoenix-Ear Vase (Song Imperial Kiln Tribute)",
    category: "celadon",
    basePriceEUR: 240.00,
    rating: 5.0,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=700&auto=format&fit=crop&q=80",
    tag: "Imperial Kiln Celadon"
  },
  {
    id: 4,
    name: "Wild Hainan Botanical Agarwood Incense & Patinated Bronze Censer",
    category: "incense",
    basePriceEUR: 78.00,
    rating: 4.9,
    reviews: 53,
    image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=700&auto=format&fit=crop&q=80",
    tag: "Atelier Ritual"
  },
  {
    id: 5,
    name: "Song Ge-Kiln Iron Wire & Gold Thread Celadon Bowl",
    category: "celadon",
    basePriceEUR: 195.00,
    rating: 4.9,
    reviews: 38,
    image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?w=700&auto=format&fit=crop&q=80",
    tag: "Crackle Celadon"
  },
  {
    id: 6,
    name: "Heavyweight 30-Momme Mulberry Silk Jacquard Lounge Kimono",
    category: "silk",
    basePriceEUR: 220.00,
    rating: 4.7,
    reviews: 41,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&auto=format&fit=crop&q=80",
    tag: "Haute Soie"
  },
  {
    id: 7,
    name: "Carved Hetian Nephrite Celadon-Jade Tasting Cup (With Certificate)",
    category: "celadon",
    basePriceEUR: 320.00,
    rating: 5.0,
    reviews: 29,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700&auto=format&fit=crop&q=80",
    tag: "Imperial Nephrite"
  },
  {
    id: 8,
    name: "Scholar's Studio Four Treasures Set (Pine-Soot Ink, Duan Inkstone & Brushes)",
    category: "calligraphy",
    basePriceEUR: 95.00,
    rating: 4.8,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=700&auto=format&fit=crop&q=80",
    tag: "Cabinet Edition"
  },
  {
    id: 9,
    name: "Raw Ore Dahongpao Vermilion Clay Shipiao Teapot (Calligraphy Engraved)",
    category: "tea",
    basePriceEUR: 215.00,
    rating: 4.9,
    reviews: 46,
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=700&auto=format&fit=crop&q=80",
    tag: "Rare Ore Clay"
  },
  {
    id: 10,
    name: "Aged Mysore-Style Sandalwood Coils with Celadon Lotus Burner",
    category: "incense",
    basePriceEUR: 65.00,
    rating: 4.8,
    reviews: 58,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&auto=format&fit=crop&q=80",
    tag: "Pure Botanicals"
  },
  {
    id: 11,
    name: "100% Raw Mulberry Silk Double-Sided Suzhou Embroidered Shawl",
    category: "silk",
    basePriceEUR: 145.00,
    rating: 5.0,
    reviews: 97,
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=700&auto=format&fit=crop&q=80",
    tag: "Couture Silk"
  },
  {
    id: 12,
    name: "Song Ru-Kiln Sky-Blue Crackle Glaze Ceremonial Tea Pitcher & 6 Cups",
    category: "celadon",
    basePriceEUR: 160.00,
    rating: 5.0,
    reviews: 35,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=700&auto=format&fit=crop&q=80",
    tag: "Ru-Kiln Celadon"
  }
];

// Live European Patrons Social Proof Ticker
const EU_BUYERS = [
  { name: "Jean-Pierre M.", city: "Brussels, Belgium 🇧🇪", product: "Yixing Zisha Stoneware Teapot", time: "3 minutes ago" },
  { name: "Camille D.", city: "Paris, France 🇫🇷", product: "Suzhou Embroidered Silk Shawl", time: "7 minutes ago" },
  { name: "Hendrik V.", city: "Amsterdam, Netherlands 🇳🇱", product: "Longquan Celadon Tea Service", time: "11 minutes ago" },
  { name: "Lukas S.", city: "Munich, Germany 🇩🇪", product: "Wild Hainan Agarwood Censer", time: "14 minutes ago" },
  { name: "Charlotte L.", city: "Antwerp, Belgium 🇧🇪", product: "Ru-Kiln Sky-Blue Tea Pitcher", time: "18 minutes ago" },
  { name: "Matteo R.", city: "Zurich, Switzerland 🇨🇭", product: "Jingdezhen Cobalt Porcelain Vase", time: "22 minutes ago" }
];

let cart = JSON.parse(localStorage.getItem('casa_celadon_cart') || '[]');

// DOM Elements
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

function formatPrice(eurAmount) {
  const c = CURRENCY_RATES[currentCurrency] || CURRENCY_RATES.EUR;
  const converted = eurAmount * c.rate;
  return `${c.symbol}${converted.toFixed(2)}`;
}

function applyLanguage(lang) {
  if (!I18N[lang]) lang = 'en';
  currentLang = lang;
  const dict = I18N[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  langButtons.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  renderProducts(PRODUCTS);
  updateCartUI();
}

function renderProducts(items) {
  const dict = I18N[currentLang];
  if (items.length === 0) {
    productGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: #6b7280;">
        <p style="font-size: 1.15rem;">No exhibition lots found matching your search criteria.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = items.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-thumb">
        <span class="product-tag">${p.tag}</span>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-details">
        <span class="product-cat">${p.category.toUpperCase()}</span>
        <h3 class="product-name" title="${p.name}">${p.name}</h3>
        <div class="product-rating">
          ★ ${p.rating} <span>(${p.reviews} verified patrons)</span>
        </div>
        <div class="product-footer">
          <span class="price-current">${formatPrice(p.basePriceEUR)}</span>
          <button class="btn-add-cart" onclick="addToCart(${p.id})">
            ${dict.btn_add_to_cart}
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function getDiscountEUR(rawTotalEUR) {
  if (!activeCoupon || rawTotalEUR <= 0) return 0;
  if (activeCoupon.type === 'percent') {
    return rawTotalEUR * activeCoupon.value;
  }
  if (activeCoupon.type === 'fixedEUR') {
    return Math.min(rawTotalEUR, activeCoupon.value);
  }
  return 0;
}

function updateCartUI() {
  const dict = I18N[currentLang];
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const rawTotalEUR = cart.reduce((sum, item) => sum + (item.basePriceEUR * item.quantity), 0);
  const discountEUR = getDiscountEUR(rawTotalEUR);
  const finalTotalEUR = Math.max(0, rawTotalEUR - discountEUR);

  const c = CURRENCY_RATES[currentCurrency];
  const convertedTotal = finalTotalEUR * c.rate;

  cartCount.textContent = totalQty;
  drawerCartCount.textContent = totalQty;
  cartSubtotal.textContent = `${c.symbol}${convertedTotal.toFixed(2)}`;

  if (convertedTotal >= c.threshold) {
    shippingBanner.innerHTML = dict.announcement_free_ship;
    shippingBanner.style.background = '#d1fae5';
    shippingBanner.style.color = '#065f46';
  } else {
    const diff = c.threshold - convertedTotal;
    const diffStr = `${c.symbol}${diff.toFixed(2)}`;
    shippingBanner.innerHTML = dict.announcement_add_more.replace('{diff}', diffStr);
    shippingBanner.style.background = '#fef3c7';
    shippingBanner.style.color = '#92400e';
  }

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart-state">
        <div class="empty-icon">🏛️</div>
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
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  if (heroFeaturedPrice) {
    heroFeaturedPrice.textContent = formatPrice(PRODUCTS[0]?.basePriceEUR || 185.00);
  }

  localStorage.setItem('casa_celadon_cart', JSON.stringify(cart));
}

window.addToCart = function(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: p.id,
      name: p.name,
      basePriceEUR: p.basePriceEUR,
      image: p.image,
      quantity: 1
    });
  }

  updateCartUI();
  showToast(`Added to Portfolio: "${p.name.slice(0, 26)}..."`);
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
  showToast("Removed from portfolio");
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
  toast.innerHTML = `<span>✦</span> <div>${message}</div>`;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function openCheckoutModal() {
  if (cart.length === 0) return;
  closeCart();

  const c = CURRENCY_RATES[currentCurrency];
  const rawTotalEUR = cart.reduce((sum, item) => sum + (item.basePriceEUR * item.quantity), 0);
  const discountEUR = getDiscountEUR(rawTotalEUR);
  const netEUR = Math.max(0, rawTotalEUR - discountEUR);

  const convertedNet = netEUR * c.rate;
  const shipping = convertedNet >= c.threshold ? 0 : (12 * c.rate);
  const grandTotal = convertedNet + shipping;

  let summaryHTML = cart.map(i => `
    <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
      <span>${i.name.slice(0, 28)}... × ${i.quantity}</span>
      <strong>${c.symbol}${(i.basePriceEUR * c.rate * i.quantity).toFixed(2)}</strong>
    </div>
  `).join('');

  if (discountEUR > 0) {
    summaryHTML += `
      <div style="display: flex; justify-content: space-between; margin-top: 6px; color: #059669;">
        <span>Salon Privilege (${activeCoupon.code})</span>
        <strong>-${c.symbol}${(discountEUR * c.rate).toFixed(2)}</strong>
      </div>
    `;
  }

  summaryHTML += `
    <div style="display: flex; justify-content: space-between; margin-top: 10px; color: #4b5563;">
      <span>DHL Express Insured Air Transit (EU IOSS)</span>
      <strong>${shipping === 0 ? 'COMPLIMENTARY' : `${c.symbol}${shipping.toFixed(2)}`}</strong>
    </div>
  `;

  checkoutSummaryList.innerHTML = summaryHTML;
  checkoutGrandTotal.textContent = `${c.symbol}${grandTotal.toFixed(2)}`;
  checkoutModal.classList.add('active');
}

function closeCheckoutModal() {
  checkoutModal.classList.remove('active');
}

// Countdown Timer
function startCountdown() {
  let totalSeconds = 8 * 3600 + 42 * 60 + 19;
  const hEl = document.getElementById('timeHours');
  const mEl = document.getElementById('timeMinutes');
  const sEl = document.getElementById('timeSeconds');
  if (!hEl || !mEl || !sEl) return;

  setInterval(() => {
    if (totalSeconds <= 0) totalSeconds = 9 * 3600;
    totalSeconds--;
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    hEl.textContent = String(hrs).padStart(2, '0');
    mEl.textContent = String(mins).padStart(2, '0');
    sEl.textContent = String(secs).padStart(2, '0');
  }, 1000);
}

// Live European Sales Popup
function startSalesPopup() {
  const popup = document.getElementById('salesPopup');
  const nameEl = document.getElementById('popupName');
  const cityEl = document.getElementById('popupCity');
  const prodEl = document.getElementById('popupProduct');
  const timeEl = document.getElementById('popupTime');
  const imgEl = document.getElementById('popupImg');
  if (!popup) return;

  let idx = 0;
  setInterval(() => {
    const buyer = EU_BUYERS[idx % EU_BUYERS.length];
    const matchProd = PRODUCTS[idx % PRODUCTS.length];
    idx++;

    nameEl.textContent = buyer.name;
    cityEl.textContent = buyer.city;
    prodEl.textContent = buyer.product;
    timeEl.textContent = `${buyer.time} · Verified EU Patron`;
    if (matchProd && imgEl) imgEl.src = matchProd.image;

    popup.classList.add('show');
    setTimeout(() => popup.classList.remove('show'), 5500);
  }, 13000);
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage('en');
  startCountdown();
  startSalesPopup();

  currencySelect.addEventListener('change', (e) => {
    currentCurrency = e.target.value;
    renderProducts(PRODUCTS);
    updateCartUI();
    showToast(`Currency switched to ${currentCurrency}`);
  });

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-lang');
      applyLanguage(selected);
      const langNames = { en: 'English', fr: 'Français', nl: 'Nederlands', de: 'Deutsch' };
      showToast(`Language: ${langNames[selected] || selected.toUpperCase()}`);
    });
  });

  openCartBtn.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // Mobile / iPad Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.querySelector('.main-nav');
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('open');
      mainNav.classList.toggle('mobile-open');
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('open');
        mainNav.classList.remove('mobile-open');
      });
    });
  }

  clearCartBtn.addEventListener('click', () => {
    cart = [];
    updateCartUI();
    showToast("Portfolio cleared");
  });

  // Coupon Code Application
  const applyCouponBtn = document.getElementById('applyCouponBtn');
  const couponInput = document.getElementById('couponInput');
  const couponAppliedMsg = document.getElementById('couponAppliedMsg');

  if (applyCouponBtn && couponInput) {
    applyCouponBtn.addEventListener('click', () => {
      const code = couponInput.value.trim().toUpperCase();
      if (code === 'CELADON15') {
        activeCoupon = { code: 'CELADON15', type: 'percent', value: 0.15 };
        couponAppliedMsg.textContent = '✓ 15% Collector Privilege [CELADON15] applied!';
        couponAppliedMsg.style.color = '#8c6a23';
        updateCartUI();
      } else if (code === 'CELADON20') {
        activeCoupon = { code: 'CELADON20', type: 'fixedEUR', value: 20 };
        couponAppliedMsg.textContent = '✓ €20 Salon Privilege [CELADON20] applied!';
        couponAppliedMsg.style.color = '#8c6a23';
        updateCartUI();
      } else {
        couponAppliedMsg.textContent = 'Invalid privilege code. Try CELADON15';
        couponAppliedMsg.style.color = '#8c6a23';
      }
    });
  }

  // Lead Magnet Form
  const leadForm = document.getElementById('leadMagnetForm');
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      activeCoupon = { code: 'CELADON20', type: 'fixedEUR', value: 20 };
      updateCartUI();
      showToast("Privilege Code [CELADON20] (€20 OFF) unlocked & applied!");
      leadForm.reset();
    });
  }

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

  const handleSearch = () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      renderProducts(PRODUCTS);
      return;
    }
    const filtered = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tag.toLowerCase().includes(q)
    );
    renderProducts(filtered);
    location.href = '#collection';
  };

  searchBtn.addEventListener('click', handleSearch);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSearch();
  });

  checkoutBtn.addEventListener('click', openCheckoutModal);
  closeModalBtn.addEventListener('click', closeCheckoutModal);

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    closeCheckoutModal();
    const selectedPay = document.querySelector('input[name="payment"]:checked').value;
    const orderRef = 'CC-EU-' + Math.floor(100000 + Math.random() * 900000);

    const payLabels = {
      paypal: "PayPal Express",
      stripe: "Stripe (3D-Secure Card / Apple Pay)"
    };

    alert(`🏛️ Acquisition Confirmed — CASA CELADON\n\nDossier Reference: ${orderRef}\nPayment Gateway: ${payLabels[selectedPay] || selectedPay}\n\nThank you for your acquisition. Your provenance certificate and DHL Express tracking number will be dispatched to your email shortly.\n\nEstimated European Delivery: 5–8 business days (IOSS Duty-Paid).`);

    cart = [];
    activeCoupon = null;
    updateCartUI();
  });
});
