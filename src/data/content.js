// All copy from the original WordPress site, verbatim (including the original spelling — see AUDIT.md §5 for
// typos the owner may want to fix). Headings keep their original level (h: 2 = <h2>, ...).
// Media is referenced by its original upload path, resolved through src/data/media.json.

const P = '2024/05/';
const R1 = `${P}12085_20200302190826_0876138001583176106_766_SAM_0517`;
const R2a = `${P}12085_20200303185312_0611753001583261592_442_SAM_0495-1`;
const R2b = `${P}12085_20200303185324_0736265001583261604_58_SAM_0497`;

export const amenityIcons = {
  furniture: `${P}furniture.svg`,
  wifi: `${P}wifi-1.svg`,
  refrigerator: `${P}refrigerator.svg`,
  gift: `${P}gift-shop.svg`,
  breakfast: `${P}breakfast.svg`,
  room: `${P}room.svg`,
};

export const home = {
  hero: {
    eyebrow: 'Welcome To',
    title: 'Der Ruhe Blatz Motel',
    images: [
      { k: `${P}The-rest-place-1024x768-1.jpg`, alt: 'Der Ruhe Blatz Motel sign and entrance in winter' },
      { k: `${P}front-view-1024x768-1.jpg`, alt: 'Front view of Der Ruhe Blatz Motel' },
      { k: `${P}SAM_2195-1024x768-1.jpg`, alt: 'The motel and parking lot on a sunny day' },
    ],
  },
  intro: {
    title: 'The Rest Place',
    text: 'Built by 16 Amish families it’s called the “The Rest Place” and with all there is to see and do in our quaint little town, you’ll be ready to kick off your shoes at the end of the day and settle in for a quiet night. Each of the 30 rooms feature all oak furniture built by the local Amish families.',
  },
  welcome: {
    title: 'Welcome to Der Ruhe Blatz Motel',
    paras: [
      'After shopping the local craft & gift shops, seeing the sights and enjoying the area activities you’ll be ready for some relaxation at Der Ruhe Blatz, or “The Rest Place”. 16 Amish families worked together to construct the motel, with that characteristic Amish quality. All of our rooms will make you feel right at home at the end of a long day with locally handcrafted furniture, a warm country feel and all the accommodations you’ll need!',
      'For further information, feel free to contact us at (260) 768-7750.',
    ],
    bg: `${P}During-your-stay.jpg`,
  },
  rooms: {
    eyebrow: 'MAKE YOUR STAY UNFORGETTABLE',
    title: 'Discover Our Room',
    button: 'View Details',
    cards: [
      { to: '/one-queen-non-smoking/', title: 'One Queen bed Non Smoking', price: 'START FROM $75/NIGHT', img: `${R1}-768x576-1.png`, alt: 'One queen bed room with oak furniture',
        stats: [['03', 'MAX GUEST'], ['01', 'BEDROOM'], ['1', 'One Queen']] },
      { to: '/two-queen-beds-non-smoking/', title: 'Two Queen beds Non Smoking', price: 'START FROM $85/NIGHT', img: `${R2a}.png`, alt: 'Two queen beds room',
        stats: [['04', 'MAX GUEST'], ['01', 'BEDROOM'], ['2', 'Queen Beds']] },
      { to: '/two-double-beds-handicap-accessible/', title: 'Two Double beds Handicap accessible', price: 'START FROM $85/NIGHT', img: `${P}SAM_0483-768x576-1.jpg`, alt: 'Two double beds accessible room',
        stats: [['04', 'MAX GUEST'], ['01', 'BEDROOM'], ['2', 'Double Beds']] },
    ],
  },
  amenities: {
    eyebrow: 'LIST OF AMENITIES',
    title: 'During Your Stay',
    bg: `${P}The-rest-place-1024x768-1.jpg`,
    items: [
      { label: 'Oak furniture', icon: 'furniture' },
      { label: 'Free & Unlimited Wifi', icon: 'wifi' },
      { label: 'Refrigerator', icon: 'refrigerator' },
      { label: 'Craft/Gift shop', icon: 'gift' },
      { label: 'Free hot breakfast', icon: 'breakfast' },
      { label: 'Handicapped room', icon: 'room' },
    ],
  },
};

