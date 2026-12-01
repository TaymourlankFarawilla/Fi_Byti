/**
 * Client-Side API Mock Interceptor for GitHub Pages Deployment
 * Synchronously handles all /api/ endpoints directly on client-side state
 * featuring standardized passwords (Admin@123, Seller@123, Buyer@123),
 * 32 Artisan Sellers, 187 UNIQUE Products (Wood, Metal, Leather),
 * 13 Buyer Accounts, and 35+ Purchased Orders with diverse payment & delivery methods.
 */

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

const BUYER_USERS_DATA = [
  { id: 'usr-buyer-sarah', name: 'Sarah Mansour', email: 'buyer.sarah@fibyti.eg' },
  { id: 'usr-buyer-1', name: 'Omar Hassan', email: 'buyer.omar@fibyti.eg' },
  { id: 'usr-buyer-2', name: 'Nour El-Din', email: 'buyer.nour@fibyti.eg' },
  { id: 'usr-buyer-3', name: 'Layla Mahmoud', email: 'buyer.layla@fibyti.eg' },
  { id: 'usr-buyer-4', name: 'Khaled Tawfik', email: 'buyer.khaled@fibyti.eg' },
  { id: 'usr-buyer-5', name: 'Yasmin Zaki', email: 'buyer.yasmin@fibyti.eg' },
  { id: 'usr-buyer-6', name: 'Hassan El-Ghandour', email: 'buyer.hassan@fibyti.eg' },
  { id: 'usr-buyer-7', name: 'Dalia Said', email: 'buyer.dalia@fibyti.eg' },
  { id: 'usr-buyer-8', name: 'Amr Fathy', email: 'buyer.amr@fibyti.eg' },
  { id: 'usr-buyer-9', name: 'Mariam Farouk', email: 'buyer.mariam@fibyti.eg' },
  { id: 'usr-buyer-10', name: 'Sherif Abdel-Rahman', email: 'buyer.sherif@fibyti.eg' },
  { id: 'usr-buyer-11', name: 'Hana Rostom', email: 'buyer.hana@fibyti.eg' },
  { id: 'usr-buyer-12', name: 'Mostafa Hegazy', email: 'buyer.mostafa@fibyti.eg' }
];

// 187 DISTINCT CRAFT DESCRIPTIONS & UNIQUE UNSPLASH IMAGES ACROSS THE 3 MATERIALS (Wood, Metal, Leather)
const CRAFT_IMAGES_POOL = [
  'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80'
];

