/* Site content. Edit this file to change text, project order, covers and sections.
   Images and videos for each project are listed in media.js (generated from the Drive folder). */

window.SITE = {
  name: 'Gaurav Kumar Roy',
  first: 'Gaurav',
  role: 'Senior Graphic Designer',
  email: '15gauravroy@gmail.com',
  location: 'Delhi, India',
  availability: 'Open to freelance and full-time roles',
  cv: 'assets/files/Gaurav-Kumar-Roy-CV.pdf',
  /* Web3Forms access key (web3forms.com). Contact-form messages are delivered to the email
     address this key was created for. It is meant to be public; leave it empty to fall back
     to opening the visitor's email app. */
  formKey: '79845bc1-e89b-49b2-a099-5ef2b6250ec5'
};

window.CATEGORIES = [
  { key: 'campaign', name: 'Campaigns' },
  { key: 'ecom', name: 'E-commerce' },
  { key: 'ai', name: 'AI & video' },
  { key: 'pack', name: 'Packaging' },
  { key: 'social', name: 'Social' },
  { key: 'print', name: 'Print & events' },
  { key: 'web', name: 'Web' }
];

/* cover: 'folder/NN' points at assets/work/folder/NN.jpg
   sections: gallery groups, in order; g matches the g key of each piece in media.js */
