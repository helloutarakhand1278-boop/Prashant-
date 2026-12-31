/* hello_uttarakhand£ — Static Website (matches Android app catalog & pricing) */
(() => {
  'use strict';

  const COMPANY_EMAIL = 'helloutarakhand1278@gmail.com';
  const PRIMARY_WHATSAPP = '918958952535';
  const CUSTOM_TOUR_ID = 'custom_uttarakhand';
  const CUSTOM_TOUR_TITLE = 'Custom Uttarakhand Itinerary';

  const CATEGORIES = [
    { key: 'ALL', label: 'All' },
    { key: 'SPIRITUAL', label: 'Spiritual' },
    { key: 'LAKES_HILLS', label: 'Lakes & Hills' },
    { key: 'ADVENTURE', label: 'Adventure' },
    { key: 'TREKS', label: 'Treks' },
    { key: 'WILDLIFE', label: 'Wildlife' },
  ];

  const HOTEL_TIERS = {
    STANDARD: { name: 'Standard', subtitle: 'Cozy homestays & sedan', multiplier: 1.0 },
    DELUXE: { name: 'Deluxe', subtitle: '3-star hotels & Innova', multiplier: 1.35 },
    BOUTIQUE: { name: 'Boutique', subtitle: 'Heritage resorts & SUV', multiplier: 1.8 },
  };

  const TOURS = [
    {
      id: 'kedarnath-yatra',
      title: 'Kedarnath Sacred Yatra',
      subtitle: 'Pilgrimage through Devprayag, Rudraprayag & the Mandakini valley',
      region: 'Garhwal Himalayas',
      category: 'SPIRITUAL',
      durationDays: 5,
      durationNights: 4,
      startingPriceGbp: 310,
      rating: 4.9,
      reviewCount: 418,
      maxAltitude: '3,583 m',
      bestSeason: 'May – Oct',
      groupSize: '2 – 14 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: true,
      highlights: [
        'Evening Aarti at Kedarnath',
        'Devprayag Sangam',
        'Guptkashi Heritage Stay',
        'Helipad Shuttle Assistance',
      ],
      itinerary: [
        { day: 1, title: 'Haridwar to Guptkashi', summary: 'Scenic drive along the Alaknanda river via Devprayag and Rudraprayag confluences.', stay: 'Guptkashi' },
        { day: 2, title: 'Sonprayag & Trek to Kedarnath', summary: 'Morning drive to Gaurikund followed by the 16 km alpine trek or optional helicopter transfer.', stay: 'Kedarnath' },
        { day: 3, title: 'Morning Darshan & Descent', summary: 'Sunrise prayers beneath Kedarnath peak, explore Bhairavnath temple, then descend to Sitapur.', stay: 'Sitapur' },
        { day: 4, title: 'Triyuginarayan & Rishikesh', summary: 'Visit the ancient wedding temple of Shiva-Parvati and drive down toward Rishikesh foothills.', stay: 'Rishikesh' },
        { day: 5, title: 'Ganga Aarti & Departure', summary: 'Morning riverside walk, Triveni Ghat blessings, and drop-off at Dehradun airport or station.', stay: 'Departure' },
      ],
      inclusions: [
        'Private mountain-certified driver & vehicle',
        'Handpicked stays with breakfast & dinner',
        'Yatra biometric registration assistance',
        '24/7 local Uttarakhand trip captain support',
      ],
      exclusions: [
        'Helicopter / pony / palki charges',
        'Personal lunches & snacks',
        'Travel or medical insurance',
      ],
    },
    {
      id: 'nainital-escape',
      title: 'Nainital & Kumaon Lakes',
      subtitle: 'Emerald lakes, pine-lined promenades & heritage hilltop tea estates',
      region: 'Kumaon Hills',
      category: 'LAKES_HILLS',
      durationDays: 4,
      durationNights: 3,
      startingPriceGbp: 245,
      rating: 4.8,
      reviewCount: 312,
      maxAltitude: '2,270 m',
      bestSeason: 'Mar – Jun, Sep – Nov',
      groupSize: '2 – 10 guests',
      image: 'images/nainital-lake.jpg',
      featured: true,
      highlights: [
        'Sunset Boating on Naini Lake',
        'Bhimtal & Sattal Tour',
        'Naina Devi Temple',
        'Snow View Ropeway',
      ],
      itinerary: [
        { day: 1, title: 'Kathgodam to Nainital', summary: "Climb into Kumaon's misty hills, check into your lake-view stay, and enjoy an evening Mall Road stroll.", stay: 'Nainital' },
        { day: 2, title: 'Nainital Heights & Boating', summary: 'Take the aerial ropeway to Snow View Point, visit Eco Cave Gardens, and row across Naini Lake at dusk.', stay: 'Nainital' },
        { day: 3, title: 'Emerald Lake Circuit', summary: 'Full-day loop covering Bhimtal island temple, tranquil Sattal pines, and Naukuchiatal viewpoints.', stay: 'Bhimtal' },
        { day: 4, title: 'Mukteshwar Cafe & Farewell', summary: 'Optional sunrise detour past apple orchards before dropping off at Kathgodam railway station.', stay: 'Departure' },
      ],
      inclusions: [
        'Lake-view or pine-hill accommodation',
        'Daily breakfast & one Kumaoni dinner',
        'Private AC cab for all transfers & sightseeing',
        'Evening Naini Lake boat ride tickets',
      ],
      exclusions: [
        'Train or flight tickets to Kathgodam',
        'Ropeway tickets & lunch expenses',
        'Personal shopping & gratuities',
      ],
    },
    {
      id: 'rishikesh-adventure',
      title: 'Rishikesh Ganga & Yoga',
      subtitle: 'White-water rapids, cliffside cafes, forest retreats & sunrise yoga',
      region: 'Tehri Foothills',
      category: 'ADVENTURE',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 175,
      rating: 4.9,
      reviewCount: 524,
      maxAltitude: '372 m',
      bestSeason: 'Sep – May',
      groupSize: '1 – 16 guests',
      image: 'images/rishikesh-river.jpg',
      featured: true,
      highlights: [
        '16 km Ganga River Rafting',
        'Parmarth Niketan Aarti',
        'Sunrise Hatha Yoga',
        'Neer Garh Waterfall Hike',
      ],
      itinerary: [
        { day: 1, title: 'Tapovan Arrival & Ganga Aarti', summary: 'Check into your riverside retreat, cross Ram Jhula, and attend the soul-stirring dusk Aarti.', stay: 'Rishikesh' },
        { day: 2, title: 'White-Water Rafting & Campfire', summary: "Run Shivpuri's turquoise Grade III rapids, enjoy riverside Maggi, and unwind by a bonfire under stars.", stay: 'Shivpuri' },
        { day: 3, title: 'Beatles Ashram & Departure', summary: 'Morning yoga session, guided walk through Chaurasi Kutia art murals, and cafe brunch before departure.', stay: 'Departure' },
      ],
      inclusions: [
        'Certified river rafting gear & safety kayaker',
        'Boutique riverside camp or Tapovan hotel',
        'All breakfasts & evening campfire snacks',
        'Guided yoga session & waterfall trek',
      ],
      exclusions: [
        'Bungee jumping / giant swing add-ons',
        'GoPro rafting footage package',
        'Alcohol & personal purchases',
      ],
    },
    {
      id: 'valley-of-flowers',
      title: 'Valley of Flowers & Hemkund',
      subtitle: 'UNESCO alpine meadows bursting with 500+ Himalayan wildflowers',
      region: 'Chamoli Garhwal',
      category: 'TREKS',
      durationDays: 6,
      durationNights: 5,
      startingPriceGbp: 390,
      rating: 4.9,
      reviewCount: 205,
      maxAltitude: '4,329 m',
      bestSeason: 'Jul – Sep',
      groupSize: '4 – 12 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        'UNESCO Biosphere Trail',
        'Hemkund Sahib Glacial Lake',
        'Ghangaria Base Camp',
        'Badrinath & Mana Village',
      ],
      itinerary: [
        { day: 1, title: 'Rishikesh to Joshimath', summary: 'Drive beside five sacred confluences along winding Himalayan cliff roads.', stay: 'Joshimath' },
        { day: 2, title: 'Govindghat to Ghangaria', summary: 'Short drive to Pulna followed by a lush 9 km hike beside Pushpawati stream.', stay: 'Ghangaria' },
        { day: 3, title: 'Valley of Flowers Day Trek', summary: 'Enter the blooming glacial valley framed by towering snow peaks and rare Brahma Kamal flora.', stay: 'Ghangaria' },
        { day: 4, title: 'Hemkund Sahib Ascent', summary: 'Steep inspiring climb to the high-altitude emerald tarn surrounded by seven peaks.', stay: 'Ghangaria' },
        { day: 5, title: 'Return to Badrinath', summary: "Descend to Pulna and drive to Badrinath temple and Mana—India's scenic last village.", stay: 'Badrinath' },
        { day: 6, title: 'Return to Rishikesh', summary: 'Leisurely mountain descent with photo stops at Karnaprayag.', stay: 'Departure' },
      ],
      inclusions: [
        'Certified trek leader & wilderness first-aid kit',
        'All forest park entry permits',
        'Mountain lodges with hearty hot meals',
        'Surface transport from Rishikesh & back',
      ],
      exclusions: [
        'Mule / porter / backpack offloading',
        'Personal trekking boots & rain gear',
        'Emergency evacuation costs',
      ],
    },
    {
      id: 'char-dham-circuit',
      title: 'Complete Char Dham Circuit',
      subtitle: 'Yamunotri, Gangotri, Kedarnath & Badrinath guided luxury yatra',
      region: 'Garhwal Circuit',
      category: 'SPIRITUAL',
      durationDays: 10,
      durationNights: 9,
      startingPriceGbp: 695,
      rating: 4.9,
      reviewCount: 289,
      maxAltitude: '3,583 m',
      bestSeason: 'May – Oct',
      groupSize: '2 – 12 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: false,
      highlights: [
        'All 4 Sacred Shrines',
        'Harsil Apple Valley',
        'Mana Village & Vasudhara',
        'Dedicated Yatra Coordinator',
      ],
      itinerary: [
        { day: 1, title: 'Haridwar to Barkot', summary: 'Drive via Mussoorie hills and Kempty valley to serene Barkot.', stay: 'Barkot' },
        { day: 2, title: 'Yamunotri Shrine', summary: 'Trek from Janki Chatti to sacred thermal springs and Yamuna temple.', stay: 'Barkot' },
        { day: 3, title: 'Barkot to Uttarkashi', summary: 'Cross peaceful cedar valleys and visit Vishwanath temple.', stay: 'Uttarkashi' },
        { day: 4, title: 'Gangotri & Harsil Valley', summary: 'Follow the Bhagirathi gorge past wooden bridges to Gangotri glacier shrine.', stay: 'Uttarkashi' },
        { day: 5, title: 'Uttarkashi to Guptkashi', summary: 'Scenic ridge drive passing Tehri Lake viewpoints.', stay: 'Guptkashi' },
        { day: 6, title: 'Kedarnath Jyotirlinga', summary: 'Trek or heli-shuttle to the high stone temple beneath Kedar Dome.', stay: 'Kedarnath' },
        { day: 7, title: 'Descent to Rudraprayag', summary: 'Morning darshan and smooth descent to the confluence town.', stay: 'Rudraprayag' },
        { day: 8, title: 'Badrinath Darshan', summary: 'Cross Joshimath to seek blessings at Badrinath Dham.', stay: 'Badrinath' },
        { day: 9, title: 'Mana & Return Foothills', summary: 'Morning visit to Saraswati river origin before driving toward Srinagar.', stay: 'Srinagar' },
        { day: 10, title: 'Haridwar Drop-Off', summary: 'Final blessings at Rishikesh Ram Jhula and return transfer.', stay: 'Departure' },
      ],
      inclusions: [
        'Dedicated private SUV / Tempo Traveller',
        'Clean vetted hotels with breakfast & dinner',
        'All tolls, state taxes & driver allowances',
        'Complete Uttarakhand Char Dham registration',
      ],
      exclusions: [
        'Helicopter tickets & pony charges',
        'VIP darshan receipts & personal tips',
        'Lunches en route',
      ],
    },
    {
      id: 'jim-corbett-safari',
      title: 'Jim Corbett Tiger Safari',
      subtitle: 'Open-gypsy dawn safaris across golden grasslands & riverbeds',
      region: 'Terai Wilderness',
      category: 'WILDLIFE',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 235,
      rating: 4.7,
      reviewCount: 194,
      maxAltitude: '400 m',
      bestSeason: 'Nov – Jun',
      groupSize: '2 – 6 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        '2 Private Gypsy Safaris',
        'Kosi River Nature Walk',
        'Garjiya Devi Temple',
        'Luxury Jungle Resort',
      ],
      itinerary: [
        { day: 1, title: 'Ramnagar Jungle Resort', summary: 'Arrive by afternoon, unwind by the pool beneath sal forests, and join a guided birding walk.', stay: 'Corbett' },
        { day: 2, title: 'Dawn & Dusk Gypsy Safaris', summary: 'Track Bengal tigers, Asiatic elephants, and gharials through Bijrani or Jhirna buffer zones.', stay: 'Corbett' },
        { day: 3, title: 'Garjiya Shrine & Departure', summary: 'Visit the iconic rock temple rising from Kosi river before heading back to Ramnagar or Delhi.', stay: 'Departure' },
      ],
      inclusions: [
        'Two private 4x4 open-gypsy zone permits',
        'Experienced naturalist guide',
        '2 nights resort stay with all meals',
        'Pickup & drop-off at Ramnagar station',
      ],
      exclusions: [
        'Foreign national camera surcharge if applicable',
        'Extra safari zones',
        'Personal beverages & tips',
      ],
    },
    {
      id: 'mussoorie-landour',
      title: 'Mussoorie & Landour Retreat',
      subtitle: 'Deodar forest walks, colonial bakeries & panoramic Doon sunsets',
      region: 'Queen of Hills',
      category: 'LAKES_HILLS',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 215,
      rating: 4.8,
      reviewCount: 276,
      maxAltitude: '2,276 m',
      bestSeason: 'Year-round',
      groupSize: '2 – 8 guests',
      image: 'images/nainital-lake.jpg',
      featured: false,
      highlights: [
        'Landour Bakehouse Trail',
        'Lal Tibba Peak Views',
        'Kempty & Bhatta Falls',
        "Cloud's End Forest Walk",
      ],
      itinerary: [
        { day: 1, title: 'Dehradun to Mussoorie', summary: 'Wind up the foothills past shimmering Doon views and stroll the lively Mall Road.', stay: 'Mussoorie' },
        { day: 2, title: "Landour Loop & Cloud's End", summary: "Morning heritage walk past Char Dukan and Sister's Bazaar, ending at a quiet golden sunset ridge.", stay: 'Mussoorie' },
        { day: 3, title: 'Company Garden & Departure', summary: 'Relaxed mountain breakfast and scenic drop-off at Dehradun airport or railway station.', stay: 'Departure' },
      ],
      inclusions: [
        'Boutique hilltop stay with valley views',
        'Daily breakfast',
        'Private cab throughout the trip',
        'Guided Landour heritage walk map',
      ],
      exclusions: [
        'Meals at Landour cafes',
        'Cable car tickets',
        'Train / airfare to Dehradun',
      ],
    },
    {
      id: 'badrinath-yatra',
      title: 'Badrinath Dham Yatra',
      subtitle: 'Sacred Vishnu darshan, Tapt Kund hot springs & Mana village',
      region: 'Chamoli Garhwal',
      category: 'SPIRITUAL',
      durationDays: 4,
      durationNights: 3,
      startingPriceGbp: 210,
      rating: 4.9,
      reviewCount: 462,
      maxAltitude: '3,133 m',
      bestSeason: 'May – Nov',
      groupSize: '2 – 14 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: true,
      highlights: [
        'Badrinath Evening Aarti',
        'Tapt Kund Geothermal Bath',
        'Mana Village & Bhim Pul',
        'Vasudhara Waterfall Walk',
      ],
      itinerary: [
        { day: 1, title: 'Haridwar to Joshimath', summary: 'Drive along the Alaknanda river passing Devprayag, Rudraprayag & Karnaprayag confluences.', stay: 'Joshimath' },
        { day: 2, title: 'Badrinath Darshan', summary: 'Morning drive past Vishnuprayag, holy dip in Tapt Kund, and evening darshan at Badrinath temple.', stay: 'Badrinath' },
        { day: 3, title: 'Mana Village & Vasudhara', summary: "Explore India's scenic last village, Vyas Gufa, Saraswati origin, and optional hike to Vasudhara Falls.", stay: 'Pipalkoti' },
        { day: 4, title: 'Return to Haridwar', summary: 'Scenic mountain descent through Srinagar valley with drop-off at Haridwar or Rishikesh.', stay: 'Departure' },
      ],
      inclusions: [
        'Private mountain cab with experienced hill driver',
        'Clean vetted hotels with breakfast & dinner',
        'Uttarakhand Yatra registration assistance',
        'All tolls, parking & state taxes',
      ],
      exclusions: [
        'VIP darshan receipts & temple offerings',
        'Lunches & personal snacks',
        'Travel or medical insurance',
      ],
    },
    {
      id: 'kalpeshwar-mahadev',
      title: 'Kalpeshwar Mahadev Yatra',
      subtitle: 'The only Panch Kedar temple open year-round in lush Urgam Valley',
      region: 'Urgam Valley, Chamoli',
      category: 'SPIRITUAL',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 135,
      rating: 4.9,
      reviewCount: 178,
      maxAltitude: '2,200 m',
      bestSeason: 'Year-round',
      groupSize: '2 – 12 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        'Fifth Panch Kedar Shrine',
        'Urgam Valley Apple Terraces',
        'Helang & Kalpganga Gorge',
        'Peaceful Village Homestays',
      ],
      itinerary: [
        { day: 1, title: 'Rishikesh to Helang / Urgam', summary: 'Follow the Alaknanda gorge past Devprayag and Karnaprayag into the quiet terraced Urgam Valley.', stay: 'Urgam' },
        { day: 2, title: 'Kalpeshwar Cave Temple', summary: "Gentle walk through pine groves and wheat fields to seek blessings at Shiva's matted-hair cave shrine.", stay: 'Joshimath' },
        { day: 3, title: 'Narsingh Temple & Return', summary: "Morning visit to Joshimath's ancient Narsingh temple before driving back to Rishikesh or Haridwar.", stay: 'Departure' },
      ],
      inclusions: [
        'Private hill vehicle & local driver',
        'Cozy Urgam / Joshimath stays with breakfast & dinner',
        'Local temple guide & route support',
        'All tolls & driver allowances',
      ],
      exclusions: [
        'Personal lunches & warm clothing',
        'Temple donations & offerings',
        'Personal travel insurance',
      ],
    },
    {
      id: 'satopanth-swargarohini',
      title: 'Satopanth & Swargarohini Trek',
      subtitle: 'Mythic high-altitude triangular glacial lake beneath Chaukhamba peaks',
      region: 'Mana & Badrinath',
      category: 'TREKS',
      durationDays: 6,
      durationNights: 5,
      startingPriceGbp: 320,
      rating: 4.9,
      reviewCount: 164,
      maxAltitude: '4,600 m',
      bestSeason: 'Jun – Sep',
      groupSize: '4 – 10 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: true,
      highlights: [
        'Satopanth Emerald Lake',
        'Swargarohini Glacier Views',
        'Chakratirtha Alpine Camp',
        'Vasudhara & Laxmi Van',
      ],
      itinerary: [
        { day: 1, title: 'Rishikesh to Badrinath', summary: 'Scenic mountain transfer via Joshimath to acclimatize at Badrinath town.', stay: 'Badrinath' },
        { day: 2, title: 'Mana to Laxmi Van', summary: 'Cross Bhim Pul and trek past Vasudhara Falls into serene birch forests at Laxmi Van.', stay: 'Laxmi Van' },
        { day: 3, title: 'Laxmi Van to Chakratirtha', summary: 'Traverse Sahasradhara cascades and moraine ridges to the amphitheater camp of Chakratirtha.', stay: 'Chakratirtha' },
        { day: 4, title: 'Satopanth Lake Summit', summary: 'Early climb to sacred triangular Satopanth Tal framed by Chaukhamba, Neelkanth & Swargarohini; return to Chakratirtha.', stay: 'Chakratirtha' },
        { day: 5, title: 'Descent to Badrinath', summary: 'Descend along Alaknanda glacial valley back to Mana village and warm hotel stay at Badrinath.', stay: 'Badrinath' },
        { day: 6, title: 'Return to Rishikesh', summary: 'Leisurely return drive to Rishikesh / Haridwar with valley viewpoint stops.', stay: 'Departure' },
      ],
      inclusions: [
        'Certified high-altitude trek leader & kitchen team',
        'Alpine tents, sleeping bags & safety oximeter',
        'All forest permits & hot nutritious meals on trek',
        'Surface transport from Rishikesh & back',
      ],
      exclusions: [
        'Porter / mule for personal backpack',
        'Personal trekking boots & down jacket',
        'Emergency evacuation or helicopter costs',
      ],
    },
    {
      id: 'bhavishya-badri',
      title: 'Bhavishya Badri Yatra',
      subtitle: 'Sacred Panch Badri sanctuary above Tapovan overlooking Nanda Devi',
      region: 'Subhain, Joshimath',
      category: 'SPIRITUAL',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 145,
      rating: 4.8,
      reviewCount: 139,
      maxAltitude: '2,744 m',
      bestSeason: 'Apr – Nov',
      groupSize: '2 – 12 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        'Future Badrinath Shrine',
        'Tapovan Hot Water Springs',
        'Dhauli Ganga Valley Views',
        'Subhain Cedar Forest Walk',
      ],
      itinerary: [
        { day: 1, title: 'Haridwar to Joshimath', summary: 'Drive beside the Alaknanda past Panch Prayag towns to Joshimath ridge.', stay: 'Joshimath' },
        { day: 2, title: 'Tapovan & Bhavishya Badri', summary: 'Morning drive to Saldhar followed by a peaceful 3 km forested trek to Bhavishya Badri shrine & Tapovan springs.', stay: 'Joshimath' },
        { day: 3, title: 'Auli Viewpoint & Return', summary: 'Optional quick morning view of Nanda Devi peak before returning to Rishikesh or Haridwar.', stay: 'Departure' },
      ],
      inclusions: [
        'Private hill cab & experienced local driver',
        '2 nights stay with breakfast & dinner',
        'Guided temple walk in Subhain forest',
        'All road tolls & state taxes',
      ],
      exclusions: [
        'Auli ropeway / chairlift tickets',
        'Lunches & personal refreshments',
        'Travel insurance & temple donations',
      ],
    },
    {
      id: 'tungnath-chandrashila',
      title: 'Tungnath & Chandrashila Yatra',
      subtitle: "World's highest Shiva temple & 360° Himalayan sunrise summit",
      region: 'Chopta, Rudraprayag',
      category: 'TREKS',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 130,
      rating: 4.9,
      reviewCount: 384,
      maxAltitude: '4,000 m',
      bestSeason: 'Mar – Dec',
      groupSize: '2 – 16 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        'Highest Shiva Temple (3,680 m)',
        'Chandrashila Sunrise Summit',
        'Chopta Bugyal Meadows',
        'Deoriatal Mirror Lake',
      ],
      itinerary: [
        { day: 1, title: 'Rishikesh to Chopta', summary: "Drive through Devprayag & Ukhimath to the pine meadows of Chopta ('Mini Switzerland').", stay: 'Chopta' },
        { day: 2, title: 'Tungnath & Chandrashila', summary: 'Pre-dawn hike to Tungnath temple and Chandrashila peak for breathtaking Nanda Devi & Chaukhamba views.', stay: 'Sari' },
        { day: 3, title: 'Deoriatal Lake & Return', summary: 'Short morning hike to emerald Deoriatal reflecting Chaukhamba peaks before returning to Rishikesh.', stay: 'Departure' },
      ],
      inclusions: [
        'Private vehicle & hill driver from Rishikesh',
        'Cozy Swiss camps / guesthouses with meals',
        'Local trek guide & forest entry permits',
        'Morning tea & sunrise summit coordination',
      ],
      exclusions: [
        'Personal trekking poles & winter jackets',
        'Midday snacks & mineral water',
        'Mule / porter charges',
      ],
    },
    {
      id: 'panch-kedar-circuit',
      title: 'Panch Kedar Sacred Circuit',
      subtitle: 'All 5 sacred Shiva shrines: Kedarnath, Madhyamaheshwar, Tungnath, Rudranath & Kalpeshwar',
      region: 'Garhwal Himalayas',
      category: 'SPIRITUAL',
      durationDays: 12,
      durationNights: 11,
      startingPriceGbp: 680,
      rating: 4.9,
      reviewCount: 152,
      maxAltitude: '3,689 m',
      bestSeason: 'May – Oct',
      groupSize: '2 – 10 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: false,
      highlights: [
        'Complete 5 Kedar Pilgrimage',
        'Rudranath Alpine Meadows',
        'Madhyamaheshwar Chaukhamba',
        'Expert Mountain Trek Captain',
      ],
      itinerary: [
        { day: 1, title: 'Haridwar to Guptkashi', summary: 'Scenic Garhwal valley drive along the Mandakini river.', stay: 'Guptkashi' },
        { day: 2, title: 'Kedarnath Jyotirlinga', summary: 'Trek or heli-shuttle from Gaurikund to Kedarnath temple.', stay: 'Kedarnath' },
        { day: 3, title: 'Descent to Ransi', summary: 'Morning darshan and drive toward Ransi base village.', stay: 'Ransi' },
        { day: 4, title: 'Madhyamaheshwar Trek', summary: 'Hike via Gaundhar through lush valleys to Madhyamaheshwar.', stay: 'Madhyamaheshwar' },
        { day: 5, title: 'Return to Chopta', summary: 'Descend to Ransi and transfer to Chopta bugyal.', stay: 'Chopta' },
        { day: 6, title: 'Tungnath & Mandal', summary: "Darshan at world's highest Shiva temple and drive to Mandal.", stay: 'Mandal' },
        { day: 7, title: 'Anusuya Devi to Panar', summary: 'Steep scenic climb past meadows toward Panar Bugyal.', stay: 'Panar' },
        { day: 8, title: 'Rudranath Darshan', summary: "Seek blessings at Shiva's face shrine; descend to Dumak/Sagar.", stay: 'Sagar' },
        { day: 9, title: 'Transfer to Urgam Valley', summary: 'Scenic road transfer to Helang and quiet Urgam Valley.', stay: 'Urgam' },
        { day: 10, title: 'Kalpeshwar Mahadev', summary: 'Fifth and final Kedar shrine darshan amidst cedar groves.', stay: 'Joshimath' },
        { day: 11, title: 'Joshimath to Rishikesh', summary: 'Leisurely descent along the five sacred confluences.', stay: 'Rishikesh' },
        { day: 12, title: 'Haridwar Departure', summary: 'Morning Ganga blessings and drop-off at station or airport.', stay: 'Departure' },
      ],
      inclusions: [
        'Experienced Panch Kedar trek leader & guide',
        'Private mountain SUV throughout the circuit',
        'Clean village lodges / camps with breakfast & dinner',
        'All forest permits & registration assistance',
      ],
      exclusions: [
        'Helicopter, pony & palki charges',
        'Personal porters for backpacks',
        'Lunches, snacks & travel insurance',
      ],
    },
    {
      id: 'panch-badri-darshan',
      title: 'Panch Badri Darshan Yatra',
      subtitle: 'Badrinath, Yogdhyan, Bhavishya, Vridha & Adi Badri in one serene journey',
      region: 'Chamoli Garhwal',
      category: 'SPIRITUAL',
      durationDays: 6,
      durationNights: 5,
      startingPriceGbp: 295,
      rating: 4.9,
      reviewCount: 128,
      maxAltitude: '3,133 m',
      bestSeason: 'May – Oct',
      groupSize: '2 – 12 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: false,
      highlights: [
        'All 5 Sacred Badri Shrines',
        'Pandukeshwar Yogdhyan Badri',
        'Ancient Adi Badri Group',
        'Subhain Bhavishya Badri Walk',
      ],
      itinerary: [
        { day: 1, title: 'Haridwar to Karnaprayag', summary: 'Scenic riverside drive via Devprayag and Rudraprayag.', stay: 'Karnaprayag' },
        { day: 2, title: 'Adi Badri & Vridha Badri', summary: "Visit the ancient 16-temple Adi Badri complex and Animath's Vridha Badri en route to Joshimath.", stay: 'Joshimath' },
        { day: 3, title: 'Bhavishya Badri Shrine', summary: 'Excursion to Tapovan & gentle trek into Subhain forest to visit Bhavishya Badri.', stay: 'Joshimath' },
        { day: 4, title: 'Yogdhyan & Badrinath', summary: "Stop at Pandukeshwar's Yogdhyan Badri before arriving for evening Aarti at Badrinath Dham.", stay: 'Badrinath' },
        { day: 5, title: 'Mana Village & Pipalkoti', summary: 'Morning blessings, explore Mana village, and drive down toward Pipalkoti.', stay: 'Pipalkoti' },
        { day: 6, title: 'Return to Haridwar', summary: 'Smooth descent and drop-off at Haridwar / Dehradun airport.', stay: 'Departure' },
      ],
      inclusions: [
        'Private AC hill vehicle & verified driver',
        'Comfortable hotels with breakfast & dinner',
        'Temple route coordination & registration help',
        'All tolls, parking & driver allowances',
      ],
      exclusions: [
        'VIP darshan receipts & personal donations',
        'Lunches & refreshments en route',
        'Medical / travel insurance',
      ],
    },
    {
      id: 'adi-kailash-om-parvat',
      title: 'Adi Kailash & Om Parvat Yatra',
      subtitle: 'Sacred Kumaon frontier pilgrimage to Parvati Sarovar & snow-carved Om',
      region: 'Pithoragarh, Kumaon',
      category: 'SPIRITUAL',
      durationDays: 8,
      durationNights: 7,
      startingPriceGbp: 520,
      rating: 4.9,
      reviewCount: 186,
      maxAltitude: '4,770 m',
      bestSeason: 'May – Oct',
      groupSize: '4 – 12 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        'Adi Kailash & Parvati Sarovar',
        'Sacred Om Parvat Viewpoint',
        'Jolingkong & Kali Temple',
        'Inner Line Permit Handled',
      ],
      itinerary: [
        { day: 1, title: 'Kathgodam to Pithoragarh', summary: 'Enter Kumaon hills past Bhimtal & Almora toward Pithoragarh valley.', stay: 'Pithoragarh' },
        { day: 2, title: 'Pithoragarh to Dharchula', summary: 'Drive beside the roaring Kali river to border town Dharchula.', stay: 'Dharchula' },
        { day: 3, title: 'Dharchula to Gunji', summary: 'High-altitude 4x4 drive via Chhiyalekh & Garbyang villages into Vyas Valley.', stay: 'Gunji' },
        { day: 4, title: 'Adi Kailash Darshan', summary: 'Early morning drive to Jolingkong for Parvati Sarovar, Gauri Kund & majestic Adi Kailash peak.', stay: 'Gunji' },
        { day: 5, title: 'Om Parvat & Nabhidhang', summary: 'Witness the miraculous natural Om snow formation at Nabhidhang before returning to Gunji.', stay: 'Gunji' },
        { day: 6, title: 'Return to Dharchula', summary: 'Descend through scenic cedar gorges back to Dharchula.', stay: 'Dharchula' },
        { day: 7, title: 'Dharchula to Pithoragarh', summary: 'Relaxed mountain drive with Patal Bhuvaneshwar optional stop.', stay: 'Pithoragarh' },
        { day: 8, title: 'Drop at Kathgodam', summary: 'Scenic departure drive to Kathgodam railway station.', stay: 'Departure' },
      ],
      inclusions: [
        'Inner Line Permit processing & documentation',
        'Dedicated 4x4 Bolero / SUV mountain fleet',
        'Vetted homestays & hotels with breakfast & dinner',
        'Trip captain & oxygen cylinder support',
      ],
      exclusions: [
        'Medical fitness certificate fees',
        'Train / airfare to Kathgodam',
        'Lunches & personal winter gear',
      ],
    },
    {
      id: 'gangotri-gaumukh',
      title: 'Gangotri & Gaumukh Glacier',
      subtitle: 'Walk along the Bhagirathi valley to the sacred glacial source of the Ganga',
      region: 'Uttarkashi Garhwal',
      category: 'TREKS',
      durationDays: 6,
      durationNights: 5,
      startingPriceGbp: 270,
      rating: 4.8,
      reviewCount: 219,
      maxAltitude: '4,023 m',
      bestSeason: 'May – Oct',
      groupSize: '2 – 12 guests',
      image: 'images/rishikesh-river.jpg',
      featured: false,
      highlights: [
        'Gangotri Temple Aarti',
        'Gaumukh Glacier Snout',
        'Harsil Apple Valley',
        'Bhojbasa Himalayan Camp',
      ],
      itinerary: [
        { day: 1, title: 'Haridwar to Uttarkashi', summary: 'Scenic drive past Tehri Lake views to sacred Uttarkashi.', stay: 'Uttarkashi' },
        { day: 2, title: 'Harsil & Gangotri', summary: 'Cross wooden bridges through Harsil apple orchards to Gangotri shrine.', stay: 'Gangotri' },
        { day: 3, title: 'Gangotri to Bhojbasa', summary: 'Trek 14 km beside the turquoise Bhagirathi river inside Gangotri National Park.', stay: 'Bhojbasa' },
        { day: 4, title: 'Gaumukh & Back to Gangotri', summary: 'Morning hike to Gaumukh snout beneath Bhagirathi peaks; return down to Gangotri.', stay: 'Gangotri' },
        { day: 5, title: 'Return to Uttarkashi', summary: 'Leisurely drive with tea stop at Harsil & hot springs at Gangnani.', stay: 'Uttarkashi' },
        { day: 6, title: 'Return to Haridwar', summary: 'Morning descent to Haridwar or Dehradun airport.', stay: 'Departure' },
      ],
      inclusions: [
        'Certified trek guide & Gangotri park entry permits',
        'Private hill transport from Haridwar & back',
        'Hotels & Bhojbasa camp stays with meals',
        'First-aid & altitude safety support',
      ],
      exclusions: [
        'Porter / mule charges on trek',
        'Personal trekking shoes & rain gear',
        'Lunches & personal tips',
      ],
    },
  ];

  const TRAVEL_TIPS = [
    {
      title: 'Best Months to Visit',
      subtitle: 'Plan around alpine blooms & winter snow',
      detail: 'March–June offers pleasant hill station weather and Char Dham openings. July–September lights up the Valley of Flowers. October–February is crisp with clear snow-peak visibility, rafting, and Jim Corbett safaris.',
    },
    {
      title: 'Char Dham Registration',
      subtitle: 'Mandatory tourist care pass',
      detail: 'All Char Dham pilgrims require free official Uttarakhand Tourism registration before entering shrine checkpoints. hello_uttarakhand£ handles the documentation seamlessly once your booking is confirmed.',
    },
    {
      title: 'High-Altitude Comfort',
      subtitle: 'Acclimatize slowly above 2,500 m',
      detail: 'Drink 3L of warm water daily, carry layered thermals even in May, and avoid rushing the ascent between Sonprayag and Kedarnath. We keep first-aid and oximeters in every mountain vehicle.',
    },
    {
      title: 'Mountain Driving Rhythm',
      subtitle: 'Start early, travel light',
      detail: 'Himalayan drives average 25–35 km/h. Our local hill drivers depart by 7:00 AM to beat fog and enjoy unhurried tea stops at scenic viewpoints along the Alaknanda and Bhagirathi rivers.',
    },
  ];

  const DEFAULT_PACKING = [
    { id: 'p1', category: 'Documents', name: 'Government ID / Passport & permit copies', checked: false },
    { id: 'p2', category: 'Documents', name: 'Confirmed booking voucher & offline maps', checked: false },
    { id: 'p3', category: 'Clothing', name: 'Thermal inner layer (essential above 2,500 m)', checked: false },
    { id: 'p4', category: 'Clothing', name: 'Waterproof windcheater or light rain poncho', checked: false },
    { id: 'p5', category: 'Footwear', name: 'Broken-in grip hiking / walking shoes', checked: false },
    { id: 'p6', category: 'Health', name: 'Motion sickness tablets & personal meds', checked: false },
    { id: 'p7', category: 'Health', name: 'SPF 50 sunscreen, sunglasses & lip balm', checked: false },
    { id: 'p8', category: 'Essentials', name: 'Power bank (10,000+ mAh) & warm headlamp', checked: false },
    { id: 'p9', category: 'Essentials', name: 'Reusable insulated water bottle / flask', checked: false },
    { id: 'p10', category: 'Cash', name: 'Small INR notes for remote mountain dhabas', checked: false },
  ];

  const STORAGE_KEYS = {
    currency: 'hu_currency',
    theme: 'hu_theme',
    saved: 'hu_saved_tours',
    bookings: 'hu_bookings',
    packing: 'hu_packing_items',
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  const state = {
    view: 'explore',
    tripsTab: 'bookings',
    currency: readStorage(STORAGE_KEYS.currency, 'INR'),
    theme: readStorage(STORAGE_KEYS.theme, 'light'),
    category: 'ALL',
    search: '',
    savedIds: readStorage(STORAGE_KEYS.saved, []),
    bookings: readStorage(STORAGE_KEYS.bookings, []),
    packing: readStorage(STORAGE_KEYS.packing, DEFAULT_PACKING),
    activeTourId: null,
    estTravelers: 2,
    estTier: 'DELUXE',
    bookingTourId: null,
  };

  // Safe HTML escaping for dynamic text
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPrice(amountGbp, currency = state.currency) {
    const clean = Math.max(0, Math.round(Number(amountGbp) || 0));
    if (currency === 'GBP') {
      return '£' + new Intl.NumberFormat('en-GB').format(clean);
    }
    return '₹' + new Intl.NumberFormat('en-IN').format(clean * 108);
  }

  function estimateTotalGbp(basePriceGbp, travelers, tierKey) {
    const tier = HOTEL_TIERS[tierKey] || HOTEL_TIERS.DELUXE;
    const count = Math.max(1, Math.min(30, Number(travelers) || 1));
    const discount = count >= 6 ? 0.90 : count >= 4 ? 0.95 : 1.0;
    return Math.max(50, Math.min(50000, Math.floor(basePriceGbp * count * tier.multiplier * discount)));
  }

  function getDiscountLabel(travelers) {
    const count = Number(travelers) || 1;
    if (count >= 6) return '10% group discount applied!';
    if (count >= 4) return '5% group discount applied!';
    return 'Add 4+ guests for 5% off, 6+ for 10% off';
  }

  function findTour(id) {
    return TOURS.find((t) => t.id === id) || null;
  }

  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const sun = document.getElementById('themeIconSun');
    const moon = document.getElementById('themeIconMoon');
    if (state.theme === 'dark') {
      sun.hidden = false;
      moon.hidden = true;
    } else {
      sun.hidden = true;
      moon.hidden = false;
    }
  }

  function updateBadges() {
    const total = state.savedIds.length + state.bookings.length;
    const desktopBadge = document.getElementById('desktopTripsBadge');
    const mobileBadge = document.getElementById('mobileTripsBadge');
    [desktopBadge, mobileBadge].forEach((b) => {
      b.textContent = String(total);
      b.hidden = total === 0;
    });
    document.getElementById('bookingsCount').textContent = String(state.bookings.length);
    document.getElementById('savedCount').textContent = String(state.savedIds.length);
  }

  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById('view-' + viewName);
    if (target) target.classList.add('active');

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      const targetView = btn.getAttribute('data-nav');
      if (btn.classList.contains('nav-link') || btn.classList.contains('mobile-nav-btn')) {
        btn.classList.toggle('active', targetView === viewName);
      }
    });

    if (viewName === 'trips') renderTrips();
    if (viewName === 'guide') renderGuide();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setCurrency(curr) {
    state.currency = curr === 'GBP' ? 'GBP' : 'INR';
    writeStorage(STORAGE_KEYS.currency, state.currency);
    document.querySelectorAll('.currency-btn').forEach((btn) => {
      const active = btn.getAttribute('data-currency') === state.currency;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderCatalog();
    if (state.view === 'trips') renderTrips();
    if (state.activeTourId) renderTourModalContent(state.activeTourId);
    updateBookingEstimate();
  }

  function toggleSaveTour(tourId, e) {
    if (e) e.stopPropagation();
    const idx = state.savedIds.indexOf(tourId);
    if (idx >= 0) {
      state.savedIds.splice(idx, 1);
      showToast('Removed from Saved Tours');
    } else {
      state.savedIds.unshift(tourId);
      showToast('Saved to My Trips');
    }
    writeStorage(STORAGE_KEYS.saved, state.savedIds);
    updateBadges();
    renderCatalog();
    if (state.view === 'trips') renderTrips();
  }

  function renderCategoryChips() {
    const row = document.getElementById('categoryChips');
    row.innerHTML = CATEGORIES.map(
      (c) =>
        `<button class="chip ${state.category === c.key ? 'active' : ''}" data-category="${c.key}" role="tab" aria-selected="${state.category === c.key}">${esc(c.label)}</button>`
    ).join('');
    row.querySelectorAll('[data-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.getAttribute('data-category');
        renderCategoryChips();
        renderCatalog();
      });
    });
  }

  function tourCardHtml(tour) {
    const isSaved = state.savedIds.includes(tour.id);
    const catLabel = (CATEGORIES.find((c) => c.key === tour.category) || {}).label || '';
    return `
      <article class="tour-card" data-open-tour="${esc(tour.id)}" tabindex="0" role="button" aria-label="View details for ${esc(tour.title)}">
        <div class="tour-media">
          <img src="${esc(tour.image)}" alt="${esc(tour.title)}" loading="lazy" />
          <span class="tour-pill">${esc(catLabel)} · ${tour.durationDays}D / ${tour.durationNights}N</span>
          <button class="save-btn ${isSaved ? 'saved' : ''}" data-save-tour="${esc(tour.id)}" aria-label="${isSaved ? 'Remove from saved' : 'Save tour'}">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        <div class="tour-body">
          <div class="tour-meta-top">
            <span>${esc(tour.region)}</span>
            <span class="rating-pill"><span class="rating-star">★</span> ${tour.rating.toFixed(1)} (${tour.reviewCount})</span>
          </div>
          <h3 class="tour-title">${esc(tour.title)}</h3>
          <p class="tour-subtitle">${esc(tour.subtitle)}</p>
          <div class="tour-facts">
            <span class="fact-tag">${esc(tour.bestSeason)}</span>
            <span class="fact-tag">${esc(tour.maxAltitude)}</span>
          </div>
          <div class="tour-footer">
            <div>
              <span class="price-from">Starting per guest</span>
              <span class="price-amount">${formatPrice(tour.startingPriceGbp)}</span>
            </div>
            <span class="btn btn-soft btn-sm">View Plan</span>
          </div>
        </div>
      </article>
    `;
  }

  function bindTourCardEvents(container) {
    container.querySelectorAll('[data-save-tour]').forEach((btn) => {
      btn.addEventListener('click', (e) => toggleSaveTour(btn.getAttribute('data-save-tour'), e));
    });
    container.querySelectorAll('[data-open-tour]').forEach((card) => {
      card.addEventListener('click', () => openTourModal(card.getAttribute('data-open-tour')));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openTourModal(card.getAttribute('data-open-tour'));
        }
      });
    });
  }

  function renderCatalog() {
    const q = state.search.trim().toLowerCase();
    const filtered = TOURS.filter((tour) => {
      const catOk = state.category === 'ALL' || tour.category === state.category;
      const textOk =
        !q ||
        tour.title.toLowerCase().includes(q) ||
        tour.subtitle.toLowerCase().includes(q) ||
        tour.region.toLowerCase().includes(q) ||
        tour.highlights.some((h) => h.toLowerCase().includes(q));
      return catOk && textOk;
    });

    const showFeatured = state.category === 'ALL' && !q;
    const featuredSection = document.getElementById('featuredSection');
    featuredSection.hidden = !showFeatured;
    if (showFeatured) {
      const featuredGrid = document.getElementById('featuredGrid');
      featuredGrid.innerHTML = TOURS.filter((t) => t.featured).map(tourCardHtml).join('');
      bindTourCardEvents(featuredGrid);
    }

    const toursGrid = document.getElementById('toursGrid');
    const emptyState = document.getElementById('emptySearchState');
    const resultCount = document.getElementById('resultCount');
    const catalogHeading = document.getElementById('catalogHeading');

    const activeCatLabel = (CATEGORIES.find((c) => c.key === state.category) || {}).label || 'All';
    catalogHeading.textContent = q
      ? `Results for "${state.search.trim()}"`
      : state.category === 'ALL'
      ? 'All Uttarakhand Tours'
      : `${activeCatLabel} Tours`;

    resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'tour' : 'tours'}`;

    if (filtered.length === 0) {
      toursGrid.innerHTML = '';
      emptyState.hidden = false;
    } else {
      emptyState.hidden = true;
      toursGrid.innerHTML = filtered.map(tourCardHtml).join('');
      bindTourCardEvents(toursGrid);
    }
  }

  /* Tour Detail Modal */
  function openTourModal(tourId) {
    const tour = findTour(tourId);
    if (!tour) return;
    state.activeTourId = tourId;
    state.estTravelers = 2;
    state.estTier = 'DELUXE';
    renderTourModalContent(tourId);
    document.getElementById('tourModalBackdrop').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeTourModal() {
    state.activeTourId = null;
    document.getElementById('tourModalBackdrop').hidden = true;
    document.body.style.overflow = '';
  }

  function renderTourModalContent(tourId) {
    const tour = findTour(tourId);
    if (!tour) return;
    const isSaved = state.savedIds.includes(tour.id);
    const estGbp = estimateTotalGbp(tour.startingPriceGbp, state.estTravelers, state.estTier);
    const body = document.getElementById('tourModalBody');

    body.innerHTML = `
      <div class="detail-hero">
        <img src="${esc(tour.image)}" alt="${esc(tour.title)}" />
        <div class="detail-hero-scrim"></div>
        <div class="detail-hero-text">
          <span class="hero-eyebrow">${esc(tour.region)} · ★ ${tour.rating.toFixed(1)} (${tour.reviewCount})</span>
          <h2 id="tourModalTitle">${esc(tour.title)}</h2>
          <p style="margin:0; font-size:0.9rem; opacity:0.9;">${esc(tour.subtitle)}</p>
        </div>
      </div>

      <div class="detail-content">
        <div class="detail-stats">
          <div class="detail-stat"><span>Duration</span><strong>${tour.durationDays} Days / ${tour.durationNights} Nights</strong></div>
          <div class="detail-stat"><span>Max Altitude</span><strong>${esc(tour.maxAltitude)}</strong></div>
          <div class="detail-stat"><span>Best Season</span><strong>${esc(tour.bestSeason)}</strong></div>
          <div class="detail-stat"><span>Group Size</span><strong>${esc(tour.groupSize)}</strong></div>
        </div>

        <div class="estimator-box">
          <h3 class="estimator-title">Trip Cost Estimator</h3>
          <div class="stepper-row">
            <span><strong>Travelers</strong> (${getDiscountLabel(state.estTravelers)})</span>
            <div class="stepper">
              <button type="button" id="estMinus" aria-label="Decrease travelers">−</button>
              <span id="estCount">${state.estTravelers}</span>
              <button type="button" id="estPlus" aria-label="Increase travelers">+</button>
            </div>
          </div>
          <div class="tier-grid">
            ${Object.entries(HOTEL_TIERS)
              .map(
                ([key, tier]) => `
                <button type="button" class="tier-btn ${state.estTier === key ? 'active' : ''}" data-tier="${key}">
                  <strong>${esc(tier.name)}</strong>
                  <span>${esc(tier.multiplier.toFixed(2).replace('.00', ''))}x</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="estimate-banner">
            <div>
              <span class="estimate-label">Estimated Total (${state.estTravelers} ${state.estTravelers === 1 ? 'guest' : 'guests'})</span>
              <span class="estimate-hint">${esc(HOTEL_TIERS[state.estTier].subtitle)}</span>
            </div>
            <strong class="estimate-value">${formatPrice(estGbp)}</strong>
          </div>
        </div>

        <div class="detail-section">
          <h3>Highlights</h3>
          <div class="highlight-tags">
            ${tour.highlights.map((h) => `<span class="highlight-tag">${esc(h)}</span>`).join('')}
          </div>
        </div>

        <div class="detail-section">
          <h3>Day-by-Day Itinerary</h3>
          <div class="itinerary-list">
            ${tour.itinerary
              .map(
                (d, idx) => `
                <details class="itinerary-item" ${idx === 0 ? 'open' : ''}>
                  <summary>
                    <span><span class="day-badge">Day ${d.day}</span>${esc(d.title)}</span>
                    <span class="stay-pill">${esc(d.stay)}</span>
                  </summary>
                  <p>${esc(d.summary)}</p>
                </details>`
              )
              .join('')}
          </div>
        </div>

        <div class="detail-section inc-exc-grid">
          <div class="inc-box">
            <h4>Included</h4>
            <ul>${tour.inclusions.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
          </div>
          <div class="inc-box">
            <h4>Excluded</h4>
            <ul>${tour.exclusions.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
          </div>
        </div>

        <div class="detail-cta-bar">
          <button type="button" class="btn btn-primary" id="detailBookBtn">Request Booking</button>
          <button type="button" class="btn btn-outline" id="detailSaveBtn">${isSaved ? 'Saved ♥' : 'Save Tour'}</button>
          <a class="btn btn-soft" href="tel:+918958952535">Call Desk</a>
        </div>
      </div>
    `;

    document.getElementById('estMinus').addEventListener('click', () => {
      state.estTravelers = Math.max(1, state.estTravelers - 1);
      renderTourModalContent(tourId);
    });
    document.getElementById('estPlus').addEventListener('click', () => {
      state.estTravelers = Math.min(16, state.estTravelers + 1);
      renderTourModalContent(tourId);
    });
    body.querySelectorAll('[data-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.estTier = btn.getAttribute('data-tier');
        renderTourModalContent(tourId);
      });
    });
    document.getElementById('detailSaveBtn').addEventListener('click', () => {
      toggleSaveTour(tourId);
      renderTourModalContent(tourId);
    });
    document.getElementById('detailBookBtn').addEventListener('click', () => {
      const travelers = state.estTravelers;
      const tier = state.estTier;
      closeTourModal();
      openBookingModal(tour.id, tour.title, travelers, tier);
    });
  }

  /* Booking Modal */
  function openBookingModal(tourId = CUSTOM_TOUR_ID, tourTitle = CUSTOM_TOUR_TITLE, travelers = 2, tier = 'DELUXE') {
    state.bookingTourId = tourId;
    document.getElementById('bookingTourId').value = tourId;
    document.getElementById('bookingTourTitle').value = tourTitle;
    document.getElementById('bookingModalTitle').textContent = tourId === CUSTOM_TOUR_ID ? 'Plan Custom Trip' : 'Request Booking';
    document.getElementById('bookingTourSubtitle').textContent = tourTitle;
    document.getElementById('bookingTravelers').value = String(travelers);
    document.getElementById('bookingTier').value = tier;

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 14);
    const dateInput = document.getElementById('travelDate');
    if (!dateInput.value) {
      dateInput.value = tomorrow.toISOString().split('T')[0];
    }

    updateBookingEstimate();
    document.getElementById('bookingModalBackdrop').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBookingModal() {
    document.getElementById('bookingModalBackdrop').hidden = true;
    document.body.style.overflow = '';
  }

  function updateBookingEstimate() {
    const tour = findTour(document.getElementById('bookingTourId').value);
    const baseGbp = tour ? tour.startingPriceGbp : 260;
    const travelers = Number(document.getElementById('bookingTravelers').value) || 1;
    const tier = document.getElementById('bookingTier').value || 'DELUXE';
    const estGbp = estimateTotalGbp(baseGbp, travelers, tier);

    document.getElementById('bookingEstimateValue').textContent =
      tour ? formatPrice(estGbp) : `From ${formatPrice(estGbp)}`;
    document.getElementById('bookingDiscountHint').textContent = getDiscountLabel(travelers);
    return estGbp;
  }

  function collectBookingPayload() {
    const tourId = document.getElementById('bookingTourId').value || CUSTOM_TOUR_ID;
    const tourTitle = document.getElementById('bookingTourTitle').value || CUSTOM_TOUR_TITLE;
    const travelerName = document.getElementById('travelerName').value.trim();
    const phone = document.getElementById('travelerPhone').value.trim();
    const travelDate = document.getElementById('travelDate').value;
    const travelers = Math.max(1, Number(document.getElementById('bookingTravelers').value) || 1);
    const tier = document.getElementById('bookingTier').value || 'DELUXE';
    const notes = document.getElementById('bookingNotes').value.trim();
    const estimatedGbp = updateBookingEstimate();

    if (!travelerName || !phone || !travelDate) {
      showToast('Please fill name, phone number, and travel date.');
      return null;
    }

    return {
      id: 'enq_' + Date.now(),
      tourId,
      tourTitle,
      travelerName,
      phone,
      travelDate,
      travelers,
      tier,
      estimatedGbp,
      notes,
      status: 'Sent',
      createdAt: new Date().toISOString(),
    };
  }

  function buildBookingMessage(p) {
    const tierName = (HOTEL_TIERS[p.tier] || HOTEL_TIERS.DELUXE).name;
    return [
      `Hello hello_uttarakhand! I'd like to request a tour booking:`,
      `Tour: ${p.tourTitle}`,
      `Name: ${p.travelerName}`,
      `Phone: ${p.phone}`,
      `Start Date: ${p.travelDate}`,
      `Travelers: ${p.travelers}`,
      `Stay Category: ${tierName}`,
      `Est. Budget: ${formatPrice(p.estimatedGbp)}`,
      p.notes ? `Notes: ${p.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  function saveBookingLocally(payload) {
    state.bookings.unshift(payload);
    writeStorage(STORAGE_KEYS.bookings, state.bookings);
    updateBadges();
  }

  function handleBookingDispatch(channel) {
    const payload = collectBookingPayload();
    if (!payload) return;

    saveBookingLocally(payload);
    const message = buildBookingMessage(payload);

    if (channel === 'email') {
      const subject = encodeURIComponent(`Tour Enquiry: ${payload.tourTitle}`);
      const body = encodeURIComponent(message);
      window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
      showToast('Enquiry saved! Opening email app...');
    } else {
      const waUrl = `https://wa.me/${PRIMARY_WHATSAPP}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('Enquiry saved! Opening WhatsApp...');
    }

    closeBookingModal();
    if (state.view === 'trips') renderTrips();
  }

  /* My Trips */
  function renderTrips() {
    const bookingsPanel = document.getElementById('bookingsPanel');
    const savedPanel = document.getElementById('savedPanel');
    bookingsPanel.hidden = state.tripsTab !== 'bookings';
    savedPanel.hidden = state.tripsTab !== 'saved';

    if (state.bookings.length === 0) {
      bookingsPanel.innerHTML = `
        <div class="empty-state">
          <p class="empty-title">No booking enquiries yet</p>
          <p class="empty-desc">Pick a tour or plan a custom trip — enquiries you send via WhatsApp or Email are saved here.</p>
          <button class="btn btn-primary" id="emptyExploreBtn">Explore Tours</button>
        </div>
      `;
      document.getElementById('emptyExploreBtn').addEventListener('click', () => switchView('explore'));
    } else {
      bookingsPanel.innerHTML = `<div class="booking-list">${state.bookings
        .map(
          (b) => `
          <article class="booking-card">
            <div class="booking-top">
              <div>
                <h3 class="tour-title" style="margin-bottom:2px;">${esc(b.tourTitle)}</h3>
                <span style="font-size:0.84rem; color:var(--muted);">${esc(b.travelerName)} · ${esc(b.phone)}</span>
              </div>
              <span class="status-badge">${esc(b.status)}</span>
            </div>
            <div class="booking-meta">
              <span>Date: <strong>${esc(b.travelDate)}</strong></span>
              <span>Guests: <strong>${esc(b.travelers)}</strong></span>
              <span>Tier: <strong>${esc((HOTEL_TIERS[b.tier] || HOTEL_TIERS.DELUXE).name)}</strong></span>
              <span>Est: <strong>${formatPrice(b.estimatedGbp)}</strong></span>
            </div>
            ${b.notes ? `<p style="margin:0; font-size:0.86rem; color:var(--muted);">${esc(b.notes)}</p>` : ''}
            <div class="booking-actions-row">
              <a class="btn btn-soft btn-sm" href="https://wa.me/${PRIMARY_WHATSAPP}?text=${encodeURIComponent(buildBookingMessage(b))}" target="_blank" rel="noopener noreferrer">Follow up on WhatsApp</a>
              <button type="button" class="btn btn-outline btn-sm" data-delete-booking="${esc(b.id)}">Remove</button>
            </div>
          </article>`
        )
        .join('')}</div>`;
      bookingsPanel.querySelectorAll('[data-delete-booking]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-delete-booking');
          state.bookings = state.bookings.filter((b) => b.id !== id);
          writeStorage(STORAGE_KEYS.bookings, state.bookings);
          updateBadges();
          renderTrips();
          showToast('Enquiry removed');
        });
      });
    }

    const savedTours = state.savedIds.map(findTour).filter(Boolean);
    if (savedTours.length === 0) {
      savedPanel.innerHTML = `
        <div class="empty-state">
          <p class="empty-title">No saved tours yet</p>
          <p class="empty-desc">Tap the heart icon on any tour to bookmark it for later.</p>
          <button class="btn btn-primary" id="emptySavedExploreBtn">Browse Uttarakhand Tours</button>
        </div>
      `;
      document.getElementById('emptySavedExploreBtn').addEventListener('click', () => switchView('explore'));
    } else {
      savedPanel.innerHTML = `<div class="tours-grid">${savedTours.map(tourCardHtml).join('')}</div>`;
      bindTourCardEvents(savedPanel);
    }
  }

  /* Guide & Packing Checklist */
  function renderGuide() {
    const tipsGrid = document.getElementById('tipsGrid');
    tipsGrid.innerHTML = TRAVEL_TIPS.map(
      (tip) => `
      <article class="tip-card">
        <h3 class="tip-title">${esc(tip.title)}</h3>
        <p class="tip-sub">${esc(tip.subtitle)}</p>
        <p class="tip-detail">${esc(tip.detail)}</p>
      </article>`
    ).join('');

    const listEl = document.getElementById('packingList');
    const total = state.packing.length;
    const checked = state.packing.filter((p) => p.checked).length;
    const pct = total > 0 ? Math.round((checked / total) * 100) : 0;

    document.getElementById('packingProgressText').textContent = `${checked} / ${total} packed`;
    document.getElementById('packingProgressFill').style.width = pct + '%';

    listEl.innerHTML = state.packing
      .map(
        (item) => `
        <label class="packing-item ${item.checked ? 'checked' : ''}">
          <input type="checkbox" data-pack-id="${esc(item.id)}" ${item.checked ? 'checked' : ''} />
          <span class="packing-text">${esc(item.name)}</span>
          <span class="packing-cat">${esc(item.category)}</span>
        </label>`
      )
      .join('');

    listEl.querySelectorAll('[data-pack-id]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.getAttribute('data-pack-id');
        state.packing = state.packing.map((p) => (p.id === id ? { ...p, checked: cb.checked } : p));
        writeStorage(STORAGE_KEYS.packing, state.packing);
        renderGuide();
      });
    });
  }

  function init() {
    applyTheme();
    updateBadges();
    setCurrency(state.currency);
    renderCategoryChips();
    renderCatalog();
    renderGuide();

    // Navigation bindings
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.getAttribute('data-nav')));
    });

    // Currency buttons
    document.querySelectorAll('.currency-btn').forEach((btn) => {
      btn.addEventListener('click', () => setCurrency(btn.getAttribute('data-currency')));
    });

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      writeStorage(STORAGE_KEYS.theme, state.theme);
      applyTheme();
    });

    // Search input
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('searchClearBtn');
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value;
      clearBtn.hidden = !state.search;
      renderCatalog();
    });
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.search = '';
      clearBtn.hidden = true;
      renderCatalog();
      searchInput.focus();
    });
    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
      searchInput.value = '';
      state.search = '';
      state.category = 'ALL';
      clearBtn.hidden = true;
      renderCategoryChips();
      renderCatalog();
    });

    // Trips tabs
    document.querySelectorAll('[data-trips-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.tripsTab = tab.getAttribute('data-trips-tab');
        document.querySelectorAll('[data-trips-tab]').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderTrips();
      });
    });

    // Packing form
    document.getElementById('addPackingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newPackingInput');
      const name = input.value.trim();
      if (!name) return;
      state.packing.unshift({
        id: 'custom_' + Date.now(),
        category: 'Custom',
        name,
        checked: false,
      });
      writeStorage(STORAGE_KEYS.packing, state.packing);
      input.value = '';
      renderGuide();
      showToast('Item added to checklist');
    });
    document.getElementById('resetChecklistBtn').addEventListener('click', () => {
      state.packing = DEFAULT_PACKING.map((p) => ({ ...p }));
      writeStorage(STORAGE_KEYS.packing, state.packing);
      renderGuide();
      showToast('Checklist reset');
    });

    // Custom trip CTAs
    document.getElementById('heroCustomTripBtn').addEventListener('click', () => openBookingModal());
    document.getElementById('contactCustomTripBtn').addEventListener('click', () => openBookingModal());

    // Modals close & backdrop click
    document.getElementById('closeTourModal').addEventListener('click', closeTourModal);
    document.getElementById('tourModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'tourModalBackdrop') closeTourModal();
    });
    document.getElementById('closeBookingModal').addEventListener('click', closeBookingModal);
    document.getElementById('bookingModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'bookingModalBackdrop') closeBookingModal();
    });

    // Live booking estimate
    document.getElementById('bookingTravelers').addEventListener('input', updateBookingEstimate);
    document.getElementById('bookingTier').addEventListener('change', updateBookingEstimate);

    // Submit booking via WhatsApp / Email
    document.getElementById('bookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      handleBookingDispatch('whatsapp');
    });
    document.getElementById('sendEmailBookingBtn').addEventListener('click', () => {
      handleBookingDispatch('email');
    });

    // Escape closes active modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!document.getElementById('bookingModalBackdrop').hidden) closeBookingModal();
        else if (!document.getElementById('tourModalBackdrop').hidden) closeTourModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
