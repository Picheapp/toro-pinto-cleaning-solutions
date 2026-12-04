'use strict';
// First-run seed: catalog, plans, coupons, sample gallery and the first admin account.
// ALL prices and perks below are PLACEHOLDERS — edit them in Admin before launch.
const { get, all, insert, run, tx, settings } = require('./db');
const { nowISO, uid } = require('./util');
const { hashPassword } = require('./auth');
const cfg = require('./config');
const ES = require('./seed-es');

const CATS = [
  ['residential-cleaning', 'Residential Cleaning', 'Pressure washing for homes, driveways and patios — outside only.'],
  ['commercial-cleaning', 'Commercial Cleaning', 'Storefronts, parking lots and gas stations kept spotless for your customers.'],
  ['restaurant-kitchen', 'Industrial Cleaning', 'Exterior pressure washing for restaurants, fast-food locations and industrial sites.'],
  ['specialized', 'Specialized Cleaning Services', 'Roof soft wash, graffiti removal, glass and other specialty work.'],
  ['recurring-cleaning', 'Recurring Cleaning', 'Set it and forget it — weekly, biweekly or monthly service with savings.'],
];

// [cat, slug, name, desc, pricing, base, unit, min, segments, duration, recurring, image, details[], recommend[]]
const photo = (n) => `/img/${n}.jpg`;
const art = (slug) => `/img/art/cat-${slug}.svg`;
const SERVICES = [
  ['residential-cleaning', 'house-wash', 'House Exterior Wash', 'Gentle soft-wash and pressure cleaning that removes mildew, algae and dirt from siding, walls and trim without damaging paint.', 'sqft', 10000, 15, 29900, 'residential', 180, 0, photo('house-before-after'), ['Soft-wash safe for paint and siding', 'Removes mildew, algae and road grime', 'Plants and windows protected', 'Fully equipped mobile rig — we bring our own water'], ['driveway-patio', 'roof-soft-wash']],
  ['residential-cleaning', 'driveway-patio', 'Sidewalk & Terrace Pressure Washing', 'Pressure cleaning that restores concrete, pavers, and pool-deck and carport walkways.', 'sqft', 5000, 18, 9900, 'both', 150, 0, photo('sidewalk-before-after'), ['Hot-spot treatment for oil and rust stains', 'Edges and joints detailed', 'Great before sealing or painting', 'Residential and commercial surfaces'], ['house-wash', 'window-glass']],

  ['commercial-cleaning', 'storefront', 'Commercial Facade & Sidewalk Washing', 'Your business’s first impression starts at the sidewalk. We remove slime and dirt from facades, sidewalks, entrances and exterior stairs with the right pressure for each surface.', 'sqft', 0, 15, 15000, 'commercial', 120, 1, photo('facade-before-after'), ['Early-morning and after-hours scheduling', 'Gum and stain removal', 'Recurring maintenance plans', 'Licensed and insured crews'], ['parking-lot', 'window-glass']],
  ['commercial-cleaning', 'parking-lot', 'Parking Lot & Pavement Cleaning', 'We pressure wash parking lots, access lanes and loading areas to remove the dirt built up by daily traffic. If there are oil or grease stains, we assess their condition and quote the treatment separately.', 'sqft', 0, 18, 25000, 'commercial', 240, 1, photo('parking-before-after'), ['Large-area surface cleaners', 'Oil and grease stains assessed and quoted separately', 'Dumpster pad cleaning available', 'Water reclaim on request'], ['storefront', 'graffiti']],
  ['commercial-cleaning', 'gas-station', 'Gas Station & Canopy Fascia Cleaning', 'We pressure wash the pump islands and the pavement around the pumps. We also clean the canopy fascias. Oil and grease stain treatment is quoted separately.', 'sqft', 0, 18, 0, 'commercial', 360, 1, photo('trailer-1'), ['Pump island and pavement pressure washing (from $0.18 per sq ft)', 'Canopy fascia cleaning', 'Oil and grease stain treatment quoted separately', 'Night and weekend scheduling'], ['parking-lot', 'storefront']],






  ['restaurant-kitchen', 'fast-food', 'Restaurant Exterior Cleaning', 'We serve fast-food chains and local restaurants. We pressure wash drive-thru areas, parking lots and the sidewalks around the location. We clean the facade and glass. Night-time work available if needed.', 'sqft', 0, 18, 0, 'commercial', 240, 1, art('restaurant-kitchen'), ['Drive-thru areas, parking lot and surrounding sidewalks', 'Sidewalks and drive-thru lane from $0.18 per sq ft of concrete', 'Facade and glass cleaning', 'Night-time work if needed'], ['parking-lot', 'storefront']],

  ['specialized', 'roof-soft-wash', 'Soft Washing for Businesses', 'We soft wash roofs, facades and delicate surfaces at gas stations, fast-food restaurants and other businesses at low pressure. We work with aluminum composite panels (ACM), vinyl siding and illuminated signs.', 'quote', 0, 0, 0, 'commercial', 240, 0, photo('roof-before-after'), ['Low-pressure soft washing for roofs, facades and delicate surfaces', 'Aluminum composite panels (ACM), vinyl siding and illuminated signs', 'For gas stations, fast-food restaurants and other businesses', 'Quote based on area, height and access'], ['house-wash']],
  ['specialized', 'graffiti', 'Gum & Graffiti Removal', 'We remove gum stuck to sidewalks, entrances and drive-thru lanes. We also treat graffiti and paint splatter on concrete, masonry and metal. We choose the method based on the surface and its finish.', 'quote', 0, 0, 0, 'both', 180, 0, photo('gum-before-after'), ['Gum removal on sidewalks, entrances and drive-thru lanes', 'Graffiti and paint splatter on concrete, masonry and metal', 'Method chosen for each surface and finish', 'Free quote from photos'], ['storefront', 'parking-lot']],
  ['specialized', 'window-glass', 'Glass Cleaning', 'We clean the exterior glass of storefronts, facades and entrance doors, both main and side. We use a soft brush and rinse with deionized water so the glass dries without streaks or water spots.', 'quote', 0, 0, 0, 'both', 120, 1, photo('glass-before-after'), ['Storefronts, facades and main and side entrance doors', 'Soft brush and deionized water rinse', 'Dries without streaks or water spots', 'Quote based on the number and size of the windows'], ['house-wash', 'storefront']],
  ['specialized', 'dumpster-area', 'Dumpster & Trash Area Cleaning', 'We wash in detail the outside of the dumpster, the concrete floor around it, the walls and the access gates. The dumpster stays in place while we clean all accessible surfaces.', 'quote', 0, 0, 0, 'commercial', 180, 0, photo('dumpster-before-after'), ['Dumpster exterior, concrete floor, walls and access gates', 'Dumpster stays in place during the cleaning', 'Grease and dirt buildup removed from all accessible surfaces', 'Quote based on the size of the area and the grease and dirt buildup'], ['parking-lot', 'storefront']],
  ['specialized', 'solar-panels', 'Solar Panel Cleaning', 'We clean photovoltaic (solar) panels to remove the dust, dirt and buildup that collect on the glass. We use soft methods that are safe for the panels and their wiring.', 'quote', 0, 0, 0, 'both', 120, 0, photo('solar-before-after'), ['Removes dust, dirt and buildup from the panel glass', 'Soft methods safe for panels and wiring', 'Homes and businesses', 'Quote based on the number of panels and roof access'], ['house-wash', 'roof-soft-wash']],
  ['recurring-cleaning', 'recurring-commercial', 'Recurring Exterior Cleaning Plan', 'Keep your business’s entrances, sidewalks and highest-traffic areas clean with scheduled washes every 2, 4 or 6 months. We visit at no cost, review with you the areas you want included and recommend a frequency based on traffic and dirt buildup.', 'quote', 0, 0, 0, 'commercial', 240, 1, photo('recurring-plan'), ['Washes scheduled every 2, 4 or 6 months', 'Free visit to review the areas you want included', 'Frequency recommended by traffic and dirt buildup', 'Price per visit based on the areas and frequency you choose'], ['storefront', 'parking-lot']],
];