window.PROJECTS = [
  {
    id: 'canola-campaign',
    title: 'Jivo Canola Oil',
    kicker: '360° launch campaign',
    category: 'campaign',
    client: 'Jivo Wellness',
    role: 'Moodboards, key visuals, adaptations',
    channels: ['Press', 'Outdoor', 'Quick commerce', 'Social', 'Retail'],
    cover: 'canola-campaign/15',
    summary: 'Jivo Cold Press Canola Oil, “the World’s Healthiest Cooking Oil”, launched across press, transit, retail, quick commerce and social under #HealthofIndia and #IndiaCooksInCanola.',
    brief: 'Bring Jivo Cold Press Canola Oil “from the fields of Canada to the kitchens of India”, and give it one recognisable look wherever a shopper meets it: in the morning paper, on the commute, at the gym, in a delivery app and on the store shelf.',
    approach: 'Bright canola-yellow key visuals built around real Indian kitchens and family recipes, then adapted to front-page press ads, metro and cab branding, gym and jacket placements, Blinkit and Dunzo banners, “Did you know?” posts, shelf displays, a dangler, posters and a leaflet.',
    result: 'A complete launch toolkit, plus the 360° plan behind it: digital films, influencer shorts, RWA and radio activations, a PR idea and #IPledgeForHealthyIndia.',
    sections: [
      { g: 'ads', title: 'Key visuals & ads' },
      { g: 'world', title: 'Outdoor, transit & retail' },
      { g: 'press', title: 'Press' },
      { g: ['qcom', 'social'], title: 'Quick commerce & social' },
      { g: 'print', title: 'Posters, leaflet & dangler' },
      { g: 'mood', title: 'Campaign plan', note: 'The 360° plan behind it: digital films, influencer shorts, RWA and radio activations, a PR idea and #IPledgeForHealthyIndia.' }
    ]
  },
  {
    id: 'amazon-a-plus',
    title: 'Amazon A+ content',
    kicker: 'Listing images & A+ modules',
    category: 'ecom',
    client: 'Jivo Wellness · Sano',
    role: 'Listing design, infographics, lifestyle imagery',
    channels: ['Amazon', 'Brand store', 'Marketplaces'],
    cover: 'amazon-a-plus/25',
    summary: 'Listing images, A+ modules, infographics and brand-store banners for cooking oils, desi ghee, rice, spices and olive oil.',
    brief: 'On a marketplace the images do the selling. Each product needed a set of listing images and A+ modules that explain its benefits at a glance and meet Amazon’s rules.',
    approach: 'Benefit-led infographics (heart health, digestive health, smoke point, nutrient retention, antioxidants), comparison charts and lifestyle scenes, all built around accurate pack shots and one consistent layout system per range.',
    result: 'Full listing and A+ sets for Jivo’s oil range, desi ghee and rice, plus spices and Sano olive oil brand-store pages.',
    sections: [
      { g: 'oil', title: 'Cooking oils' },
      { g: 'ghee', title: 'Desi ghee' },
      { g: 'rice', title: 'Rice' },
      { g: 'more', title: 'Spices & olive oil' }
    ]
  },
  {
    id: 'water-campaign',
    title: '#SmileNaturally',
    kicker: 'Jivo Natural Mineral Water',
    category: 'campaign',
    client: 'Jivo Wellness',
    role: 'Campaign design, adaptations',
    channels: ['Outdoor', 'Press', 'Retail'],
    cover: 'water-campaign/01',
    summary: 'A ₹30 natural mineral water, sold on one bright idea: hoardings, gates, gantries, standees, press ads and in-store danglers.',
    brief: 'Launch Jivo Natural Mineral Water around a simple promise, India’s most affordable natural mineral water at ₹30, and make it impossible to miss on the street and at the shelf.',
    approach: 'One open-air key visual (lake, sky and the bottle with smiling faces) under the #SmileNaturally line, adapted to every format from a hoarding to a newspaper page.',
    result: 'Hoarding, gate, gantry and standee designs with in-situ mockups, a press ad, posters and a shelf dangler.',
    sections: [
      { g: 'kv', title: 'Key visuals' },
      { g: 'world', title: 'Outdoor' },
      { g: 'press', title: 'Press' },
      { g: 'print', title: 'Poster & dangler' }
    ]
  },
  {
    id: 'ai-films',
    title: 'AI commercial films',
    kicker: 'Commercials & product films',
    category: 'ai',
    client: 'Jivo Wellness',
    role: 'Concept, prompts, generation, edit',
    channels: ['Commercials', 'Product films', 'Social'],
    cover: 'ai-films/07',
    summary: 'Commercials and product films for Jivo’s oils and ghee, made with Higgsfield, Google Veo, Kling and Seedance, with the real pack, label and colours kept intact.',
    brief: 'Produce brand films and product videos quickly and at a fraction of a shoot’s cost, without the product ever looking “AI”.',
    approach: 'I write the concept and the prompts, generate shots across several AI video tools, choose and extend the best takes, then edit, grade and add sound in Premiere Pro. Every frame is checked against the real pack.',
    result: 'Story-led commercials and short product films for canola, mustard, olive, sesame and coconut oils and A2 cow ghee.',
    sections: [
      { g: 'ads', title: 'Commercials', note: 'Videos play from Google Drive.' },
      { g: 'product', title: 'Product films' }
    ]
  },
  {
    id: 'packaging',
    title: 'Labels & gift boxes',
    kicker: 'Packaging design',
    category: 'pack',
    client: 'Jivo Wellness',
    role: 'Label and box design, print artwork',
    channels: ['Retail', 'Gifting'],
    cover: 'packaging/09',
    summary: 'Front labels for 1-litre bottles, 5-litre tins and 275 ml drinks bottles, plus festive, mango and premium-oil gift boxes.',
    sections: [
      { g: 'labels', title: 'Labels' },
      { g: 'boxes', title: 'Gift boxes' }
    ]
  },
  {
    id: 'social',
    title: 'Social media creatives',
    kicker: 'Festive, product & offer posts',
    category: 'social',
    client: 'Jivo Wellness',
    role: 'Social design',
    channels: ['Social', 'Paid social', 'Quick commerce'],
    cover: 'social/37',
    summary: 'Festival posts, product launches, offers and seasonal campaigns, from Holi and Onam to summer drinks and winter coffee.'
  },
  {
    id: 'arshdeep-water',
    title: 'Arshdeep Singh × Jivo Water',
    kicker: 'Ambassador campaign',
    category: 'campaign',
    client: 'Jivo Wellness',
    role: 'Campaign design, print, video',
    channels: ['Social', 'Retail', 'Video'],
    cover: 'arshdeep-water/01',
    summary: 'A social post, poster, shelf dangler and short videos featuring cricketer Arshdeep Singh for Jivo water.',
    sections: [
      { g: 'kv', title: 'Social' },
      { g: 'print', title: 'Poster & dangler' },
      { g: 'film', title: 'Videos' }
    ]
  },
  {
    id: 'banners',
    title: 'Marketplace & web banners',
    kicker: 'E-commerce banners',
    category: 'ecom',
    client: 'Jivo Wellness',
    role: 'Banner design',
    channels: ['Website', 'BigBasket', 'Dealer shops'],
    cover: 'banners/01',
    summary: 'Website hero banners, BigBasket and app banners and dealer-shop signage, each sized to its platform.'
  },
  {
    id: 'motion',
    title: '2D animation & motion',
    kicker: 'Animated posts & reels',
    category: 'ai',
    client: 'Jivo Wellness',
    role: 'Animation, motion graphics, edit',
    channels: ['Reels', 'Social ads'],
    cover: 'motion/11',
    summary: 'Animated festival posts, product reels and short ads, animated in After Effects and cut in Premiere Pro.',
    sections: [{ g: 'all', title: 'Animations', note: 'Videos play from Google Drive.' }]
  },
  {
    id: 'stall',
    title: 'Aahar exhibition stall',
    kicker: 'Trade-fair stall',
    category: 'print',
    client: 'Jivo Wellness',
    role: 'Stall graphics, 3D mockup',
    channels: ['Events', 'Large format'],
    cover: 'stall/03',
    summary: 'Stall graphics for Jivo at Aahar, the food and hospitality fair in New Delhi: wall panels, counters and a 3D mockup to sign off before the build.'
  },
  {
    id: 'print',
    title: 'Posters, leaflets & print',
    kicker: 'Retail & print collateral',
    category: 'print',
    client: 'Jivo Wellness',
    role: 'Print design',
    channels: ['Retail', 'Print'],
    cover: 'print/12',
    summary: 'Posters, booklets, leaflets and a magazine layout for retail and in-store use.',
    sections: [
      { g: 'all', title: 'Posters & booklets' },
      { g: 'pdf', title: 'Print files (PDF)' }
    ]
  },
  {
    id: 'web',
    title: 'Website templates',
    kicker: 'Product page designs',
    category: 'web',
    client: 'Jivo Wellness',
    role: 'Web page design',
    channels: ['Website'],
    cover: 'web/01',
    summary: 'Product page designs for a flavoured drinks range: blueberry, lemon, mango and rose.'
  }
];

