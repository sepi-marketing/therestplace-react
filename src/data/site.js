// Business details and navigation, taken verbatim from the original WordPress header/footer.
export const BOOKING_URL = 'https://live.ipms247.com/booking/book-rooms-derruheblatzmotel';

export const LOGO = '2024/05/logo-der-ruhe-blatz-motel-the-rest-place.jpeg';
export const LOGO_SQUARE = '2024/05/cropped-logo-der-ruhe-blatz-motel-the-rest-place.jpeg';
export const CAMPGROUND_LOGO = '2024/05/ShipshewanaCampgroundSouth-LOGO-300x138-1.png';

export const contact = {
  phone: '(260) 768-7750',
  phoneHeader: '(260) 768-7750 (24/7)',
  phoneHref: 'tel:260-768-7750',
  email: 'info@derruheblatzmotel.com',
  address: '1195 S. Van Buren Street Shipshewana, IN 46565',
  addressLines: ['1195 S. Van Buren Street', 'Shipshewana, IN 46565'],
  mapEmbed: 'https://maps.google.com/maps?q=1195%20S%20Van%20Buren%20St%2C%20Shipshewana%2C%20IN%2046565&t=m&z=10&output=embed&iwloc=near',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=1195%20S%20Van%20Buren%20St%2C%20Shipshewana%2C%20IN%2046565',
};

export const rooms = [
  { to: '/one-queen-non-smoking/', label: 'One Queen Non Smoking' },
  { to: '/two-queen-beds-non-smoking/', label: 'Two Queen Beds Non Smoking' },
  { to: '/two-double-beds-handicap-accessible/', label: 'Two Double beds Handicap accessible' },
];

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us/' },
  { label: 'Rooms', children: rooms },
  { label: 'Gallery', to: '/gallery/' },
  { label: 'Attractions', to: '/attractions/' },
  { label: 'Book Now', href: BOOKING_URL },
  { label: 'Contact', to: '/contact/' },
];

export const copyright = 'Copyright © 2024 The Rest Place. All Rights Reserved.';
export const credit = 'Website Design & Marketing by SEPI Marketing.';