export const about = {
  title: 'About Us',
  eyebrow: 'ABOUT DER RUHE BLATZ MOTEL',
  heading: 'We\'re gonna make this place your home',
  img: { k: `${P}282725_5602933.jpg`, alt: 'Der Ruhe Blatz Motel building and sign' },
  paras: [
    'After shopping the local craft & gift shops, seeing the sights and enjoying the area activieies you’ll be ready for some relaxation at Der Ruhe Blatz, or “The Rest Place”. 16 Amish families worked together to construct the motel, with that characteristic Amish quality. All of our rooms will make you feel right at home at the end of a long day with locally handcrafted furniture, a warm country feel and all the accomodations you’ll need!',
    'For furter information, feel free to contact us at (260) 768-7750.',
  ],
  testimonial: {
    text: 'We had stayed at the Shipshewana campground south this fall. We had a very good experience with them. We were coming back in town but the campground was closed for the season.',
    name: 'Debbie Hargrove',
    source: 'Google Review',
  },
};

const amenityList = ['LCD TV', 'Air Conditioner', 'Complimentary Hot Drinks', 'Hair Dryer', 'Iron and Ironing Board', 'Microwave', 'Pets Allowed', 'Refrigerator', 'Room Non Smoking', 'Satellite with ESPN', 'Wi-FI', 'Coffee Maker', 'Free Hot Breakfast'];

// Room pages. Heading levels differ per page on the original site and are kept as they were.
export const roomPages = {
  '/one-queen-non-smoking/': {
    title: 'One Queen Non Smoking',
    img: { k: `${R1}-750x460-1.png`, alt: 'One Queen Non Smoking room' },
    gallery: [
      { k: `${P}12085_20200302190728_0620325001583176048_869_SAM_0504.png`, alt: 'Queen bed, desk, TV and microwave' },
      { k: `${P}12085_20200302190755_0733457001583176075_669_SAM_0508.png`, alt: 'Queen bed with handmade quilt' },
      { k: `${R1}-750x460-2.png`, alt: 'Queen room with oak headboard' },
      { k: `${R1}.png`, alt: 'Queen room overview' },
    ],
    stats: [['03', 'Max guest'], ['1', 'Bedroom']],
    price: 'Start from $75/Night',
    level: 2,
    descTitle: 'Room Description',
    extra: null,
    desc: 'One Queen Bed Non Smoking Room. With Free hot Breakfast, Wi-FI, Refrigarator, Microwave, Coffee maker, Hair Dryer, Iron and Ironing Board. 32′ LG LCD TV satellite with ESPN.',
    amenitiesTitle: 'Amenities',
    amenities: amenityList,
  },
  '/two-queen-beds-non-smoking/': {
    title: 'Two Queen Beds Non Smoking',
    img: { k: `${R2b}.png`, alt: 'Two Queen Beds Non Smoking room' },
    gallery: [
      { k: `${P}12085_20200303185305_0263019001583261585_586_SAM_0494.png`, alt: 'Two queen beds and TV' },
      { k: `${R2a}-750x460-1.png`, alt: 'Two queen beds with oak headboards' },
      { k: `${R2a}-1.png`, alt: 'Two queen beds room overview' },
      { k: `${R2b}-1.png`, alt: 'Two queen beds, vanity and refrigerator' },
    ],
    stats: [['04', 'Max guest'], ['1', 'Bedroom']],
    price: 'Start from $85/Night',
    level: 3,
    descTitle: 'Descriptions',
    extra: null,
    desc: 'Two Queen Bed Non Smoking Room. With Free Hot Breakfast, Wi-FI, Coffee Maker, Refrigerator, Microwave, Hair Dryer, Iron and Ironing Board. 32′ LG LCD TV satellite with ESPN.',
    amenitiesTitle: 'Amenities',
    amenities: amenityList,
  },
  '/two-double-beds-handicap-accessible/': {
    title: 'Two Double beds Handicap accessible',
    // The original page had no photo; this is the photo the original home page used for this room.
    img: { k: `${P}SAM_0483-768x576-1.jpg`, alt: 'Two Double beds Handicap accessible room' },
    gallery: [],
    stats: [['04', 'Max guest'], ['1', 'Bedroom']],
    price: 'Start From $85 Per Night',
    level: 4,
    descTitle: 'Room Description',
    extra: ['Maximum Guest Allowed:', '4 Guests / Room'],
    desc: 'Two Double Bed Non Smoking Room Handicape – Wheel Chair Accssesible and Walking Shower. With Free Hot Breakfast, Wi-FI, Refrigarator, Microwave, Coffee Maker, Hair Dryer, Iron and Ironing Board. 32′ LG LCD TV satellite with ESPN.',
    amenitiesTitle: 'Amenities',
    amenities: amenityList,
  },
};

