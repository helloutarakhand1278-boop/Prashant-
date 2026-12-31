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

  const CAB_OPTIONS = {
    SHARING: { name: 'Sharing Cab', subtitle: 'Shared group vehicle · Lowest price', multiplier: 1.0 },
    PRIVATE: { name: 'Private Cab', subtitle: 'Dedicated private taxi / SUV · Comfortable', multiplier: 1.35 },
  };

  const TOURS = [
    {
      id: 'kedarnath-yatra',
      title: 'Kedarnath Sacred Yatra',
      subtitle: '5-Day Yatra: हरिद्वार — देवप्रयाग — गुप्तकाशी — सोनप्रयाग — केदारनाथ धाम (~460 किमी गाड़ी | ~32 किमी पैदल ट्रेक)',
      region: 'Garhwal Himalayas',
      category: 'SPIRITUAL',
      durationDays: 5,
      durationNights: 4,
      startingPriceGbp: 220,
      startingPriceInr: 23999,
      roadDistanceKm: '~460 किमी',
      trekDistanceKm: '~32 किमी',
      rating: 4.9,
      reviewCount: 418,
      maxAltitude: '3,583 m',
      bestSeason: 'May – Oct',
      groupSize: '2 – 14 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: true,
      highlights: [
        '32 km Foot Trek / Heli Assistance',
        'Kedarnath Temple Evening Aarti',
        'Devprayag & Rudraprayag Sangam',
        'Guptkashi Heritage Stay',
      ],
      itinerary: [
        { day: 1, title: 'हरिद्वार से गुप्तकाशी (गाड़ी से ~205 किमी)', summary: 'देवप्रयाग व रुद्रप्रयाग संगम होते हुए मंदाकिनी घाटी गुप्तकाशी आगमन। शाम को विश्राम।', stay: 'होटल (गुप्तकाशी)' },
        { day: 2, title: 'सोनप्रयाग व केदारनाथ ट्रेक (गाड़ी ~30 किमी + पैदल ट्रेक 16 किमी)', summary: 'सोनप्रयाग/गौरीकुंड तक गाड़ी से यात्रा, फिर 16 किमी पैदल पवित्र केदारनाथ धाम चढ़ाई। शाम को मंदिर दर्शन व संध्या आरती।', stay: 'होटल / कैंप (केदारनाथ)' },
        { day: 3, title: 'केदारनाथ दर्शन व वापसी (पैदल ट्रेक 16 किमी + गाड़ी ~30 किमी)', summary: 'प्रातः बाबा केदारनाथ के दर्शन, फिर 16 किमी पैदल उतरकर गौरीकुंड आगमन एवं सीतापुर/गुप्तकाशी वाहन से स्थानांतरण।', stay: 'होटल (सीतापुर)' },
        { day: 4, title: 'गुप्तकाशी से त्रियुगीनारायण व ऋषिकेश (गाड़ी से ~195 किमी)', summary: 'भगवान शिव-पार्वती के विवाह स्थल त्रियुगीनारायण मंदिर दर्शन एवं ऋषिकेश की ओर पहाड़ी सफर।', stay: 'होटल (ऋषिकेश)' },
        { day: 5, title: 'ऋषिकेश गंगा आरती व हरिद्वार ड्रॉप (गाड़ी से ~30 किमी)', summary: 'त्रिवेणी घाट दर्शन, राम झूला भ्रमण और हरिद्वार रेलवे स्टेशन / देहरादून एयरपोर्ट ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'परिवहन: हरिद्वार-सोनप्रयाग-हरिद्वार प्राइवेट पहाड़ी वाहन व अनुभवी ड्राइवर (~460 किमी)',
        'आवास: गुप्तकाशी व ऋषिकेश होटल + केदारनाथ में 1 रात होटल/कैंप स्टे',
        'भोजन: सुबह का नाश्ता व रात का सात्विक भोजन',
        'रजिस्ट्रेशन: उत्तराखंड चारधाम बायोमेट्रिक पंजीकरण सहायता',
      ],
      exclusions: [
        'हेलीकॉप्टर / घोड़ा / पालकी का व्यक्तिगत शुल्क',
        'दोपहर का भोजन व व्यक्तिगत खरीदारी',
        'यात्रा व मेडिकल बीमा',
      ],
    },
    {
      id: 'nainital-escape',
      title: 'Nainital & Kumaon Lakes',
      subtitle: '4-Day Holiday: काठगोदाम — नैनीताल — भीमताल — सातताल (~180 किमी गाड़ी | ~6 किमी पैदल वॉक)',
      region: 'Kumaon Hills',
      category: 'LAKES_HILLS',
      durationDays: 4,
      durationNights: 3,
      startingPriceGbp: 155,
      startingPriceInr: 16999,
      roadDistanceKm: '~180 किमी',
      trekDistanceKm: '~6 किमी',
      rating: 4.8,
      reviewCount: 312,
      maxAltitude: '2,270 m',
      bestSeason: 'Mar – Jun, Sep – Nov',
      groupSize: '2 – 10 guests',
      image: 'images/nainital-lake.jpg',
      featured: true,
      highlights: [
        'Sunset Boating on Naini Lake',
        'Bhimtal & Sattal Lake Tour',
        'Naina Devi Temple Darshan',
        'Snow View Point & Mall Road Walk',
      ],
      itinerary: [
        { day: 1, title: 'काठगोदाम से नैनीताल (गाड़ी से ~35 किमी)', summary: 'कुमाऊँ की हसीन वादियों में चढ़ाई, होटल चेक-इन और शाम को माल रोड व नैनी झील किनारे पैदल सैर।', stay: 'होटल (नैनीताल)' },
        { day: 2, title: 'नैनीताल लोकल साइटसीइंग (गाड़ी ~25 किमी + पैदल ~3 किमी)', summary: 'स्नो व्यू पॉइंट, इको केव गार्डन और शाम को नैनी झील में बोटिंग का आनंद।', stay: 'होटल (नैनीताल)' },
        { day: 3, title: 'भीमताल, सातताल व नौकुचियाताल लेक टूर (गाड़ी से ~85 किमी)', summary: 'कुमाऊँ के प्रमुख तालों का मनोरम भ्रमण, आइलैंड मंदिर दर्शन व कयाकिंग।', stay: 'होटल (भीमताल)' },
        { day: 4, title: 'मुक्तेश्वर व्यू व काठगोदाम ड्रॉप (गाड़ी से ~35 किमी)', summary: 'सेब के बागानों के मनोरम दृश्य एवं काठगोदाम स्टेशन पर ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'परिवहन: काठगोदाम से पिकअप व समस्त लेक टूर प्राइवेट कैब (~180 किमी)',
        'आवास: लेक-व्यू व पाइन-हिल होटल 3 रात स्टे',
        'भोजन: प्रतिदिन नाश्ता व एक पारंपरिक कुमाऊंनी डिनर',
        'नैनी झील नौकाविहार टिकट्स सम्मिलित',
      ],
      exclusions: [
        'काठगोदाम तक ट्रेन / फ्लाइट टिकट',
        'रोपवे टिकट्स व दोपहर का भोजन',
        'व्यक्तिगत खर्च व शॉपिंग',
      ],
    },
    {
      id: 'rishikesh-adventure',
      title: 'Rishikesh Ganga & Yoga',
      subtitle: '3-Day Adventure: तपोवन — शिवपुरी — नीर गढ़ (~90 किमी गाड़ी | 16 किमी राफ्टिंग + 4 किमी ट्रेक)',
      region: 'Tehri Foothills',
      category: 'ADVENTURE',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 115,
      startingPriceInr: 12499,
      roadDistanceKm: '~90 किमी',
      trekDistanceKm: '16 किमी राफ्टिंग + 4 किमी ट्रेक',
      rating: 4.9,
      reviewCount: 524,
      maxAltitude: '372 m',
      bestSeason: 'Sep – May',
      groupSize: '1 – 16 guests',
      image: 'images/rishikesh-river.jpg',
      featured: true,
      highlights: [
        '16 km Ganga River Rafting',
        'Parmarth Niketan Ganga Aarti',
        'Neer Garh Waterfall Hike',
        'Riverside Campfire & Yoga',
      ],
      itinerary: [
        { day: 1, title: 'तपोवन आगमन व त्रिवेणी घाट आरती (गाड़ी से ~25 किमी)', summary: 'रिवरसाइड कैंप या होटल चेक-इन, राम झूला व गंगा जी की दिव्य संध्या आरती।', stay: 'होटल/कैंप (तपोवन)' },
        { day: 2, title: '16 किमी गंगा राफ्टिंग व कैंपफायर (गाड़ी ~25 किमी + राफ्टिंग 16 किमी)', summary: 'शिवपुरी से तपोवन तक थ्रिलिंग ग्रेड III रैपिड्स, क्लिफ जंपिंग और शाम को बॉनफायर।', stay: 'रिवरसाइड कैंप (शिवपुरी)' },
        { day: 3, title: 'नीर गढ़ झरना ट्रेक व बीटल्स आश्रम (पैदल ट्रेक 4 किमी + गाड़ी ~40 किमी)', summary: 'प्रातः योग, नीर गढ़ वाटरफॉल पैदल ट्रेक, बीटल्स आश्रम भ्रमण व विदाई।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        '16 किमी राफ्टिंग प्रमाणित गाइड, लाइफ-जैकेट व सेफ्टी कयाक',
        'तपोवन/शिवपुरी रिवरसाइड कैंप 2 रात स्टे',
        'सभी नाश्ते व शाम को कैंपफायर स्नैक्स',
        'गाइडेड योग सेशन व नीर गढ़ वाटरफॉल ट्रेक',
      ],
      exclusions: [
        'बंजी जंपिंग / जाइंट स्विंग शुल्क',
        'गोप्रो राफ्टिंग वीडियो पैकेज',
        'व्यक्तिगत खर्च व ड्रिंक्स',
      ],
    },
    {
      id: 'valley-of-flowers',
      title: 'Valley of Flowers & Hemkund',
      subtitle: '6-Day UNESCO Trek: ऋषिकेश — जोशीमठ — घांघरिया — फूलों की घाटी — हेमकुंड (~560 किमी गाड़ी | ~38 किमी पैदल ट्रेक)',
      region: 'Chamoli Garhwal',
      category: 'TREKS',
      durationDays: 6,
      durationNights: 5,
      startingPriceGbp: 230,
      startingPriceInr: 24999,
      roadDistanceKm: '~560 किमी',
      trekDistanceKm: '~38 किमी',
      rating: 4.9,
      reviewCount: 205,
      maxAltitude: '4,329 m',
      bestSeason: 'Jul – Sep',
      groupSize: '4 – 12 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        'UNESCO 38 km Alpine Trek',
        '500+ Wildflower Species & Brahma Kamal',
        'Hemkund Sahib Glacial Lake (4,329 m)',
        'Badrinath & Mana Village Excursion',
      ],
      itinerary: [
        { day: 1, title: 'ऋषिकेश से जोशीमठ (गाड़ी से ~255 किमी)', summary: 'अलकनंदा के पंच प्रयाग पार करते हुए जोशीमठ की ओर खूबसूरत पहाड़ी सफर।', stay: 'होटल (जोशीमठ)' },
        { day: 2, title: 'पुलना से घांघरिया बेस कैंप (गाड़ी ~25 किमी + पैदल ट्रेक 9 किमी)', summary: 'पुलना तक गाड़ी से, फिर पुष्पावती नदी किनारे 9 किमी पैदल चढ़ाई घांघरिया तक।', stay: 'लॉज (घांघरिया)' },
        { day: 3, title: 'फूलों की घाटी बायोस्फीयर ट्रेक (पैदल ट्रेक 8 किमी)', summary: 'रंग-बिरंगे 500+ हिमाली फूलों की घाटी में 8 किमी पैदल ट्रेक ও ब्रह्माकमल दर्शन।', stay: 'लॉज (घांघरिया)' },
        { day: 4, title: 'हेमकुंड साहिब व लक्ष्मण लोकपाल (पैदल ट्रेक 12 किमी)', summary: '4,329 मीटर पर स्थित पवित्र हेमकुंड साहिब झील व गुरुद्वारे की 12 किमी पैदल यात्रा।', stay: 'लॉज (घांघरिया)' },
        { day: 5, title: 'घांघरिया से पुलना व बद्रीनाथ (पैदल ट्रेक 9 किमी + गाड़ी ~35 किमी)', summary: '9 किमी पैदल उतरकर बद्रीनाथ धाम दर्शन व भारत का पहला गाँव माना भ्रमण।', stay: 'होटल (बद्रीनाथ)' },
        { day: 6, title: 'बद्रीनाथ से ऋषिकेश वापसी (गाड़ी से ~290 किमी)', summary: 'पहाड़ों की खूबसूरत यादों के साथ ऋषिकेश/हरिद्वार ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'परिवहन: ऋषिकेश से पुलना व वापसी प्राइवेट पहाड़ी वाहन (~560 किमी)',
        'आवास: जोशीमठ व बद्रीनाथ होटल + घांघरिया में 3 रात माउंटेन लॉज',
        'भोजन: ट्रेक के दौरान पौष्टिक गर्म भोजन (नाश्ता, लंच, डिनर)',
        'परमिट व सुरक्षा: नेशनल पार्क एंट्री परमिट, अनुभवी ट्रेक लीडर व मेडिकल किट',
      ],
      exclusions: [
        'खच्चर / पोर्टर / पिट्ठू का व्यक्तिगत खर्च',
        'व्यक्तिगत ट्रेकिंग शूज व रेनकोट',
        'इमरजेंसी मेडिकल या हेलीकॉप्टर रेस्क्यू',
      ],
    },
    {
      id: 'char-dham-circuit',
      title: 'Complete Char Dham Circuit',
      subtitle: '10-Day Yatra: यमुनोत्री — गंगोत्री — केदारनाथ — बद्रीनाथ (~1,550 किमी गाड़ी | ~44 किमी पैदल ट्रेक)',
      region: 'Garhwal Circuit',
      category: 'SPIRITUAL',
      durationDays: 10,
      durationNights: 9,
      startingPriceGbp: 460,
      startingPriceInr: 49999,
      roadDistanceKm: '~1,550 किमी',
      trekDistanceKm: '~44 किमी',
      rating: 4.9,
      reviewCount: 289,
      maxAltitude: '3,583 m',
      bestSeason: 'May – Oct',
      groupSize: '2 – 12 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: false,
      highlights: [
        'All 4 Sacred Himalayan Shrines',
        '44 km Total Foot Trek (Yamunotri + Kedarnath)',
        'Harsil Apple Valley & Mana Village',
        'Complete Biometric Yatra Assistance',
      ],
      itinerary: [
        { day: 1, title: 'हरिद्वार से बड़कोट (गाड़ी से ~210 किमी)', summary: 'मसूरी व केंपटी फॉल मार्ग होते हुए यमुना घाटी बड़कोट आगमन।', stay: 'होटल (बड़कोट)' },
        { day: 2, title: 'जानकीचट्टी से यमुनोत्री धाम ट्रेक (गाड़ी ~45 किमी + पैदल ट्रेक 12 किमी)', summary: 'सूर्य कुंड में स्नान, यमुनोत्री मंदिर दर्शन व बड़कोट वापसी।', stay: 'होटल (बड़कोट)' },
        { day: 3, title: 'बड़कोट से उत्तरकाशी (गाड़ी से ~100 किमी)', summary: 'देवदार जंगलों से होते हुए काशी विश्वनाथ मंदिर उत्तरकाशी आगमन।', stay: 'होटल (उत्तरकाशी)' },
        { day: 4, title: 'उत्तरकाशी से गंगोत्री धाम व हर्षिल (गाड़ी से ~200 किमी)', summary: 'भागीरथी नदी किनारे सेब घाटी हर्षिल होते हुए गंगोत्री मंदिर दर्शन।', stay: 'होटल (उत्तरकाशी)' },
        { day: 5, title: 'उत्तरकाशी से गुप्तकाशी (गाड़ी से ~220 किमी)', summary: 'टिहरी झील के विहंगम दृश्य देखते हुए मंदाकिनी घाटी गुप्तकाशी आगमन।', stay: 'होटल (गुप्तकाशी)' },
        { day: 6, title: 'गौरीकुंड से केदारनाथ धाम ट्रेक (गाड़ी ~30 किमी + पैदल ट्रेक 16 किमी)', summary: 'पवित्र 16 किमी पैदल चढ़ाई कर केदारनाथ ज्योतिर्लिंग दर्शन व संध्या आरती।', stay: 'होटल / टेंट (केदारनाथ)' },
        { day: 7, title: 'केदारनाथ से उतरकर रुद्रप्रयाग (पैदल ट्रेक 16 किमी + गाड़ी ~70 किमी)', summary: '16 किमी पैदल उतरकर रुद्रप्रयाग संगम नगर की ओर प्रस्थान।', stay: 'होटल (रुद्रप्रयाग)' },
        { day: 8, title: 'रुद्रप्रयाग से बद्रीनाथ धाम (गाड़ी से ~160 किमी)', summary: 'जोशीमठ पार करते हुए तप्त कुंड स्नान व बद्रीनाथ जी के संध्या दर्शन।', stay: 'होटल (बद्रीनाथ)' },
        { day: 9, title: 'माना गाँव व श्रीनगर गढ़वाल (गाड़ी से ~190 किमी)', summary: 'भारत के प्रथम गाँव माना, व्यास गुफा, सरस्वती उद्गम होते हुए श्रीनगर गढ़वाल।', stay: 'होटल (श्रीनगर)' },
        { day: 10, title: 'ऋषिकेश होते हुए हरिद्वार ड्रॉप (गाड़ी से ~125 किमी)', summary: 'देवप्रयाग व ऋषिकेश राम झूला होते हुए हरिद्वार सकुशल ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'परिवहन: समर्पित प्राइवेट SUV / टेम्पो ट्रैवलर 10 दिनों हेतु (~1,550 किमी)',
        'आवास: 9 रात होटल/रिसॉर्ट स्टे नाश्ता व रात के भोजन सहित',
        'टोल, पार्किंग, स्टेट टैक्स व ड्राइवर का सम्पूर्ण भत्ता',
        'उत्तराखंड चारधाम बायोमेट्रिक पंजीकरण व यात्रा सहायता',
      ],
      exclusions: [
        'हेलीकॉप्टर व पालकी/घोड़ा शुल्क',
        'वीआईपी दर्शन पर्ची व दोपहर का भोजन',
        'व्यक्तिगत खर्च व दान',
      ],
    },
    {
      id: 'jim-corbett-safari',
      title: 'Jim Corbett Tiger Safari',
      subtitle: '3-Day Safari: रामनगर — बिजरानी/झिरना — गर्जिया (~140 किमी रोड | 60 किमी 4x4 जिप्सी + 5 किमी पैदल वॉक)',
      region: 'Terai Wilderness',
      category: 'WILDLIFE',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 149,
      startingPriceInr: 15999,
      roadDistanceKm: '~140 किमी',
      trekDistanceKm: '60 किमी जिप्सी + 5 किमी पैदल वॉक',
      rating: 4.7,
      reviewCount: 194,
      maxAltitude: '400 m',
      bestSeason: 'Nov – Jun',
      groupSize: '2 – 6 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        '2 Private 4x4 Gypsy Tiger Safaris',
        'Bijrani / Jhirna Wilderness Zones',
        'Kosi River Guided Nature Walk',
        'Garjiya Devi Iconic Rock Temple',
      ],
      itinerary: [
        { day: 1, title: 'रामनगर आगमन व कोसी रिवर वॉक (गाड़ी से ~25 किमी + पैदल ~3 किमी)', summary: 'जंगल रिसॉर्ट चेक-इन, साल के वनों में पक्षी दर्शन व कोसी नदी किनारे पैदल भ्रमण।', stay: 'रिसॉर्ट (कॉर्बेट)' },
        { day: 2, title: 'बिजरानी / झिरना ओपन-जिप्सी सफारी (4x4 जिप्सी ट्रैक 60 किमी)', summary: 'प्रातःकालीन व सांझ की खुली 4x4 जिप्सी में बंगाल टाइगर व हाथी सफारी।', stay: 'रिसॉर्ट (कॉर्बेट)' },
        { day: 3, title: 'गर्जिया देवी मंदिर व रामनगर ड्रॉप (गाड़ी से ~35 किमी + पैदल ~2 किमी)', summary: 'कोसी नदी के विशाल शिलाखंड पर स्थित गर्जिया देवी मंदिर दर्शन व विदाई।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        '2 प्राइवेट 4x4 ओपन-जिप्सी जोन सफारी व फॉरेस्ट परमिट',
        'प्रमाणित कॉर्बेट नेचुरलिस्ट गाइड',
        'जंगल रिसॉर्ट 2 रात स्टे समस्त भोजन (नाश्ता, लंच, डिनर) सहित',
        'रामनगर रेलवे स्टेशन से पिकअप व ड्रॉप',
      ],
      exclusions: [
        'विदेशी नागरिकों का अतिरिक्त कैमरा शुल्क',
        'अतिरिक्त सफारी राउंड्स',
        'व्यक्तिगत बेवरेजेस व टिप्स',
      ],
    },
    {
      id: 'mussoorie-landour',
      title: 'Mussoorie & Landour Retreat',
      subtitle: '3-Day Queen of Hills: देहरादून — मसूरी — लंढौर — क्लाउड्स एंड (~110 किमी गाड़ी | ~8 किमी पैदल वॉक)',
      region: 'Queen of Hills',
      category: 'LAKES_HILLS',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 139,
      startingPriceInr: 14999,
      roadDistanceKm: '~110 किमी',
      trekDistanceKm: '~8 किमी',
      rating: 4.8,
      reviewCount: 276,
      maxAltitude: '2,276 m',
      bestSeason: 'Year-round',
      groupSize: '2 – 8 guests',
      image: 'images/nainital-lake.jpg',
      featured: false,
      highlights: [
        'Landour Bakehouse & Char Dukan Trail',
        'Lal Tibba 360° Himalayan View',
        'Cloud\'s End Forest Walk',
        'Kempty Falls & Mall Road Stroll',
      ],
      itinerary: [
        { day: 1, title: 'देहरादून से मसूरी (गाड़ी से ~35 किमी + पैदल ~2 किमी)', summary: 'दून घाटी के नजारों के बीच मसूरी चढ़ाई, माल रोड की सैर व सूर्यास्त।', stay: 'होटल (मसूरी)' },
        { day: 2, title: 'लंढौर हेरिटेज वॉक व क्लाउड्स एंड (गाड़ी ~25 किमी + पैदल ~5 किमी)', summary: 'चार दुकान, सिस्टर्स बाजार, लाल टिब्बा व्यू एवं देवदार के घने जंगलों में पैदल ट्रेक।', stay: 'होटल (मसूरी)' },
        { day: 3, title: 'कंपनी गार्डन व देहरादून ड्रॉप (गाड़ी से ~45 किमी + पैदल ~1 किमी)', summary: 'झरनों व सुंदर बागों का भ्रमण, फिर देहरादून एयरपोर्ट/स्टेशन ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'हिलटॉप बुटीक होटल 2 रात स्टे नाश्ते सहित',
        'देहरादून से पिकअप, समस्त साइटसीइंग व ड्रॉप प्राइवेट कैब',
        'लंढौर हेरिटेज वॉक व व्यूप्वाइंट्स भ्रमण',
        'टोल, पार्किंग व ड्राइवर का भत्ता',
      ],
      exclusions: [
        'लंढौर कैफे में खान-पान',
        'केबल कार / रोपवे टिकट',
        'देहरादून तक ट्रेन या हवाई किराया',
      ],
    },
    {
      id: 'badrinath-yatra',
      title: 'Badrinath Dham Yatra',
      subtitle: '4-Day Yatra: हरिद्वार — जोशीमठ — बद्रीनाथ धाम — माना गाँव (~620 किमी गाड़ी | ~6 किमी पैदल वॉक)',
      region: 'Chamoli Garhwal',
      category: 'SPIRITUAL',
      durationDays: 4,
      durationNights: 3,
      startingPriceGbp: 165,
      startingPriceInr: 17999,
      roadDistanceKm: '~620 किमी',
      trekDistanceKm: '~6 किमी',
      rating: 4.9,
      reviewCount: 462,
      maxAltitude: '3,133 m',
      bestSeason: 'May – Nov',
      groupSize: '2 – 14 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: true,
      highlights: [
        'Badrinath Temple Evening Aarti',
        'Tapt Kund Geothermal Bath',
        'Mana Village, Vyas Gufa & Bhim Pul',
        'Panch Prayag Confluence Route',
      ],
      itinerary: [
        { day: 1, title: 'हरिद्वार से जोशीमठ (गाड़ी से ~255 किमी)', summary: 'अलकनंदा घाटी के देवप्रयाग, रुद्रप्रयाग व कर्णप्रयाग संगम होते हुए जोशीमठ आगमन।', stay: 'होटल (जोशीमठ)' },
        { day: 2, title: 'बद्रीनाथ धाम आगमन व संध्या दर्शन (गाड़ी से ~45 किमी)', summary: 'विष्णुप्रयाग दर्शन, तप्त कुंड के गर्म जल में स्नान और बद्री विशाल की आरती।', stay: 'होटल (बद्रीनाथ)' },
        { day: 3, title: 'माना गाँव, व्यास गुफा व पीपलकोटी (पैदल ~6 किमी + गाड़ी ~75 किमी)', summary: 'भारत का अंतिम गाँव माना, भीम पुल, सरस्वती उद्गम दर्शन एवं पीपलकोटी वापसी।', stay: 'होटल (पीपलकोटी)' },
        { day: 4, title: 'ऋषिकेश होते हुए हरिद्वार ड्रॉप (गाड़ी से ~245 किमी)', summary: 'श्रीनगर व ऋषिकेश होते हुए हरिद्वार / देहरादून सुरक्षित ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'प्राइवेट पहाड़ी कैब व अनुभवी हिल ड्राइवर (~620 किमी)',
        'स्वच्छ होटल 3 रात स्टे नाश्ता व रात के भोजन सहित',
        'उत्तराखंड चारधाम यात्रा रजिस्ट्रेशन सहायता',
        'सभी रोड टोल, पार्किंग व राज्य टैक्स',
      ],
      exclusions: [
        'वीआईपी दर्शन रसीद व मंदिर दान',
        'दोपहर का भोजन व स्नैक्स',
        'यात्रा व मेडिकल बीमा',
      ],
    },
    {
      id: 'kalpeshwar-mahadev',
      title: 'Kalpeshwar Mahadev Yatra',
      subtitle: '3-Day Panch Kedar: ऋषिकेश — हेलंग — उर्गम घाटी — कल्पेश्वर (~510 किमी गाड़ी | ~4 किमी पैदल ट्रेक)',
      region: 'Urgam Valley, Chamoli',
      category: 'SPIRITUAL',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 110,
      startingPriceInr: 11999,
      roadDistanceKm: '~510 किमी',
      trekDistanceKm: '~4 किमी',
      rating: 4.9,
      reviewCount: 178,
      maxAltitude: '2,200 m',
      bestSeason: 'Year-round',
      groupSize: '2 – 12 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        '5th Panch Kedar Open Year-Round',
        '4 km Gentle Walking Trek in Cedar Groves',
        'Urgam Valley Terraced Apple Orchards',
        'Authentic Homestay Hospitality',
      ],
      itinerary: [
        { day: 1, title: 'ऋषिकेश से उर्गम घाटी (गाड़ी से ~245 किमी)', summary: 'अलकनंदा संगमों को पार कर हेलंग से हरी-भरी शांत उर्गम घाटी में प्रवेश।', stay: 'होमस्टे (उर्गम)' },
        { day: 2, title: 'कल्पेश्वर गुफा मंदिर ट्रेक (पैदल ट्रेक 4 किमी + गाड़ी ~25 किमी)', summary: 'सेब के बागानों से 4 किमी पैदल चलकर भगवान शिव की जटाओं के कल्पेश्वर मंदिर दर्शन।', stay: 'होटल (जोशीमठ)' },
        { day: 3, title: 'नरसिंह मंदिर व ऋषिकेश ड्रॉप (गाड़ी से ~240 किमी)', summary: 'जोशीमठ के प्राचीन नरसिंह मंदिर दर्शन और ऋषिकेश/हरिद्वार सकुशल ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'प्राइवेट पहाड़ी वाहन व स्थानीय चालक (~510 किमी)',
        'उर्गम घाटी होमस्टे व जोशीमठ होटल स्टे भोजन सहित',
        'स्थानीय मंदिर गाइड व रूट सहायता',
        'सभी टोल, टैक्स व ड्राइवर का खर्च',
      ],
      exclusions: [
        'व्यक्तिगत दोपहर का भोजन',
        'मंदिर दान व चढ़ावा',
        'व्यक्तिगत यात्रा बीमा',
      ],
    },
    {
      id: 'satopanth-swargarohini',
      title: 'Satopanth & Swargarohini Trek',
      subtitle: '8-Day Route: हरिद्वार — बद्रीनाथ — लक्ष्मीवन — चक्रतीर्थ — सतोपंथ — स्वर्गारोहिणी (~630 किमी गाड़ी | 48 किमी पैदल ट्रेक)',
      region: 'Haridwar · Badrinath · Mana',
      category: 'TREKS',
      durationDays: 8,
      durationNights: 7,
      startingPriceGbp: 139,
      startingPriceInr: 14999,
      roadDistanceKm: '~630 किमी',
      trekDistanceKm: '48 किमी',
      rating: 4.9,
      reviewCount: 198,
      maxAltitude: '4,600 m',
      bestSeason: 'Jun – Sep',
      groupSize: '4 – 12 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: true,
      highlights: [
        '48 km High-Altitude Trek on Foot',
        'Satopanth Emerald Lake (4,600 m)',
        'Swargarohini, Surya & Chandra Kund',
        'Laxmivan & Chakratirtha Alpine Camps',
      ],
      itinerary: [
        { day: 1, title: 'हरिद्वार से बद्रीनाथ (गाड़ी से ~315 किमी)', summary: 'हरिद्वार से पिकअप और बद्रीनाथ के लिए प्रस्थान। संध्या मंदिर दर्शन व आराम।', stay: 'होटल (बद्रीनाथ)' },
        { day: 2, title: 'बद्रीनाथ से लक्ष्मीवन (पैदल ट्रेक 8 किमी)', summary: 'बद्रीनाथ से माना गाँव व वसुधारा जलप्रपात होते हुए लक्ष्मीवन।', stay: 'टेंट स्टे (लक्ष्मीवन)' },
        { day: 3, title: 'लक्ष्मीवन से चक्रतीर्थ (पैदल ट्रेक 7.5 किमी)', summary: 'लक्ष्मीवन से ग्लेशियर मोरेन मार्ग द्वारा चक्रतीर्थ।', stay: 'टेंट स्टे (चक्रतीर्थ)' },
        { day: 4, title: 'चक्रतीर्थ से पवित्र सतोपंथ झील (पैदल ट्रेक 5.5 किमी)', summary: 'चक्रतीर्थ से पवित्र सतोपंथ झील (4,600 मीटर) कैंप।', stay: 'टेंट स्टे (सतोपंथ)' },
        { day: 5, title: 'सतोपंथ से स्वर्गारोहिणी व वापसी (पैदल ट्रेक 6 किमी)', summary: 'सतोपंथ से स्वर्गारोहिणी (सूर्य कुंड, चंद्र कुंड) एवं वापसी सतोपंथ।', stay: 'टेंट स्टे (सतोपंथ)' },
        { day: 6, title: 'सतोपंथ से लक्ष्मीवन वापसी (पैदल ट्रेक 13 किमी)', summary: 'सतोपंथ से चक्रतीर्थ होते हुए लक्ष्मीवन वापसी।', stay: 'टेंट स्टे (लक्ष्मीवन)' },
        { day: 7, title: 'लक्ष्मीवन से बद्रीनाथ (पैदल ट्रेक 8 किमी)', summary: 'लक्ष्मीवन से माना गाँव होते हुए बद्रीनाथ वापसी।', stay: 'होटल (बद्रीनाथ)' },
        { day: 8, title: 'बद्रीनाथ से हरिद्वार ड्रॉप (गाड़ी से ~315 किमी)', summary: 'बद्रीनाथ से ऋषिकेश होते हुए हरिद्वार ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'परिवहन: हरिद्वार-बद्रीनाथ-हरिद्वार प्राइवेट टैक्सी (~630 किमी)',
        'आवास: बद्रीनाथ में 2 रात होटल + ट्रेक के 5 रात 4-सीजन टेंट, स्लीपिंग बैग व मैट्रेस',
        'भोजन व टीम: ट्रेक पर नाश्ता, लंच व डिनर; अनुभवी गाइड, कुक व पोर्टर/खच्चर सपोर्ट',
        'परमिट व सुरक्षा: वन/प्रशासनिक परमिट, फर्स्ट-एड किट, ऑक्सीमीटर व आपातकालीन ऑक्सीजन',
      ],
      exclusions: [
        'सीजनल रेंज: ₹14,499 – ₹17,999/व्यक्ति (₹14,999 मानक दर)',
        'शारीरिक फिटनेस व स्टेमिना अनिवार्य',
        'थर्मल इनर, वाटरप्रूफ जैकेट, ट्रेकिंग जूते व दस्ताने आवश्यक',
      ],
    },
    {
      id: 'bhavishya-badri',
      title: 'Bhavishya Badri Yatra',
      subtitle: '3-Day Panch Badri: हरिद्वार — जोशीमठ — तपोवन — भविष्य बद्री (~540 किमी गाड़ी | ~6 किमी पैदल ट्रेक)',
      region: 'Subhain, Joshimath',
      category: 'SPIRITUAL',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 120,
      startingPriceInr: 12999,
      roadDistanceKm: '~540 किमी',
      trekDistanceKm: '~6 किमी',
      rating: 4.8,
      reviewCount: 139,
      maxAltitude: '2,744 m',
      bestSeason: 'Apr – Nov',
      groupSize: '2 – 12 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        'Future Badrinath Sanctuary',
        '6 km Cedar Forest Foot Trek',
        'Tapovan Geothermal Springs',
        'Dhauli Ganga Valley & Nanda Devi Views',
      ],
      itinerary: [
        { day: 1, title: 'हरिद्वार से जोशीमठ (गाड़ी से ~255 किमी)', summary: 'पंच प्रयागों के मनोरम दृश्यों के साथ धौलीगंगा घाटी के पास जोशीमठ आगमन।', stay: 'होटल (जोशीमठ)' },
        { day: 2, title: 'सलधार से भविष्य बद्री ट्रेक (गाड़ी ~30 किमी + पैदल ट्रेक 6 किमी)', summary: 'तपोवन गर्म कुंड दर्शन, फिर सुभैन के देवदार जंगलों में 6 किमी पैदल ट्रेक द्वारा भविष्य बद्री।', stay: 'होटल (जोशीमठ)' },
        { day: 3, title: 'औली व्यू व ऋषिकेश ड्रॉप (गाड़ी से ~255 किमी)', summary: 'नंदा देवी पर्वत के दर्शन और ऋषिकेश/हरिद्वार सकुशल ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'प्राइवेट पहाड़ी कैब व स्थानीय अनुभवी ड्राइवर (~540 किमी)',
        '2 रात होटल स्टे नाश्ता व रात के भोजन सहित',
        'सुभैन देवदार वन ट्रेक गाइड सहायता',
        'सभी रोड टोल, पार्किंग व राज्य टैक्स',
      ],
      exclusions: [
        'औली रोपवे / चेयरलिफ्ट टिकट',
        'दोपहर का भोजन व रिफ्रेशमेंट्स',
        'व्यक्तिगत यात्रा बीमा व मंदिर दान',
      ],
    },
    {
      id: 'tungnath-chandrashila',
      title: 'Tungnath & Chandrashila Yatra',
      subtitle: '3-Day Summit Trek: ऋषिकेश — चोपता — तुंगनाथ — चंद्रशिला — देवरियाताल (~420 किमी गाड़ी | ~11 किमी पैदल ट्रेक)',
      region: 'Chopta, Rudraprayag',
      category: 'TREKS',
      durationDays: 3,
      durationNights: 2,
      startingPriceGbp: 105,
      startingPriceInr: 11499,
      roadDistanceKm: '~420 किमी',
      trekDistanceKm: '~11 किमी',
      rating: 4.9,
      reviewCount: 384,
      maxAltitude: '4,000 m',
      bestSeason: 'Mar – Dec',
      groupSize: '2 – 16 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        'World\'s Highest Shiva Temple (3,680 m)',
        '11 km Total Trek (Tungnath, Chandrashila, Deoriatal)',
        '360° Himalayan Sunrise Summit (4,000 m)',
        'Chopta Bugyal Alpine Meadows',
      ],
      itinerary: [
        { day: 1, title: 'ऋषिकेश से चोपता बुग्याल (गाड़ी से ~200 किमी)', summary: 'देवप्रयाग व ऊखीमठ होते हुए \'मिनी स्विट्जरलैंड\' चोपता के हरे-भरे घास के मैदानों में आगमन।', stay: 'कैंप (चोपता)' },
        { day: 2, title: 'तुंगनाथ व चंद्रशिला पीक ट्रेक (पैदल ट्रेक 7 किमी + गाड़ी ~25 किमी)', summary: 'विश्व के सबसे ऊंचे शिव मंदिर (3,680 मी) व चंद्रशिला (4,000 मी) शिखर तक 7 किमी पैदल चढ़ाई।', stay: 'होमस्टे (सारी)' },
        { day: 3, title: 'देवरियाताल ट्रेक व ऋषिकेश वापसी (पैदल ट्रेक 4 किमी + गाड़ी ~195 किमी)', summary: 'चौखंबा प्रतिबिंब वाली देवरियाताल झील तक 4 किमी पैदल ट्रेक व ऋषिकेश ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'ऋषिकेश से चोपता व सारी राउंड-ट्रिप प्राइवेट वाहन (~420 किमी)',
        'चोपता स्विस कैंप व सारी विलेज होमस्टे भोजन सहित',
        'स्थानीय अनुभवी ट्रेक गाइड व वन परमिट',
        'प्रातः चाय व सूर्योदय समिट कॉर्डिनेशन',
      ],
      exclusions: [
        'व्यक्तिगत ट्रेकिंग पोल व गर्म कपड़े',
        'दोपहर का भोजन व मिनरल वाटर',
        'खच्चर / पोर्टर शुल्क',
      ],
    },
    {
      id: 'panch-kedar-circuit',
      title: 'Panch Kedar Sacred Circuit',
      subtitle: '12-Day Maha Parikrama: केदारनाथ — मदमहेश्वर — तुंगनाथ — रुद्रनाथ — कल्पेश्वर (~980 किमी गाड़ी | ~82 किमी पैदल ट्रेक)',
      region: 'Garhwal Himalayas',
      category: 'SPIRITUAL',
      durationDays: 12,
      durationNights: 11,
      startingPriceGbp: 450,
      startingPriceInr: 48999,
      roadDistanceKm: '~980 किमी',
      trekDistanceKm: '~82 किमी',
      rating: 4.9,
      reviewCount: 152,
      maxAltitude: '3,689 m',
      bestSeason: 'May – Oct',
      groupSize: '2 – 10 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: false,
      highlights: [
        'Complete 5 Shiva Shrines Pilgrimage',
        '82 km High-Altitude Trekking on Foot',
        'Rudranath Alpine Bugyal & Panar',
        'Expert Garhwal Mountain Trek Captain',
      ],
      itinerary: [
        { day: 1, title: 'हरिद्वार से गुप्तकाशी (गाड़ी से ~205 किमी)', summary: 'मंदाकिनी घाटी के सुरम्य मार्ग से गुप्तकाशी आगमन।', stay: 'होटल (गुप्तकाशी)' },
        { day: 2, title: 'केदारनाथ ज्योतिर्लिंग ट्रेक (गाड़ी ~30 किमी + पैदल ट्रेक 16 किमी)', summary: 'प्रथम केदार भगवान केदारनाथ धाम की 16 किमी पैदल चढ़ाई।', stay: 'होटल (केदारनाथ)' },
        { day: 3, title: 'उतरकर रांसी बेस विलेज (पैदल ट्रेक 16 किमी + गाड़ी ~45 किमी)', summary: '16 किमी पैदल उतरकर द्वितीय केदार के बेस गाँव रांसी आगमन।', stay: 'होमस्टे (रांसी)' },
        { day: 4, title: 'गौंडार होते हुए मदमहेश्वर ट्रेक (पैदल ट्रेक 16 किमी)', summary: 'द्वितीय केदार मदमहेश्वर धाम की 16 किमी सुरम्य पैदल चढ़ाई।', stay: 'टेंट/लॉज (मदमहेश्वर)' },
        { day: 5, title: 'रांसी वापसी व चोपता ट्रांसफर (पैदल ट्रेक 16 किमी + गाड़ी ~40 किमी)', summary: '16 किमी पैदल उतरकर चोपता बुग्याल के लिए वाहन से प्रस्थान।', stay: 'कैंप (चोपता)' },
        { day: 6, title: 'तुंगनाथ ट्रेक व मंडल गढ़वाल (पैदल ट्रेक 7 किमी + गाड़ी ~35 किमी)', summary: 'तृतीय केदार तुंगनाथ जी के दर्शन (7 किमी पैदल ट्रेक) व मंडल आगमन।', stay: 'होमस्टे (मंडल)' },
        { day: 7, title: 'अनुसूया देवी होते हुए पनार बुग्याल (पैदल ट्रेक 12 किमी)', summary: 'चतुर्थ केदार मार्ग पर बुग्यालों में 12 किमी खड़ी चढ़ाई।', stay: 'हट्स (पनार)' },
        { day: 8, title: 'रुद्रनाथ मुख मंदिर दर्शन व सागर विलेज (पैदल ट्रेक 15 किमी)', summary: 'भगवान शिव के मुखारविंद रुद्रनाथ दर्शन व 15 किमी उतरकर सागर गाँव।', stay: 'होटल (सागर)' },
        { day: 9, title: 'उर्गम घाटी हेलंग ट्रांसफर (गाड़ी से ~65 किमी)', summary: 'पंचम केदार हेतु शांत देवदार से घिरी उर्गम घाटी आगमन।', stay: 'होमस्टे (उर्गम)' },
        { day: 10, title: 'कल्पेश्वर महादेव दर्शन (पैदल ट्रेक 4 किमी + गाड़ी ~25 किमी)', summary: 'पंचम केदार कल्पेश्वर महादेव की जटाओं के दर्शन (4 किमी पैदल ट्रेक)।', stay: 'होटल (जोशीमठ)' },
        { day: 11, title: 'जोशीमठ से ऋषिकेश वापसी (गाड़ी से ~250 किमी)', summary: 'पंच प्रयागों के संगम दर्शन के साथ ऋषिकेश आगमन।', stay: 'होटल (ऋषिकेश)' },
        { day: 12, title: 'हरिद्वार गंगा दर्शन व विदाई (गाड़ी से ~30 किमी)', summary: 'पवित्र गंगा स्नान व हरिद्वार स्टेशन / एयरपोर्ट ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'समर्पित प्राइवेट SUV वाहन 12 दिनों के लिए (~980 किमी)',
        'अनुभवी पंच केदार ट्रेक कैप्टन व गाइड टीम',
        'साफ-सुथरे विलेज लॉज / कैंप स्टे नाश्ता व रात के भोजन सहित',
        'सभी वन विभाग परमिट व रजिस्ट्रेशन',
      ],
      exclusions: [
        'हेलीकॉप्टर, घोड़ा व पालकी का खर्च',
        'व्यक्तिगत पिट्ठू / पोर्टर शुल्क',
        'दोपहर का भोजन व मेडिकल बीमा',
      ],
    },
    {
      id: 'panch-badri-darshan',
      title: 'Panch Badri Darshan Yatra',
      subtitle: '6-Day Sacred Circuit: बद्रीनाथ — योगध्यान — भविष्य — वृद्ध — आदि बद्री (~660 किमी गाड़ी | ~8 किमी पैदल वॉक)',
      region: 'Chamoli Garhwal',
      category: 'SPIRITUAL',
      durationDays: 6,
      durationNights: 5,
      startingPriceGbp: 205,
      startingPriceInr: 21999,
      roadDistanceKm: '~660 किमी',
      trekDistanceKm: '~8 किमी',
      rating: 4.9,
      reviewCount: 128,
      maxAltitude: '3,133 m',
      bestSeason: 'May – Oct',
      groupSize: '2 – 12 guests',
      image: 'images/kedarnath-valley.jpg',
      featured: false,
      highlights: [
        'All 5 Sacred Badri Temples Covered',
        'Pandukeshwar Yogdhyan Badri',
        'Ancient 16-Temple Adi Badri Complex',
        'Subhain Forest Walk to Bhavishya Badri',
      ],
      itinerary: [
        { day: 1, title: 'हरिद्वार से कर्णप्रयाग (गाड़ी से ~175 किमी)', summary: 'देवप्रयाग व रुद्रप्रयाग होते हुए कर्णप्रयाग संगम आगमन।', stay: 'होटल (कर्णप्रयाग)' },
        { day: 2, title: 'आदि बद्री व वृद्ध बद्री दर्शन (गाड़ी ~110 किमी + पैदल ~2 किमी)', summary: 'प्राचीन 16-मंदिर समूह आदि बद्री एवं अणिमठ में वृद्ध बद्री दर्शन।', stay: 'होटल (जोशीमठ)' },
        { day: 3, title: 'भविष्य बद्री व तपोवन ट्रेक (गाड़ी ~35 किमी + पैदल ट्रेक 6 किमी)', summary: 'सुभैन जंगल में पैदल 6 किमी ट्रेक द्वारा भविष्य बद्री मंदिर दर्शन।', stay: 'होटल (जोशीमठ)' },
        { day: 4, title: 'योगध्यान बद्री व बद्रीनाथ धाम (गाड़ी से ~50 किमी)', summary: 'पांडुकेश्वर में योगध्यान बद्री व बद्रीनाथ जी की संध्या आरती।', stay: 'होटल (बद्रीनाथ)' },
        { day: 5, title: 'माना गाँव व पीपलकोटी वापसी (पैदल ~2 किमी + गाड़ी ~75 किमी)', summary: 'सरस्वती उद्गम दर्शन, व्यास गुफा और पीपलकोटी की ओर वापसी।', stay: 'होटल (पीपलकोटी)' },
        { day: 6, title: 'ऋषिकेश होते हुए हरिद्वार ड्रॉप (गाड़ी से ~215 किमी)', summary: 'हरिद्वार / देहरादून एयरपोर्ट सुरक्षित ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'प्राइवेट AC पहाड़ी वाहन व अनुभवी चालक (~660 किमी)',
        '5 रात होटल स्टे नाश्ता व रात के भोजन सहित',
        'मंदिर दर्शन रूट समन्वय व रजिस्ट्रेशन सहायता',
        'सभी टोल, पार्किंग व ड्राइवर का भत्ता',
      ],
      exclusions: [
        'वीआईपी दर्शन रसीद व मंदिर चढ़ावा',
        'दोपहर का भोजन व रास्ते के स्नैक्स',
        'व्यक्तिगत यात्रा बीमा',
      ],
    },
    {
      id: 'adi-kailash-om-parvat',
      title: 'Adi Kailash & Om Parvat Yatra',
      subtitle: '8-Day Frontier Yatra: धारचूला — गुंजी — जोलिंगकांग — आदि कैलाश — ओम पर्वत (~720 किमी 4x4 रोड | ~12 किमी पैदल ट्रेक)',
      region: 'Pithoragarh, Kumaon',
      category: 'SPIRITUAL',
      durationDays: 8,
      durationNights: 7,
      startingPriceGbp: 320,
      startingPriceInr: 34999,
      roadDistanceKm: '~720 किमी 4x4',
      trekDistanceKm: '~12 किमी',
      rating: 4.9,
      reviewCount: 186,
      maxAltitude: '4,770 m',
      bestSeason: 'May – Oct',
      groupSize: '4 – 12 guests',
      image: 'images/hero-uttarakhand.jpg',
      featured: false,
      highlights: [
        'Adi Kailash & Sacred Parvati Sarovar',
        'Miraculous Snow-Formed Om Parvat View',
        '12 km Foot Trek to Glacial Lakes',
        'Complete Inner Line Permit Processing',
      ],
      itinerary: [
        { day: 1, title: 'काठगोदाम से पिथौरागढ़ (गाड़ी से ~195 किमी)', summary: 'अल्मोड़ा होते हुए सोर घाटी पिथौरागढ़ आगमन।', stay: 'होटल (पिथौरागढ़)' },
        { day: 2, title: 'पिथौरागढ़ से धारचूला (गाड़ी से ~95 किमी)', summary: 'काली नदी के साथ-साथ भारत-नेपाल सीमांत धारचूला आगमन व इनर लाइन परमिट।', stay: 'होटल (धारचूला)' },
        { day: 3, title: 'धारचूला से गुंजी 4x4 ड्राइव (4x4 गाड़ी से ~80 किमी)', summary: 'छियालेख बुग्याल व गर्ब्यांग होते हुए व्यास घाटी गुंजी आगमन।', stay: 'होमस्टे (गुंजी)' },
        { day: 4, title: 'आदि कैलाश व पार्वती सरोवर (4x4 गाड़ी ~40 किमी + पैदल ट्रेक 6 किमी)', summary: 'जोलिंगकांग से 6 किमी पैदल चलकर पवित्र पार्वती सरोवर व आदि कैलाश दर्शन।', stay: 'होमस्टे (गुंजी)' },
        { day: 5, title: 'ओम पर्वत व नाभीढांग (4x4 गाड़ी ~35 किमी + पैदल ट्रेक 4 किमी)', summary: 'कुदरती बर्फ से बने चमत्कारिक ॐ पर्वत व काली मंदिर के साक्षात दर्शन।', stay: 'होमस्टे (गुंजी)' },
        { day: 6, title: 'गुंजी से धारचूला वापसी (4x4 गाड़ी से ~80 किमी)', summary: 'काली नदी की घाटियों से नीचे उतरकर धारचूला वापसी।', stay: 'होटल (धारचूला)' },
        { day: 7, title: 'धारचूला से पिथौरागढ़ (गाड़ी से ~95 किमी)', summary: 'पाताल भुवनेश्वर गुफा दर्शन (ऐच्छिक) व पिथौरागढ़ विश्राम।', stay: 'होटल (पिथौरागढ़)' },
        { day: 8, title: 'काठगोदाम रेलवे स्टेशन ड्रॉप (गाड़ी से ~195 किमी)', summary: 'कुमाऊँ पहाड़ों की पावन यादों के साथ विदाई।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'इनर लाइन परमिट (ILP) व दस्तावेजीकरण सहायता',
        'समर्पित 4x4 बोलेरो / SUV माउंटेन फ्लीट (~720 किमी)',
        'गुंजी व धारचूला होमस्टे/होटल स्टे भोजन सहित',
        'ट्रिप कैप्टन व आपातकालीन ऑक्सीजन सिलेंडर सपोर्ट',
      ],
      exclusions: [
        'मेडिकल फिटनेस प्रमाण पत्र का खर्च',
        'काठगोदाम तक ट्रेन / हवाई किराया',
        'व्यक्तिगत भारी गर्म कपड़े व दोपहर का भोजन',
      ],
    },
    {
      id: 'gangotri-gaumukh',
      title: 'Gangotri & Gaumukh Glacier',
      subtitle: '6-Day Glacier Trek: हरिद्वार — उत्तरकाशी — गंगोत्री — भोजवासा — गोमुख (~520 किमी गाड़ी | ~36 किमी पैदल ट्रेक)',
      region: 'Uttarkashi Garhwal',
      category: 'TREKS',
      durationDays: 6,
      durationNights: 5,
      startingPriceGbp: 185,
      startingPriceInr: 19999,
      roadDistanceKm: '~520 किमी',
      trekDistanceKm: '~36 किमी',
      rating: 4.8,
      reviewCount: 219,
      maxAltitude: '4,023 m',
      bestSeason: 'May – Oct',
      groupSize: '2 – 12 guests',
      image: 'images/rishikesh-river.jpg',
      featured: false,
      highlights: [
        '36 km Foot Trek to Ganga Glacier Origin',
        'Gaumukh Glacier Snout & Bhagirathi Peaks',
        'Gangotri Temple Aarti & Harsil Apple Valley',
        'Bhojbasa Alpine Wilderness Camp',
      ],
      itinerary: [
        { day: 1, title: 'हरिद्वार से उत्तरकाशी (गाड़ी से ~190 किमी)', summary: 'टिहरी झील के विहंगम दृश्यों के साथ उत्तरकाशी आगमन व काशी विश्वनाथ दर्शन।', stay: 'होटल (उत्तरकाशी)' },
        { day: 2, title: 'हर्षिल घाटी होते हुए गंगोत्री (गाड़ी से ~100 किमी)', summary: 'सेब के बागानों से घिरे हर्षिल होते हुए पवित्र गंगोत्री मंदिर दर्शन व आरती।', stay: 'होटल (गंगोत्री)' },
        { day: 3, title: 'गंगोत्री से भोजवासा ट्रेक (पैदल ट्रेक 14 किमी)', summary: 'गंगोत्री नेशनल पार्क में भागीरथी किनारे 14 किमी पैदल चलकर भोजवासा कैंप आगमन।', stay: 'कैंप/आश्रम (भोजवासा)' },
        { day: 4, title: 'भोजवासा से गोमुख ग्लेशियर व वापसी (पैदल ट्रेक 22 किमी)', summary: 'गंगा जी के पवित्र उद्गम गोमुख ग्लेशियर (4 किमी) दर्शन और गंगोत्री नीचे वापसी (18 किमी)।', stay: 'होटल (गंगोत्री)' },
        { day: 5, title: 'गंगोत्री से उत्तरकाशी वापसी (गाड़ी से ~100 किमी)', summary: 'गंगनानी गर्म जल कुंड में स्नान व उत्तरकाशी विश्राम।', stay: 'होटल (उत्तरकाशी)' },
        { day: 6, title: 'ऋषिकेश होते हुए हरिद्वार ड्रॉप (गाड़ी से ~190 किमी)', summary: 'हरिद्वार स्टेशन / देहरादून एयरपोर्ट सुरक्षित ड्रॉप।', stay: 'प्रस्थान' },
      ],
      inclusions: [
        'प्रमाणित ट्रेक गाइड व गंगोत्री नेशनल पार्क परमिट',
        'हरिद्वार से गंगोत्री राउंड-ट्रिप प्राइवेट वाहन (~520 किमी)',
        'होटल व भोजवासा कैंप स्टे भोजन सहित',
        'फर्स्ट-एड किट व हाई-एल्टीट्यूड सुरक्षा सहयोग',
      ],
      exclusions: [
        'ट्रेक पर खच्चर / पोर्टर शुल्क',
        'व्यक्तिगत ट्रेकिंग शूज व रेनकोट',
        'दोपहर का भोजन व व्यक्तिगत दान',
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
    settings: 'hu_settings_v1',
  };

  const DEFAULT_SETTINGS = {
    language: 'en',
    themeMode: 'system',
    defaultCab: 'SHARING',
    defaultTier: 'STANDARD',
    largeText: false,
    showDistance: true,
    autoWhatsApp: true,
    alerts: true,
  };

  const I18N = {
    en: {
      navExplore: 'Explore', navTrips: 'My Trips', navGuide: 'Guide', navContact: 'Contact',
      menuLanguage: 'Language', menuSettings: '⚙ All Settings', menuCurrency: '₹ / £ Currency',
      menuTheme: '◐ Theme Mode', menuShare: '↗ Share Website', menuCallDesk: '📞 Call Support', menuInstagram: '📷 Instagram',
      settingsTitle: 'Settings', settingsSubtitle: 'Language, display, cab defaults & preferences',
      sectionPreferences: 'Language & Appearance', sectionTripDefaults: 'Trip & Booking Defaults',
      sectionDisplay: 'Display & Alerts', sectionDataAndSupport: 'Data & Support',
      labelLanguage: 'App Language', labelCurrency: 'Currency', labelTheme: 'Theme Mode',
      themeSystem: 'System', themeLight: 'Light', themeDark: 'Dark',
      labelDefaultCab: 'Default Cab Option', labelDefaultTier: 'Default Stay Tier',
      cabSharingName: 'Sharing Cab', cabPrivateName: 'Private Cab',
      tierStandardName: 'Standard', tierDeluxeName: 'Deluxe', tierBoutiqueName: 'Boutique',
      labelLargeText: 'Large Text', descLargeText: 'Easier reading across all pages',
      labelShowDistance: 'Show km on Cards', descShowDistance: 'Display road & foot trek distance',
      labelAutoWhatsApp: 'Auto-open WhatsApp', descAutoWhatsApp: 'Open WhatsApp after saving enquiry',
      labelNotifications: 'Trip Alerts & Offers', descNotifications: 'Updates on yatra season & slots',
      actionShareApp: '↗ Share hello_uttarakhand£', actionResetPacking: '↻ Reset Packing Checklist',
      actionClearSaved: '🗑 Clear Saved Tours', actionResetSettings: '↺ Reset All Settings',
      labelAboutApp: 'About hello_uttarakhand£', descAboutApp: 'Version 1.0 · Devbhoomi Journeys, Rishikesh',
      btnDone: 'Done',
      heroEyebrow: 'Devbhoomi Journeys · Est. Uttarakhand',
      heroTitle: 'Handcrafted Himalayan escapes across Uttarakhand',
      heroSubtitle: 'Sacred Char Dham & Kedarnath yatras, emerald Kumaon lakes, Ganga rafting retreats, and high-altitude alpine treks led by local experts.',
      heroCta: 'Plan Custom Trip',
      searchPlaceholder: 'Search Badrinath, Kalpeshwar, Satopanth, Kedarnath...',
      featuredKicker: 'Signature Picks', featuredTitle: 'Most Loved Journeys',
      allToursTitle: 'All Uttarakhand Tours',
      startingSharing: 'Starting (Sharing Cab)', viewPlan: 'View Plan',
      msgLangChanged: 'Language updated to English',
      msgSettingsReset: 'All settings reset to default',
      msgSavedCleared: 'All saved tours cleared',
      catAll: 'All', catSpiritual: 'Spiritual', catLakes: 'Lakes & Hills', catAdv: 'Adventure', catTreks: 'Treks', catWild: 'Wildlife',
    },
    hi: {
      navExplore: 'खोजें', navTrips: 'मेरी यात्रा', navGuide: 'गाइड', navContact: 'संपर्क',
      menuLanguage: 'भाषा (Language)', menuSettings: '⚙ सभी सेटिंग्स', menuCurrency: '₹ / £ मुद्रा',
      menuTheme: '◐ थीम मोड', menuShare: '↗ वेबसाइट शेयर करें', menuCallDesk: '📞 कॉल सहायता', menuInstagram: '📷 इंस्टाग्राम',
      settingsTitle: 'सेटिंग्स', settingsSubtitle: 'भाषा, थीम, कैब डिफ़ॉल्ट और सुविधाएं',
      sectionPreferences: 'भाषा और थीम', sectionTripDefaults: 'यात्रा और बुकिंग डिफ़ॉल्ट',
      sectionDisplay: 'डिस्प्ले और अलर्ट', sectionDataAndSupport: 'डेटा और सहायता',
      labelLanguage: 'ऐप की भाषा', labelCurrency: 'मुद्रा चुनें', labelTheme: 'थीम मोड',
      themeSystem: 'सिस्टम', themeLight: 'लाइट', themeDark: 'डार्क',
      labelDefaultCab: 'डिफ़ॉल्ट कैब विकल्प', labelDefaultTier: 'डिफ़ॉल्ट होटल स्तर',
      cabSharingName: 'शेयरिंग कैब', cabPrivateName: 'प्राइवेट कैब',
      tierStandardName: 'स्टैंडर्ड', tierDeluxeName: 'डीलक्स', tierBoutiqueName: 'बुटीक',
      labelLargeText: 'बड़ा फ़ॉन्ट (Large Text)', descLargeText: 'आसानी से पढ़ने के लिए बड़े अक्षर',
      labelShowDistance: 'कार्ड पर किमी दूरी दिखाएं', descShowDistance: 'गाड़ी व पैदल ट्रेक की दूरी दिखाएं',
      labelAutoWhatsApp: 'ऑटो WhatsApp खोलें', descAutoWhatsApp: 'बुकिंग सेव होते ही WhatsApp खोलें',
      labelNotifications: 'यात्रा अलर्ट व ऑफ़र', descNotifications: 'यात्रा सीज़न व नए स्लॉट की जानकारी',
      actionShareApp: '↗ hello_uttarakhand£ शेयर करें', actionResetPacking: '↻ पैकिंग लिस्ट रीसेट करें',
      actionClearSaved: '🗑 सेव किए गए टूर हटाएं', actionResetSettings: '↺ सभी सेटिंग्स रीसेट करें',
      labelAboutApp: 'hello_uttarakhand£ के बारे में', descAboutApp: 'वर्ज़न 1.0 · देवभूमि जर्नीज़, ऋषिकेश',
      btnDone: 'हो गया',
      heroEyebrow: 'देवभूमि जर्नीज़ · उत्तराखंड',
      heroTitle: 'पावन शिखरों और शांत घाटियों की यात्रा',
      heroSubtitle: 'लोकल गाइड के साथ चारधाम, केदारनाथ, नैनीताल झील, राफ्टिंग और सतोपंथ जैसे शानदार ट्रेक।',
      heroCta: 'कस्टम टूर प्लान करें',
      searchPlaceholder: 'बद्रीनाथ, कल्पेश्वर, सतोपंथ, केदारनाथ खोजें...',
      featuredKicker: 'मुख्य पसंद', featuredTitle: 'सबसे पसंदीदा यात्राएं',
      allToursTitle: 'सभी उत्तराखंड टूर',
      startingSharing: 'शुरू (शेयरिंग कैब)', viewPlan: 'प्लान देखें',
      msgLangChanged: 'भाषा हिन्दी में बदल दी गई है',
      msgSettingsReset: 'सभी सेटिंग्स सामान्य हो गईं',
      msgSavedCleared: 'सभी सेव टूर हटा दिए गए',
      catAll: 'सभी', catSpiritual: 'धार्मिक', catLakes: 'झील व हिल', catAdv: 'एडवेंचर', catTreks: 'ट्रेक', catWild: 'वाइल्डलाइफ़',
    },
    bn: {
      navExplore: 'ঘুরুন', navTrips: 'আমার ভ্রমণ', navGuide: 'গাইড', navContact: 'যোগাযোগ',
      menuLanguage: 'ভাষা (Language)', menuSettings: '⚙ সব সেটিংস', menuCurrency: '₹ / £ মুদ্রা',
      menuTheme: '◐ থিম মোড', menuShare: '↗ ওয়েবসাইট শেয়ার করুন', menuCallDesk: '📞 কল সাপোর্ট', menuInstagram: '📷 ইনস্টাগ্রাম',
      settingsTitle: 'সেটিংস', settingsSubtitle: 'ভাষা, থিম, ক্যাব ডিফল্ট ও সুবিধা',
      sectionPreferences: 'ভাষা ও থিম', sectionTripDefaults: 'ভ্রমণ ও বুকিং ডিফল্ট',
      sectionDisplay: 'ডিসপ্লে ও অ্যালার্ট', sectionDataAndSupport: 'ডেটা ও সাপোর্ট',
      labelLanguage: 'অ্যাপের ভাষা', labelCurrency: 'মুদ্রা নির্বাচন করুন', labelTheme: 'থিম মোড',
      themeSystem: 'সিস্টেম', themeLight: 'লাইট', themeDark: 'ডার্ক',
      labelDefaultCab: 'ডিফল্ট ক্যাব অপশন', labelDefaultTier: 'ডিফল্ট হোটেল মান',
      cabSharingName: 'শেয়ারিং ক্যাব', cabPrivateName: 'প্রাইভেট ক্যাব',
      tierStandardName: 'স্ট্যান্ডার্ড', tierDeluxeName: 'ডিলাক্স', tierBoutiqueName: 'বুটিক',
      labelLargeText: 'বড় লেখা (Large Text)', descLargeText: 'সহজে পড়ার জন্য বড় ফন্ট',
      labelShowDistance: 'কার্ডে কিমি দূরত্ব দেখান', descShowDistance: 'গাড়ি ও পায়ে হাঁটার দূরত্ব দেখান',
      labelAutoWhatsApp: 'অটো WhatsApp খুলুন', descAutoWhatsApp: 'বুকিং সেভ হলেই WhatsApp খুলুন',
      labelNotifications: 'ট্রিপ অ্যালার্ট ও অফার', descNotifications: 'যাত্রার সময় ও নতুন স্লটের খবর',
      actionShareApp: '↗ hello_uttarakhand£ শেয়ার করুন', actionResetPacking: '↻ প্যাকিং তালিকা রিসেট করুন',
      actionClearSaved: '🗑 সেভ করা ট্যুর মুছুন', actionResetSettings: '↺ সব সেটিংস রিসেট করুন',
      labelAboutApp: 'hello_uttarakhand£ সম্পর্কে', descAboutApp: 'ভার্সন ১.০ · দেবভূমি জার্নিস, ঋষিকেশ',
      btnDone: 'সম্পন্ন',
      heroEyebrow: 'দেবভূমি জার্নিস · উত্তরাখণ্ড',
      heroTitle: 'পবিত্র শৃঙ্গ ও সবুজ উপত্যকায় ভ্রমণ',
      heroSubtitle: 'স্থানীয় গাইডের সাথে চারধাম, কেদারনাথ, নৈনিতাল লেক, র‍্যাফটিং ও শতপথ-এর মতো দুর্দান্ত ট্রেক।',
      heroCta: 'কাস্টম ট্যুর প্ল্যান করুন',
      searchPlaceholder: 'বদ্রীনাথ, কল্পেশ্বর, শতপথ, কেদারনাথ খুঁজুন...',
      featuredKicker: 'সেরা পছন্দ', featuredTitle: 'সবচেয়ে জনপ্রিয় ভ্রমণ',
      allToursTitle: 'সব উত্তরাখণ্ড ট্যুর',
      startingSharing: 'শুরু (শেয়ারিং ক্যাব)', viewPlan: 'প্ল্যান দেখুন',
      msgLangChanged: 'ভাষা বাংলায় পরিবর্তন করা হয়েছে',
      msgSettingsReset: 'সব সেটিংস রিসেট করা হয়েছে',
      msgSavedCleared: 'সব সেভ করা ট্যুর মুছে ফেলা হয়েছে',
      catAll: 'সব', catSpiritual: 'ধর্মীয়', catLakes: 'লেক ও পাহাড়', catAdv: 'অ্যাডভেঞ্চার', catTreks: 'ট্রেক', catWild: 'ওয়াইল্ডলাইফ',
    },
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

  const savedSettings = { ...DEFAULT_SETTINGS, ...readStorage(STORAGE_KEYS.settings, {}) };

  const state = {
    view: 'explore',
    tripsTab: 'bookings',
    currency: readStorage(STORAGE_KEYS.currency, 'INR'),
    theme: readStorage(STORAGE_KEYS.theme, 'light'),
    settings: savedSettings,
    category: 'ALL',
    search: '',
    savedIds: readStorage(STORAGE_KEYS.saved, []),
    bookings: readStorage(STORAGE_KEYS.bookings, []),
    packing: readStorage(STORAGE_KEYS.packing, DEFAULT_PACKING),
    activeTourId: null,
    estTravelers: 1,
    estTier: savedSettings.defaultTier || 'STANDARD',
    estCab: savedSettings.defaultCab || 'SHARING',
    bookingTourId: null,
  };

  function tr(key) {
    const dict = I18N[state.settings.language] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function catLabelLocalized(key) {
    const map = {
      ALL: 'catAll', SPIRITUAL: 'catSpiritual', LAKES_HILLS: 'catLakes',
      ADVENTURE: 'catAdv', TREKS: 'catTreks', WILDLIFE: 'catWild',
    };
    return tr(map[key] || 'catAll');
  }

  // Safe HTML escaping for dynamic text
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInr(amountInr) {
    const clean = Math.max(0, Math.round(Number(amountInr) || 0));
    return '₹' + new Intl.NumberFormat('en-IN').format(clean);
  }

  function formatPrice(amountGbp, currency = state.currency) {
    const clean = Math.max(0, Math.round(Number(amountGbp) || 0));
    if (currency === 'GBP') {
      return '£' + new Intl.NumberFormat('en-GB').format(clean);
    }
    return formatInr(clean * 108);
  }

  function formatTourPrice(tour, currency = state.currency) {
    if (currency === 'GBP') {
      return formatPrice(tour.startingPriceGbp, 'GBP');
    }
    const inr = tour.startingPriceInr != null ? tour.startingPriceInr : tour.startingPriceGbp * 108;
    return formatInr(inr);
  }

  function estimateTotalGbp(basePriceGbp, travelers, tierKey, cabKey = 'SHARING') {
    const tier = HOTEL_TIERS[tierKey] || HOTEL_TIERS.STANDARD;
    const cab = CAB_OPTIONS[cabKey] || CAB_OPTIONS.SHARING;
    const count = Math.max(1, Math.min(30, Number(travelers) || 1));
    const discount = count >= 6 ? 0.90 : count >= 4 ? 0.95 : 1.0;
    return Math.max(50, Math.min(50000, Math.floor(basePriceGbp * count * tier.multiplier * cab.multiplier * discount)));
  }

  function estimateTotalInr(tour, travelers, tierKey, cabKey = 'SHARING') {
    const tier = HOTEL_TIERS[tierKey] || HOTEL_TIERS.STANDARD;
    const cab = CAB_OPTIONS[cabKey] || CAB_OPTIONS.SHARING;
    const baseInr = tour.startingPriceInr != null ? tour.startingPriceInr : tour.startingPriceGbp * 108;
    const count = Math.max(1, Math.min(30, Number(travelers) || 1));
    const discount = count >= 6 ? 0.90 : count >= 4 ? 0.95 : 1.0;
    return Math.max(1000, Math.floor(baseInr * count * tier.multiplier * cab.multiplier * discount));
  }

  function formatTourEstimate(tour, travelers, tierKey, cabKey = 'SHARING', currency = state.currency) {
    if (currency === 'GBP') {
      return formatPrice(estimateTotalGbp(tour.startingPriceGbp, travelers, tierKey, cabKey), 'GBP');
    }
    return formatInr(estimateTotalInr(tour, travelers, tierKey, cabKey));
  }

  function formatBookingEstimate(booking, currency = state.currency) {
    const matchedTour = findTour(booking.tourId);
    if (matchedTour && matchedTour.startingPriceInr != null) {
      return formatTourEstimate(matchedTour, booking.travelers, booking.tier, booking.cabOption || 'SHARING', currency);
    }
    return formatPrice(booking.estimatedGbp, currency);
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
        `<button class="chip ${state.category === c.key ? 'active' : ''}" data-category="${c.key}" role="tab" aria-selected="${state.category === c.key}">${esc(catLabelLocalized(c.key))}</button>`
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
    const catLabel = catLabelLocalized(tour.category);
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
            ${tour.roadDistanceKm ? `<span class="fact-tag dist-tag">🚗 ${esc(tour.roadDistanceKm)}</span>` : ''}
            ${tour.trekDistanceKm ? `<span class="fact-tag dist-tag">🥾 ${esc(tour.trekDistanceKm)}</span>` : ''}
            <span class="fact-tag">${esc(tour.bestSeason)}</span>
            <span class="fact-tag">${esc(tour.maxAltitude)}</span>
          </div>
          <div class="tour-footer">
            <div>
              <span class="price-from">${esc(tr('startingSharing'))}</span>
              <span class="price-amount">${formatTourPrice(tour)}</span>
            </div>
            <span class="btn btn-soft btn-sm">${esc(tr('viewPlan'))}</span>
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
    state.estTravelers = 1;
    state.estTier = state.settings.defaultTier || 'STANDARD';
    state.estCab = state.settings.defaultCab || 'SHARING';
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
    const estLabel = formatTourEstimate(tour, state.estTravelers, state.estTier, state.estCab);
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
          ${tour.roadDistanceKm ? `<div class="detail-stat"><span>गाड़ी से सफर</span><strong>${esc(tour.roadDistanceKm)}</strong></div>` : ''}
          ${tour.trekDistanceKm ? `<div class="detail-stat"><span>पैदल ट्रेक</span><strong>${esc(tour.trekDistanceKm)}</strong></div>` : ''}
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
          <span class="cab-section-label">Cab Option</span>
          <div class="cab-grid">
            ${Object.entries(CAB_OPTIONS)
              .map(
                ([key, cab]) => `
                <button type="button" class="cab-btn ${state.estCab === key ? 'active' : ''}" data-cab="${key}">
                  <strong>${key === 'SHARING' ? '🚐 ' : '🚗 '}${esc(cab.name)}</strong>
                  <span class="cab-btn-price">${formatTourEstimate(tour, state.estTravelers, state.estTier, key)}</span>
                  <span class="cab-btn-sub">${key === 'SHARING' ? 'Lowest price' : 'Private taxi / SUV'}</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="estimate-banner">
            <div>
              <span class="estimate-label">Estimated Total (${state.estTravelers} ${state.estTravelers === 1 ? 'guest' : 'guests'} · ${esc((CAB_OPTIONS[state.estCab] || CAB_OPTIONS.SHARING).name)})</span>
              <span class="estimate-hint">${esc(HOTEL_TIERS[state.estTier].subtitle)} · ${esc((CAB_OPTIONS[state.estCab] || CAB_OPTIONS.SHARING).subtitle)}</span>
            </div>
            <strong class="estimate-value">${estLabel}</strong>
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
    body.querySelectorAll('[data-cab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.estCab = btn.getAttribute('data-cab');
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
      const cab = state.estCab;
      closeTourModal();
      openBookingModal(tour.id, tour.title, travelers, tier, cab);
    });
  }

  /* Booking Modal */
  function openBookingModal(tourId = CUSTOM_TOUR_ID, tourTitle = CUSTOM_TOUR_TITLE, travelers = 1, tier = 'STANDARD', cab = 'SHARING') {
    state.bookingTourId = tourId;
    document.getElementById('bookingTourId').value = tourId;
    document.getElementById('bookingTourTitle').value = tourTitle;
    document.getElementById('bookingModalTitle').textContent = tourId === CUSTOM_TOUR_ID ? 'Plan Custom Trip' : 'Request Booking';
    document.getElementById('bookingTourSubtitle').textContent = tourTitle;
    document.getElementById('bookingTravelers').value = String(travelers);
    document.getElementById('bookingTier').value = tier;
    document.getElementById('bookingCabOption').value = cab;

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
    const tier = document.getElementById('bookingTier').value || 'STANDARD';
    const cab = document.getElementById('bookingCabOption').value || 'SHARING';
    const estGbp = estimateTotalGbp(baseGbp, travelers, tier, cab);
    const estLabel = tour ? formatTourEstimate(tour, travelers, tier, cab) : formatPrice(estGbp);

    document.getElementById('bookingEstimateValue').textContent =
      tour ? estLabel : `From ${estLabel}`;
    document.getElementById('bookingDiscountHint').textContent = `${(CAB_OPTIONS[cab] || CAB_OPTIONS.SHARING).name} · ${getDiscountLabel(travelers)}`;
    return estGbp;
  }

  function collectBookingPayload() {
    const tourId = document.getElementById('bookingTourId').value || CUSTOM_TOUR_ID;
    const tourTitle = document.getElementById('bookingTourTitle').value || CUSTOM_TOUR_TITLE;
    const travelerName = document.getElementById('travelerName').value.trim();
    const phone = document.getElementById('travelerPhone').value.trim();
    const travelDate = document.getElementById('travelDate').value;
    const travelers = Math.max(1, Number(document.getElementById('bookingTravelers').value) || 1);
    const tier = document.getElementById('bookingTier').value || 'STANDARD';
    const cabOption = document.getElementById('bookingCabOption').value || 'SHARING';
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
      cabOption,
      estimatedGbp,
      notes,
      status: 'Sent',
      createdAt: new Date().toISOString(),
    };
  }

  function buildBookingMessage(p) {
    const tierName = (HOTEL_TIERS[p.tier] || HOTEL_TIERS.STANDARD).name;
    const cabName = (CAB_OPTIONS[p.cabOption] || CAB_OPTIONS.SHARING).name;
    return [
      `Hello hello_uttarakhand! I'd like to request a tour booking:`,
      `Tour: ${p.tourTitle}`,
      `Name: ${p.travelerName}`,
      `Phone: ${p.phone}`,
      `Start Date: ${p.travelDate}`,
      `Travelers: ${p.travelers}`,
      `Stay Category: ${tierName}`,
      `Cab Option: ${cabName}`,
      `Est. Budget: ${formatBookingEstimate(p)}`,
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
    } else if (state.settings.autoWhatsApp) {
      const waUrl = `https://wa.me/${PRIMARY_WHATSAPP}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('Enquiry saved! Opening WhatsApp...');
    } else {
      showToast('Enquiry saved in My Trips!');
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
              <span>Tier: <strong>${esc((HOTEL_TIERS[b.tier] || HOTEL_TIERS.STANDARD).name)}</strong></span>
              <span>Cab: <strong>${esc((CAB_OPTIONS[b.cabOption] || CAB_OPTIONS.SHARING).name)}</strong></span>
              <span>Est: <strong>${formatBookingEstimate(b)}</strong></span>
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

  function applyLanguageAndSettings() {
    const lang = state.settings.language || 'en';
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle('large-text', !!state.settings.largeText);
    document.documentElement.classList.toggle('hide-distance', state.settings.showDistance === false);

    // Apply theme mode from settings
    if (state.settings.themeMode === 'system') {
      state.theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } else {
      state.theme = state.settings.themeMode === 'dark' ? 'dark' : 'light';
    }
    applyTheme();

    // Update static data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = tr(key);
    });

    // Update navigation labels
    const navMap = { explore: 'navExplore', trips: 'navTrips', guide: 'navGuide', contact: 'navContact' };
    document.querySelectorAll('.nav-link[data-nav]').forEach((btn) => {
      const v = btn.getAttribute('data-nav');
      if (v === 'trips') {
        const badge = document.getElementById('desktopTripsBadge');
        btn.childNodes[0].nodeValue = tr(navMap[v]) + ' ';
        if (badge && badge.parentElement !== btn) btn.appendChild(badge);
      } else if (navMap[v]) {
        btn.textContent = tr(navMap[v]);
      }
    });
    document.querySelectorAll('.mobile-nav-btn[data-nav]').forEach((btn) => {
      const span = btn.querySelector('span:not(.mobile-badge)');
      const v = btn.getAttribute('data-nav');
      if (span && navMap[v]) span.textContent = tr(navMap[v]);
    });

    // Update key hero/explore strings
    const searchEl = document.getElementById('searchInput');
    if (searchEl) searchEl.placeholder = tr('searchPlaceholder');
    const heroEyebrow = document.querySelector('.hero-eyebrow');
    if (heroEyebrow) heroEyebrow.textContent = tr('heroEyebrow');
    const heroTitle = document.getElementById('explore-heading');
    if (heroTitle) heroTitle.textContent = tr('heroTitle');
    const heroSub = document.querySelector('.hero-subtitle');
    if (heroSub) heroSub.textContent = tr('heroSubtitle');
    const heroCta = document.getElementById('heroCustomTripBtn');
    if (heroCta) heroCta.textContent = tr('heroCta');
    const featHeader = document.querySelector('#featuredSection .section-title');
    if (featHeader) featHeader.textContent = tr('featuredTitle');
    const featKicker = document.querySelector('#featuredSection .section-kicker');
    if (featKicker) featKicker.textContent = tr('featuredKicker');

    // Sync dropdown language checkmarks
    document.querySelectorAll('[data-lang-check]').forEach((el) => {
      el.textContent = el.getAttribute('data-lang-check') === lang ? '✓' : '';
    });

    // Sync Settings modal active pills & toggles
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === lang);
    });
    document.querySelectorAll('[data-curr-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-curr-btn') === state.currency);
    });
    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-theme-btn') === state.settings.themeMode);
    });
    document.querySelectorAll('[data-def-cab]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-def-cab') === state.settings.defaultCab);
    });
    document.querySelectorAll('[data-def-tier]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-def-tier') === state.settings.defaultTier);
    });
    document.getElementById('settingLargeText').checked = !!state.settings.largeText;
    document.getElementById('settingShowDistance').checked = state.settings.showDistance !== false;
    document.getElementById('settingAutoWa').checked = state.settings.autoWhatsApp !== false;
    document.getElementById('settingAlerts').checked = state.settings.alerts !== false;

    renderCategoryChips();
    renderCatalog();
    if (state.view === 'trips') renderTrips();
  }

  function saveSettings(patch) {
    state.settings = { ...state.settings, ...patch };
    writeStorage(STORAGE_KEYS.settings, state.settings);
    applyLanguageAndSettings();
  }

  function closeMoreDropdown() {
    const dd = document.getElementById('moreDropdown');
    const btn = document.getElementById('moreMenuBtn');
    if (dd) dd.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function openSettingsModal() {
    closeMoreDropdown();
    applyLanguageAndSettings();
    document.getElementById('settingsModalBackdrop').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeSettingsModal() {
    document.getElementById('settingsModalBackdrop').hidden = true;
    document.body.style.overflow = '';
  }

  function shareWebsite() {
    const text = 'Plan your Uttarakhand yatra with hello_uttarakhand£! Call +91 89589 52535 or @hello_uttarakhand_';
    if (navigator.share) {
      navigator.share({ title: 'hello_uttarakhand£', text, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(`${text} ${window.location.href}`).then(() => showToast('Link copied!'));
    } else {
      showToast(text);
    }
  }

  function init() {
    applyTheme();
    updateBadges();
    setCurrency(state.currency);
    applyLanguageAndSettings();
    renderGuide();

    // Navigation bindings
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.getAttribute('data-nav')));
    });

    // Three-dot overflow menu
    const moreBtn = document.getElementById('moreMenuBtn');
    const moreDropdown = document.getElementById('moreDropdown');
    moreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = moreDropdown.hidden;
      moreDropdown.hidden = !willOpen;
      moreBtn.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', (e) => {
      if (!moreDropdown.hidden && !moreDropdown.contains(e.target) && e.target !== moreBtn) {
        closeMoreDropdown();
      }
    });
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-set-lang');
        closeMoreDropdown();
        saveSettings({ language: lang });
        showToast(tr('msgLangChanged'));
      });
    });
    document.getElementById('menuOpenSettings').addEventListener('click', openSettingsModal);
    document.getElementById('menuToggleCurrency').addEventListener('click', () => {
      closeMoreDropdown();
      setCurrency(state.currency === 'INR' ? 'GBP' : 'INR');
      applyLanguageAndSettings();
    });
    document.getElementById('menuCycleTheme').addEventListener('click', () => {
      closeMoreDropdown();
      const order = ['system', 'light', 'dark'];
      const next = order[(order.indexOf(state.settings.themeMode) + 1) % order.length];
      saveSettings({ themeMode: next });
    });
    document.getElementById('menuShareBtn').addEventListener('click', () => {
      closeMoreDropdown();
      shareWebsite();
    });

    // Settings modal controls
    document.getElementById('closeSettingsModal').addEventListener('click', closeSettingsModal);
    document.getElementById('settingsDoneBtn').addEventListener('click', closeSettingsModal);
    document.getElementById('settingsModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'settingsModalBackdrop') closeSettingsModal();
    });
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        saveSettings({ language: btn.getAttribute('data-lang-btn') });
        showToast(tr('msgLangChanged'));
      });
    });
    document.querySelectorAll('[data-curr-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setCurrency(btn.getAttribute('data-curr-btn'));
        applyLanguageAndSettings();
      });
    });
    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.addEventListener('click', () => saveSettings({ themeMode: btn.getAttribute('data-theme-btn') }));
    });
    document.querySelectorAll('[data-def-cab]').forEach((btn) => {
      btn.addEventListener('click', () => saveSettings({ defaultCab: btn.getAttribute('data-def-cab') }));
    });
    document.querySelectorAll('[data-def-tier]').forEach((btn) => {
      btn.addEventListener('click', () => saveSettings({ defaultTier: btn.getAttribute('data-def-tier') }));
    });
    document.getElementById('settingLargeText').addEventListener('change', (e) => saveSettings({ largeText: e.target.checked }));
    document.getElementById('settingShowDistance').addEventListener('change', (e) => saveSettings({ showDistance: e.target.checked }));
    document.getElementById('settingAutoWa').addEventListener('change', (e) => saveSettings({ autoWhatsApp: e.target.checked }));
    document.getElementById('settingAlerts').addEventListener('change', (e) => saveSettings({ alerts: e.target.checked }));
    document.getElementById('settingsShareBtn').addEventListener('click', shareWebsite);
    document.getElementById('settingsResetPackingBtn').addEventListener('click', () => {
      state.packing = DEFAULT_PACKING.map((p) => ({ ...p }));
      writeStorage(STORAGE_KEYS.packing, state.packing);
      renderGuide();
      showToast('Packing checklist reset');
    });
    document.getElementById('settingsClearSavedBtn').addEventListener('click', () => {
      state.savedIds = [];
      writeStorage(STORAGE_KEYS.saved, state.savedIds);
      updateBadges();
      renderCatalog();
      if (state.view === 'trips') renderTrips();
      showToast(tr('msgSavedCleared'));
    });
    document.getElementById('settingsResetAllBtn').addEventListener('click', () => {
      state.settings = { ...DEFAULT_SETTINGS };
      writeStorage(STORAGE_KEYS.settings, state.settings);
      applyLanguageAndSettings();
      showToast(tr('msgSettingsReset'));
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
    document.getElementById('bookingCabOption').addEventListener('change', updateBookingEstimate);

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
        closeMoreDropdown();
        if (!document.getElementById('settingsModalBackdrop').hidden) closeSettingsModal();
        else if (!document.getElementById('bookingModalBackdrop').hidden) closeBookingModal();
        else if (!document.getElementById('tourModalBackdrop').hidden) closeTourModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
