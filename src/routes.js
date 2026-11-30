// Every original WordPress URL with its original <title>, verbatim. The old site had no meta descriptions;
// the ones below are new (SEO) and are written only from the site's own copy.
const S = ' – Der Ruhe Blatz Motel';

export const routes = [
  { path: '/', page: 'home', title: 'Der Ruhe Blatz Motel – The Rest Place',
    description: 'Der Ruhe Blatz Motel, “The Rest Place”, in Shipshewana, Indiana: 30 rooms with oak furniture built by local Amish families, free hot breakfast and free Wi-Fi. Call (260) 768-7750.' },
  { path: '/about-us/', page: 'about', title: `About Us${S}`,
    description: '16 Amish families worked together to build Der Ruhe Blatz Motel in Shipshewana, Indiana, with locally handcrafted furniture and a warm country feel.' },
  { path: '/one-queen-non-smoking/', page: 'room', title: `One Queen Non Smoking${S}`,
    description: 'One Queen Bed Non Smoking room at Der Ruhe Blatz Motel, Shipshewana: free hot breakfast, Wi-Fi, refrigerator, microwave, coffee maker. Up to 3 guests, from $75/night.' },
  { path: '/two-queen-beds-non-smoking/', page: 'room', title: `Two Queen Beds Non Smoking${S}`,
    description: 'Two Queen Beds Non Smoking room at Der Ruhe Blatz Motel, Shipshewana: free hot breakfast, Wi-Fi, refrigerator, microwave, coffee maker. Up to 4 guests, from $85/night.' },
  { path: '/two-double-beds-handicap-accessible/', page: 'room', title: `Two Double beds Handicap accessible${S}`,
    description: 'Wheelchair-accessible room with two double beds and walk-in shower at Der Ruhe Blatz Motel, Shipshewana. Up to 4 guests, from $85/night.' },
  { path: '/gallery/', page: 'gallery', title: `Gallery${S}`,
    description: 'Photos of Der Ruhe Blatz Motel in Shipshewana, Indiana: rooms, breakfast, gift shop, laundry and the grounds through the seasons.' },
  { path: '/attractions/', page: 'attractions', title: `Attractions${S}`,
    description: 'Things to do near Der Ruhe Blatz Motel in Shipshewana: the flea market, Blue Gate Theater, Menno-Hof, buggy tours, Mousetrap Puppet Theater and the Davis Mercantile carousel.' },
  { path: '/contact/', page: 'contact', title: `Contact${S}`,
    description: 'Contact Der Ruhe Blatz Motel, 1195 S. Van Buren Street, Shipshewana, IN 46565. Call (260) 768-7750 (24/7) or email info@derruheblatzmotel.com.' },
  // WordPress leftovers (default sample content, empty archives) -> home, noindex.
  { path: '/sample-page/', page: 'redirect', to: '/', title: `Sample Page${S}` },
  { path: '/hello-world/', page: 'redirect', to: '/', title: `Hello world!${S}` },
  { path: '/category/uncategorized/', page: 'redirect', to: '/', title: `Uncategorized${S}` },
  { path: '/author/sepimarketing/', page: 'redirect', to: '/', title: `Der Ruhe Blatz Motel` },
];

const norm = (p) => (p.endsWith('/') ? p : `${p}/`);
export const findRoute = (pathname) => routes.find((r) => r.path === norm(pathname));