const g = (f, alt) => ({ k: `${P}${f}-1024x768-1.jpg`, alt });
export const gallery = {
  title: 'Gallery',
  items: [
    g('Breakfast-1', 'Breakfast counter with waffle maker and coffee'),
    g('Breakfast-2', 'Breakfast cooler with omelets and cream cheese'),
    g('Breakfast-3-1', 'Hot breakfast trays'),
    g('front-view', 'Front view of the motel'),
    g('SAM_0479', 'Accessible bathroom with shower chair'),
    g('SAM_0480', 'Bathroom vanity'),
    g('SAM_0481', 'Two double beds room'),
    g('SAM_0482', 'Two double beds and work desk'),
    g('SAM_0484', 'Vanity and wardrobe area'),
    g('SAM_0485', 'Double bed with desk and TV'),
    g('SAM_0504', 'Queen bed with handmade quilt'),
    g('SAM_0505', 'Room with desk, TV and microwave'),
    g('SAM_0508', 'Queen room with refrigerator'),
    g('SAM_0513', 'Walk-in shower'),
    g('SAM_0517', 'Queen room with oak furniture'),
    g('SAM_0567', 'Motel sign and entrance in the snow'),
    g('SAM_0569', 'Motel in winter'),
    g('SAM_0578-1', 'Horse and buggy wall art'),
    g('SAM_0579', 'Horse and buggy silhouette above the entrance'),
    g('SAM_0582', 'Breakfast area'),
    g('SAM_0588', 'Basket of fresh fruit'),
    g('SAM_1988', 'Guest laundry room'),
    g('SAM_1993', 'Laundry and lounge'),
    g('SAM_1998', 'Washrooms'),
    g('SAM_2079', 'Craft and gift shop'),
    g('SAM_2081', 'Gift shop and lobby'),
    g('SAM_2083', 'Front desk'),
    g('SAM_2134', 'The motel in autumn'),
    g('SAM_2188', 'Motel sign and lawn'),
    g('SAM_2195', 'Motel and parking lot'),
  ],
};

