export type TourCategory =
  | 'all'
  | 'hills'
  | 'pilgrimage'
  | 'coastal'
  | 'bengal';

export interface DayPlan {
  day: string;
  title: string;
  detail: string;
}

export interface TourPackage {
  id: string;
  title: string;
  category: Exclude<TourCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  route: string;
  startingPriceInr: number;
  departureNote: string;
  bestSeason: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  svgMotif?: 'temple' | 'peaks' | 'island';
  highlights: string[];
  inclusions: string[];
  itinerary: DayPlan[];
}

export const COMPANY_INFO = {
  name: 'LOKENATH TOUR & TRAVELS',
  founder: 'Debasis Mondal',
  phoneDisplay: '9836350388',
  phoneFormatted: '+91 98363 50388',
  whatsappLink: 'https://wa.me/919836350388',
  telLink: 'tel:+919836350388',
  email: 'lokenathtravels388@gamil.com',
  officeLocation: 'Baidyabati Champdani Sadop para',
  regionLine: 'Hooghly, West Bengal · Serving All-India Departures',
};

export const HERO_IMAGE = '/src/assets/images/hero_india_himalayas_1797009853828.jpg';

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'darjeeling-sikkim',
    title: 'Darjeeling & Gangtok Himalayan Circuit',
    category: 'hills',
    categoryLabel: 'Hills & Himalayas',
    duration: '6 Days · 5 Nights',
    route: 'NJP / Bagdogra · Darjeeling · Kalimpong · Gangtok',
    startingPriceInr: 14800,
    departureNote: 'Sealdah / Howrah Rail & Kolkata Flight Connects',
    bestSeason: 'Oct – May',
    summary:
      'Sunrise over Kanchenjunga from Tiger Hill, heritage tea gardens, Tsomgo Lake, and private mountain SUVs tailored for families.',
    image: '/src/assets/images/hero_india_himalayas_1797009853828.jpg',
    imageAlt: 'Darjeeling terraced tea gardens and Kanchenjunga peaks at sunrise',
    highlights: [
      'Tiger Hill dawn viewpoint & Batasia Loop',
      'Tsomgo Glacial Lake & Baba Harbhajan Mandir',
      'MG Marg evening promenade & Rumtek Monastery',
    ],
    inclusions: [
      'Reserved AC / Mountain-spec Innova or Bolero',
      '3-star hill resorts with breakfast & dinner',
      'Sikkim permit processing & driver allowances',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival at NJP / Bagdogra to Darjeeling',
        detail: 'Private pickup via Kurseong hill road, hotel check-in, and evening stroll along Mall Road.',
      },
      {
        day: 'Day 02',
        title: 'Tiger Hill Dawn & Darjeeling Heritage',
        detail: 'Early morning sunrise at Tiger Hill, Ghoom Monastery, Himalayan Mountaineering Institute, and Happy Valley Tea Estate.',
      },
      {
        day: 'Day 03',
        title: 'Scenic Transfer to Gangtok via Teesta',
        detail: 'Drive beside the Teesta River with a stop at Lovers Meet viewpoint before checking into Gangtok.',
      },
      {
        day: 'Day 04',
        title: 'Tsomgo Lake & Baba Mandir Excursion',
        detail: 'Full-day high-altitude excursion with local permits arranged in advance by our desk.',
      },
      {
        day: 'Day 05',
        title: 'Gangtok Local Monasteries & Kalimpong',
        detail: 'Tashi Viewpoint, Do Drul Chorten Stupa, flower nurseries, and serene evening stay.',
      },
      {
        day: 'Day 06',
        title: 'Departure to NJP / Bagdogra',
        detail: 'Uninterrupted morning transfer timed for your return train or flight to Kolkata.',
      },
    ],
  },
  {
    id: 'kashi-prayagraj-ayodhya',
    title: 'Kashi, Prayagraj & Ayodhya Sacred Trail',
    category: 'pilgrimage',
    categoryLabel: 'Pilgrimage & Heritage',
    duration: '5 Days · 4 Nights',
    route: 'Varanasi · Prayagraj Sangam · Ayodhya Dham',
    startingPriceInr: 13500,
    departureNote: 'Direct Rail Coordination from Howrah & Sealdah',
    bestSeason: 'Oct – Mar',
    summary:
      'Thoughtfully paced spiritual circuit designed for senior citizens and joint families, covering Kashi Vishwanath, Ganga Aarti, Triveni Sangam, and Shri Ram Janmabhoomi.',
    image: '/src/assets/images/tour_varanasi_ghats_1797009853633.jpg',
    imageAlt: 'Varanasi sandstone river ghats during evening Ganga Aarti with boats',
    highlights: [
      'Dashashwamedh Ghat evening Ganga Aarti by boat',
      'Kashi Vishwanath Corridor & Sarnath stupas',
      'Triveni Sangam holy dip & Ayodhya Ram Mandir darshan',
    ],
    inclusions: [
      'Clean family-friendly hotels near temple zones',
      'Private AC Tempo Traveller or Sedan',
      'Senior-assisted darshan & boat ride coordination',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Varanasi Arrival & Evening Ganga Aarti',
        detail: 'Station pickup, hotel rest, and reserved wooden boat seating for Dashashwamedh Ghat Aarti.',
      },
      {
        day: 'Day 02',
        title: 'Kashi Vishwanath Darshan & Sarnath',
        detail: 'Morning temple darshan, Sankat Mochan, Banaras Hindu University, and afternoon visit to Sarnath.',
      },
      {
        day: 'Day 03',
        title: 'Varanasi to Prayagraj Sangam',
        detail: 'Drive to Prayagraj for Triveni Sangam boat ceremony, Bade Hanuman Ji, and Anand Bhavan.',
      },
      {
        day: 'Day 04',
        title: 'Ayodhya Dham Darshan',
        detail: 'Morning transfer to Ayodhya for Shri Ram Janmabhoomi, Hanuman Garhi, and Saryu Ghat evening lamps.',
      },
      {
        day: 'Day 05',
        title: 'Ayodhya / Varanasi Departure',
        detail: 'Breakfast and punctual drop at Ayodhya Cantt or Varanasi Junction for the return journey.',
      },
    ],
  },
  {
    id: 'kashmir-valley',
    title: 'Kashmir Valley: Srinagar, Gulmarg & Pahalgam',
    category: 'hills',
    categoryLabel: 'Hills & Himalayas',
    duration: '6 Days · 5 Nights',
    route: 'Srinagar Dal Lake · Gulmarg · Pahalgam · Sonamarg',
    startingPriceInr: 19900,
    departureNote: 'Kolkata Flight & Jammu Rail Packages Available',
    bestSeason: 'Mar – Nov',
    summary:
      'Stay in a carved cedarwood houseboat on Dal Lake, ride the Gulmarg Gondola, and unwind beside the Lidder River in Pahalgam.',
    image: '/src/assets/images/tour_kashmir_dal_lake_1797009855560.jpg',
    imageAlt: 'Traditional wooden shikara boat gliding on Dal Lake Kashmir with mountain backdrop',
    highlights: [
      '1-night heritage Dal Lake Houseboat & sunset Shikara',
      'Gulmarg meadow & Phase-1 Gondola cable car assistance',
      'Pahalgam Betaab Valley & Saffron fields at Pampore',
    ],
    inclusions: [
      'Heated luxury hotels & Deluxe Houseboat stay',
      'Daily Kashmiri & Bengali-friendly vegetarian/non-veg meals',
      'Private Innova Crysta / Ertiga for entire circuit',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Srinagar Airport Arrival & Shikara Ride',
        detail: 'Warm welcome at Srinagar, check-in to Dal Lake houseboat, and twilight Shikara glide across floating gardens.',
      },
      {
        day: 'Day 02',
        title: 'Sonamarg Meadow Excursion',
        detail: 'Day trip along Sindh River to Sonamarg Golden Meadow with optional pony ride toward Thajiwas Glacier.',
      },
      {
        day: 'Day 03',
        title: 'Gulmarg Alpine Meadows',
        detail: 'Drive to Gulmarg, explore pine forests, and board the Gondola cable car for panoramic Himalayan peaks.',
      },
      {
        day: 'Day 04',
        title: 'Srinagar to Pahalgam via Pampore',
        detail: 'En route stop at Avantipura ruins and saffron fields before reaching Pahalgam valley.',
      },
      {
        day: 'Day 05',
        title: 'Pahalgam Valleys & Return to Srinagar',
        detail: 'Visit Aru & Betaab Valley before returning to Srinagar for Mughal Gardens (Nishat & Shalimar).',
      },
      {
        day: 'Day 06',
        title: 'Srinagar Departure',
        detail: 'Morning handicraft shopping for Pashmina & walnuts followed by airport transfer.',
      },
    ],
  },
  {
    id: 'rajasthan-royal-circuit',
    title: 'Royal Rajasthan: Jaipur, Jodhpur & Udaipur',
    category: 'pilgrimage',
    categoryLabel: 'Pilgrimage & Heritage',
    duration: '7 Days · 6 Nights',
    route: 'Jaipur · Pushkar · Jodhpur · Udaipur Lakes',
    startingPriceInr: 18400,
    departureNote: 'Departures via Kolkata Flight or Howrah Express',
    bestSeason: 'Oct – Mar',
    summary:
      'Step inside Rajputana sandstone forts, historic Pushkar ghats, Mehrangarh citadel, and the serene marble lakes of Udaipur.',
    image: '/src/assets/images/tour_rajasthan_heritage_1797009855256.jpg',
    imageAlt: 'Sandstone arches and reflective courtyard pool of Amber Fort Jaipur at sunset',
    highlights: [
      'Amber Fort, Hawa Mahal & City Palace Jaipur',
      'Pushkar Brahma Temple & Mehrangarh Fort Jodhpur',
      'Lake Pichola sunset boat cruise in Udaipur',
    ],
    inclusions: [
      'Heritage havelis & boutique 3-star stays',
      'Private AC sedan or tempo traveller with local guide',
      'Breakfast & dinner included across all nights',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Jaipur Arrival & Pink City Evening',
        detail: 'Arrive in Jaipur, check into hotel, and visit Birla Mandir & Bapu Bazaar.',
      },
      {
        day: 'Day 02',
        title: 'Amber Fort & Royal Palaces',
        detail: 'Explore Amber Fort courtyard, Jal Mahal photo stop, Jantar Mantar, and City Palace.',
      },
      {
        day: 'Day 03',
        title: 'Jaipur to Pushkar & Jodhpur',
        detail: 'Holy visit to Pushkar Lake & Brahma Temple before evening arrival in the Blue City.',
      },
      {
        day: 'Day 04',
        title: 'Mehrangarh Fort & Jaswant Thada',
        detail: 'Full morning at towering Mehrangarh citadel overlooking blue houses and Clock Tower spice market.',
      },
      {
        day: 'Day 05',
        title: 'Jodhpur to Udaipur via Ranakpur',
        detail: 'Scenic drive through Aravalli hills visiting the intricately carved marble Jain temples at Ranakpur.',
      },
      {
        day: 'Day 06',
        title: 'Udaipur City Palace & Lake Pichola',
        detail: 'Tour Udaipur City Palace, Saheliyon-ki-Bari, and sunset cruise past Jag Mandir.',
      },
      {
        day: 'Day 07',
        title: 'Udaipur Departure',
        detail: 'Morning transfer to Udaipur airport or railway station.',
      },
    ],
  },
  {
    id: 'kerala-backwaters-munnar',
    title: 'Kerala: Munnar Hills, Thekkady & Alleppey',
    category: 'coastal',
    categoryLabel: 'Backwaters & Coastal',
    duration: '6 Days · 5 Nights',
    route: 'Cochin · Munnar · Thekkady · Alleppey Houseboat',
    startingPriceInr: 17600,
    departureNote: 'Kolkata – Kochi Direct Flight & Rail Assistance',
    bestSeason: 'Sep – Apr',
    summary:
      'Misty cardamom hills in Munnar, Periyar wildlife boating in Thekkady, and a private overnight Kettuvallam houseboat in Alleppey.',
    image: '/src/assets/images/tour_kerala_backwaters_1797009855822.jpg',
    imageAlt: 'Traditional wooden Kerala houseboat cruising calm palm-lined backwaters',
    highlights: [
      'Eravikulam National Park & Mattupetty Dam',
      'Periyar Spice Plantation & Kathakali cultural evening',
      'Private AC Houseboat stay with fresh Kerala meals',
    ],
    inclusions: [
      'Private AC vehicle from Cochin to Cochin',
      '4 nights hill resorts + 1 night private Alleppey houseboat',
      'All meals onboard houseboat & resort breakfasts',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Cochin Arrival to Munnar Mist Hills',
        detail: 'Pickup at Kochi and scenic climb past Cheeyappara waterfalls into Munnar tea country.',
      },
      {
        day: 'Day 02',
        title: 'Munnar Tea Museum & Echo Point',
        detail: 'Full day covering Eravikulam Park, Tea Museum, Kundala Lake, and blossom gardens.',
      },
      {
        day: 'Day 03',
        title: 'Munnar to Thekkady Wildlife Reserve',
        detail: 'Drive past cardamom estates to Thekkady for afternoon Periyar Lake boat safari.',
      },
      {
        day: 'Day 04',
        title: 'Alleppey Private Houseboat Cruise',
        detail: 'Board your dedicated Kettuvallam at noon and cruise emerald canals through paddy villages.',
      },
      {
        day: 'Day 05',
        title: 'Alleppey to Fort Kochi Heritage',
        detail: 'Morning disembarkation and afternoon visit to Chinese Fishing Nets and Mattancherry Palace.',
      },
      {
        day: 'Day 06',
        title: 'Cochin Departure',
        detail: 'Leisure morning and drop-off at Ernakulam Junction or Cochin International Airport.',
      },
    ],
  },
  {
    id: 'sundarbans-shantiniketan',
    title: 'Sundarbans Delta & Bengal Heritage Cruise',
    category: 'bengal',
    categoryLabel: 'Bengal Circuits',
    duration: '3 Days · 2 Nights',
    route: 'Baidyabati / Kolkata · Godkhali · Sajnekhali · Dobanki',
    startingPriceInr: 6800,
    departureNote: 'Direct AC Coach Pickup from Baidyabati, Champdani & Kolkata',
    bestSeason: 'Oct – Mar',
    summary:
      'Curated mangrove river expedition departing directly from Hooghly and Kolkata with dedicated river boats, canopy walks, and fresh Bengali cuisine.',
    image: '/src/assets/images/tour_sundarbans_bengal_1797009856361.jpg',
    imageAlt: 'Wooden river boat cruising golden-lit Sundarbans mangrove creeks at dawn',
    highlights: [
      'Sajnekhali Watchtower & Mangrove Interpretation Centre',
      'Dobanki Canopy Walk & Sudhanyakhali creek safari',
      'Evening Baul folk music & traditional Bengali meals',
    ],
    inclusions: [
      'Doorstep AC pickup from Baidyabati / Champdani / Esplanade',
      'Licensed forest boat & Forest Dept. entry permits',
      'Eco-resort accommodation & all freshly cooked meals',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Hooghly / Kolkata Pickup to Godkhali Jetty',
        detail: 'Morning departure by AC coach, boat embarkation across Gosaba creek, and afternoon sunset cruise.',
      },
      {
        day: 'Day 02',
        title: 'Deep Creek Safari: Sajnekhali & Dobanki',
        detail: 'Full-day guided river expedition exploring estuarine wildlife channels and elevated canopy walk.',
      },
      {
        day: 'Day 03',
        title: 'Morning Village Walk & Return to Baidyabati',
        detail: 'Visit Hamilton Bungalow & Rabindranath Tagore Beacon before comfortable drive back home.',
      },
    ],
  },
  {
    id: 'puri-konark-chilika',
    title: 'Puri Jagannath, Konark & Chilika Retreat',
    category: 'pilgrimage',
    categoryLabel: 'Pilgrimage & Heritage',
    duration: '4 Days · 3 Nights',
    route: 'Puri Dham · Konark Sun Temple · Chilika Satpada · Bhubaneswar',
    startingPriceInr: 8900,
    departureNote: 'Overnight Howrah – Puri Express & AC Volvo Connects',
    bestSeason: 'Year-Round',
    summary:
      'Bengal’s most loved weekend-extended pilgrimage & seaside circuit with temple darshan assistance, Konark Stone Chariot, and Irrawaddy dolphin spotting.',
    svgMotif: 'temple',
    highlights: [
      'Jagannath Temple darshan & Puri Golden Beach stay',
      'UNESCO Konark Sun Temple & Chandrabhaga coast',
      'Chilika Lake boat ride to Satpada & Lingaraj Temple',
    ],
    inclusions: [
      'Beachfront family hotel near Swargadwar',
      'Reserved sightseeing AC cab for Konark & Chilika',
      'Station transfers & temple pandit coordination',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Puri Arrival & Sea Beach Evening',
        detail: 'Morning pickup at Puri Station, hotel check-in, and peaceful evening darshan at Shri Jagannath Temple.',
      },
      {
        day: 'Day 02',
        title: 'Chilika Lake Satpada Boat Excursion',
        detail: 'Half-day boat ride across Asia’s largest brackish lagoon to spot Irrawaddy dolphins and Rajhans Island.',
      },
      {
        day: 'Day 03',
        title: 'Konark Sun Temple & Dhauli Shanti Stupa',
        detail: 'Guided tour of 13th-century Konark architecture, Pipili applique village, and Lingaraj Temple.',
      },
      {
        day: 'Day 04',
        title: 'Morning Beach & Return Departure',
        detail: 'Time for Khaja prasad shopping before drop-off at Puri or Bhubaneswar Station.',
      },
    ],
  },
  {
    id: 'andaman-havelock-neil',
    title: 'Andaman Islands: Port Blair, Havelock & Neil',
    category: 'coastal',
    categoryLabel: 'Backwaters & Coastal',
    duration: '5 Days · 4 Nights',
    route: 'Port Blair · Cellular Jail · Radhanagar Beach · Neil Island',
    startingPriceInr: 21500,
    departureNote: 'Direct 2.5-hour Flight from Kolkata (CCU) to Port Blair',
    bestSeason: 'Oct – May',
    summary:
      'Turquoise lagoons, Radhanagar sunset sands, Cellular Jail Light & Sound show, and high-speed Makruzz ferry crossings pre-booked end-to-end.',
    svgMotif: 'island',
    highlights: [
      'Cellular Jail National Memorial & Ross Island',
      'Havelock Radhanagar Beach & Elephant Beach watersports',
      'Natural Bridge & Bharatpur coral beach at Neil Island',
    ],
    inclusions: [
      'Private AC transfers across all three islands',
      'Confirmed Makruzz / Nautika high-speed ferry tickets',
      'Resort stays with daily breakfast & monument passes',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Port Blair Arrival & Cellular Jail Show',
        detail: 'Airport welcome, Corbyn’s Cove Beach, and evening Light & Sound show at Cellular Jail.',
      },
      {
        day: 'Day 02',
        title: 'High-Speed Ferry to Havelock (Swaraj Dweep)',
        detail: 'Sail to Havelock and spend a golden afternoon at Asia’s celebrated Radhanagar Beach.',
      },
      {
        day: 'Day 03',
        title: 'Elephant Beach Snorkeling & Kalapathar',
        detail: 'Optional glass-bottom boat & snorkeling at coral reefs followed by Kalapathar sunrise coast.',
      },
      {
        day: 'Day 04',
        title: 'Neil Island (Shaheed Dweep) & Return',
        detail: 'Explore Laxmanpur & Natural Rock Bridge before ferrying back to Port Blair.',
      },
      {
        day: 'Day 05',
        title: 'Port Blair Departure to Kolkata',
        detail: 'Morning airport transfer for your flight back to Netaji Subhas Chandra Bose International Airport.',
      },
    ],
  },
];