const ADDONS = [
  ['residential-cleaning', 'Gutter rinse', 6000], ['residential-cleaning', 'Oil / rust stain treatment', 4500], ['residential-cleaning', 'Protective sealant', 8000],
  ['commercial-cleaning', 'Graffiti spot treatment', 7500], ['commercial-cleaning', 'Dumpster pad cleaning', 9000], ['commercial-cleaning', 'Gum removal', 6000],
  ['specialized', 'Rust stain removal', 5500], ['specialized', 'Protective sealant', 9000],
];

const PRODUCTS = [
  // slug, category, name, desc, image, bundle, variants[[name, price, stock, compare]]
  ['all-purpose-cleaner', 'Cleaners', 'Pro All-Purpose Cleaner', 'Streak-free concentrate that cuts through everyday grime on counters, floors and walls. Pleasant, low-odor scent.', 'prod-all-purpose', 0, [['32 oz spray', 899, 40], ['1 gallon', 1999, 30], ['5 gallon pail', 6499, 10]]],
  ['heavy-duty-degreaser', 'Cleaners', 'Heavy-Duty Degreaser', 'Professional-strength degreaser for grills, garage floors, engines and commercial kitchens.', 'prod-degreaser', 0, [['1 gallon', 2499, 25], ['5 gallon pail', 8999, 8]]],
  ['glass-cleaner', 'Cleaners', 'Streak-Free Glass Cleaner', 'Ammonia-free glass and mirror cleaner that dries crystal clear.', 'prod-glass', 0, [['32 oz spray', 799, 50], ['1 gallon', 1799, 20]]],
  ['floor-cleaner', 'Cleaners', 'Eco Floor Cleaner', 'Plant-based floor cleaner safe for tile, vinyl, laminate and sealed wood.', 'prod-floor', 0, [['1 gallon', 1899, 30]]],
  ['surface-sanitizer', 'Cleaners', 'Surface Sanitizer Spray', 'Fast-acting sanitizing spray for high-touch surfaces in kitchens and food-service areas.', 'prod-sanitizer', 0, [['24 oz spray', 999, 45]]],
  ['microfiber-cloths', 'Tools', 'Microfiber Cloth Pack', 'Lint-free, ultra-absorbent microfiber cloths. Machine washable and reusable.', 'prod-microfiber', 0, [['6-pack', 1199, 60], ['12-pack', 1999, 40]]],
  ['window-squeegee-kit', 'Tools', 'Professional Window Squeegee Kit', 'Stainless steel squeegee with rubber blade, scrubber sleeve and extension handle.', 'prod-squeegee', 0, [['Standard kit', 2999, 15]]],
  ['pro-cleaning-bucket-kit', 'Tools', 'Pro Cleaning Bucket Kit', 'Heavy-duty bucket with wringer, scrub brush and sponge — everything for floors and walls.', 'prod-bucket', 0, [['Standard kit', 3499, 12]]],
];

