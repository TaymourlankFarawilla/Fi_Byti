const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '../../data/fi_byti_db.json');

const SELLER_PROFILES_DATA = [
  { id: 'sel-1', name_en: 'Amina Fayoum Clay Studio', name_ar: 'ورشة أمينة للفخار والخزف', city: 'Fayoum', gov: 'Fayoum', status: 'APPROVED', pickup: 1 },
  { id: 'sel-2', name_en: 'Nile Looms Handwoven Textiles', name_ar: 'أنوال النيل للمنسوجات اليدوية', city: 'Sohag', gov: 'Sohag', status: 'APPROVED', pickup: 1 },
  { id: 'sel-3', name_en: 'Khedive Handmade Leather', name_ar: 'الخديوي للجلود الطبيعية', city: 'Cairo', gov: 'Cairo', status: 'APPROVED', pickup: 0 },
  { id: 'sel-4', name_en: 'Siwa Oasis Salt & Silver', name_ar: 'منتجات ملح وفضيات سيوة', city: 'Siwa', gov: 'Matrouh', status: 'PENDING_VERIFICATION', pickup: 1 },
  { id: 'sel-5', name_en: 'Aswan Nubian Craft Studio', name_ar: 'ورشة النوبة لمنتجات أسوان', city: 'Aswan', gov: 'Aswan', status: 'APPROVED', pickup: 1 },
  { id: 'sel-6', name_en: 'Old Cairo Arabesque Woodwork', name_ar: 'أرابيسك القاهرة القديمة', city: 'Cairo', gov: 'Cairo', status: 'APPROVED', pickup: 1 },
  { id: 'sel-7', name_en: 'Khan El-Khalili Brass & Metal', name_ar: 'نحاسيات خان الخليلي', city: 'Cairo', gov: 'Cairo', status: 'APPROVED', pickup: 0 },
  { id: 'sel-8', name_en: 'Akhmim Heritage Weavers', name_ar: 'نسيج أخميم التراثي', city: 'Sohag', gov: 'Sohag', status: 'APPROVED', pickup: 1 },
  { id: 'sel-9', name_en: 'Tunis Village Art Studio', name_ar: 'استوديو قرية تونس للفنون', city: 'Fayoum', gov: 'Fayoum', status: 'APPROVED', pickup: 1 },
  { id: 'sel-10', name_en: 'Luxor Carved Alabaster Studio', name_ar: 'ورشة نحت الألباستر بالأقصر', city: 'Luxor', gov: 'Luxor', status: 'APPROVED', pickup: 1 },
  { id: 'sel-11', name_en: 'Alexandria Shell & Wood', name_ar: 'صدفيات وأخشاب الإسكندرية', city: 'Alexandria', gov: 'Alexandria', status: 'APPROVED', pickup: 1 },
  { id: 'sel-12', name_en: 'Qena Terracotta & Metal Guild', name_ar: 'معادن وفخار قنا', city: 'Qena', gov: 'Qena', status: 'APPROVED', pickup: 1 },
  { id: 'sel-13', name_en: 'Sinai Bedouin Leather & Metal', name_ar: 'جلود ومعادن بدو سيناء', city: 'Arish', gov: 'North Sinai', status: 'APPROVED', pickup: 0 },
  { id: 'sel-14', name_en: 'Damietta Fine Wood Carvers', name_ar: 'حفارو خشب دمياط', city: 'Damietta', gov: 'Damietta', status: 'APPROVED', pickup: 1 },
  { id: 'sel-15', name_en: 'Giza Pyramid Artisan Leather', name_ar: 'جلود الأهرامات بالجيزة', city: 'Giza', gov: 'Giza', status: 'APPROVED', pickup: 1 },
  { id: 'sel-16', name_en: 'Tanta Brassware & Metal', name_ar: 'نحاسيات ومعدنيات طنطا', city: 'Tanta', gov: 'Gharbia', status: 'APPROVED', pickup: 1 },
  { id: 'sel-17', name_en: 'Mansoura Handcarved Olive Wood', name_ar: 'أخشاب المنصورة المنحوتة', city: 'Mansoura', gov: 'Dakahlia', status: 'APPROVED', pickup: 1 },
  { id: 'sel-18', name_en: 'Port Said Maritime Metal & Wood', name_ar: 'معادن وأخشاب بورسعيد', city: 'Port Said', gov: 'Port Said', status: 'APPROVED', pickup: 1 },
  { id: 'sel-19', name_en: 'Suez Canal Artisan Guild', name_ar: 'حرفيو السويس', city: 'Suez', gov: 'Suez', status: 'APPROVED', pickup: 1 },
  { id: 'sel-20', name_en: 'Minya Heritage Carvers', name_ar: 'نحاتو التراث بالمنيا', city: 'Minya', gov: 'Minya', status: 'APPROVED', pickup: 1 },
  { id: 'sel-21', name_en: 'Beni Suef Clay & Metal Studio', name_ar: 'معادن بني سويف', city: 'Beni Suef', gov: 'Beni Suef', status: 'APPROVED', pickup: 1 },
  { id: 'sel-22', name_en: 'Asyut Silver & Wood Artisans', name_ar: 'فضيات وأخشاب أسيوط', city: 'Asyut', gov: 'Asyut', status: 'APPROVED', pickup: 1 },
  { id: 'sel-23', name_en: 'Red Sea Coral & Metalwork', name_ar: 'معادن البحر الأحمر', city: 'Hurghada', gov: 'Red Sea', status: 'APPROVED', pickup: 1 },
  { id: 'sel-24', name_en: 'Marsa Matrouh Desert Leather', name_ar: 'جلود مطروح الصحراوية', city: 'Matrouh', gov: 'Matrouh', status: 'APPROVED', pickup: 1 },
  { id: 'sel-25', name_en: 'Damanhour Loom & Wood Crafts', name_ar: 'أخشاب دمنهور', city: 'Damanhour', gov: 'Beheira', status: 'APPROVED', pickup: 1 },
  { id: 'sel-26', name_en: 'Zagazig Heritage Leather', name_ar: 'جلود الزقازيق التراثية', city: 'Zagazig', gov: 'Sharqia', status: 'APPROVED', pickup: 1 },
  { id: 'sel-27', name_en: 'Banha Brass & Copper Guild', name_ar: 'نحاسيات بنها', city: 'Banha', gov: 'Qalyubia', status: 'APPROVED', pickup: 1 },
  { id: 'sel-28', name_en: 'Kafr El-Sheikh Craft Studio', name_ar: 'حرف كفر الشيخ', city: 'Kafr El-Sheikh', gov: 'Kafr El-Sheikh', status: 'APPROVED', pickup: 1 },
  { id: 'sel-29', name_en: 'Ismailia Oasis Wood & Leather', name_ar: 'أخشاب وجلود الإسماعيلية', city: 'Ismailia', gov: 'Ismailia', status: 'PENDING_VERIFICATION', pickup: 1 },
  { id: 'sel-30', name_en: 'Fayoum Palm Wood & Metal', name_ar: 'أخشاب ومعادن الفايوم', city: 'Fayoum', gov: 'Fayoum', status: 'PENDING_VERIFICATION', pickup: 1 },
  { id: 'sel-31', name_en: 'El-Arish Sinai Artisans', name_ar: 'حرفيو العريش', city: 'Arish', gov: 'North Sinai', status: 'SUSPENDED', pickup: 0 },
  { id: 'sel-32', name_en: 'Dahab Craft Collective', name_ar: 'مجموعة دهب الحرفية', city: 'Dahab', gov: 'South Sinai', status: 'APPROVED', pickup: 1 }
];