/* Film titles (keys match media.js paths). Rename freely.
   dark: true shows the title over the cover, for films whose first frame is black. */
window.FILM_TITLES = {
  'ai-films/04': { title: 'Canola Oil — “Muskaan”', sub: 'AI commercial · Canola Oil', dark: true },
  'ai-films/05': { title: 'Extra Light Olive Oil — Courtroom', sub: 'AI commercial · Olive Oil', dark: true },
  'ai-films/07': { title: 'Mustard Oil — Dinner table', sub: 'AI commercial · Mustard Oil' },
  'ai-films/08': { title: 'Pomace Olive Oil — The kitchen', sub: 'AI commercial · Olive Oil' },
  'ai-films/06': { title: 'Family film', sub: 'AI commercial · vertical' },
  'ai-films/01': { title: 'Hostel story', sub: 'AI commercial' },
  'ai-films/02': { title: 'The mess hall', sub: 'AI commercial' },
  'ai-films/03': { title: 'Olive oil range', sub: 'AI commercial' },
  'ai-product/02': { title: 'A2 Cow Ghee — Bilona process', sub: 'AI product film', dark: true },
  'ai-product/01': { title: 'Coconut Oil', sub: 'AI product film', dark: true },
  'ai-product/03': { title: 'Sesame Oil', sub: 'AI product film', dark: true },
  'ai-product/04': { title: 'Yellow Mustard Oil', sub: 'AI product film', dark: true }
};