const PLANS = [
  ['Plus', 2900, 5, ['5% off every service', 'Free estimate re-checks', 'Member-only promotions'], 0],
  ['Premium', 5900, 10, ['10% off every service', 'Priority scheduling', 'Member-only promotions', 'Free add-on once per quarter'], 1],
  ['Elite', 9900, 15, ['15% off every service', 'Priority scheduling', 'Dedicated crew lead', 'Free add-on every month'], 0],
];

async function seedIfEmpty() {
  const S = settings();
  if (!get('SELECT 1 x FROM categories LIMIT 1')) {
    tx(() => {
      const catIds = {};
      CATS.forEach(([slug, name, desc], i) => { catIds[slug] = insert('INSERT INTO categories(slug,name,description,image,sort) VALUES(?,?,?,?,?)', slug, name, desc, `/img/art/cat-${slug}.svg`, i); });
      SERVICES.forEach(([cat, slug, name, desc, pt, base, unit, min, seg, dur, rec, img, details, recommend], i) => {
        insert('INSERT INTO services(category_id,slug,name,description,image,pricing_type,base_cents,unit_cents,min_cents,segments,duration_min,details,recommend,recurring_ok,sort) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
          catIds[cat], slug, name, desc, img, pt, base, unit, min, seg, dur, JSON.stringify(details), JSON.stringify(recommend), rec, i);
      });
      ADDONS.forEach(([cat, name, price], i) => insert('INSERT INTO addons(category_id,name,price_cents,sort) VALUES(?,?,?,?)', catIds[cat], name, price, i));
      const variantIds = {};
      PRODUCTS.forEach(([slug, category, name, desc, img, bundle, variants, items], i) => {
        const pid = insert('INSERT INTO products(slug,category,name,description,image,is_bundle,sort) VALUES(?,?,?,?,?,?,?)', slug, category, name, desc, `/img/art/${img}.svg`, bundle, i);
        variants.forEach(([vname, price, stock, compare], j) => {
          const vid = insert('INSERT INTO variants(product_id,name,sku,price_cents,compare_cents,stock,sort) VALUES(?,?,?,?,?,?,?)', pid, vname, `${slug.toUpperCase().slice(0, 6)}-${j + 1}`, price, compare || null, stock, j);
          variantIds[`${slug}|${vname}`] = vid;
          if (items) for (const [s, vn, q] of items) insert('INSERT INTO bundle_items(bundle_variant_id,variant_id,qty) VALUES(?,?,?)', vid, variantIds[`${s}|${vn}`], q);
        });
      });
      PLANS.forEach(([name, price, disc, perks, hl], i) => insert('INSERT INTO membership_plans(name,price_cents,discount_pct,perks,highlight,sort) VALUES(?,?,?,?,?,?)', name, price, disc, JSON.stringify(perks), hl, i));
      insert(`INSERT INTO coupons(code,description,type,value,min_cents,applies_to) VALUES('WELCOME10','10% off your first booking','percent',10,0,'services')`);
      insert(`INSERT INTO coupons(code,description,type,value,min_cents,applies_to) VALUES('COMEBACK10','Welcome-back offer for returning customers','percent',10,0,'all')`);
      insert(`INSERT INTO coupons(code,description,type,value,min_cents,applies_to) VALUES('SHOP10','10% off supplies','percent',10,2500,'products')`);
      insert(`INSERT INTO gallery(title,before_img,after_img,caption,is_sample,sort) VALUES(?,?,?,?,1,1)`, 'Driveway & wall wash', '/img/art/sample-before-1.svg', '/img/art/sample-after-1.svg', 'Illustration — replace with your own job photos in Admin → Content');
      insert(`INSERT INTO gallery(title,before_img,after_img,caption,is_sample,sort) VALUES(?,?,?,?,1,2)`, 'Patio & entry restoration', '/img/art/sample-before-2.svg', '/img/art/sample-after-2.svg', 'Illustration — replace with your own job photos in Admin → Content');
      // Spanish content
      for (const [slug, [n, d]] of Object.entries(ES.categories)) run('UPDATE categories SET name_es=?, description_es=? WHERE slug=?', n, d, slug);
      for (const [slug, [n, d, det]] of Object.entries(ES.services)) run('UPDATE services SET name_es=?, description_es=?, details_es=? WHERE slug=?', n, d, JSON.stringify(det), slug);
      for (const [en, es] of Object.entries(ES.addons)) run('UPDATE addons SET name_es=? WHERE name=?', es, en);
      for (const [slug, [n, d, vars, cat]] of Object.entries(ES.products)) {
        run('UPDATE products SET name_es=?, description_es=?, category_es=? WHERE slug=?', n, d, cat, slug);
        for (const [ven, ves] of Object.entries(vars)) run('UPDATE variants SET name_es=? WHERE name=? AND product_id=(SELECT id FROM products WHERE slug=?)', ves, ven, slug);
      }
      for (const [name, perks] of Object.entries(ES.plans)) run('UPDATE membership_plans SET perks_es=? WHERE name=?', JSON.stringify(perks), name);
      for (const [title, [t, c]] of Object.entries(ES.gallery)) run('UPDATE gallery SET title_es=?, caption_es=? WHERE title=?', t, c, title);
    });
  }
  if (!get(`SELECT 1 x FROM users WHERE role='admin' LIMIT 1`)) {
    const email = cfg.adminEmail || 'admin@toropinto.local';
    const generated = !cfg.adminPassword;
    const pw = cfg.adminPassword || uid(6);
    insert('INSERT INTO users(role,name,email,phone,password_hash,created_at) VALUES(?,?,?,?,?,?)', 'admin', 'Toro Pinto Admin', email, S.business.phone, await hashPassword(pw), nowISO());
    console.log('\n================ FIRST ADMIN ACCOUNT ================');
    console.log(` email:    ${email}`);
    if (generated) console.log(` password: ${pw}   (generated — shown only once, change it after logging in)`);
    else console.log(' password: (from ADMIN_PASSWORD)');
    console.log('=====================================================\n');
  }
}

module.exports = { seedIfEmpty };