// STRICTLY 3 MATERIALS AS REQUESTED BY USER: Wood / خشب, Metal / معدن, Leather / جلد
const MATERIALS_LIST = [
  { en: 'Wood', ar: 'خشب', catId: 'cat-wood' },
  { en: 'Metal', ar: 'معدن', catId: 'cat-jewelry' },
  { en: 'Leather', ar: 'جلد', catId: 'cat-leather' }
];

const CRAFT_DESCRIPTIONS = [
  {
    mat: 'Wood',
    names_en: ['Olive Wood Salad Bowl', 'Mother-of-Pearl Inlaid Box', 'Arabesque Carved Screen', 'Teak Serving Tray', 'Islamic Geometric Wall Plaque', 'Handcarved Wooden Lamp Base'],
    names_ar: ['وعاء سلطة من خشب الزيتون', 'علبة مجوهرات مطعمة بالصدف', 'شاشة أرابيسك خشبية منحوتة', 'صينية تقديم من خشب التيك', 'لوحة جدارية هندسية إسلامية', 'قاعدة مصباح خشبية منحوتة'],
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    mat: 'Metal',
    names_en: ['Brass Filigree Lantern', 'Sterling Silver Cartouche Pendant', 'Hand-Hammered Copper Tea Set', 'Wrought Iron Wall Sconce', 'Etched Brass Serving Tray', 'Egyptian Silver Tribal Bangle'],
    names_ar: ['فانوس نحاسي منقوش بالخرق', 'قلادة خرطوشة من الفضة الخالصة', 'طقم شاي نحاسي مطروق يدوياً', 'شمعدان جداري من الحديد المشغول', 'صينية ضيافة نحاسية محفورة', 'سوار فضي مصري تراثي'],
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    mat: 'Leather',
    names_en: ['Full-Grain Leather Tote Bag', 'Hand-Embossed Leather Pouf Ottoman', 'Camel Leather Journal Notebook', 'Woven Leather Sandals', 'Brass-Buckled Genuine Leather Belt', 'Artisan Leather Laptop Sleeve'],
    names_ar: ['حقيبة تسوق من الجلد الطبيعي الكامل', 'بوف جاف من الجلد النقش اليدوي', 'دفتر ملاحظات مغلف بجلد الجمل', 'صندل نسيج جلدي يدوي', 'حزام جلد طبيعي بإبزيم نحاسي', 'حقيبة حماية لاب توب جلدية'],
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80'
    ]
  }
];