export const CORE_SERVICES = [
  {
    index: '01',
    title: 'Custom Family & Senior-Friendly Tours',
    description:
      'Unhurried itineraries designed around family comfort, clean hotels near key landmarks, and Bengali-friendly meal options across India.',
    detail: '18+ Indian States Covered',
  },
  {
    index: '02',
    title: 'Sacred Pilgrimage & Temple Circuits',
    description:
      'Complete logistical care for Kashi, Ayodhya, Char Dham, Puri, Vaishno Devi, and South Indian temple trails with reliable local assistance.',
    detail: 'Dedicated Darshan Coordination',
  },
  {
    index: '03',
    title: 'Private AC Coaches, SUVs & Group Bookings',
    description:
      'Well-maintained sedans, Innova Crysta, Tempo Travellers, and tourist coaches available directly from Baidyabati, Champdani, and Kolkata.',
    detail: 'Doorstep Hooghly & Kolkata Pickup',
  },
  {
    index: '04',
    title: 'Rail, Air Ticketing & Hotel Reservations',
    description:
      'End-to-end ticket booking, verified partner hotels, and mountain permits handled cleanly before you leave home—zero hidden surcharges.',
    detail: 'Single Point Desk · 9836350388',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Debasis-da planned our 11-member joint family trip to Varanasi, Prayagraj, and Ayodhya with senior citizens in mind. Every hotel was spotless and near the ghats, and our driver waited calmly at every stop.',
    author: 'Subrata Chatterjee',
    role: 'Retired Bank Officer',
    location: 'Baidyabati, Hooghly',
    trip: '5-Day Kashi & Ayodhya Pilgrimage',
  },
  {
    quote:
      'From train tickets out of Sealdah to our Tsomgo Lake permits in Gangtok, Lokenath Tour & Travels managed every detail smoothly. Having an office right in Champdani Sadop para made planning face-to-face effortless.',
    author: 'Ananya Sengupta',
    role: 'School Principal',
    location: 'Serampore, Hooghly',
    trip: '6-Day Darjeeling & Sikkim Tour',
  },
  {
    quote:
      'We booked our Kashmir honeymoon and later a 30-person corporate picnic coach through Debasis Mondal. Transparent pricing on WhatsApp and zero last-minute surprises.',
    author: 'Ritam Bhattacharjee',
    role: 'Manufacturing Operations Lead',
    location: 'Bhadreswar, West Bengal',
    trip: 'Kashmir Valley & Group Fleet Charter',
  },
];
