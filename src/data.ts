/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // --- KARHAI (HALF / FULL) ---
  {
    id: 'k1',
    name: 'Chicken Shahi Karhai',
    category: 'Karhai',
    description: 'Rich tomato based chicken karhai flavored with authentic aromatic spices and ginger.',
    price: 1000,
    prices: { 'Half': 1000, 'Full': 1900 }
  },
  {
    id: 'k2',
    name: 'Chicken Shinwari Karhai',
    category: 'Karhai',
    description: 'Traditional northern style chicken karhai made with minimal spices, fresh tomatoes, and green chillies.',
    price: 1000,
    prices: { 'Half': 1000, 'Full': 1900 }
  },
  {
    id: 'k3',
    name: 'Chicken Green Karhai',
    category: 'Karhai',
    description: 'Succulent chicken pieces cooked in a rich coriander, mint, and green chilli paste.',
    price: 1050,
    prices: { 'Half': 1050, 'Full': 2000 }
  },
  {
    id: 'k4',
    name: 'Chicken Koyla Karhai',
    category: 'Karhai',
    description: 'Deliciously smokey chicken karhai infused with natural coal aroma.',
    price: 1000,
    prices: { 'Half': 1000, 'Full': 1900 }
  },
  {
    id: 'k5',
    name: 'Chicken Peshawari Karhai',
    category: 'Karhai',
    description: 'Robust Peshawari authentic preparation with coarsely ground black pepper and butter.',
    price: 1000,
    prices: { 'Half': 1000, 'Full': 1900 }
  },
  {
    id: 'k6',
    name: 'Chicken Balochi Karhai',
    category: 'Karhai',
    description: 'Seared chicken tossed in a special aromatic mix of dry roasted Baloch spices.',
    price: 1000,
    prices: { 'Half': 1000, 'Full': 1900 }
  },
  {
    id: 'k7',
    name: 'Chicken White Karhai',
    category: 'Karhai',
    description: 'Creamy, luxurious white gravy made with yoghurt, fresh cream, and mild hand-pressed spices.',
    price: 1100,
    prices: { 'Half': 1100, 'Full': 2100 }
  },
  {
    id: 'k8',
    name: 'Mutton Shinwari Karhai',
    category: 'Karhai',
    description: 'A masterpiece from the rugged north: tender mutton cooked in butter, animal fat, tomatoes, and sea salt.',
    price: 1800,
    prices: { 'Half': 1800, 'Full': 3400 }
  },
  {
    id: 'k9',
    name: 'Mutton Koyla Karhai',
    category: 'Karhai',
    description: 'Smoked mutton karhai prepared over raw charcoal for a signature charred flavor.',
    price: 1800,
    prices: { 'Half': 1800, 'Full': 3400 }
  },

  // --- HANDI (HALF / FULL) ---
  {
    id: 'h1',
    name: 'Chicken Makhni Handi',
    category: 'Handi',
    description: 'Boneless chicken cubes cooked in a buttery, rich cream base inside an earthen handi pot.',
    price: 1300,
    prices: { 'Half': 1300, 'Full': 2500 },
    isChefSpecial: true
  },
  {
    id: 'h2',
    name: 'Chicken Green Handi',
    category: 'Handi',
    description: 'Boneless chicken chunks masterfully cooked with a rich herb green chilli cream sauce.',
    price: 1200,
    prices: { 'Half': 1200, 'Full': 2400 }
  },
  {
    id: 'h3',
    name: 'Chicken White Handi',
    category: 'Handi',
    description: 'Classic velvety rich white handi featuring boneless chicken, fresh cream, and white pepper.',
    price: 1300,
    prices: { 'Half': 1300, 'Full': 2500 }
  },

  // --- BROAST ---
  {
    id: 'b1',
    name: 'Qtr. Broast (Leg)',
    category: 'Broast',
    description: 'Crispy deep-fried legacy chicken leg piece served with signature garlic mayo and crisp fries.',
    price: 460
  },
  {
    id: 'b2',
    name: 'Qtr. Broast (Chest)',
    category: 'Broast',
    description: 'Crispy golden fried legacy chicken chest piece served with flavorful garlic mayo and hot fries.',
    price: 520
  },
  {
    id: 'b3',
    name: 'Half Broast',
    category: 'Broast',
    description: 'Perfect for sharing: 2 crispy broasted pieces, plenty of golden fries, and sauce selection.',
    price: 950
  },
  {
    id: 'b4',
    name: 'Full Broast',
    category: 'Broast',
    description: 'A grand feast: 4 golden deep-crisped broasted chicken pieces with generous portions of fries.',
    price: 1900
  },

  // --- BURGER ---
  {
    id: 'bg1',
    name: 'Chicken Burger',
    category: 'Burger',
    description: 'Perfectly seasoned premium pan-grilled chicken patty topped with cool lettuce and signature mayo.',
    price: 380
  },
  {
    id: 'bg2',
    name: 'Chicken Cheese Burger',
    category: 'Burger',
    description: 'Classic chicken patty with a slice of thick melted golden cheese, lettuce, and rich burger sauce.',
    price: 440
  },
  {
    id: 'bg3',
    name: 'Beef Burger',
    category: 'Burger',
    description: 'Juicy smashed beef patty, charred slightly, with grilled onions, pickles, and dynamic burger dressing.',
    price: 420
  },
  {
    id: 'bg4',
    name: 'Beef Cheese Burger',
    category: 'Burger',
    description: 'Juicy smashed beef patty layered with melted cheddar, grilled onions, leaf lettuce, and pickles.',
    price: 480
  },
  {
    id: 'bg5',
    name: 'Smokey Beef Cheese Burger',
    category: 'Burger',
    description: 'Thick charred beef patty dripping with hickory BBQ sauce, melted sharp cheddar, and crispy smoky elements.',
    price: 500,
    isChefSpecial: true
  },
  {
    id: 'bg6',
    name: 'Zinger Burger',
    category: 'Burger',
    description: 'The ultimate king of crunch: thick crispy breast fillet, shredded iceberg lettuce, and tangy mayo.',
    price: 480
  },
  {
    id: 'bg7',
    name: 'Zinger Cheese Burger',
    category: 'Burger',
    description: 'Crunchy golden zinger chicken breast layered with a slice of vintage cheddar cheese and mayo.',
    price: 540
  },
  {
    id: 'bg8',
    name: 'Chipotle Zinger Burger',
    category: 'Burger',
    description: 'Crispy zinger chicken fillet drenched in spicy smoky homemade chipotle sauce and fresh crisp greens.',
    price: 500,
    isChefSpecial: true
  },
  {
    id: 'bg9',
    name: 'Junior Zinger Burger',
    category: 'Burger',
    description: 'A kid-friendly or light version of our famous crispy golden chicken zinger burger.',
    price: 420
  },
  {
    id: 'bg10',
    name: 'Jumbo Zinger Burger',
    category: 'Burger',
    description: 'Huge hunger buster with two giant layers of crispy crunched zinger chicken breast and triple buns.',
    price: 680
  },
  {
    id: 'bg11',
    name: 'Jumbo Zinger Cheese Burger',
    category: 'Burger',
    description: 'Double crunchy zinger fillets topped with double melted cheese, mayo, and delicious crisp salad.',
    price: 740
  },
  {
    id: 'bg12',
    name: 'Jumbo Chicken Burger',
    category: 'Burger',
    description: 'Double grilled chicken patties stacked with fresh sliced tomatoes, lettuce, and secret burger spread.',
    price: 600
  },
  {
    id: 'bg13',
    name: 'Jumbo Chicken Cheese Burger',
    category: 'Burger',
    description: 'Double chicken patties layered with double premium cheese slices and a spread of rich mayo.',
    price: 660
  },
  {
    id: 'bg14',
    name: 'Jumbo Beef Burger',
    category: 'Burger',
    description: 'Double grilled seasoned flame beef patties, stacked with double lettuce, tomato, and house relish.',
    price: 640
  },
  {
    id: 'bg15',
    name: 'Jumbo Beef Cheese Burger',
    category: 'Burger',
    description: 'A premium stack of double flame beef patties, double melted golden cheese, and secret house relish sauce.',
    price: 700
  },

  // --- SANDWICH ---
  {
    id: 'sw1',
    name: 'Chicken Sandwich',
    category: 'Sandwich',
    description: 'Fresh sliced bread packed with shredded seasoned chicken breast and thick savory mayo.',
    price: 350
  },
  {
    id: 'sw2',
    name: 'Chicken Cheese Sandwich',
    category: 'Sandwich',
    description: 'Savory shredded chicken breast tossed in seasoned house sauce, topped with melted burger cheese.',
    price: 410
  },
  {
    id: 'sw3',
    name: 'Club Sandwich',
    category: 'Sandwich',
    description: 'Classic three-tier sandwich with egg, sliced chicken, tomato, cucumber, lettuce, and light mayo.',
    price: 450
  },
  {
    id: 'sw4',
    name: 'Club Cheese Sandwich',
    category: 'Sandwich',
    description: 'Elegant three-layer club sandwich fortified with melted premium cheese, grilled chicken, egg, and fresh salad.',
    price: 510
  },
  {
    id: 'sw5',
    name: 'Bar B.Q Chicken Sandwich',
    category: 'Sandwich',
    description: 'Toasted bread filled with hand-shredded flame-grilled BBQ chicken and dark sweet hickory sauce.',
    price: 400
  },
  {
    id: 'sw6',
    name: 'Bar B.Q Club Sandwich',
    category: 'Sandwich',
    description: 'Three tiers of smokey BBQ charcoal grilled chicken chunks, fried egg, lettuce, and spicy BBQ sauce.',
    price: 480
  },
  {
    id: 'sw7',
    name: 'Crispy Chicken Sandwich',
    category: 'Sandwich',
    description: 'Golden deep-fried crisp chicken fillet layered between sliced toasted country bread with mayo.',
    price: 380
  },
  {
    id: 'sw8',
    name: 'Crispy Club Sandwich',
    category: 'Sandwich',
    description: 'Multi-layered dynamic toasted sandwich containing golden crispy dynamic chicken strips, egg, and salad.',
    price: 420
  },
  {
    id: 'sw9',
    name: 'Haider Special Club Sandwich',
    category: 'Sandwich',
    description: 'Our crown-jewel sandwich: premium house spiced roasted chicken, double butter egg, triple cheese slices, and signature secret sauces.',
    price: 500,
    isChefSpecial: true
  },

  // --- BAR B.Q ---
  {
    id: 'bq1',
    name: 'Chicken Tikka (Chest)',
    category: 'Bar B.Q',
    description: 'Succulent chicken breast piece marinated in authentic fiery tandoori spices, slow-grilled over burning coal.',
    price: 450
  },
  {
    id: 'bq2',
    name: 'Chicken Tikka (Leg)',
    category: 'Bar B.Q',
    description: 'Juicy chicken leg piece, deeply scored and bathed overnight in yoghurt and charcoal spice blend.',
    price: 400
  },
  {
    id: 'bq3',
    name: 'Chicken Malai Tikka',
    category: 'Bar B.Q',
    description: 'Tender chicken tikka marinated with fresh cream, melted butter, green cardamoms, and white spices.',
    price: 480
  },
  {
    id: 'bq4',
    name: 'Chicken Bihari Tikka',
    category: 'Bar B.Q',
    description: 'Soft melting chicken tikka marinade composed of mustard oil, spicy Bihari masalas, and raw papaya.',
    price: 450
  },
  {
    id: 'bq5',
    name: 'Chicken Green Tikka',
    category: 'Bar B.Q',
    description: 'Spicy herbs and mint flavored charcoal chicken tikka seasoned with freshly ground spices.',
    price: 450
  },
  {
    id: 'bq6',
    name: 'Chicken Boti',
    category: 'Bar B.Q',
    description: 'Charcoal-grilled bite sized boneless chicken chunks marinated in strong local hot spices.',
    price: 480
  },
  {
    id: 'bq7',
    name: 'Chicken Malai Boti',
    category: 'Bar B.Q',
    description: 'Silky, pillow-soft cream marinated boneless chicken pieces grilled to perfection over charcoal.',
    price: 500
  },
  {
    id: 'bq8',
    name: 'Chicken Bihari Boti',
    category: 'Bar B.Q',
    description: 'Spicy, melt-in-the-mouth Bihari-style chicken boti prepared with homemade dry ground masalas.',
    price: 480
  },
  {
    id: 'bq9',
    name: 'Beef Bihari Boti',
    category: 'Bar B.Q',
    description: 'Undisputed BBQ champion: ultra-tender ribbon beef marinated with raw papaya, mustard oil, and Bihari red spices.',
    price: 500
  },
  {
    id: 'bq10',
    name: 'Chandan Kabab',
    category: 'Bar B.Q',
    description: 'Exquisite aromatic kababs combining minced chicken and beef seasoned with sandalwood powder and spices.',
    price: 480,
    isChefSpecial: true
  },
  {
    id: 'bq11',
    name: 'Seekh Kabab',
    category: 'Bar B.Q',
    description: 'Smokey, seasoned hand-pressed beef mince kababs grilled dynamically on high heat skewers.',
    price: 500
  },
  {
    id: 'bq12',
    name: 'Reshmi Kabab',
    category: 'Bar B.Q',
    description: 'Soft silky chicken mince kababs, hand-crafted with cream, butter, coriander, and mild herbs.',
    price: 480
  },
  {
    id: 'bq13',
    name: 'Gola Kabab',
    category: 'Bar B.Q',
    description: 'Melt-in-mouth super soft round beef kababs tied with thread, flavored with roasted nutmeg and mace.',
    price: 500
  },
  {
    id: 'bq14',
    name: 'Haider Special Malai Boti',
    category: 'Bar B.Q',
    description: 'Premium choice chicken chunks marinated in heavy almond paste, cheese cream, and lemon zest.',
    price: 550
  },

  // --- BAR B.Q PLATTER ---
  {
    id: 'pl1',
    name: 'Bar B.Q Platter',
    category: 'Bar B.Q Platter',
    description: 'A grand BBQ feast containing: Chicken Leg Tikka, Chicken Bihari Boti, Chicken Malai Boti, Reshmi Kabab, Gola Kabab, Raita, Fried Rice, 1 Liter Soft Drink, and 2 crispy deep-fried Parathas. Great value for groups.',
    price: 2300
  },

  // --- ROLLS ---
  {
    id: 'rl1',
    name: 'Chicken Roll',
    category: 'Rolls',
    description: 'Golden fried paratha wrapping barbecued chicken boti pieces with a squeeze of tangy lime and sliced onions.',
    price: 200
  },
  {
    id: 'rl2',
    name: 'Chicken Bihari Roll',
    category: 'Rolls',
    description: 'Melting chicken bihari boti wrapped with sour tamarind chutney and onions in a paratha.',
    price: 220
  },
  {
    id: 'rl3',
    name: 'Chicken Mayo Garlic Roll',
    category: 'Rolls',
    description: 'Charcoal grilled chicken wrapped with rich homemade garlic mayonnaise sauce in a golden paratha.',
    price: 250
  },
  {
    id: 'rl4',
    name: 'Chicken Malai Roll',
    category: 'Rolls',
    description: 'Paratha roll containing incredibly soft chicken malai boti drizzled with cream and onions.',
    price: 240
  },
  {
    id: 'rl5',
    name: 'Reshmi Kabab Roll',
    category: 'Rolls',
    description: 'Silky chicken reshmi kabab wrapped nicely in a toasted paratha with local green yoghurt chutney.',
    price: 240
  },
  {
    id: 'rl6',
    name: 'Beef Roll',
    category: 'Rolls',
    description: 'Seasoned barbecued beef chunks rolled snug in a paratha with mustard spicy sauce and red onions.',
    price: 250
  },
  {
    id: 'rl7',
    name: 'Seekh Kabab Roll',
    category: 'Rolls',
    description: 'Smokey grilled beef seekh kabab wrapped in crispy hot paratha with salad and mint chutney.',
    price: 250
  },
  {
    id: 'rl8',
    name: 'Beef Bihari Roll',
    category: 'Rolls',
    description: 'Extra fine spicy beef bihari boti rolled with thin sweet and sour local chutneys in paratha.',
    price: 240
  },
  {
    id: 'rl9',
    name: 'Chicken Cheese Roll',
    category: 'Rolls',
    description: 'Flame chicken boti combined with shredded cheddar cheese rolled inside a piping hot paratha.',
    price: 260
  },
  {
    id: 'rl10',
    name: 'Chicken Bihari Mayo Garlic Roll',
    category: 'Rolls',
    description: 'Spiced chicken bihari boti with an abundant splash of mayo garlic cream wrapped in paratha.',
    price: 250
  },
  {
    id: 'rl11',
    name: 'Beef Mayo Garlic Roll',
    category: 'Rolls',
    description: 'Fabulous charcoal beef boti topped with extra garlic mayo inside a warm golden crusted paratha.',
    price: 280
  },
  {
    id: 'rl12',
    name: 'Haider Special Roll',
    category: 'Rolls',
    description: 'A monster roll loaded with mixed chicken and beef boti, dual sauces, and shredded cheese.',
    price: 280,
    isChefSpecial: true // Note: user mentioned 260 in chef special, our UI can show 280 (or 260 based on menu filtering). Let's declare this 280 and chef special item 260 as a distinct option or dynamically map it.
  },
  {
    id: 'rl13',
    name: 'Chicken Crispy Roll',
    category: 'Rolls',
    description: 'Crunchy battered fried chicken tenders wrapped with garlic mayo inside a big paratha.',
    price: 500
  },
  {
    id: 'rl14',
    name: 'Junior Crispy Roll',
    category: 'Rolls',
    description: 'A lighter portion roll with crispy chicken fingers and sweet mayo for children.',
    price: 350
  },
  {
    id: 'rl15',
    name: 'Chicken Shawarma Roll',
    category: 'Rolls',
    description: 'Thinly sliced tender dynamic shawarma chicken with pickles, and local garlic paste in toasted paratha.',
    price: 200
  },

  // --- NAAN ---
  {
    id: 'n1',
    name: 'Kulcha Naan',
    category: 'Naan',
    description: 'Soft tandoor flatbread brushed with milk and decorated with raw aromatic sesame seeds.',
    price: 40
  },
  {
    id: 'n2',
    name: 'Roghni Naan',
    category: 'Naan',
    description: 'Puffy luxury flatbread made with absolute butter ghee, milk, cooked in high-heat tandoor.',
    price: 60
  },
  {
    id: 'n3',
    name: 'Garlic Naan',
    category: 'Naan',
    description: 'Clay-oven flatbread flavored beautifully with minced fresh garlic and chopped butter parsley.',
    price: 60
  },
  {
    id: 'n4',
    name: 'Plain Naan',
    category: 'Naan',
    description: 'Traditional plain yeasted soft flatbread fresh out of the burning clay tandoor.',
    price: 30
  },
  {
    id: 'n5',
    name: 'Chapati',
    category: 'Naan',
    description: 'Healthy, whole-wheat thin traditional Pakistani house flatbread cooked over flat iron tawa.',
    price: 25
  },
  {
    id: 'n6',
    name: 'Pori Paratha (Small)',
    category: 'Naan',
    description: 'Crispy deep-fried flaky thin small bread, absolute perfect sidecar for BBQ platters.',
    price: 70
  },
  {
    id: 'n7',
    name: 'Pori Paratha (Large)',
    category: 'Naan',
    description: 'Large golden hot deep-fried layered flaky paratha, incredibly rich and delicious.',
    price: 120
  },

  // --- SALAD ---
  {
    id: 'sl1',
    name: 'Fresh Salad',
    category: 'Salad',
    description: 'Crispy fresh cut seasonal vegetables (cucumbers, carrots, cabbage, tomatoes) served with lemon juice.',
    price: 100
  },
  {
    id: 'sl2',
    name: 'Russian Salad',
    category: 'Salad',
    description: 'Rich fruit and boiled vegetable salad mixed in custom sweetened fresh cream sauce.',
    price: 600
  },
  {
    id: 'sl3',
    name: 'Chicken Caesar Salad',
    category: 'Salad',
    description: 'Crisp romaine lettuce tossed in creamy dressing, croutons, and chargrilled sliced chicken breast.',
    price: 700
  },
  {
    id: 'sl4',
    name: 'Raita',
    category: 'Salad',
    description: 'Delicately whipped fresh yoghurt infused with dry roasted cumin, mint, and green coriander.',
    price: 100
  },

  // --- BEVERAGES ---
  {
    id: 'bvg1',
    name: 'Mineral Water',
    category: 'Beverages',
    description: 'Safe, premium purified standard clean drinking water to accompany your spicy BBQ meal.',
    price: 80,
    prices: { 'Small': 80, 'Large': 150 }
  },
  {
    id: 'bvg2',
    name: 'Cold Drink',
    category: 'Beverages',
    description: 'Chilled carbonated soft drinks (Pepsi, 7Up, Mirinda, Mountain Dew, Sprite, Coke etc.).',
    price: 90,
    prices: { 'Regular': 90, '500ml': 120, '1 Liter': 180, '1.5 Liter': 220, '2.25 Liter': 280 }
  },

  // --- STARTER ---
  {
    id: 'st1',
    name: 'Chicken Corn Soup',
    category: 'Starter',
    description: 'Comforting, steaming Chinese classic made with shredded chicken, sweet corn grits, and egg drop ribbons.',
    price: 250
  },
  {
    id: 'st2',
    name: 'Hot & Sour Soup',
    category: 'Starter',
    description: 'Zesty thick dark red soup with shredded chicken, mushrooms, vinegar, soy sauce, and white pepper.',
    price: 300
  },
  {
    id: 'st3',
    name: 'Plain Fries',
    category: 'Starter',
    description: 'Golden, freshly cut crispy potato fries salted perfectly.',
    price: 150
  },
  {
    id: 'st4',
    name: 'Masala Fries',
    category: 'Starter',
    description: 'Crispy deep-fried fries dusted with dynamic hot local chat masala spices.',
    price: 200
  },
  {
    id: 'st5',
    name: 'Mayo Garlic Fries',
    category: 'Starter',
    description: 'Crispy golden potato fries loaded with an abundance of house mayo garlic sauce.',
    price: 300
  },
  {
    id: 'st6',
    name: 'Chicken Nuggets',
    category: 'Starter',
    description: '6 pieces of golden crisped battered tender chicken breast chunks served with ketchup.',
    price: 600
  },

  // --- CHINESE ---
  {
    id: 'ch1',
    name: 'Shashlik (with Rice)',
    category: 'Chinese',
    description: 'Boneless chicken cubes, sweet onions, bell peppers in rich garlic-tomato sauce, with fried egg rice.',
    price: 650
  },
  {
    id: 'ch2',
    name: 'Szechuan (with Rice)',
    category: 'Chinese',
    description: 'Fiery wok-tossed chicken chunks styled Szechuan in chili paste with authentic fried rice.',
    price: 650
  },
  {
    id: 'ch3',
    name: 'Dry Chilli (with Rice)',
    category: 'Chinese',
    description: 'Perfect crisp chicken strips tossed with raw green chillies, ginger, and soy sauce, with fried rice.',
    price: 650
  },
  {
    id: 'ch4',
    name: 'Chicken Chilli (with Rice)',
    category: 'Chinese',
    description: 'Stir fried spicy green chicken chili in hot dark gravy, served with delicious egg fried rice.',
    price: 650
  },
  {
    id: 'ch5',
    name: 'Chicken Jalfrezi (with Rice)',
    category: 'Chinese',
    description: 'Colorful classic containing wok-fried capsicum, onions, eggs, and tasty chicken juliennes, with fried rice.',
    price: 650
  },
  {
    id: 'ch6',
    name: 'Chicken Manchurian (with Rice)',
    category: 'Chinese',
    description: 'Tender chicken fritters in standard sweet, sour, and garlicky bright red Manchurian sauce, with fried rice.',
    price: 650
  },
  {
    id: 'ch7',
    name: 'Chicken Chow Mein',
    category: 'Chinese',
    description: 'Fresh wheat noodles stir-fried with chicken strips, cabbage, carrots, and sweet local soy sauce seasoning.',
    price: 600,
    isChefSpecial: true
  },
  {
    id: 'ch8',
    name: 'Beef Chow Mein',
    category: 'Chinese',
    description: 'Wheat noodles tossed in screaming hot wok with thin-cut beef tenderloin, onions, and spring cabbage.',
    price: 600
  },
  {
    id: 'ch9',
    name: 'Vegetable Chow Mein',
    category: 'Chinese',
    description: 'Perfect healthy wheat stir-fried noodles packed with crunchy fresh seasonal green vegetables and soy splash.',
    price: 450
  },

  // --- RICE ---
  {
    id: 'rc1',
    name: 'Singaporean Rice',
    category: 'Rice',
    description: 'A multi-layered legend: Egg fried rice topped with crispy noodles, stir-fried chicken veggies, and creamy mayonnaise garlic drizzle.',
    price: 750,
    isChefSpecial: true
  },
  {
    id: 'rc2',
    name: 'Chicken Fried Rice',
    category: 'Rice',
    description: 'Perfect jasmine rice stir-fried elegantly with finely chopped chicken breast, spring onion bulbs, and egg.',
    price: 450
  },
  {
    id: 'rc3',
    name: 'Vegetable Fried Rice',
    category: 'Rice',
    description: 'Wok-stirred aromatic seasoned white rice cooked with loads of clean diced crunchy carrots and peas.',
    price: 360
  },
  {
    id: 'rc4',
    name: 'Egg Fried Rice',
    category: 'Rice',
    description: 'High-fire stir-fried fluffy rice with whipped eggs, black pepper, scallions, and pure butter grease.',
    price: 380
  },
  {
    id: 'rc5',
    name: 'Plain Rice',
    category: 'Rice',
    description: 'Clean, fragrant steamed premium basmati rice perfectly boiled.',
    price: 250
  },

  // --- PASTA ---
  {
    id: 'ps1',
    name: 'Chicken Lasagna',
    category: 'Pasta',
    description: 'Rich layers of baked pasta sheets stuffed with chicken mince sauce, delicious creamy bechamel, and mozzarella cheese.',
    price: 700
  },
  {
    id: 'ps2',
    name: 'Alfredo White Sauce Pasta',
    category: 'Pasta',
    description: 'Rich, thick alfredo pasta smothered in heavy cream, garlic, mushrooms, butter and grilled chicken.',
    price: 700,
    isChefSpecial: true
  },
  {
    id: 'ps3',
    name: 'Alfredo Red Sauce Pasta',
    category: 'Pasta',
    description: 'Torn fresh pasta tossed in spicy red tomato marinara base fortified with sliced grilled chicken.',
    price: 600,
    isChefSpecial: true
  },

  // --- COMBOS & DEALS ---
  {
    id: 'dl1',
    name: 'Combo 1',
    category: 'Combos & Deals',
    description: 'Chicken Burger Served with Golden plain fries and a Regular chilled soft drink.',
    price: 800
  },
  {
    id: 'dl2',
    name: 'Combo 2',
    category: 'Combos & Deals',
    description: 'Zinger Burger Served with crunchy crisp fries and a Regular cold soft drink.',
    price: 1000
  },
  {
    id: 'dl3',
    name: 'Combo 3',
    category: 'Combos & Deals',
    description: '2 Crispy Zinger Burgers along with generous crisp fries and 2 Regular soft drinks.',
    price: 1250
  },
  {
    id: 'dl4',
    name: 'Combo 4',
    category: 'Combos & Deals',
    description: 'Qtr Crispy Fried Broast accompanied with French fries, hot bun and a Regular cold drink.',
    price: 1100
  },
  {
    id: 'dl5',
    name: 'Combo 5',
    category: 'Combos & Deals',
    description: '2 delicious Chicken Roll wraps served with medium fries and 2 Regular soft drinks.',
    price: 1400
  },
  {
    id: 'dl6',
    name: 'Combo 6',
    category: 'Combos & Deals',
    description: 'Charcoal Grilled Chicken Tikka served with 2 freshly made Paratha and a Regular drink.',
    price: 1380
  },
  {
    id: 'dl7',
    name: 'Combo 7',
    category: 'Combos & Deals',
    description: 'Hot Chicken Chow Mein serve along with a chilled standard Regular soft drink.',
    price: 1150
  },
  {
    id: 'dl8',
    name: 'Combo 8',
    category: 'Combos & Deals',
    description: 'Family feast: Half Chicken Peshawari Karhai, 1 Plate Chicken Malai Boti, 4 Naan, Salad, Raita & 1.5L soft drink.',
    price: 2400
  },

  // --- SPECIAL BAR B.Q DEAL ---
  {
    id: 'dl9',
    name: 'BBQ Deal (3 Persons)',
    category: 'Combos & Deals',
    description: 'Feeds three easily: Chicken Tikka piece, savory Malai Boti skew, beef Seekh Kabab skew, Reshmi Kabab skew, Raita, Salad, and 6 soft Paratha.',
    price: 1600
  },

  // --- MID NIGHT DEALS ---
  {
    id: 'mn1',
    name: 'Midnight Deal 1',
    category: 'Mid Night Deals',
    description: '1 Zinger Burger + Regular chilled cold Drink. Valid from 11:30 PM onwards.',
    price: 670
  },
  {
    id: 'mn2',
    name: 'Midnight Deal 2',
    category: 'Mid Night Deals',
    description: '1 Club Sandwich + Regular chilled cold Drink. Valid from 11:30 PM onwards.',
    price: 710
  },
  {
    id: 'mn3',
    name: 'Midnight Deal 3',
    category: 'Mid Night Deals',
    description: '2 Zinger Burgers + 1 Liter cold Soft Drink. Valid from 11:30 PM onwards.',
    price: 1200
  }
];

export const COOPERATIVE_NUMBERS = [
  '03356266444',
  '03106266444'
];

export const FORMATTED_MOBILE_NUMBERS = [
  '0335-6266-444',
  '0310-6266-444'
];

export const RESTAURANT_INFO = {
  name: "Haider Fast Food & BBQ",
  tagline: "HAIDER'S ROOFTOP DINE-IN",
  address: "D-2, Gulistan-e-Rafi Malir #15, Karachi",
  timings: "6:30 PM - 3:30 AM",
  delivery: "FREE DELIVERY",
  paymentMethods: ["Cash", "Card", "JazzCash", "EasyPaisa"]
};