function generateSeedData() {
  const users = [
    { id: 'usr-admin-1', email: 'admin@fibyti.eg', password_hash: 'Admin123!', full_name: 'Platform Administrator', phone_number: '+201001112233', role: 'ADMIN' },
    { id: 'usr-buyer-sarah', email: 'buyer.sarah@fibyti.eg', password_hash: 'Buyer123!', full_name: 'Sarah Mansour', phone_number: '+201099887766', role: 'BUYER' }
  ];

  const seller_profiles = [];
  SELLER_PROFILES_DATA.forEach((sp, idx) => {
    const usrId = `usr-seller-${idx + 1}`;
    users.push({
      id: usrId,
      email: idx === 0 ? 'artisan.amina@fibyti.eg' : (idx === 1 ? 'artisan.nile@fibyti.eg' : (idx === 2 ? 'artisan.tarek@fibyti.eg' : (idx === 3 ? 'artisan.siwa@fibyti.eg' : `artisan${idx + 1}@fibyti.eg`))),
      password_hash: 'Seller123!',
      full_name: sp.name_en,
      phone_number: `+2010${(10000000 + idx).toString().slice(1)}`,
      role: 'SELLER'
    });

    seller_profiles.push({
      id: sp.id,
      user_id: usrId,
      store_name: sp.name_en,
      store_name_en: sp.name_en,
      store_name_ar: sp.name_ar,
      store_bio: `Authentic handmade craft studio based in ${sp.city}, Egypt. Dedicated to preserving Egyptian heritage crafts.`,
      city: sp.city,
      governorate: sp.gov,
      address_details: `${sp.city} Artisan District, Workshop #${idx + 1}`,
      pickup_available: sp.pickup,
      status: sp.status
    });
  });

  // Generate 187 Products (Distributing ~5 to 6 products per seller across the 32 sellers)
  const products = [];
  let prodCounter = 1;

  SELLER_PROFILES_DATA.forEach((sp) => {
    // 27 sellers get 6 products, 5 sellers get 5 products = 187 products total
    const productCountForThisSeller = (prodCounter <= 162) ? 6 : 5;

    for (let p = 0; p < productCountForThisSeller; p++) {
      const matType = MATERIALS_LIST[(prodCounter + p) % 3]; // Cycles strictly Wood, Metal, Leather
      const descData = CRAFT_DESCRIPTIONS.find(d => d.mat === matType.en);
      const nameIndex = (prodCounter + p) % descData.names_en.length;

      const name_en = `${sp.name_en.split(' ')[0]} ${descData.names_en[nameIndex]}`;
      const name_ar = `${descData.names_ar[nameIndex]} من ${sp.name_ar}`;

      products.push({
        id: `prd-${prodCounter}`,
        seller_profile_id: sp.id,
        category_id: matType.catId,
        name: name_en,
        name_en: name_en,
        name_ar: name_ar,
        slug: `product-${prodCounter}-${name_en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        description: `Handcrafted with precision using high quality natural ${matType.en} in ${sp.city}, Egypt. Authentic heritage Egyptian craftwork.`,
        description_en: `Handcrafted with precision using high quality natural ${matType.en} in ${sp.city}, Egypt. Authentic heritage Egyptian craftwork.`,
        description_ar: `مصنوع يدوياً بكل إتقان باستخدام خام الـ ${matType.ar} الطبيعي العالي الجودة في مدينة ${sp.city}، مصر. قطعة تراثية مصرية أصيلة.`,
        price_egp: 450 + ((prodCounter * 37) % 2450),
        materials: matType.en, // STRICTLY Wood, Metal, or Leather
        materials_en: matType.en,
        materials_ar: matType.ar,
        size_dimensions: `${20 + (prodCounter % 40)} cm × ${15 + (prodCounter % 30)} cm`,
        weight_kg: Math.round((0.4 + (prodCounter % 15) * 0.2) * 10) / 10,
        packaging_details: 'Protective double-walled corrugated eco craft box.',
        production_time_days: 1 + (prodCounter % 5),
        stock_quantity: 5 + (prodCounter % 20),
        pickup_available: sp.pickup,
        status: 'PUBLISHED',
        primary_image: descData.images[p % descData.images.length]
      });

      prodCounter++;
    }
  });

  // Generate 25 Purchased Orders (FB-2026-1001 to FB-2026-1025)
  const orders = [];
  const PAYMENT_METHODS = ['CARD', 'WALLET', 'COD'];
  const SHIPPING_METHODS = ['EGYPT_POST', 'PRIVATE_COURIER', 'DIRECT_PICKUP'];
  const FULFILLMENT_STATUSES = ['DELIVERED', 'IN_SHIPMENT', 'CONFIRMED', 'CANCELLED'];

  for (let o = 1; o <= 25; o++) {
    const orderId = `FB-2026-${1000 + o}`;
    const pMethod = PAYMENT_METHODS[o % 3];
    const sMethod = SHIPPING_METHODS[o % 3];
    const fStatus = FULFILLMENT_STATUSES[o % 4];

    // Pick 2 seller shipments for this order
    const seller1 = SELLER_PROFILES_DATA[(o * 2) % 32];
    const seller2 = SELLER_PROFILES_DATA[(o * 2 + 1) % 32];

    const prod1 = products.find(p => p.seller_profile_id === seller1.id) || products[0];
    const prod2 = products.find(p => p.seller_profile_id === seller2.id) || products[1];

    const sub1 = prod1.price_egp;
    const sub2 = prod2.price_egp;
    const subtotal = sub1 + sub2;

    const shipCost1 = sMethod === 'DIRECT_PICKUP' ? 0 : (sMethod === 'EGYPT_POST' ? 40 : 65);
    const shipCost2 = sMethod === 'DIRECT_PICKUP' ? 0 : (sMethod === 'EGYPT_POST' ? 40 : 65);
    const totalShipping = shipCost1 + shipCost2;

    const comm1 = Math.round(sub1 * 0.02 * 100) / 100;
    const comm2 = Math.round(sub2 * 0.02 * 100) / 100;
    const totalComm = comm1 + comm2;

    const gatewayFee = pMethod === 'COD' ? 0 : Math.round((subtotal * 0.025 + 3) * 100) / 100;
    const totalAmount = subtotal + totalShipping + gatewayFee;

    orders.push({
      id: orderId,
      buyer_id: 'usr-buyer-sarah',
      status: fStatus,
      payment_method: pMethod,
      payment_status: 'PAID',
      subtotal_egp: subtotal,
      total_shipping_egp: totalShipping,
      total_gateway_fee_egp: gatewayFee,
      total_amount_egp: totalAmount,
      total_platform_commission_egp: totalComm,
      shipping_full_name: 'سارة منصور',
      shipping_phone: '+201099887766',
      shipping_address: `${10 + o} Degla Street, Road 206, Maadi`,
      shipping_city: 'القاهرة',
      shipping_governorate: 'القاهرة',
      created_at: new Date(Date.now() - o * 86400000).toISOString(),
      shipments: [
        {
          id: `shp-${o}-1`,
          seller_profile_id: seller1.id,
          store_name_en: seller1.name_en,
          store_name_ar: seller1.name_ar,
          seller_city: seller1.city,
          shipping_method: sMethod,
          shipping_cost_egp: shipCost1,
          seller_subtotal_egp: sub1,
          seller_commission_egp: comm1,
          seller_net_amount_egp: sub1 - comm1,
          fulfillment_status: fStatus,
          tracking_number: `EGPOST-${9000 + o}-${seller1.city.substring(0, 3).toUpperCase()}`,
          items: [{ id: `itm-${o}-1`, product_name_en: prod1.name_en, product_name_ar: prod1.name_ar, unit_price_egp: prod1.price_egp, quantity: 1, total_price_egp: prod1.price_egp }]
        },
        {
          id: `shp-${o}-2`,
          seller_profile_id: seller2.id,
          store_name_en: seller2.name_en,
          store_name_ar: seller2.name_ar,
          seller_city: seller2.city,
          shipping_method: sMethod,
          shipping_cost_egp: shipCost2,
          seller_subtotal_egp: sub2,
          seller_commission_egp: comm2,
          seller_net_amount_egp: sub2 - comm2,
          fulfillment_status: fStatus,
          tracking_number: `BOSTA-EX-${8000 + o}-${seller2.city.substring(0, 3).toUpperCase()}`,
          items: [{ id: `itm-${o}-2`, product_name_en: prod2.name_en, product_name_ar: prod2.name_ar, unit_price_egp: prod2.price_egp, quantity: 1, total_price_egp: prod2.price_egp }]
        }
      ]
    });
  }

  const categories = [
    { id: 'cat-pottery', name: 'Pottery & Ceramics', name_en: 'Pottery & Ceramics', name_ar: 'فخار وخزف الفايوم', slug: 'pottery-ceramics', description: 'Handcrafted Egyptian earthenware, glazed clay vases, and Fayoum pottery.', description_en: 'Handcrafted Egyptian earthenware, glazed clay vases, and Fayoum pottery.', description_ar: 'فخار مصري يدوي الصنع، فازات طين مطلية بالورنيش، ومنتجات تونس بالفايوم.', image_url: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80' },
    { id: 'cat-textiles', name: 'Handwoven Textiles', name_en: 'Handwoven Textiles', name_ar: 'منسوجات قطن أخميم', slug: 'handwoven-textiles', description: 'Authentic Akhmim cotton throws, bedspreads, and hand-loomed rugs.', description_en: 'Authentic Akhmim cotton throws, bedspreads, and hand-loomed rugs.', description_ar: 'مفارش وأغطية سرير قطنية منسوجة على النول اليدوي بسوهاج وأخميم.', image_url: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=600&q=80' },
    { id: 'cat-leather', name: 'Artisan Leathercraft', name_en: 'Artisan Leathercraft', name_ar: 'صناعات جلدية خان الخليلي', slug: 'artisan-leathercraft', description: 'Genuine Egyptian leather bags, hand-carved poufs, and footwear.', description_en: 'Genuine Egyptian leather bags, hand-carved poufs, and footwear.', description_ar: 'حقائب جلدية مصرية طبيعية، بوفات محفورة يدوياً، ومنتجات جلدية فاخرة.', image_url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80' },
    { id: 'cat-jewelry', name: 'Fine Egyptian Jewelry', name_en: 'Fine Egyptian Jewelry', name_ar: 'مجوهرات وفضيات سيوة التراثية', slug: 'fine-egyptian-jewelry', description: 'Sterling silver filigree, brass cartouches, and turquoise beadwork.', description_en: 'Sterling silver filigree, brass cartouches, and turquoise beadwork.', description_ar: 'فضيات تراثية، خراطيش نحاسية، وأعمال خرز الفيروز.', image_url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80' },
    { id: 'cat-wood', name: 'Woodwork & Carvings', name_en: 'Woodwork & Carvings', name_ar: 'حفر ونقش خشب الزيتون والصدف', slug: 'woodwork-carvings', description: 'Mother-of-pearl inlaid boxes, olive wood bowls, and Islamic geometric screens.', description_en: 'Mother-of-pearl inlaid boxes, olive wood bowls, and Islamic geometric screens.', description_ar: 'علب مطعمة بالصدف، أطباق خشب زيتون، وأرابيسك إسلامي هندسي.', image_url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80' }
  ];

  const whatsapp_logs = [
    {
      id: 'log-1001',
      order_id: 'FB-2026-1001',
      recipient_phone: '+201099887766',
      event_type: 'ORDER_STATUS_CONFIRMED',
      payload_json: JSON.stringify({ messaging_product: 'whatsapp', to: '201099887766', type: 'template' }, null, 2),
      status: 'DEMO_SIMULATED',
      is_demo_mode: 1,
      status_message: 'Demo Mode: Notification logged.',
      created_at: new Date().toISOString()
    }
  ];

  const database_backups = [
    { id: 'bkp-1', filename: 'fi_byti_backup_2026-11-23.db', file_size: 18742, backup_type: 'AUTOMATED_DAILY', created_at: new Date().toISOString() }
  ];

  const seller_verification_docs = [
    { id: 'doc-siwa-id', seller_profile_id: 'sel-4', original_filename: 'Fatima_Siwa_National_ID.pdf', file_type: 'application/pdf', file_size: 1572864, uploaded_at: new Date().toISOString() }
  ];

  return {
    categories,
    users,
    seller_profiles,
    seller_verification_docs,
    products,
    orders,
    whatsapp_logs,
    database_backups
  };
}

function initDb() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const initialData = generateSeedData();
  fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
  console.log('Database successfully seeded!');
}

function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    initDb();
  }
  const raw = fs.readFileSync(DB_FILE, 'utf8');
  return JSON.parse(raw);
}

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

module.exports = {
  initDb,
  readDb,
  writeDb
};
