/* script.js — Fully Fixed & Global Scope */

// --- COMPLETE PRODUCTS DATABASE (120+ items: 20+ per category) ---
const products = [
    // --- ELECTRONICS (20 products) ---
    { id: 1, name: "Nova Minimalist ANC Headphones", category: "Electronics", price: 18999, oldPrice: 24999, rating: 4.8, reviewsCount: 142, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Immerse yourself in pure acoustic excellence with aerospace-grade aluminum and 40-hour battery life." },
    { id: 2, name: "Ergonomic Mechanical Keyboard", category: "Electronics", price: 11299, oldPrice: 13999, rating: 4.9, reviewsCount: 260, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Precision-engineered wireless mechanical keyboard with hot-swappable switches and CNC aluminum chassis." },
    { id: 3, name: "Ultra-Slim 4K Monitor 27\"", category: "Electronics", price: 32999, oldPrice: 39999, rating: 4.7, reviewsCount: 89, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Stunning color accuracy, USB-C power delivery, and frameless minimalist aesthetic for professionals." },
    { id: 4, name: "Wireless Charging Desk Pad", category: "Electronics", price: 3499, oldPrice: 4599, rating: 4.6, reviewsCount: 112, image: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Smooth PU leather desk mat with integrated 15W fast wireless charging zone for your smartphone and earbuds." },
    { id: 5, name: "Smart Ambient Light Bar", category: "Electronics", price: 4999, oldPrice: 6499, rating: 4.5, reviewsCount: 74, image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Syncs with your screen and music to create immersive background illumination for your workspace." },
    { id: 6, name: "Compact Portable Power Bank 20k", category: "Electronics", price: 3999, oldPrice: 4999, rating: 4.8, reviewsCount: 195, image: "https://images.unsplash.com/photo-1609592424097-d86ee2b3e839?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "High-capacity 100W PD fast charging power bank capable of powering laptops and phones simultaneously." },
    { id: 7, name: "True Wireless Earbuds Pro", category: "Electronics", price: 9999, oldPrice: 12999, rating: 4.7, reviewsCount: 230, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: true, description: "Spatial audio, adaptive noise cancellation, and crystal-clear microphone clarity in a sleek charging case." },
    { id: 8, name: "Minimalist USB-C Hub 7-in-1", category: "Electronics", price: 4299, oldPrice: 5499, rating: 4.6, reviewsCount: 88, image: "https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Space-gray anodized aluminum multiport adapter featuring 4K HDMI, USB 3.0, SD card readers, and 100W PD." },
    { id: 9, name: "Smart Fitness Tracking Ring", category: "Electronics", price: 14999, oldPrice: 17999, rating: 4.4, reviewsCount: 65, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Discreet titanium smart ring monitoring sleep, heart rate, body temperature, and daily activity." },
    { id: 10, name: "HD Mini Projector 1080p", category: "Electronics", price: 21999, oldPrice: 27999, rating: 4.7, reviewsCount: 104, image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Compact smart projector with built-in streaming apps, autofocus, and auto-keystone correction." },
    { id: 11, name: "Nova Precision Smartwatch", category: "Electronics", price: 16999, oldPrice: 21999, rating: 4.8, reviewsCount: 190, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "AMOLED display with advanced health metrics and 7-day battery life." },
    { id: 12, name: "Dual-Driver Bluetooth Speaker", category: "Electronics", price: 6499, oldPrice: 8499, rating: 4.6, reviewsCount: 115, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Waterproof portable speaker with rich bass and 360-degree sound dispersion." },
    { id: 13, name: "Ergonomic Vertical Mouse", category: "Electronics", price: 3299, oldPrice: 4299, rating: 4.7, reviewsCount: 88, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Designed to reduce wrist strain with natural hand positioning and adjustable DPI." },
    { id: 14, name: "MagSafe Desktop Charging Stand", category: "Electronics", price: 2999, oldPrice: 3999, rating: 4.8, reviewsCount: 134, image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Weighted aluminum stand for fast magnetic wireless charging." },
    { id: 15, name: "Noise-Isolating Gaming Headset", category: "Electronics", price: 7999, oldPrice: 9999, rating: 4.6, reviewsCount: 150, image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Hi-Res audio drivers with memory foam ear cushions and detachable broadcast mic." },
    { id: 16, name: "Smart LED Desk Lamp", category: "Electronics", price: 3999, oldPrice: 4999, rating: 4.9, reviewsCount: 210, image: "https://images.unsplash.com/photo-1534349762230-10cad436af93?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Adjustable color temperature, wireless charging base, and auto-dimming sensor." },
    { id: 17, name: "Portable SSD 1TB NVMe", category: "Electronics", price: 9499, oldPrice: 12999, rating: 4.9, reviewsCount: 175, image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: true, description: "Lightning-fast read/write speeds up to 1050MB/s in a pocket-sized rugged enclosure." },
    { id: 18, name: "Smart Wi-Fi Security Camera", category: "Electronics", price: 4499, oldPrice: 5999, rating: 4.5, reviewsCount: 95, image: "https://images.unsplash.com/photo-1557324232-b8917d3c3d6f?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "2K resolution with night vision, motion tracking, and encrypted cloud storage." },
    { id: 19, name: "Digital Drawing Tablet", category: "Electronics", price: 12999, oldPrice: 15999, rating: 4.7, reviewsCount: 82, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Battery-free stylus with 8192 pressure levels for digital creators and designers." },
    { id: 20, name: "Smart Air Purifier Desktop", category: "Electronics", price: 6999, oldPrice: 8999, rating: 4.8, reviewsCount: 160, image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "True HEPA filter capturing 99.97% of airborne allergens and pollutants for clean air." },

    // --- FASHION (20 products) ---
    { id: 21, name: "Organic Cashmere Oversized Sweater", category: "Fashion", price: 7499, oldPrice: 9999, rating: 4.9, reviewsCount: 98, image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Spun from 100% sustainable Mongolian cashmere for ultimate softness and everyday elegance." },
    { id: 22, name: "Tailored Linen Blazer", category: "Fashion", price: 9499, oldPrice: 12999, rating: 4.5, reviewsCount: 64, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Expertly tailored from premium French flax linen. Lightweight and breathable." },
    { id: 23, name: "Minimalist Heavyweight Cotton Hoodie", category: "Fashion", price: 4299, oldPrice: 5499, rating: 4.8, reviewsCount: 175, image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Crafted from 450gsm organic cotton fleece with brushed interior and structured double-layer hood." },
    { id: 24, name: "Relaxed Fit Pleated Trousers", category: "Fashion", price: 5199, oldPrice: 6799, rating: 4.7, reviewsCount: 110, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Effortless draping trousers crafted from Japanese stretch twill for superior comfort and refined structure." },
    { id: 25, name: "Classic Organic Oxford Shirt", category: "Fashion", price: 3899, oldPrice: 4899, rating: 4.8, reviewsCount: 142, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Timeless button-down crafted from breathable organic cotton with mother-of-pearl buttons." },
    { id: 26, name: "Water-Resistant Trench Coat", category: "Fashion", price: 12999, oldPrice: 16999, rating: 4.9, reviewsCount: 88, image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: true, description: "Sophisticated double-breasted trench coat with weather-resistant gabardine weave and belted waist." },
    { id: 27, name: "Merino Wool Turtleneck", category: "Fashion", price: 6299, oldPrice: 7999, rating: 4.7, reviewsCount: 95, image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Extra-fine Italian merino wool turtleneck offering lightweight warmth and sleek silhouette layering." },
    { id: 28, name: "Structured Denim Jacket", category: "Fashion", price: 6899, oldPrice: 8499, rating: 4.6, reviewsCount: 118, image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Vintage-washed rigid selvedge denim jacket with clean minimalist hardware and timeless cut." },
    { id: 29, name: "Silk Slip Dress", category: "Fashion", price: 8499, oldPrice: 10999, rating: 4.9, reviewsCount: 72, image: "https://images.unsplash.com/photo-1502716119720-b23a93e5fb1b?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Luxurious pure mulberry silk midi slip dress featuring delicate bias-cut styling and adjustable straps." },
    { id: 30, name: "Utility Bomber Jacket", category: "Fashion", price: 9999, oldPrice: 12999, rating: 4.7, reviewsCount: 130, image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Padded flight satin bomber jacket with matte black hardware and minimalist ribbed collar." },
    { id: 31, name: "Slim-Fit Stretch Chinos", category: "Fashion", price: 3499, oldPrice: 4499, rating: 4.6, reviewsCount: 155, image: "https://images.unsplash.com/photo-1473966968600-fa809b869a1a?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Versatile cotton twill chinos with comfortable stretch for work or weekend." },
    { id: 32, name: "Chunky Knit Cardigan", category: "Fashion", price: 5999, oldPrice: 7499, rating: 4.8, reviewsCount: 84, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Cozy oversized cardigan with horn buttons and deep front pockets." },
    { id: 33, name: "Pima Cotton Crewneck Tee", category: "Fashion", price: 1799, oldPrice: 2299, rating: 4.9, reviewsCount: 310, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Peruvian Pima cotton tee with silky hand-feel and permanent shape retention." },
    { id: 34, name: "Pleated Midi Skirt", category: "Fashion", price: 4199, oldPrice: 5299, rating: 4.7, reviewsCount: 76, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Flowing pleated midi skirt with comfortable elastic waistband and fluid movement." },
    { id: 35, name: "Structured Wool Overcoat", category: "Fashion", price: 15999, oldPrice: 19999, rating: 4.9, reviewsCount: 115, image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: true, description: "Heavyweight virgin wool blend coat with notched lapels and tailored silhouette." },
    { id: 36, name: "Ribbed Knit Turtleneck Dress", category: "Fashion", price: 6999, oldPrice: 8999, rating: 4.8, reviewsCount: 92, image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Body-contouring ribbed knit dress offering sophisticated warmth and effortless style." },
    { id: 37, name: "Classic Denim Overalls", category: "Fashion", price: 5499, oldPrice: 6999, rating: 4.5, reviewsCount: 60, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Relaxed fit denim overalls crafted from durable indigo cotton with adjustable straps." },
    { id: 38, name: "Silk Satin Blouse", category: "Fashion", price: 5299, oldPrice: 6799, rating: 4.7, reviewsCount: 81, image: "https://images.unsplash.com/photo-1564257631407-4deb1f99b992?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Lustrous silk satin blouse with subtle button cuffs and elegant drape." },
    { id: 39, name: "Performance Track Jacket", category: "Fashion", price: 4499, oldPrice: 5799, rating: 4.6, reviewsCount: 104, image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Moisture-wicking athletic jacket with zip pockets and sleek modern cut." },
    { id: 40, name: "Quilted Lightweight Puffer", category: "Fashion", price: 7999, oldPrice: 9999, rating: 4.8, reviewsCount: 140, image: "https://images.unsplash.com/photo-1544923246-77307dd658cb?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Compact insulated puffer jacket designed for transitional weather layering." },

    // --- ACCESSORIES (20 products) ---
    { id: 41, name: "Minimalist Chronograph Watch", category: "Accessories", price: 12499, oldPrice: 15999, rating: 4.7, reviewsCount: 215, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Swiss movement in matte black stainless steel with interchangeable Italian leather straps." },
    { id: 42, name: "Full-Grain Leather Tote Bag", category: "Accessories", price: 14999, oldPrice: 18999, rating: 4.9, reviewsCount: 128, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Vegetable-tanned leather tote with laptop compartment and reinforced handles." },
    { id: 43, name: "Polarized Titanium Sunglasses", category: "Accessories", price: 6999, oldPrice: 8999, rating: 4.8, reviewsCount: 94, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Ultra-lightweight Japanese titanium frames fitted with anti-reflective polarized lenses." },
    { id: 44, name: "Minimalist Slim Cardholder", category: "Accessories", price: 2199, oldPrice: 2899, rating: 4.8, reviewsCount: 180, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "RFID-blocking premium leather cardholder designed for front-pocket convenience." },
    { id: 45, name: "Pure Silk Pocket Square", category: "Accessories", price: 1299, oldPrice: 1699, rating: 4.6, reviewsCount: 45, image: "https://images.unsplash.com/photo-1589810635657-232948483d98?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Hand-rolled edge pure silk pocket square with subtle geometric jacquard weave." },
    { id: 46, name: "Matte Black Cufflinks", category: "Accessories", price: 2499, oldPrice: 3299, rating: 4.7, reviewsCount: 58, image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Architectural stainless steel cufflinks with durable matte physical vapor deposition finish." },
    { id: 47, name: "Woven Leather Belt", category: "Accessories", price: 3499, oldPrice: 4499, rating: 4.7, reviewsCount: 112, image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: true, description: "Intricately hand-woven calfskin leather belt with brushed nickel buckle." },
    { id: 48, name: "Cashmere Ribbed Beanie", category: "Accessories", price: 2899, oldPrice: 3699, rating: 4.9, reviewsCount: 84, image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Pure Mongolian cashmere ribbed beanie offering supreme warmth without bulk." },
    { id: 49, name: "Minimalist Leather Backpack", category: "Accessories", price: 11999, oldPrice: 15499, rating: 4.8, reviewsCount: 160, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Sleek commuter backpack with padded 16-inch laptop sleeve and weather-resistant zippers." },
    { id: 50, name: "Stainless Steel Travel Flask", category: "Accessories", price: 2299, oldPrice: 2999, rating: 4.8, reviewsCount: 135, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Double-wall vacuum insulated bottle keeping drinks ice cold for 24 hours or hot for 12." },
    { id: 51, name: "Classic Leather Portfolio", category: "Accessories", price: 6999, oldPrice: 8999, rating: 4.7, reviewsCount: 72, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Sleek document folder crafted from premium leather with brass zip closure." },
    { id: 52, name: "Silk Twill Scarf", category: "Accessories", price: 3199, oldPrice: 3999, rating: 4.9, reviewsCount: 65, image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Luxurious Italian silk scarf featuring minimalist abstract motif." },
    { id: 53, name: "Matte Titanium Money Clip", category: "Accessories", price: 1599, oldPrice: 1999, rating: 4.6, reviewsCount: 110, image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Ultra-slim spring-loaded money clip securely holding cash and essential cards." },
    { id: 54, name: "Leather Crossbody Sling Bag", category: "Accessories", price: 5999, oldPrice: 7499, rating: 4.8, reviewsCount: 140, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: true, description: "Compact everyday sling bag with quick-access magnetic buckle and premium leather." },
    { id: 55, name: "Genuine Leather Keychain", category: "Accessories", price: 899, oldPrice: 1199, rating: 4.5, reviewsCount: 90, image: "https://images.unsplash.com/photo-1629814486980-d9d59cf54359?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Minimalist loop keychain crafted from vegetable-tanned leather and solid brass hardware." },
    { id: 56, name: "Gold-Plated Minimalist Ring", category: "Accessories", price: 2199, oldPrice: 2799, rating: 4.7, reviewsCount: 55, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Hand-polished 18k gold vermeil band with smooth curved profile." },
    { id: 57, name: "Travel Passport Holder", category: "Accessories", price: 1899, oldPrice: 2399, rating: 4.8, reviewsCount: 125, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Protective leather passport wallet with boarding pass slot and RFID blocking." },
    { id: 58, name: "Tortoiseshell Eyeglass Frames", category: "Accessories", price: 4999, oldPrice: 6499, rating: 4.6, reviewsCount: 78, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Vintage-inspired optical frames crafted from Italian Mazzucchelli acetate." },
    { id: 59, name: "Canvas Duffle Weekender Bag", category: "Accessories", price: 8999, oldPrice: 11999, rating: 4.9, reviewsCount: 165, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Heavyweight cotton canvas duffle bag with leather trim and detachable shoulder strap." },
    { id: 60, name: "Minimalist Tie Clip", category: "Accessories", price: 1199, oldPrice: 1499, rating: 4.7, reviewsCount: 42, image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Clean polished sterling silver tie bar designed for sharp formal styling." },

    // --- HOME & LIVING (20 products) ---
    { id: 61, name: "Handcrafted Ceramic Pour-Over Set", category: "Home & Living", price: 3299, oldPrice: 4299, rating: 4.9, reviewsCount: 76, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Includes ceramic dripper, borosilicate glass carafe, and reusable stainless steel micro-filter." },
    { id: 62, name: "Minimalist Brass Desk Lamp", category: "Home & Living", price: 5499, oldPrice: 6999, rating: 4.7, reviewsCount: 92, image: "https://images.unsplash.com/photo-1534349762230-10cad436af93?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Brushed brass architectural lamp with touch brightness controls and warm LED lighting." },
    { id: 63, name: "Pure Scented Soy Candle", category: "Home & Living", price: 1899, oldPrice: 2499, rating: 4.8, reviewsCount: 156, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800", badge: "Organic", isNew: false, description: "Hand-poured natural soy wax with essential oils of sandalwood, amber, and cedarwood." },
    { id: 64, name: "Waffle-Weave Organic Linen Throw", category: "Home & Living", price: 4599, oldPrice: 5999, rating: 4.8, reviewsCount: 88, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Pre-washed stonewashed organic linen throw blanket offering luxurious texture and drape." },
    { id: 65, name: "Minimalist Concrete Planter", category: "Home & Living", price: 1499, oldPrice: 1999, rating: 4.6, reviewsCount: 114, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Hand-cast architectural concrete planter with drainage tray for indoor succulents and herbs." },
    { id: 66, name: "Solid Walnut Serving Tray", category: "Home & Living", price: 3899, oldPrice: 4999, rating: 4.9, reviewsCount: 62, image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Carved from sustainable American walnut with natural oil finish and elegant integrated handles." },
    { id: 67, name: "Japanese Cast Iron Teapot", category: "Home & Living", price: 4299, oldPrice: 5499, rating: 4.8, reviewsCount: 105, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: false, description: "Traditional Tetsubin cast iron teapot with enameled interior and stainless steel infuser basket." },
    { id: 68, name: "Aromatherapy Ultrasonic Diffuser", category: "Home & Living", price: 3499, oldPrice: 4499, rating: 4.7, reviewsCount: 130, image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Matte ceramic essential oil diffuser featuring ambient LED glow and whisper-quiet operation." },
    { id: 69, name: "Geometric Wool Area Rug", category: "Home & Living", price: 16999, oldPrice: 21999, rating: 4.9, reviewsCount: 44, image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Hand-tufted New Zealand wool rug with understated minimalist geometric pattern." },
    { id: 70, name: "Matte Black Cutlery Set 24-Pc", category: "Home & Living", price: 6999, oldPrice: 8999, rating: 4.8, reviewsCount: 96, image: "https://images.unsplash.com/photo-1584346142754-a3928131d279?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Forged stainless steel flatware set with sophisticated matte black titanium coating." },
    { id: 71, name: "Handblown Glass Vase", category: "Home & Living", price: 2799, oldPrice: 3499, rating: 4.7, reviewsCount: 54, image: "https://images.unsplash.com/photo-1581783342894-3ee465337a74?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Artisan-crafted smoky grey borosilicate glass vase with organic contours." },
    { id: 72, name: "Organic Cotton Bath Towel Set", category: "Home & Living", price: 3499, oldPrice: 4499, rating: 4.9, reviewsCount: 118, image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Plush 700 GSM long-staple Turkish cotton towels with exceptional absorbency." },
    { id: 73, name: "Minimalist Wall Clock", category: "Home & Living", price: 2999, oldPrice: 3899, rating: 4.6, reviewsCount: 68, image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Silent sweep quartz movement housed in a brushed aluminum bezel with minimalist dial." },
    { id: 74, name: "Marble Mortar and Pestle", category: "Home & Living", price: 2199, oldPrice: 2799, rating: 4.8, reviewsCount: 95, image: "https://images.unsplash.com/photo-1590794056226-77efefb5f7f2?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Heavy-duty polished natural white marble grinding set for herbs and spices." },
    { id: 75, name: "Set of 4 Stoneware Mugs", category: "Home & Living", price: 1999, oldPrice: 2599, rating: 4.9, reviewsCount: 145, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Hand-glazed ceramic mugs with comfortable ergonomic handles and earthy matte finish." },
    { id: 76, name: "Bedside Wooden Storage Caddy", category: "Home & Living", price: 2499, oldPrice: 3199, rating: 4.7, reviewsCount: 70, image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Organize your bedside essentials in style with solid oak valet tray." },
    { id: 77, name: "Brass Geometric Bookends", category: "Home & Living", price: 3199, oldPrice: 3999, rating: 4.6, reviewsCount: 52, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Heavy solid brass book stoppers featuring striking architectural angles." },
    { id: 78, name: "Eco Soy Wax Pillar Candle", category: "Home & Living", price: 1299, oldPrice: 1699, rating: 4.8, reviewsCount: 88, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800", badge: "Organic", isNew: false, description: "Unscented architectural bubble pillar candle crafted from clean-burning vegan wax." },
    { id: 79, name: "Teak Wood Salad Bowl Set", category: "Home & Living", price: 4199, oldPrice: 5299, rating: 4.9, reviewsCount: 64, image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Hand-carved sustainable Indonesian teak serving bowl with matching servers." },
    { id: 80, name: "Minimalist Velvet Cushion Cover", category: "Home & Living", price: 1199, oldPrice: 1599, rating: 4.7, reviewsCount: 110, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Plush cotton velvet pillow cover with concealed zipper closure and rich texture." },

    // --- BEAUTY (20 products) ---
    { id: 81, name: "Botanical Hydrating Facial Serum", category: "Beauty", price: 2499, oldPrice: 3199, rating: 4.6, reviewsCount: 110, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800", badge: "Organic", isNew: true, description: "Formulated with pure hyaluronic acid, niacinamide, and cold-pressed botanical extracts." },
    { id: 82, name: "Organic Rosehip Facial Oil", category: "Beauty", price: 1899, oldPrice: 2499, rating: 4.8, reviewsCount: 145, image: "https://images.unsplash.com/photo-1608248597359-9d56247c1b4a?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Cold-pressed organic rosehip seed oil rich in essential fatty acids and vitamins for radiant skin." },
    { id: 83, name: "Revitalizing Eye Cream with Caffeine", category: "Beauty", price: 2199, oldPrice: 2899, rating: 4.7, reviewsCount: 98, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Depuffs and brightens the delicate eye area with green tea extract and antioxidant peptides." },
    { id: 84, name: "Natural Bamboo Gua Sha Tool", category: "Beauty", price: 999, oldPrice: 1499, rating: 4.9, reviewsCount: 185, image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Hand-carved authentic jade stone facial massage tool for lymphatic drainage and contouring." },
    { id: 85, name: "Exfoliating AHA/BHA Facial Cleanser", category: "Beauty", price: 1699, oldPrice: 2199, rating: 4.8, reviewsCount: 130, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Gentle daily clarifying cleanser with glycolic and salicylic acid for smooth, clear pores." },
    { id: 86, name: "Nourishing Shea Body Butter", category: "Beauty", price: 1499, oldPrice: 1999, rating: 4.7, reviewsCount: 88, image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=800", badge: "Organic", isNew: false, description: "Whipped organic shea butter infused with vanilla bean and sweet almond oil for intense hydration." },
    { id: 87, name: "Mineral Sunscreen SPF 50+", category: "Beauty", price: 1999, oldPrice: 2599, rating: 4.9, reviewsCount: 210, image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Invisible non-nano zinc oxide broad-spectrum sunscreen with zero white cast and velvet finish." },
    { id: 88, name: "Ceramide Barrier Repair Cream", category: "Beauty", price: 2799, oldPrice: 3499, rating: 4.9, reviewsCount: 165, image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Rich restorative moisturizer fortified with five essential ceramides and soothing centella asiatica." },
    { id: 89, name: "Pure Argan Hair Repair Mask", category: "Beauty", price: 2299, oldPrice: 2999, rating: 4.8, reviewsCount: 115, image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: true, description: "Deep conditioning Moroccan argan oil hair mask that restores shine, strength, and elasticity." },
    { id: 90, name: "Botanical Lip Treatment Balm", category: "Beauty", price: 899, oldPrice: 1199, rating: 4.7, reviewsCount: 190, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Ultra-conditioning organic lip balm with cupuacu butter, squalane, and soothing peppermint." },
    { id: 91, name: "Vitamin C Brightening Mist", category: "Beauty", price: 1599, oldPrice: 1999, rating: 4.8, reviewsCount: 120, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Energizing facial mist packed with antioxidant citrus extracts and Kakadu plum." },
    { id: 92, name: "Detoxifying Green Tea Clay Mask", category: "Beauty", price: 1799, oldPrice: 2299, rating: 4.7, reviewsCount: 104, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800", badge: "Organic", isNew: false, description: "Purifying French green clay mask infused with matcha green tea and aloe vera." },
    { id: 93, name: "Herbal Scalp Treatment Oil", category: "Beauty", price: 1999, oldPrice: 2599, rating: 4.9, reviewsCount: 85, image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: true, description: "Nourishing rosemary and peppermint scalp oil to stimulate healthy hair follicles." },
    { id: 94, name: "Hydrating Overnight Sleep Mask", category: "Beauty", price: 2499, oldPrice: 3199, rating: 4.8, reviewsCount: 132, image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Intense moisture-recovery gel mask that plumps and recharges skin while you sleep." },
    { id: 95, name: "Gentle Konjac Facial Sponge", category: "Beauty", price: 699, oldPrice: 999, rating: 4.6, reviewsCount: 160, image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "100% natural vegetable fiber sponge for ultra-gentle daily exfoliation." },
    { id: 96, name: "Aromatherapy Bath Salts", category: "Beauty", price: 1399, oldPrice: 1799, rating: 4.8, reviewsCount: 94, image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=800", badge: "Organic", isNew: false, description: "Epsom and Himalayan pink salt soak infused with calming lavender and eucalyptus." },
    { id: 97, name: "Nail Care & Cuticle Elixir", category: "Beauty", price: 1199, oldPrice: 1499, rating: 4.7, reviewsCount: 75, image: "https://images.unsplash.com/photo-1608248597359-9d56247c1b4a?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Nourishing jojoba and vitamin E oil blend for healthy nails and soft cuticles." },
    { id: 98, name: "Pure Jojoba Carrier Oil", category: "Beauty", price: 1699, oldPrice: 2199, rating: 4.9, reviewsCount: 112, image: "https://images.unsplash.com/photo-1608248597359-9d56247c1b4a?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Golden cold-pressed organic jojoba oil mimicking skin's natural sebum." },
    { id: 99, name: "Illuminating Highlighter Drops", category: "Beauty", price: 1899, oldPrice: 2399, rating: 4.7, reviewsCount: 80, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Liquid pearl highlighter infused with botanical squalane for a lit-from-within glow." },
    { id: 100, name: "Soothing Chamomile Toner", category: "Beauty", price: 1499, oldPrice: 1899, rating: 4.8, reviewsCount: 108, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Alcohol-free calming floral water toner balancing skin pH after cleansing." },

    // --- FOOTWEAR (20 products) ---
    { id: 101, name: "Urban Leather Low-Top Sneakers", category: "Footwear", price: 8999, oldPrice: 11499, rating: 4.8, reviewsCount: 184, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: false, description: "Supple calfskin leather sneakers with cushioned footbeds for all-day city exploration." },
    { id: 102, name: "Ergonomic Running Shoes", category: "Footwear", price: 10999, oldPrice: 13999, rating: 4.9, reviewsCount: 310, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: true, description: "Responsive cushioning and lightweight agility with breathable knit uppers." },
    { id: 103, name: "Minimalist Suede Chelsea Boots", category: "Footwear", price: 12999, oldPrice: 16499, rating: 4.8, reviewsCount: 142, image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Luxurious water-resistant Italian suede boots with elastic side gussets and comfortable stacked heel." },
    { id: 104, name: "Classic Leather Loafers", category: "Footwear", price: 9999, oldPrice: 12999, rating: 4.7, reviewsCount: 96, image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Hand-stitched full-grain leather loafers offering timeless refinement and flexible comfort." },
    { id: 105, name: "Canvas Slip-On Sneakers", category: "Footwear", price: 4299, oldPrice: 5499, rating: 4.6, reviewsCount: 120, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Breathable organic cotton canvas slip-ons with vulcanized rubber outsoles for casual ease." },
    { id: 106, name: "Waterproof Hiking Boots", category: "Footwear", price: 14999, oldPrice: 18999, rating: 4.9, reviewsCount: 175, image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Rugged yet lightweight trail boots featuring waterproof membrane and high-traction Vibram soles." },
    { id: 107, name: "Minimalist Leather Slides", category: "Footwear", price: 3899, oldPrice: 4999, rating: 4.5, reviewsCount: 85, image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Contoured footbed sandals crafted from vegetable-tanned leather for effortless summer lounging." },
    { id: 108, name: "High-Top Court Sneakers", category: "Footwear", price: 9499, oldPrice: 11999, rating: 4.7, reviewsCount: 112, image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Retro-inspired high-top sneakers with premium leather uppers and padded ankle support." },
    { id: 109, name: "Merino Wool Knit Runners", category: "Footwear", price: 9999, oldPrice: 12499, rating: 4.8, reviewsCount: 148, image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Temperature-regulating merino wool sneakers that can be worn comfortably without socks." },
    { id: 110, name: "Formal Brogue Oxford Shoes", category: "Footwear", price: 13999, oldPrice: 17999, rating: 4.9, reviewsCount: 90, image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Impeccably crafted full-grain leather brogues with traditional medallion toe perforation and Goodyear welt." },
    { id: 111, name: "Suede Driving Moccasins", category: "Footwear", price: 7999, oldPrice: 9999, rating: 4.7, reviewsCount: 76, image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Soft Italian suede moccasins with rubber pebble outsoles for supreme driving comfort." },
    { id: 112, name: "Waterproof Rain Boots", category: "Footwear", price: 5999, oldPrice: 7499, rating: 4.6, reviewsCount: 65, image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Glossy finish waterproof rubber boots with moisture-wicking cotton lining." },
    { id: 113, name: "Leather Monk Strap Shoes", category: "Footwear", price: 14499, oldPrice: 18499, rating: 4.8, reviewsCount: 58, image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Double monk strap dress shoes crafted with burnished calf leather." },
    { id: 114, name: "Athletic Training Cross-Trainers", category: "Footwear", price: 9499, oldPrice: 11999, rating: 4.9, reviewsCount: 190, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800", badge: "Trending", isNew: true, description: "Stable flat-soled trainers designed for heavy lifting and agility workouts." },
    { id: 115, name: "Classic Leather Derby Shoes", category: "Footwear", price: 11999, oldPrice: 14999, rating: 4.7, reviewsCount: 82, image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Versatile open-lacing Derby shoes in polished black calfskin." },
    { id: 116, name: "Padded Recovery Slides", category: "Footwear", price: 2999, oldPrice: 3999, rating: 4.8, reviewsCount: 165, image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Ultra-cushioned recovery sandals designed to relieve post-workout foot fatigue." },
    { id: 117, name: "Quilted Winter Snow Boots", category: "Footwear", price: 11999, oldPrice: 15499, rating: 4.9, reviewsCount: 92, image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=800", badge: "New", isNew: true, description: "Fleece-lined winter boots with waterproof shells and heavy snow grip." },
    { id: 118, name: "Minimalist Knit Slip-Ons", category: "Footwear", price: 6499, oldPrice: 8299, rating: 4.6, reviewsCount: 110, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800", badge: "", isNew: false, description: "Stretch-knit slip-on shoes engineered for effortless airport travel and daily wear." },
    { id: 119, name: "Platform Leather Sneakers", category: "Footwear", price: 9299, oldPrice: 11999, rating: 4.7, reviewsCount: 134, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800", badge: "Popular", isNew: false, description: "Elevated platform sole sneakers crafted with smooth leather uppers." },
    { id: 120, name: "Classic Penny Loafers", category: "Footwear", price: 10499, oldPrice: 13499, rating: 4.8, reviewsCount: 118, image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=800", badge: "Bestseller", isNew: false, description: "Traditional preppy penny loafers with hand-sewn moc toe construction." }
];

// --- STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('nova_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('nova_wishlist')) || [];
let currentCategory = 'All';
let currentSort = 'featured';
let searchQuery = '';
let currentView = 'home';

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    updateBadges();
    applyFiltersAndSort();
    setupEventListeners();
});

// --- EVENT LISTENERS SETUP ---
function setupEventListeners() {
    const searchToggleBtn = document.getElementById('search-toggle-btn');
    const searchOverlay = document.getElementById('search-overlay');
    const searchCloseBtn = document.getElementById('search-close-btn');
    const liveSearchInput = document.getElementById('live-search-input');

    if (searchToggleBtn && searchOverlay) {
        searchToggleBtn.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            if (liveSearchInput) liveSearchInput.focus();
        });
    }

    if (searchCloseBtn && searchOverlay) {
        searchCloseBtn.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
            if (liveSearchInput) liveSearchInput.value = '';
            searchQuery = '';
            applyFiltersAndSort();
        });
    }

    if (liveSearchInput) {
        liveSearchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            if (currentView !== 'shop') {
                navigateTo('shop');
            }
            applyFiltersAndSort();
        });
    }

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileBackdrop = document.getElementById('mobile-backdrop');
    const closeMobileDrawerBtn = document.getElementById('close-mobile-drawer');

    if (mobileMenuBtn && mobileDrawer && mobileBackdrop) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileDrawer.classList.add('active');
            mobileBackdrop.classList.add('active');
        });
    }

    if (closeMobileDrawerBtn) {
        closeMobileDrawerBtn.addEventListener('click', closeMobileDrawer);
    }
    
    if (mobileBackdrop) {
        mobileBackdrop.addEventListener('click', () => {
            closeMobileDrawer();
            closeAllDrawers();
        });
    }
}

function closeMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-backdrop');
    if (drawer) drawer.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
}

// --- NAVIGATION & ROUTING (Global Scope) ---
window.navigateTo = function(viewId) {
    currentView = viewId;
    
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.remove('active');
    });

    const target = document.getElementById(`view-${viewId}`);
    if (target) {
        target.classList.add('active');
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- FILTERING & SORTING LOGIC (Global Scope) ---
window.filterCategory = function(category, btnElement) {
    currentCategory = category;
    
    if (btnElement) {
        document.querySelectorAll('.pill').forEach(pill => pill.classList.remove('active'));
        btnElement.classList.add('active');
    }

    applyFiltersAndSort();
}

window.filterByCategory = function(categoryName) {
    currentCategory = categoryName;
    
    document.querySelectorAll('.pill').forEach(pill => {
        if (pill.textContent.trim() === categoryName) {
            pill.classList.add('active');
        } else {
            pill.classList.remove('active');
        }
    });
    applyFiltersAndSort();
}

window.sortProducts = function(sortType) {
    currentSort = sortType;
    applyFiltersAndSort();
}

function applyFiltersAndSort() {
    let result = [...products];

    if (currentCategory !== 'All') {
        if (currentCategory === 'New Arrivals') {
            result = result.filter(item => item.isNew);
        } else {
            result = result.filter(item => item.category === currentCategory);
        }
    }

    if (searchQuery) {
        result = result.filter(item => 
            item.name.toLowerCase().includes(searchQuery) ||
            item.category.toLowerCase().includes(searchQuery) ||
            item.description.toLowerCase().includes(searchQuery)
        );
    }

    switch (currentSort) {
        case 'price-low':
            result.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            result.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
            break;
        case 'popularity':
            result.sort((a, b) => b.rating - a.rating);
            break;
        default:
            break;
    }

    const infoBar = document.getElementById('active-filters-info');
    const statusText = document.getElementById('filter-status-text');
    if (currentCategory !== 'All' || searchQuery !== '') {
        if (infoBar) infoBar.style.display = 'flex';
        if (statusText) statusText.textContent = `Showing ${result.length} results for: ${currentCategory !== 'All' ? currentCategory : ''} ${searchQuery ? `"${searchQuery}"` : ''}`;
    } else {
        if (infoBar) infoBar.style.display = 'none';
    }

    renderProducts(result);
}

function renderProducts(itemsToRender) {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-state');

    if (!grid) return;
    grid.innerHTML = '';

    if (itemsToRender.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        return;
    } else {
        if (emptyState) emptyState.style.display = 'none';
    }

    itemsToRender.forEach(product => {
        const isWishlisted = wishlist.some(item => item.id === product.id);
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container" onclick="openProductDetail(${product.id})">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <button class="wishlist-icon-btn ${isWishlisted ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})" aria-label="Wishlist">
                    <i data-lucide="heart"></i>
                </button>
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'">
            </div>
            <div class="product-content">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title" onclick="openProductDetail(${product.id})">${product.name}</h3>
                <div class="product-rating">
                    <i data-lucide="star"></i>
                    <span>${product.rating} (${product.reviewsCount})</span>
                </div>
                <div class="product-footer">
                    <div class="product-price-box">
                        <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                        ${product.oldPrice ? `<span class="product-old-price">₹${product.oldPrice.toLocaleString('en-IN')}</span>` : ''}
                    </div>
                    <button class="add-to-cart-card-btn" onclick="addToCart(${product.id})" aria-label="Add to cart">
                        <i data-lucide="shopping-bag"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

window.clearAllFilters = function() {
    currentCategory = 'All';
    searchQuery = '';
    currentSort = 'featured';
    
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = 'featured';

    document.querySelectorAll('.pill').forEach((pill, idx) => {
        if (idx === 0) pill.classList.add('active');
        else pill.classList.remove('active');
    });

    const liveSearchInput = document.getElementById('live-search-input');
    if (liveSearchInput) liveSearchInput.value = '';

    const searchOverlay = document.getElementById('search-overlay');
    if (searchOverlay) searchOverlay.classList.remove('active');

    applyFiltersAndSort();
}

// --- PRODUCT DETAILS VIEW ---
window.openProductDetail = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const container = document.getElementById('product-detail-content');
    if (!container) return;

    container.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'">
        </div>
        <div class="product-detail-info">
            <span class="product-category">${product.category}</span>
            <h1>${product.name}</h1>
            <div class="product-detail-meta">
                <div class="product-rating">
                    <i data-lucide="star"></i>
                    <span>${product.rating} Rating (${product.reviewsCount} verified reviews)</span>
                </div>
                ${product.badge ? `<span class="product-badge" style="position:static;">${product.badge}</span>` : ''}
            </div>
            <div class="product-detail-price-box">
                <span class="product-detail-price">₹${product.price.toLocaleString('en-IN')}</span>
                ${product.oldPrice ? `<span class="product-detail-old-price">₹${product.oldPrice.toLocaleString('en-IN')}</span>` : ''}
            </div>
            <p class="product-detail-description">${product.description}</p>
            
            <div class="product-actions-group">
                <div class="quantity-selector">
                    <button onclick="decrementDetailQty()">-</button>
                    <span id="detail-qty">1</span>
                    <button onclick="incrementDetailQty()">+</button>
                </div>
                <button class="btn btn-primary" onclick="addDetailedToCart(${product.id})" style="flex-grow:1; justify-content:center;">
                    <i data-lucide="shopping-bag"></i> Add to Bag
                </button>
                <button class="action-btn" onclick="toggleWishlist(${product.id})" id="detail-wishlist-btn" title="Save to Wishlist">
                    <i data-lucide="heart"></i>
                </button>
            </div>

            <div class="product-extra-meta">
                <span><i data-lucide="truck" style="width:16px;height:16px;display:inline;margin-right:8px;"></i> Free shipping on orders over ₹2,999</span>
                <span><i data-lucide="refresh-cw" style="width:16px;height:16px;display:inline;margin-right:8px;"></i> 30-day effortless return policy</span>
                <span><i data-lucide="shield-check" style="width:16px;height:16px;display:inline;margin-right:8px;"></i> 2-Year official NOVA. warranty</span>
            </div>
        </div>
    `;

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    navigateTo('product-detail');
}

let detailQty = 1;
window.incrementDetailQty = function() {
    detailQty++;
    const qtyEl = document.getElementById('detail-qty');
    if (qtyEl) qtyEl.textContent = detailQty;
}
window.decrementDetailQty = function() {
    if (detailQty > 1) {
        detailQty--;
        const qtyEl = document.getElementById('detail-qty');
        if (qtyEl) qtyEl.textContent = detailQty;
    }
}

window.addDetailedToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += detailQty;
    } else {
        cart.push({ ...product, quantity: detailQty });
    }

    saveCart();
    showToast(`Added ${detailQty} item(s) to your bag`);
    detailQty = 1;
    openCartDrawer();
}

// --- CART FUNCTIONALITY ---
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    showToast(`Added "${product.name}" to your bag`);
    openCartDrawer();
}

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCartDrawer();
}

window.updateCartQty = function(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        renderCartDrawer();
    }
}

function saveCart() {
    localStorage.setItem('nova_cart', JSON.stringify(cart));
    updateBadges();
}

function renderCartDrawer() {
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    const countEl = document.getElementById('cart-drawer-count');
    const footer = document.getElementById('cart-footer');

    if (!container) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (countEl) countEl.textContent = totalItems;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="drawer-empty">
                <i data-lucide="shopping-bag"></i>
                <p>Your shopping bag is empty.</p>
                <button class="btn btn-primary" onclick="closeCartDrawer(); navigateTo('shop');" style="margin-top:16px;">Start Shopping</button>
            </div>
        `;
        if (subtotalEl) subtotalEl.textContent = '₹0';
        if (footer) footer.style.display = 'none';
        if (typeof lucide !== 'undefined') lucide.createIcons();
        return;
    }

    if (footer) footer.style.display = 'block';
    container.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const itemEl = document.createElement('div');
        itemEl.className = 'drawer-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="drawer-item-img" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'">
            <div class="drawer-item-details">
                <h4 class="drawer-item-title">${item.name}</h4>
                <div class="drawer-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                <div class="drawer-item-actions">
                    <div class="qty-control">
                        <button onclick="updateCartQty(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQty(${item.id}, 1)">+</button>
                    </div>
                    <span class="remove-item-btn" onclick="removeFromCart(${item.id})">Remove</span>
                </div>
            </div>
        `;
        container.appendChild(itemEl);
    });

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

window.openCartDrawer = function() {
    renderCartDrawer();
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (drawer) drawer.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
}

window.closeCartDrawer = function() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (drawer) drawer.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
}

// --- WISHLIST FUNCTIONALITY ---
window.toggleWishlist = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const index = wishlist.findIndex(item => item.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`Removed from wishlist`);
    } else {
        wishlist.push(product);
        showToast(`Added to wishlist`);
    }

    saveWishlist();
    applyFiltersAndSort();
    if (currentView === 'product-detail') {
        openProductDetail(productId);
    }
}

window.removeFromWishlist = function(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    renderWishlistDrawer();
    applyFiltersAndSort();
}

function saveWishlist() {
    localStorage.setItem('nova_wishlist', JSON.stringify(wishlist));
    updateBadges();
}

function renderWishlistDrawer() {
    const container = document.getElementById('wishlist-items-container');
    const countEl = document.getElementById('wishlist-drawer-count');

    if (!container) return;

    if (countEl) countEl.textContent = wishlist.length;

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="drawer-empty">
                <i data-lucide="heart"></i>
                <p>Your wishlist is empty.</p>
                <button class="btn btn-primary" onclick="closeWishlistDrawer(); navigateTo('shop');" style="margin-top:16px;">Explore Items</button>
            </div>
        `;
        if (typeof lucide !== 'undefined') lucide.createIcons();
        return;
    }

    container.innerHTML = '';
    wishlist.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'drawer-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="drawer-item-img" style="cursor:pointer;" onclick="closeWishlistDrawer(); openProductDetail(${item.id});" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'">
            <div class="drawer-item-details">
                <h4 class="drawer-item-title" style="cursor:pointer;" onclick="closeWishlistDrawer(); openProductDetail(${item.id});">${item.name}</h4>
                <div class="drawer-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                <div class="drawer-item-actions">
                    <button class="btn btn-primary" style="padding: 6px 12px; font-size:12px;" onclick="addToCart(${item.id}); removeFromWishlist(${item.id}); closeWishlistDrawer(); openCartDrawer();">Move to Bag</button>
                    <span class="remove-item-btn" onclick="removeFromWishlist(${item.id})">Remove</span>
                </div>
            </div>
        `;
        container.appendChild(itemEl);
    });

    if (typeof lucide !== 'undefined') lucide.createIcons();
}

window.openWishlistDrawer = function() {
    renderWishlistDrawer();
    const drawer = document.getElementById('wishlist-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (drawer) drawer.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
}

window.closeWishlistDrawer = function() {
    const drawer = document.getElementById('wishlist-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (drawer) drawer.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
}

window.closeAllDrawers = function() {
    closeCartDrawer();
    closeWishlistDrawer();
    closeMobileDrawer();
}

// --- BADGES UPDATE ---
function updateBadges() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const wishlistCount = wishlist.length;

    const cartBadge = document.getElementById('cart-count');
    const wishlistBadge = document.getElementById('wishlist-count');

    if (cartBadge) cartBadge.textContent = cartCount;
    if (wishlistBadge) wishlistBadge.textContent = wishlistCount;
}

// --- NEWSLETTER FORM SUBMISSION ---
window.handleNewsletterSubmit = function(e) {
    e.preventDefault();
    const emailInput = document.getElementById('newsletter-email');
    const msgEl = document.getElementById('newsletter-message');
    if (!emailInput || !msgEl) return;

    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        msgEl.textContent = "Please enter a valid email address.";
        msgEl.className = "newsletter-message error";
        return;
    }

    msgEl.textContent = "Thank you for subscribing! Check your inbox for your 10% welcome code.";
    msgEl.className = "newsletter-message success";
    emailInput.value = '';
}

// --- TOAST NOTIFICATIONS ---
function showToast(message) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    if (!toast || !msgEl) return;

    msgEl.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}