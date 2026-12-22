export type WritingType = 'hindi' | 'english';
export type MoodGroup = 'warmth' | 'reflection' | 'growth';
export type PageView = 'home' | 'worlds' | 'sanctuary' | 'archive' | 'mailbox';

export interface Writing {
  id: string;
  type: WritingType;
  typeLabel: 'Hindi Shayari' | 'English Poetry';
  title: string;
  postmark: string;
  excerpt: string;
  primaryText: string;
  secondaryText: string;
  reflection: string;
}

export interface EmotionalWorld {
  id: string;
  chapter: string;
  moodGroup: MoodGroup;
  name: string;
  emotion: string;
  atmosphere: string;
  image?: string;
  plateVariant?: 'memory-lane' | 'healing-garden' | 'brave-hearts';
  description: string;
  writings: Writing[];
}

export interface SealedNote {
  id: string;
  content: string;
  moodLabel: string;
  createdAt: string;
}

export const HERO_PORTAL_IMAGE = '/src/assets/images/hero_portal_sky_1797833834344.jpg';
export const SEALED_ENVELOPE_IMAGE = '/src/assets/images/sealed_envelope_1797833834123.jpg';

export const WORLDS: EmotionalWorld[] = [
  {
    id: 'blush-garden',
    chapter: '01',
    moodGroup: 'warmth',
    name: 'Blush Garden',
    emotion: 'Love & Romance',
    atmosphere: 'Cherry blossoms · Candlelight · Unspoken glances',
    image: '/src/assets/images/world_blush_garden_1797833834745.jpg',
    description:
      'A world dedicated to love, affection, romantic feelings, innocent connections, and quiet devotion.',
    writings: [
      {
        id: 'bg-1',
        type: 'hindi',
        typeLabel: 'Hindi Shayari',
        title: 'Khamosh Mohabbat',
        postmark: 'LETTER NO. 04 · BLUSH GARDEN',
        excerpt: 'लफ़्ज़ों की ज़रूरत ही क्या है जब निगाहें सब कुछ कह जाती हैं...',
        primaryText:
          'लफ़्ज़ों की ज़रूरत ही क्या है,\nजब निगाहें सब कुछ कह जाती हैं,\nतुम्हारा नाम सुनते ही,\nमेरी धड़कनें मुस्कुरा जाती हैं।',
        secondaryText:
          'Lafzon ki zaroorat hi kya hai, jab nigaahein sab kuch keh jaati hain; tumhara naam sunte hi, meri dhadkanein muskura jaati hain.',
        reflection:
          'Written for the kind of affection that lives in small glances and unspoken warmth.',
      },
      {
        id: 'bg-2',
        type: 'english',
        typeLabel: 'English Poetry',
        title: 'The Quietest Bloom',
        postmark: 'LETTER NO. 09 · BLUSH GARDEN',
        excerpt: 'You arrived like spring after a winter I had stopped counting...',
        primaryText:
          'You arrived like spring after a winter I had stopped counting,\nnot with thunder, not with grand declarations,\nbut like morning light slipping through lace curtains—\ngentle enough to trust, warm enough to stay.',
        secondaryText: '',
        reflection:
          'Some love stories do not knock loudly; they simply make the room feel softer.',
      },
      {
        id: 'bg-3',
        type: 'hindi',
        typeLabel: 'Hindi Shayari',
        title: 'Chaand Aur Tum',
        postmark: 'LETTER NO. 12 · BLUSH GARDEN',
        excerpt: 'चाँद को भी आज रश्क होने लगा है तुम्हारी सादगी पर...',
        primaryText:
          'चाँद को भी आज रश्क होने लगा है तुम्हारी सादगी पर,\nहमने तो बस तुम्हें सोचा और रात महक उठी।',
        secondaryText:
          'Chaand ko bhi aaj rashq hone laga hai tumhari saadgi par; humne toh bas tumhein socha aur raat mehak uthi.',
        reflection: 'A short note folded inside a blush envelope.',
      },
    ],
  },
  {
    id: 'sunshine-corner',
    chapter: '02',
    moodGroup: 'warmth',
    name: 'Sunshine Corner',
    emotion: 'Friendship & Happiness',
    atmosphere: 'Golden meadows · Afternoon tea · Unhurried laughter',
    image: '/src/assets/images/world_sunshine_corner_1797833836567.jpg',
    description:
      'A cheerful space celebrating friendship, unhurried laughter, golden afternoons, and meaningful bonds.',
    writings: [
      {
        id: 'sc-1',
        type: 'english',
        typeLabel: 'English Poetry',
        title: 'Tea at Four O’Clock',
        postmark: 'LETTER NO. 02 · SUNSHINE CORNER',
        excerpt: 'Thank you for being the place where I never have to explain myself...',
        primaryText:
          'Thank you for being the place where I never have to edit my sentences,\nwhere silence is never heavy,\nand even ordinary Tuesdays turn into stories we will retell for years.',
        secondaryText: '',
        reflection:
          'Dedicated to the friends who feel like sunlight on a tired day.',
      },
      {
        id: 'sc-2',
        type: 'hindi',
        typeLabel: 'Hindi Shayari',
        title: 'Yaari Ki Dhoop',
        postmark: 'LETTER NO. 07 · SUNSHINE CORNER',
        excerpt: 'मुश्किलों की बारिश में भी हम मुस्कुरा लेते हैं, जब साथ...',
        primaryText:
          'मुश्किलों की बारिश में भी हम मुस्कुरा लेते हैं,\nजब साथ तुम्हारी दोस्ती की हल्की सी धूप होती है।',
        secondaryText:
          'Mushkilon ki baarish mein bhi hum muskura lete hain, jab saath tumhari dosti ki halki si dhoop hoti hai.',
        reflection: 'True friendship turns heavy rain into a gentle afternoon.',
      },
    ],
  },
  {
    id: 'broken-room',
    chapter: '03',
    moodGroup: 'reflection',
    name: 'Broken Room',
    emotion: 'Heartbreak & Pain',
    atmosphere: 'Rain on glass · Quiet desk · Half-written letters',
    image: '/src/assets/images/world_broken_room_1797833835747.jpg',
    description:
      'A quiet room for unspoken goodbyes, shattered expectations, emotional ache, and honest grief.',
    writings: [
      {
        id: 'br-1',
        type: 'hindi',
        typeLabel: 'Hindi Shayari',
        title: 'Adhoori Chitthi',
        postmark: 'LETTER NO. 18 · BROKEN ROOM',
        excerpt: 'कुछ रिश्ते टूटते नहीं, बस धीरे-धीरे ख़ामोश हो जाते हैं...',
        primaryText:
          'कुछ रिश्ते एक पल में नहीं टूटते,\nबस धीरे-धीरे बातों का सिलसिला कम होता है,\nऔर एक दिन हम अजनबी बनकर\nएक ही शहर में सांस लेते रहते हैं।',
        secondaryText:
          'Kuch rishte ek pal mein nahi toot-te, bas dheere-dheere baaton ka silsila kam hota hai; aur ek din hum ajnabi bankar ek hi shehar mein saans lete rehte hain.',
        reflection:
          'For the goodbyes that happened without a single closing word.',
      },
      {
        id: 'br-2',
        type: 'english',
        typeLabel: 'English Poetry',
        title: 'The Chair by the Window',
        postmark: 'LETTER NO. 21 · BROKEN ROOM',
        excerpt: 'I still set two cups down before I remember the house is quiet...',
        primaryText:
          'I still pause halfway through a thought\nto tell you what happened today,\nbefore remembering that the person I knew\nonly lives in the echo of old messages.',
        secondaryText: '',
        reflection: 'Grief is often just love with nowhere left to land.',
      },
    ],
  },
  {
    id: 'memory-lane',
    chapter: '04',
    moodGroup: 'reflection',
    name: 'Memory Lane',
    emotion: 'Nostalgia & Missing Someone',
    atmosphere: 'Pressed petals · Brass keys · Faded postcards',
    plateVariant: 'memory-lane',
    description:
      'Old photographs, pressed flowers, forgotten afternoons, and the ache of missing someone afar.',
    writings: [
      {
        id: 'ml-1',
        type: 'english',
        typeLabel: 'English Poetry',
        title: 'Pressed Between Pages',
        postmark: 'LETTER NO. 11 · MEMORY LANE',
        excerpt: 'Time moves forward, yet some afternoons stay tucked inside old books...',
        primaryText:
          'Time moves forward, yet some afternoons\nstay tucked like dried petals inside old books—\nuntouched by seasons, still smelling faintly\nof who we were before we grew careful.',
        secondaryText: '',
        reflection: 'Memories keep what the calendar takes away.',
      },
      {
        id: 'ml-2',
        type: 'hindi',
        typeLabel: 'Hindi Shayari',
        title: 'Purani Yaadein',
        postmark: 'LETTER NO. 15 · MEMORY LANE',
        excerpt: 'वक़्त ने सब बदल दिया, मगर कुछ यादें आज भी वही हैं...',
        primaryText:
          'वक़्त ने बहुत कुछ बदल दिया,\nमगर आज भी शाम ढलते ही\nतुम्हारी हँसी की गूँज\nदिल के किसी कोने में लौट आती है।',
        secondaryText:
          'Waqt ne bahut kuch badal diya, magar aaj bhi shaam dhalte hi tumhari hansi ki goonj dil ke kisi kone mein laut aati hai.',
        reflection: 'Evening light always remembers who we miss.',
      },
    ],
  },
  {
    id: 'midnight-thoughts',
    chapter: '05',
    moodGroup: 'reflection',
    name: 'Midnight Thoughts',
    emotion: 'Loneliness & Overthinking',
    atmosphere: 'Crescent moon · Velvet clouds · 2 AM quiet',
    image: '/src/assets/images/world_midnight_thoughts_1797833835904.jpg',
    description:
      'A serene night sky for quiet struggles, 2 AM overthinking, loneliness, and searching for calm.',
    writings: [
      {
        id: 'mt-1',
        type: 'hindi',
        typeLabel: 'Hindi Shayari',
        title: 'Raat Ke Do Baje',
        postmark: 'LETTER NO. 24 · MIDNIGHT THOUGHTS',
        excerpt: 'दिन भर की भीड़ में जो सवाल छुपे रहते हैं, रात को...',
        primaryText:
          'दिन भर की भीड़ में जो सवाल छुपे रहते हैं,\nरात की ख़ामोशी में वही सबसे ज़्यादा शोर करते हैं,\nऔर चाँद चुपचाप बैठकर\nहमारी अनकही कहानियाँ सुनता रहता है।',
        secondaryText:
          'Din bhar ki bheed mein jo sawaal chhupe rehte hain, raat ki khamoshi mein wahi sabse zyada shor karte hain.',
        reflection: 'You are never truly alone under the same night sky.',
      },
      {
        id: 'mt-2',
        type: 'english',
        typeLabel: 'English Poetry',
        title: 'Insomnia’s Notebook',
        postmark: 'LETTER NO. 29 · MIDNIGHT THOUGHTS',
        excerpt: 'At 2 AM, the mind replays every word we wish we had said differently...',
        primaryText:
          'At 2 AM, the ceiling becomes a cinema\nof every word we swallowed and every road we feared.\nBreathe softly—tomorrow does not ask you\nto solve your whole life before sunrise.',
        secondaryText: '',
        reflection: 'A gentle reminder for restless nights.',
      },
    ],
  },
  {
    id: 'healing-garden',
    chapter: '06',
    moodGroup: 'growth',
    name: 'Healing Garden',
    emotion: 'Self-Love & Growth',
    atmosphere: 'Morning mist · White lilies · Quiet renewal',
    plateVariant: 'healing-garden',
    description:
      'A peaceful botanical sanctuary for self-discovery, forgiveness, inner peace, and growing whole again.',
    writings: [
      {
        id: 'hg-1',
        type: 'english',
        typeLabel: 'English Poetry',
        title: 'Growing Gently',
        postmark: 'LETTER NO. 31 · HEALING GARDEN',
        excerpt: 'Healing is not erasing the scar; it is learning to bloom beside it...',
        primaryText:
          'Healing is not erasing the winter you survived;\nit is noticing the first green shoot\npushing quietly through cold soil,\nproof that your heart still knows how to begin again.',
        secondaryText: '',
        reflection: 'Take your time. Even gardens rest before they bloom.',
      },
      {
        id: 'hg-2',
        type: 'hindi',
        typeLabel: 'Hindi Shayari',
        title: 'Khud Se Mulaqat',
        postmark: 'LETTER NO. 33 · HEALING GARDEN',
        excerpt: 'सबको समझते-समझते, आज थोड़ा वक़्त खुद के नाम किया है...',
        primaryText:
          'सबको संभालते-संभालते थक गए थे हम,\nआज थोड़ा वक़्त खुद के नाम किया है,\nजो टूटा था भीतर, उसे प्यार से समेटा है।',
        secondaryText:
          'Sabko sambhalte-sambhalte thak gaye the hum, aaj thoda waqt khud ke naam kiya hai.',
        reflection: 'Returning to yourself is the sweetest homecoming.',
      },
    ],
  },
  {
    id: 'brave-hearts',
    chapter: '07',
    moodGroup: 'growth',
    name: 'Brave Hearts',
    emotion: 'Patriotism & Courage',
    atmosphere: 'Mountain sunrise · Steadfast spirit · Silent pride',
    plateVariant: 'brave-hearts',
    description:
      'A proud horizon honoring patriotism, quiet sacrifice, resilience, and the courage to stand tall.',
    writings: [
      {
        id: 'bh-1',
        type: 'hindi',
        typeLabel: 'Hindi Shayari',
        title: 'Mitti Ki Khushboo',
        postmark: 'LETTER NO. 40 · BRAVE HEARTS',
        excerpt: 'सरहद पर जो जागते हैं, उन्हीं की बदौलत हर घर में चैन की सुबह...',
        primaryText:
          'सरहद पर जो जागते हैं आँखों में वतन लिए,\nउन्हीं के हौसलों से हमारे आँगन में अमन की सुबह होती है,\nनमन है उन कदमों को जो तिरंगे की शान में अडिग रहते हैं।',
        secondaryText:
          'Sarhad par jo jaagte hain aankhon mein watan liye, unhi ke hauslon se hamare aangan mein aman ki subah hoti hai.',
        reflection: 'Honoring silent courage and devotion to the nation.',
      },
      {
        id: 'bh-2',
        type: 'english',
        typeLabel: 'English Poetry',
        title: 'Before the Dawn',
        postmark: 'LETTER NO. 42 · BRAVE HEARTS',
        excerpt: 'Courage is not the absence of fear, but the promise to keep standing...',
        primaryText:
          'Courage is not the absence of fear in the dark,\nbut the quiet promise to stand watch until dawn,\ncarrying a nation’s hope on steady shoulders.',
        secondaryText: '',
        reflection: 'For every heart that chooses duty and bravery.',
      },
    ],
  },
];

export const ALL_ENTRIES = WORLDS.flatMap((world) =>
  world.writings.map((writing) => ({ world, writing }))
);

export const MAILBOX_MOODS = [
  { id: 'any', label: 'Surprise Me' },
  { id: 'blush-garden', label: 'Love & Romance' },
  { id: 'memory-lane', label: 'Nostalgia' },
  { id: 'midnight-thoughts', label: '2 AM Thoughts' },
  { id: 'healing-garden', label: 'Healing' },
  { id: 'brave-hearts', label: 'Courage' },
] as const;