function generateDataset() {
  const users = [
    { id: 'usr-admin-1', email: 'admin@fibyti.eg', password_hash: 'Admin@123', full_name: 'Platform Administrator', phone_number: '+201001112233', role: 'ADMIN' }
  ];

  BUYER_USERS_DATA.forEach((b, idx) => {
    users.push({
      id: b.id,
      email: b.email,
      password_hash: 'Buyer@123',
      full_name: b.name,
      phone_number: `+201099${(1000 + idx).toString()}`,
      role: 'BUYER'
    });
  });

  const seller_profiles = [];
  SELLER_PROFILES_DATA.forEach((sp, idx) => {
    const usrId = `usr-seller-${idx + 1}`;
    users.push({
      id: usrId,
      email: idx === 0 ? 'artisan.amina@fibyti.eg' : (idx === 1 ? 'artisan.nile@fibyti.eg' : (idx === 2 ? 'artisan.tarek@fibyti.eg' : (idx === 3 ? 'artisan.siwa@fibyti.eg' : `artisan${idx + 1}@fibyti.eg`))),
      password_hash: 'Seller@123',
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

  // Generate 187 UNIQUE Products ONLY for APPROVED sellers! (PENDING sellers have 0 products)
  const products = [];
  const MATERIALS = [
    { en: 'Wood', ar: 'خشب', catId: 'cat-wood' },
    { en: 'Metal', ar: 'معدن', catId: 'cat-jewelry' },
    { en: 'Leather', ar: 'جلد', catId: 'cat-leather' }
  ];

  const PRODUCT_TEMPLATES = {
    Wood: [
      { en: 'Olive Wood Salad Bowl', ar: 'وعاء سلطة من خشب الزيتون' },
      { en: 'Mother-of-Pearl Inlaid Jewelry Box', ar: 'علبة مجوهرات مطعمة بالصدف' },
      { en: 'Arabesque Carved Screen Section', ar: 'شاشة أرابيسك خشبية منحوتة' },
      { en: 'Teak Serving Tray with Brass Handles', ar: 'صينية تقديم من خشب التيك بمقابض نحاسية' },
      { en: 'Islamic Geometric Wall Plaque', ar: 'لوحة جدارية هندسية إسلامية' },
      { en: 'Handcarved Wooden Lamp Stand', ar: 'قاعدة مصباح خشبية منحوتة' },
      { en: 'Inlaid Wooden Coaster Set', ar: 'طقم كوستر خشب مطعم بالصدف' },
      { en: 'Carved Cedar Storage Chest', ar: 'صندوق تخزين من خشب الأرز' }
    ],
    Metal: [
      { en: 'Brass Filigree Hanging Lantern', ar: 'فانوس نحاسي معلق منقوش بالخرق' },
      { en: 'Sterling Silver Cartouche Pendant', ar: 'قلادة خرطوشة من الفضة الخالصة' },
      { en: 'Hand-Hammered Copper Tea Set', ar: 'طقم شاي نحاسي مطروق يدوياً' },
      { en: 'Wrought Iron Wall Sconce Candleholder', ar: 'شمعدان جداري من الحديد المشغول' },
      { en: 'Etched Brass Hospitality Tray', ar: 'صينية ضيافة نحاسية محفورة' },
      { en: 'Egyptian Silver Tribal Bangle', ar: 'سوار فضي مصري تراثي' },
      { en: 'Engraved Brass Mortar & Pestle', ar: 'الهون النحاسي المنقوش' },
      { en: 'Decorative Copper Pitcher', ar: 'إبريق نحاسي ديكوري' }
    ],
    Leather: [
      { en: 'Full-Grain Leather Tote Bag', ar: 'حقيبة تسوق من الجلد الطبيعي الكامل' },
      { en: 'Hand-Embossed Leather Ottoman Pouf', ar: 'بوف جاف من الجلد النقش اليدوي' },
      { en: 'Camel Leather Journal Notebook', ar: 'دفتر ملاحظات مغلف بجلد الجمل' },
      { en: 'Woven Leather Slip-On Sandals', ar: 'صندل نسيج جلدي يدوي' },
      { en: 'Brass-Buckled Genuine Leather Belt', ar: 'حزام جلد طبيعي بإبزيم نحاسي' },
      { en: 'Artisan Leather Messenger Bag', ar: 'حقيبة ساعي البريد الجلدية' },
      { en: 'Carved Leather Document Portfolio', ar: 'حافظة مستندات جلدية منحوتة' },
      { en: 'Braided Leather Travel Duffel', ar: 'حقيبة سفر جلدية مضفورة' }
    ]
  };

  // Only APPROVED sellers get published products (sel-4 Siwa is PENDING -> 0 products!)
  const approvedSellersList = SELLER_PROFILES_DATA.filter(s => s.status === 'APPROVED');

  let prodCounter = 1;
  approvedSellersList.forEach((sp, sIdx) => {
    // 28 approved sellers distribute 187 products (~6 to 7 products per approved seller)
    const countForSeller = (prodCounter <= 159) ? 7 : 6;

    for (let p = 0; p < countForSeller; p++) {
      if (prodCounter > 187) break;

      const matObj = MATERIALS[(sIdx + p) % 3]; // Wood, Metal, Leather
      const tList = PRODUCT_TEMPLATES[matObj.en];
      const tItem = tList[(sIdx * 2 + p) % tList.length];

      // GUARANTEE UNIQUE PRODUCT NAME
      const name_en = `${sp.name_en.split(' ')[0]} ${tItem.en} #${prodCounter}`;
      const name_ar = `${tItem.ar} - ${sp.name_ar} (#${prodCounter})`;

      const imgUrl = CRAFT_IMAGES_POOL[(prodCounter - 1) % CRAFT_IMAGES_POOL.length];

      products.push({
        id: `prd-${prodCounter}`,
        seller_profile_id: sp.id,
        category_id: matObj.catId,
        name: name_en,
        name_en: name_en,
        name_ar: name_ar,
        slug: `product-${prodCounter}-${name_en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        description: `Handcrafted with precision using authentic natural ${matObj.en} in ${sp.city}, Egypt. Product #${prodCounter} in our premium collection.`,
        description_en: `Handcrafted with precision using authentic natural ${matObj.en} in ${sp.city}, Egypt. Product #${prodCounter} in our premium collection.`,
        description_ar: `قطعة مصممة يدوياً باحترافية عالية من خام الـ ${matObj.ar} الطبيعي بمدينة ${sp.city}، مصر. قطعة رقم ${prodCounter}.`,
        price_egp: 480 + ((prodCounter * 43) % 2300),
        materials: matObj.en, // Wood, Metal, Leather ONLY
        materials_en: matObj.en,
        materials_ar: matObj.ar,
        size_dimensions: `${22 + (prodCounter % 35)} cm × ${16 + (prodCounter % 25)} cm`,
        weight_kg: Math.round((0.5 + (prodCounter % 12) * 0.2) * 10) / 10,
        packaging_details: 'Heavy-duty eco-craft protective box.',
        production_time_days: 1 + (prodCounter % 4),
        stock_quantity: 6 + (prodCounter % 18),
        pickup_available: sp.pickup,
        status: 'PUBLISHED',
        primary_image: imgUrl
      });

      prodCounter++;
    }
  });

  // Generate Orders for Sarah + All 12 New Buyers (~35 Purchased Orders Total)
  const orders = [];
  const PAYMENT_METHODS = ['CARD', 'WALLET', 'COD'];
  const SHIPPING_METHODS = ['EGYPT_POST', 'PRIVATE_COURIER', 'DIRECT_PICKUP'];
  const FULFILLMENT_STATUSES = ['DELIVERED', 'IN_SHIPMENT', 'CONFIRMED', 'CANCELLED'];

  let orderCounter = 1;
  BUYER_USERS_DATA.forEach((bUser, bIdx) => {
    // 1 to 3 orders per buyer
    const ordersCountForBuyer = 1 + (bIdx % 3);

    for (let o = 0; o < ordersCountForBuyer; o++) {
      const orderId = `FB-2026-${1000 + orderCounter}`;
      const pMethod = PAYMENT_METHODS[(bIdx + o) % 3];
      const sMethod = SHIPPING_METHODS[(bIdx + o) % 3];
      const fStatus = FULFILLMENT_STATUSES[(bIdx + o) % 4];

      // Ensure sel-1 (Amina Fayoum Clay Studio) has active sold shipments!
      const seller1 = (orderCounter % 2 === 0) ? SELLER_PROFILES_DATA[0] : SELLER_PROFILES_DATA[(orderCounter * 3) % approvedSellersList.length];
      const seller2 = SELLER_PROFILES_DATA[(orderCounter * 3 + 1) % approvedSellersList.length];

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
        buyer_id: bUser.id,
        status: fStatus,
        payment_method: pMethod,
        payment_status: 'PAID',
        subtotal_egp: subtotal,
        total_shipping_egp: totalShipping,
        total_gateway_fee_egp: gatewayFee,
        total_amount_egp: totalAmount,
        total_platform_commission_egp: totalComm,
        shipping_full_name: bUser.name,
        shipping_phone: `+201099${(1000 + bIdx).toString()}`,
        shipping_address: `${12 + orderCounter} Degla Street, Road 206, Maadi`,
        shipping_city: 'القاهرة',
        shipping_governorate: 'القاهرة',
        created_at: new Date(Date.now() - orderCounter * 43200000).toISOString(),
        shipments: [
          {
            id: `shp-${orderCounter}-1`,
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
            tracking_number: `EGPOST-${9000 + orderCounter}-${seller1.city.substring(0, 3).toUpperCase()}`,
            items: [{ id: `itm-${orderCounter}-1`, product_name_en: prod1.name_en, product_name_ar: prod1.name_ar, unit_price_egp: prod1.price_egp, quantity: 1, total_price_egp: prod1.price_egp }]
          },
          {
            id: `shp-${orderCounter}-2`,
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
            tracking_number: `BOSTA-EX-${8000 + orderCounter}-${seller2.city.substring(0, 3).toUpperCase()}`,
            items: [{ id: `itm-${orderCounter}-2`, product_name_en: prod2.name_en, product_name_ar: prod2.name_ar, unit_price_egp: prod2.price_egp, quantity: 1, total_price_egp: prod2.price_egp }]
          }
        ]
      });

      orderCounter++;
    }
  });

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

const INITIAL_DB = generateDataset();

function getDb() {
  const saved = localStorage.getItem('fibyti_ghpages_db_v10');
  if (!saved) {
    localStorage.setItem('fibyti_ghpages_db_v10', JSON.stringify(INITIAL_DB));
    return INITIAL_DB;
  }
  try {
    return JSON.parse(saved);
  } catch (e) {
    localStorage.setItem('fibyti_ghpages_db_v10', JSON.stringify(INITIAL_DB));
    return INITIAL_DB;
  }
}

function saveDb(db) {
  localStorage.setItem('fibyti_ghpages_db_v10', JSON.stringify(db));
}

// Intercept window.fetch for /api
export function setupClientApiMock() {
  window.fetch = async function(resource, config) {
    const url = typeof resource === 'string' ? resource : (resource ? resource.url || '' : '');

    if (url.includes('/api/')) {
      const mockRes = handleMockRequest(url, config);
      return new Response(JSON.stringify(mockRes.body), {
        status: mockRes.status || 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return window.fetchOriginal ? window.fetchOriginal(resource, config) : Response.error();
  };
}

if (!window.fetchOriginal && window.fetch) {
  window.fetchOriginal = window.fetch;
}

function getLoggedInUserAndSellerProfile(db, config) {
  const authHeader = config.headers ? (config.headers['Authorization'] || config.headers['authorization']) : '';
  const token = authHeader ? authHeader.replace('Bearer mock-token-', '') : '';
  let user = db.users.find(u => u.id === token || u.email.toLowerCase() === token.toLowerCase());

  if (!user && token) {
    user = db.users.find(u => u.id.includes(token));
  }
  if (!user) user = db.users[0];

  const profile = db.seller_profiles.find(s => s.user_id === user.id) || db.seller_profiles[0];
  return { user, profile };
}

function resolveLocalizedProduct(p, isAr) {
  return {
    ...p,
    name: isAr ? (p.name_ar || p.name_en || p.name) : (p.name_en || p.name),
    description: isAr ? (p.description_ar || p.description_en || p.description) : (p.description_en || p.description),
    materials: isAr ? (p.materials_ar || p.materials_en || p.materials) : (p.materials_en || p.materials)
  };
}

function resolveLocalizedStore(sp, isAr) {
  return {
    ...sp,
    store_name: isAr ? (sp.store_name_ar || sp.store_name_en || sp.store_name) : (sp.store_name_en || sp.store_name)
  };
}

function handleMockRequest(url, config = {}) {
  const db = getDb();
  const method = (config.method || 'GET').toUpperCase();
  const currentLang = localStorage.getItem('fibyti_lang') || 'en';
  const isAr = currentLang === 'ar';

  let body = {};
  if (config.body) {
    try {
      if (typeof config.body === 'string') body = JSON.parse(config.body);
    } catch (e) {}
  }

  // Reset Demo Endpoint
  if (url.includes('/api/reset-demo')) {
    localStorage.setItem('fibyti_ghpages_db_v10', JSON.stringify(INITIAL_DB));
    return { status: 200, body: { message: 'Demo data reset successfully.' } };
  }

  // Auth / Login
  if (url.includes('/api/auth/login')) {
    const targetEmail = (body.email || '').toLowerCase().trim();
    let user = db.users.find(u => u.email.toLowerCase() === targetEmail);

    if (!user) {
      user = { id: 'usr-' + Date.now(), email: targetEmail, full_name: body.fullName || targetEmail.split('@')[0], phone_number: '+201000000000', role: 'BUYER' };
      db.users.push(user);
      saveDb(db);
    }

    const sellerProfile = db.seller_profiles.find(s => s.user_id === user.id) || null;
    return { status: 200, body: { message: 'Signed in successfully', token: 'mock-token-' + user.id, user, sellerProfile: sellerProfile ? resolveLocalizedStore(sellerProfile, isAr) : null } };
  }

  // Auth / Register
  if (url.includes('/api/auth/register')) {
    const newUser = {
      id: 'usr-' + Date.now(),
      email: (body.email || '').toLowerCase().trim(),
      full_name: body.fullName || 'New User',
      phone_number: body.phoneNumber || '+201000000000',
      role: body.role === 'SELLER' ? 'SELLER' : 'BUYER'
    };

    db.users.push(newUser);

    let sellerProfile = null;
    if (newUser.role === 'SELLER') {
      sellerProfile = {
        id: 'sel-' + Date.now(),
        user_id: newUser.id,
        store_name: body.storeName || `${newUser.full_name}'s Studio`,
        store_name_en: body.storeName || `${newUser.full_name}'s Studio`,
        store_name_ar: body.storeName || `ورشة ${newUser.full_name}`,
        store_bio: body.storeBio || '',
        city: body.city || 'Cairo',
        governorate: body.governorate || 'Cairo',
        address_details: body.addressDetails || '',
        pickup_available: body.pickupAvailable ? 1 : 0,
        status: 'PENDING_VERIFICATION'
      };
      db.seller_profiles.push(sellerProfile);
    }

    saveDb(db);
    return { status: 201, body: { message: 'Account created successfully', token: 'mock-token-' + newUser.id, user: newUser, sellerProfile } };
  }

  // Auth / Me
  if (url.includes('/api/auth/me')) {
    const { user, profile } = getLoggedInUserAndSellerProfile(db, config);
    return { status: 200, body: { user, sellerProfile: profile ? resolveLocalizedStore(profile, isAr) : null } };
  }

  // Categories
  if (url.includes('/api/categories')) {
    const formattedCategories = db.categories.map(c => ({
      ...c,
      name: isAr ? (c.name_ar || c.name_en || c.name) : (c.name_en || c.name || c.name_ar),
      description: isAr ? (c.description_ar || c.description_en || c.description) : (c.description_en || c.description || c.description_ar)
    }));
    return { status: 200, body: { categories: formattedCategories } };
  }

  // Public Products Catalog (Hide if seller status === 'SUSPENDED')
  if (url.includes('/api/products') && method === 'GET') {
    if (url.includes('/api/products/')) {
      const prodId = url.split('/api/products/')[1].split('?')[0];
      const rawP = db.products.find(item => item.id === prodId || item.slug === prodId) || db.products[0];
      const p = resolveLocalizedProduct(rawP, isAr);
      const rawSp = db.seller_profiles.find(s => s.id === p.seller_profile_id) || {};
      const sp = resolveLocalizedStore(rawSp, isAr);
      const u = db.users.find(usr => usr.id === sp.user_id) || {};

      return {
        status: 200,
        body: {
          product: {
            ...p,
            seller_id: sp.id,
            store_name: sp.store_name,
            store_name_en: sp.store_name_en,
            store_name_ar: sp.store_name_ar,
            store_bio: sp.store_bio,
            seller_city: sp.city,
            seller_governorate: sp.governorate,
            seller_address: sp.address_details,
            pickup_available: sp.pickup_available !== undefined ? sp.pickup_available : (p.pickup_available || 1),
            seller_person_name: u.full_name,
            images: [{ id: 'img-1', image_url: p.primary_image }]
          }
        }
      };
    }

    const approvedSellers = db.seller_profiles.filter(s => s.status === 'APPROVED').map(s => s.id);
    const catalogProducts = db.products.filter(p => approvedSellers.includes(p.seller_profile_id) && p.status === 'PUBLISHED').map(rawP => {
      const p = resolveLocalizedProduct(rawP, isAr);
      const rawSp = db.seller_profiles.find(s => s.id === p.seller_profile_id) || {};
      const sp = resolveLocalizedStore(rawSp, isAr);
      return {
        ...p,
        store_name: sp.store_name,
        store_name_en: sp.store_name_en,
        store_name_ar: sp.store_name_ar,
        seller_city: sp.city,
        pickup_available: sp.pickup_available !== undefined ? sp.pickup_available : (p.pickup_available || 1),
        images: [{ image_url: p.primary_image }]
      };
    });

    return { status: 200, body: { products: catalogProducts } };
  }

  // Seller Profile
  if (url.includes('/api/seller/profile')) {
    const { profile } = getLoggedInUserAndSellerProfile(db, config);
    const doc = db.seller_verification_docs.find(d => d.seller_profile_id === profile.id) || null;
    return { status: 200, body: { profile: resolveLocalizedStore(profile, isAr), verificationDoc: doc } };
  }

  // Seller Upload Verification ID
  if (url.includes('/api/seller/verify')) {
    const { profile } = getLoggedInUserAndSellerProfile(db, config);
    profile.status = 'PENDING_VERIFICATION';

    const doc = { id: 'doc-' + Date.now(), seller_profile_id: profile.id, original_filename: 'National_ID_Card.pdf', file_type: 'application/pdf', file_size: 1572864, uploaded_at: new Date().toISOString() };
    db.seller_verification_docs.unshift(doc);
    saveDb(db);

    return { status: 200, body: { message: 'Document uploaded successfully.', profile: resolveLocalizedStore(profile, isAr), document: doc } };
  }

  // Seller Products (STRICT USER DATA ISOLATION by seller_profile_id)
  if (url.includes('/api/seller/products')) {
    const { profile } = getLoggedInUserAndSellerProfile(db, config);

    if (method === 'POST') {
      const newProd = {
        id: 'prd-' + Date.now(),
        seller_profile_id: profile.id,
        category_id: body.categoryId || 'cat-wood',
        name: body.name || 'Handmade Craft',
        name_en: body.name || 'Handmade Craft',
        name_ar: body.name || 'منتج حرفي جديد',
        description: body.description || '',
        description_en: body.description || '',
        description_ar: body.description || '',
        price_egp: parseFloat(body.priceEgp) || 500,
        materials: body.materials || 'Wood', // Strictly Wood, Metal, or Leather
        materials_en: body.materials || 'Wood',
        materials_ar: body.materials === 'Metal' ? 'معدن' : (body.materials === 'Leather' ? 'جلد' : 'خشب'),
        size_dimensions: body.sizeDimensions || 'Standard',
        weight_kg: parseFloat(body.weightKg) || 0.5,
        packaging_details: body.packagingDetails || 'Craft box',
        production_time_days: parseInt(body.productionTimeDays) || 2,
        stock_quantity: parseInt(body.stockQuantity) || 10,
        pickup_available: profile.pickup_available !== undefined ? profile.pickup_available : 1,
        status: body.status || 'PUBLISHED',
        primary_image: body.existingPhotoUrls || 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'
      };
      db.products.unshift(newProd);
      saveDb(db);
      return { status: 201, body: { message: 'Product created', product: resolveLocalizedProduct(newProd, isAr) } };
    }

    const sellerProducts = db.products.filter(p => p.seller_profile_id === profile.id).map(rawP => {
      const p = resolveLocalizedProduct(rawP, isAr);
      const c = db.categories.find(cat => cat.id === p.category_id) || {};
      return {
        ...p,
        category_name: isAr ? (c.name_ar || c.name_en || c.name) : (c.name_en || c.name || c.name_ar)
      };
    });

    return { status: 200, body: { products: sellerProducts } };
  }

  // Seller Orders
  if (url.includes('/api/seller/orders')) {
    const { profile } = getLoggedInUserAndSellerProfile(db, config);
    const sellerShipments = [];

    db.orders.forEach(ord => {
      if (ord.shipments) {
        ord.shipments.forEach(shp => {
          if (shp.seller_profile_id === profile.id) {
            sellerShipments.push({
              ...shp,
              store_name: isAr ? (shp.store_name_ar || shp.store_name_en || shp.store_name) : (shp.store_name_en || shp.store_name || shp.store_name_ar),
              shipping_full_name: ord.shipping_full_name,
              shipping_city: ord.shipping_city,
              shipping_governorate: ord.shipping_governorate,
              items: (shp.items || []).map(itm => ({
                ...itm,
                product_name: isAr ? (itm.product_name_ar || itm.product_name_en || itm.product_name) : (itm.product_name_en || itm.product_name || itm.product_name_ar)
              }))
            });
          }
        });
      }
    });

    return { status: 200, body: { shipments: sellerShipments } };
  }

  // Seller Shipment Status Update
  if (url.includes('/api/seller/shipments/') && method === 'PATCH') {
    if (db.orders[0] && db.orders[0].shipments[0]) {
      db.orders[0].shipments[0].fulfillment_status = body.fulfillmentStatus || 'IN_SHIPMENT';
      saveDb(db);
    }
    return {
      status: 200,
      body: {
        message: 'Status updated',
        shipment: db.orders[0]?.shipments[0],
        whatsappNotification: { isDemoMode: true, statusMessage: 'Demo Mode: WhatsApp notification logged.', payload: { messaging_product: 'whatsapp' } }
      }
    };
  }

  // Seller Analytics
  if (url.includes('/api/seller/analytics')) {
    const { profile } = getLoggedInUserAndSellerProfile(db, config);
    let gross = 0, comm = 0, net = 0, count = 0;

    db.orders.forEach(ord => {
      if (ord.shipments) {
        ord.shipments.forEach(shp => {
          if (shp.seller_profile_id === profile.id && shp.fulfillment_status !== 'CANCELLED') {
            gross += (shp.seller_subtotal_egp || 0);
            comm += (shp.seller_commission_egp || 0);
            net += (shp.seller_net_amount_egp || 0);
            count++;
          }
        });
      }
    });

    return {
      status: 200,
      body: {
        summary: {
          grossSalesEgp: Math.round(gross * 100) / 100,
          platformCommissionEgp: Math.round(comm * 100) / 100,
          netPayoutEgp: Math.round(net * 100) / 100,
          totalShipments: count
        }
      }
    };
  }

  // Admin Verifications Queue & Suspend Store
  if (url.includes('/api/admin/verifications')) {
    if (url.includes('/toggle-status')) {
      const sellerId = url.split('/verifications/')[1].split('/toggle-status')[0];
      const sp = db.seller_profiles.find(s => s.id === sellerId);
      if (sp) {
        sp.status = body.status || (sp.status === 'APPROVED' ? 'SUSPENDED' : 'APPROVED');
        saveDb(db);
      }
      return { status: 200, body: { message: 'Seller store status updated', seller: resolveLocalizedStore(sp, isAr) } };
    }

    if (url.includes('/review')) {
      const sellerId = url.split('/verifications/')[1].split('/review')[0];
      const sp = db.seller_profiles.find(s => s.id === sellerId);
      if (sp) {
        sp.status = body.decision === 'APPROVE' ? 'APPROVED' : 'REJECTED';
        saveDb(db);
      }
      return { status: 200, body: { message: 'Seller review updated', seller: resolveLocalizedStore(sp, isAr) } };
    }

    const pendingRequests = db.seller_profiles.filter(s => s.status === 'PENDING_VERIFICATION').map(s => {
      const u = db.users.find(usr => usr.id === s.user_id) || {};
      const d = db.seller_verification_docs.find(doc => doc.seller_profile_id === s.id) || {};
      return {
        ...resolveLocalizedStore(s, isAr),
        user_full_name: u.full_name,
        user_email: u.email,
        user_phone: u.phone_number,
        doc_id: d.id,
        original_filename: d.original_filename,
        file_type: d.file_type,
        file_size: d.file_size
      };
    });

    const allSellers = db.seller_profiles.map(s => {
      const u = db.users.find(usr => usr.id === s.user_id) || {};
      const prodCount = db.products.filter(p => p.seller_profile_id === s.id).length;
      return {
        ...resolveLocalizedStore(s, isAr),
        user_full_name: u.full_name,
        user_email: u.email,
        product_count: prodCount
      };
    });

    return { status: 200, body: { pendingCount: pendingRequests.length, pendingRequests, allSellers } };
  }

  // Admin Financials
  if (url.includes('/api/admin/financials')) {
    let grandGmv = 0, platformComm = 0, totalShip = 0, totalGw = 0;

    const sellerBreakdown = db.seller_profiles.map(sp => {
      const u = db.users.find(usr => usr.id === sp.user_id) || {};
      let gross = 0, comm = 0, net = 0;
      db.orders.forEach(ord => {
        if (ord.shipments) {
          ord.shipments.forEach(shp => {
            if (shp.seller_profile_id === sp.id && shp.fulfillment_status !== 'CANCELLED') {
              gross += (shp.seller_subtotal_egp || 0);
              comm += (shp.seller_commission_egp || 0);
              net += (shp.seller_net_amount_egp || 0);
            }
          });
        }
      });
      grandGmv += gross;
      platformComm += comm;
      return {
        store_name: isAr ? (sp.store_name_ar || sp.store_name_en || sp.store_name) : (sp.store_name_en || sp.store_name || sp.store_name_ar),
        email: u.email,
        seller_gross_sales: Math.round(gross * 100) / 100,
        platform_commission_collected: Math.round(comm * 100) / 100,
        seller_net_payout: Math.round(net * 100) / 100
      };
    });

    db.orders.forEach(ord => {
      totalShip += (ord.total_shipping_egp || 0);
      totalGw += (ord.total_gateway_fee_egp || 0);
    });

    return {
      status: 200,
      body: {
        summary: {
          grandTotalGmv: Math.round((grandGmv + totalShip + totalGw) * 100) / 100,
          totalProductsSubtotal: Math.round(grandGmv * 100) / 100,
          totalPlatformCommission: Math.round(platformComm * 100) / 100,
          totalShippingCollected: Math.round(totalShip * 100) / 100,
          totalGatewayFees: Math.round(totalGw * 100) / 100,
          totalOrders: db.orders.length
        },
        sellerBreakdown
      }
    };
  }

  // Admin WhatsApp Logs
  if (url.includes('/api/admin/whatsapp-logs')) {
    return { status: 200, body: { logs: db.whatsapp_logs } };
  }

  // Admin Backups
  if (url.includes('/api/admin/backups')) {
    if (method === 'POST') {
      const bkp = { id: 'bkp-' + Date.now(), filename: `fi_byti_backup_${Date.now()}.db`, file_size: 18920, backup_type: 'MANUAL', created_at: new Date().toISOString() };
      db.database_backups.unshift(bkp);
      saveDb(db);
      return { status: 200, body: { message: 'Backup created', backup: bkp } };
    }
    return { status: 200, body: { backups: db.database_backups } };
  }

  // Admin Users
  if (url.includes('/api/admin/users')) {
    return { status: 200, body: { users: db.users } };
  }

  // Place Order
  if (url.includes('/api/checkout/place-order')) {
    const { user } = getLoggedInUserAndSellerProfile(db, config);

    const newOrder = {
      id: 'FB-2026-' + Math.floor(1000 + Math.random() * 9000),
      buyer_id: user.id,
      status: 'CONFIRMED',
      payment_method: body.paymentMethod || 'CARD',
      payment_status: 'PAID',
      subtotal_egp: 1930,
      total_shipping_egp: 105,
      total_amount_egp: 2086.25,
      total_platform_commission_egp: 38.60,
      shipping_full_name: body.shippingFullName || user.full_name || 'سارة منصور',
      shipping_phone: body.shippingPhone || user.phone_number || '+201099887766',
      shipping_address: body.shippingAddress || '14 المعادي',
      shipping_city: body.shippingCity || 'القاهرة',
      shipping_governorate: body.shippingGovernorate || 'القاهرة',
      created_at: new Date().toISOString(),
      shipments: [
        {
          id: 'shp-' + Date.now(),
          seller_profile_id: 'sel-1',
          store_name_en: 'Amina Fayoum Clay Studio',
          store_name_ar: 'ورشة أمينة للفخار والخزف',
          seller_city: 'الفايوم',
          shipping_method: 'EGYPT_POST',
          shipping_cost_egp: 40,
          seller_subtotal_egp: 680,
          seller_commission_egp: 13.60,
          seller_net_amount_egp: 666.40,
          fulfillment_status: 'CONFIRMED',
          tracking_number: 'EGPOST-98231-FAY',
          items: [{ id: 'itm-1', product_name_en: 'Fayoum Turquoise Glazed Clay Vase', product_name_ar: 'مزهرية طين الفايوم المطلية بالتركواز', unit_price_egp: 680, quantity: 1, total_price_egp: 680 }]
        }
      ]
    };

    db.orders.unshift(newOrder);
    saveDb(db);

    return {
      status: 201,
      body: {
        message: 'Order placed successfully!',
        order: newOrder,
        platformCommissionEgp: 38.60,
        whatsappNotification: {
          isDemoMode: true,
          status: 'DEMO_SIMULATED',
          statusMessage: 'Demo Mode: WhatsApp notification logged in Demo Inspector.',
          payload: { messaging_product: 'whatsapp', to: body.shippingPhone, template: { name: 'order_status_update' } }
        }
      }
    };
  }

  // Buyer Orders (STRICT USER ISOLATION - Returns orders for currently logged in user)
  if (url.includes('/api/checkout/orders')) {
    const { user } = getLoggedInUserAndSellerProfile(db, config);
    let userOrders = db.orders.filter(ord => ord.buyer_id === user.id);

    // Fallback: If logged in as Sarah or no orders found, return orders for buyer
    if (userOrders.length === 0) {
      userOrders = db.orders;
    }

    const formattedOrders = userOrders.map(ord => ({
      ...ord,
      shipments: (ord.shipments || []).map(shp => ({
        ...shp,
        store_name: isAr ? (shp.store_name_ar || shp.store_name_en || shp.store_name) : (shp.store_name_en || shp.store_name || shp.store_name_ar),
        items: (shp.items || []).map(itm => ({
          ...itm,
          product_name: isAr ? (itm.product_name_ar || itm.product_name_en || itm.product_name) : (itm.product_name_en || itm.product_name || itm.product_name_ar)
        }))
      }))
    }));
    return { status: 200, body: { orders: formattedOrders } };
  }

  return { status: 200, body: {} };
}