// Attractions: each paragraph is an array of lines (original <br> breaks). Strings or { text, href } links.
export const attractions = {
  title: 'Attractions',
  heading: 'Attractions',
  bg: `${P}the-rest-place-attraction.jpg`,
  items: [
    { name: 'Shipshewana Campground South Park', img: `${P}15589_9765_med.jpg`, alt: 'Shipshewana Campground South Park sign',
      lines: [['Featuring over 150 RV and camping sites, we can accommodate you no matter how big or small your rig may be. This professionally managed park features two pavilions, a laundromat, an RV wash bay, picnic tables, free Wi-Fi, 50/30/20 amp electrical service, sewer, water and a dump station.']] },
    { name: 'Auction and Flea Market', img: `${P}tops-700x525-1.jpg`, alt: 'Flea market stalls',
      lines: [['Trading Place of America, ', { text: 'E9 on the map', href: 'http://shipshewana.com/map.html' }], ['Midwest’s largest flea market, Tues 7am-5pm & Wed 7am-3pm, (May 2- Nov 1 2006). Antique Auction and Livestock Auction each Wed: Horse Auction each Fri, year round. 260.768.4129']] },
    { name: 'Blue Gate Theater', img: `${P}logo-hospitality-blue.png`, alt: 'Blue Gate Restaurant, Theatre, Inn and Shops logo', logo: true,
      lines: [['Riegsecker Marketplace'], ['C6 on the map'], ['Outstanding entertainment! Southern gospel, comedy, country, and more. Family friendly, dinner packages available. Evening and matinee performances, call or visit our website for dates and times. 888.447.4725']] },
    { name: 'Buggy Lane Tours/Shipshewana Carriage Company', img: `${P}Buggy-Lane-Tours.jpg`, alt: 'Buggy Lane Tours logo', logo: true,
      lines: [['Harrison Street Shops'], ['D5 on the map'], ['Buggy rides to Amish farms, schools, furniture/ buggy shops, dinners. Bicycling/river rafting trips, motor coach available to airport/Amtrak. Group rates. German/English speaking step-on guide services. 877.825.5474 or 574.238.4498 mobile.']] },
    { name: 'Courtyard of Arts,featuring Jerry’s Eggs', img: `${P}download.jpg`, alt: 'Courtyard of Arts',
      lines: [['Working Artisan Village. Experience local crafters creating: Lace carved eggshells, wooden tops, handmade brooms. Historic blacksmith. Antiques. Visiting artist, musicians. A place of discovery! 574.538.9241 www.JerrysEggs.com'], [{ text: 'www.CourtyardofArts.com', href: 'http://www.courtyardofarts.com/' }]] },
    { name: 'Menno-Hof', img: `${P}menno-hof-spring.jpg`, alt: 'Menno-Hof in spring',
      lines: [['B10 on the map'], ['The Mennonite Amish story told with inspirational and educational multimedia in historical environments. Group tours may be arranged.'], ['260.768.4117'], [{ text: 'www.MennoHof.org', href: 'http://www.mennohof.org/' }]] },
    { name: 'Miller’s Buggy Line Tours', img: `${P}PAGE1042_IMG_0033.jpg`, alt: 'Amish horse and buggy',
      lines: [['Yoder Shopping Center'], ['B8 on the map'], ['Offering Amish Country tours, farm tours, buggy rides, step-on guides, our famous buggy ride to Amish homes for dinner (Tue & Wed only). Group rates. 888.44BUGGY ', { text: 'www.BuggyLine.com', href: 'http://www.buggyline.com/' }]] },
    { name: 'Mousetrap Puppet Theater', img: `${P}download-1.jpg`, alt: 'Marionette puppets',
      lines: [['Davis Mercantile'], ['E4 on the map'], ['Take an entertaining break in Shipshewana. Featuring Marionette shows for children and adults. Third floor of the Davis Mercantile. Check website or call for schedule. 260.768.4968'], [{ text: 'www.MouseTrapTheater.org', href: 'http://www.mousetraptheater.org/' }]] },
    { name: 'Riegsecker Buggy Rides and Tours', img: `${P}348s.jpg`, alt: 'Fall festival display with pumpkins and mums',
      lines: [['Riegsecker Marketplace'], ['C7 on the map'], ['Buggy and Carriage rides leave regularly from the Blue Gate. Also, furniture factory tours, watch handcrafted furniture being made, tour time: 1pm Mon-Fri. All tickets available at the Blue Gate Ticket Booth. 888.447.4725']] },
    { name: 'Davis Mercantile, Shipshewana Carousel', img: `${P}100_0568.jpg`, alt: 'Hand-carved carousel horse',
      lines: [['Enjoy our 1906 Dentzel Carousel featuring hand carved farm animals, and nestled among 24 shops including Jo Jo’s Pretzels, Lolly’s Fabrics, Chocolates and more! 260.768.7300']] },
  ],
};

export const contactPage = {
  title: 'Contact',
  infoEyebrow: 'INFORMATION',
  infoTitle: 'Contact Details',
  formEyebrow: 'LET\'S GO',
  formTitle: 'Get In Touch',
  form: { name: 'Name', first: 'First', last: 'Last', email: 'Email', message: 'Comment or Message', submit: 'Submit', sending: 'Sending...' },
};
