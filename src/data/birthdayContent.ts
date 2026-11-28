export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  hiddenHoverNote?: string;
  rotation?: number;
  aspect?: 'portrait' | 'landscape' | 'square' | 'tall';
}

export interface ReasonCardItem {
  id: number;
  title: string;
  frontHint: string;
  message: string;
  badge: string;
}

export interface GalleryCollection {
  id: string;
  number: string;
  title: string;
  caption: string;
  photos: PhotoItem[];
}

export interface WishYouKnewCard {
  id: string;
  label: string;
  title: string;
  body: string;
}

export interface OpenWhenEnvelope {
  id: number;
  prompt: string;
  sealText: string;
  salutation: string;
  message: string;
  closing: string;
}

export interface StarWish {
  id: number;
  wish: string;
  x: number;
  y: number;
  size: 'sm' | 'md' | 'lg';
  delay: number;
}

export interface SecretMessageItem {
  id: number;
  kind: 'heart' | 'star' | 'envelope' | 'moon' | 'cake' | 'flower' | 'photo';
  label: string;
  message: string;
}

/**
 * ============================================================================
 * CENTRAL CONTENT CONFIGURATION — FOR LUV ❤️
 * ============================================================================
 * Edit any text, caption, letter, reason, wish, or photo/audio path below.
 * ============================================================================
 */
export const birthdayContent = {
  recipient: {
    fullName: 'Deepabali',
    shortName: 'Deepa',
    nickname: 'Luv',
    turningAge: 19,
    birthdayLabel: '29 November',
    targetDateIso: '2026-11-29T00:00:00+05:30',
    timezone: 'Asia/Kolkata',
  },

  audio: {
    backgroundMusicSrc: '/audio/background-music.mp3',
    backgroundMusicTitle: 'Our Little Melody',
    voiceMessageSrc: '/audio/birthday-voice.mp4',
    voiceMessageHeading: "There's something I wanted to tell you myself.",
    voiceMessageSubtext:
      'Put your headphones on if you can, press play, and listen closely.',
  },

  lockScreen: {
    eyebrow: 'A little secret waiting for you',
    heading: 'Someone has a very special birthday coming up...',
    subtext: 'Your present is waiting. Unwrapping in just 9 seconds, sweetheart.',
    unlockedHeading: 'It is officially your day, sweetheart.',
    unlockedButton: 'UNWRAP YOUR GIFT ❤️',
    timezoneNote: 'Unwrapping in a few seconds... (or tap gift to open now)',
  },

  giftReveal: {
    badge: 'FINALLY!',
    heading: 'Happy 19th Birthday, Luv! ❤️',
    subtitle: '29 November. My favourite date on the calendar.',
    photo: {
      src: '/images/hero/reveal-portrait.jpeg',
      alt: 'Birthday portrait of Deepa',
      caption: 'The birthday girl herself ✨',
    },
    ctaLabel: 'ENTER YOUR LITTLE UNIVERSE →',
  },

  hero: {
    eyebrow: 'Chapter Nineteen · 29 November 2026',
    heading: '19 years of being YOU.',
    subheading: 'And somehow, I got lucky enough to find you.',
    featuredPhoto: {
      src: '/images/hero/hero-featured.jpeg',
      alt: 'Featured photograph of Deepa',
      caption: 'My favourite person in the whole wide world.',
      hiddenHoverNote: 'Accha suno, aaj bhi bohot pretty lag rahi ho. Bas bata raha tha.',
    },
    stickyNotes: [
      'Luv, ek baat bolu? Tum bohot pyaari ho.',
      'officially 19, meri choti si pagal ladki!',
      'Tum meri favourite notification ho.',
    ],
    scrollPrompt: "There's a little something I've made for you. Keep scrolling, Luv.",
  },

  /**
   * 20 playful & romantic notes scattered organically across the website.
   */
  scatteredNotes: [
    'Luv, ek baat bolu? Tum bohot pyaari ho.',
    'Pata hai, tumhari smile dekh ke mera mood kitna jaldi thik ho jata hai?',
    'Arey meri Neko Nano, itni cute hona zaroori tha kya?',
    'Kuchu Puchu, tumhe pata bhi hai tum kitni special ho?',
    'Babe, bas aise hi haste rehna. Accha lagta hai.',
    'Kabhi kabhi sochta hu, itni random si ladki meri life mein kaise aa gayi.',
    'Deepa, tum na... alag hi piece ho.',
    'Jaan, apna khayal rakha karo. Please.',
    'Tumhara face dekhne ke liye toh koi bhi bahana chalega.',
    'Luv, tumse baat karna meri daily routine ka favourite part hai.',
    'Accha suno, aaj bhi bohot pretty lag rahi ho. Bas bata raha tha.',
    'Tumhare nakhre bhi cute lagte hain. Haan, kabhi kabhi.',
    'Meri choti si pagal ladki.',
    'Babe, tumhe tang karna mera birthright hai.',
    'Tum hasti ho toh genuinely accha lagta hai.',
    'Acha ji, itni sundar kaun hota hai?',
    'Neko Nano spotted. Ab mera attention gaya.',
    'Tum meri favourite notification ho.',
    'Luv, smile karo zara. Haan, ab sahi hai.',
    'I wish abhi tumhare paas hota.',
  ],

  /**
   * 14 secret hidden messages unlocked by clicking tiny interactive elements.
   */
  secretMessages: [
    {
      id: 1,
      kind: 'heart',
      label: 'Tiny heart secret',
      message: 'Pssst... Luv, I love you.',
    },
    {
      id: 2,
      kind: 'flower',
      label: 'Hero daisy secret',
      message: 'Tum meri favourite ho. Bas.',
    },
    {
      id: 3,
      kind: 'star',
      label: 'Sparkle star secret',
      message: 'I was thinking about you when I made this.',
    },
    {
      id: 4,
      kind: 'photo',
      label: 'Hidden Polaroid note',
      message: 'Neko Nano, idhar bhi cute banne ki zaroorat nahi hai.',
    },
    {
      id: 5,
      kind: 'heart',
      label: 'Reasons heart secret',
      message: 'One extra kiss for you.',
    },
    {
      id: 6,
      kind: 'envelope',
      label: 'Mini envelope secret',
      message: "I hope you're smiling right now.",
    },
    {
      id: 7,
      kind: 'photo',
      label: 'Gallery Polaroid secret',
      message: 'Kuchu Puchu, come here. Virtual hug.',
    },
    {
      id: 8,
      kind: 'star',
      label: 'Midnight star secret',
      message: 'Babe, I miss you.',
    },
    {
      id: 9,
      kind: 'envelope',
      label: 'Wax seal mini note',
      message: "Deepa, you're precious.",
    },
    {
      id: 10,
      kind: 'heart',
      label: 'Final secret heart',
      message: 'Okay, one last thing... I LOVE YOU.',
    },
    {
      id: 11,
      kind: 'moon',
      label: 'Glowing moon secret',
      message: "You found a secret! Here's a kiss.",
    },
    {
      id: 12,
      kind: 'star',
      label: 'Letter margin star',
      message: 'I have approximately 1000 more things to tell you.',
    },
    {
      id: 13,
      kind: 'cake',
      label: 'Birthday cake secret',
      message: 'Tumhe tang karna kabhi band nahi karunga.',
    },
    {
      id: 14,
      kind: 'flower',
      label: 'Wine rose secret',
      message: 'My favourite girl deserves the entire universe.',
    },
  ] as SecretMessageItem[],

  theGirlHerself: {
    eyebrow: 'Exhibit A: Perfection (almost unfair, honestly)',
    title: 'First of all... LOOK AT YOU.',
    subtitle: 'Have you ever seen someone and just thought... wow?',
    photos: [
      {
        id: 'girl-1',
        src: '/images/hero/1.jpeg',
        alt: 'Deepa portrait 1',
        caption: 'My Bodo Baddie in Trads.',
        hiddenHoverNote: 'Acha ji, itni sundar kaun hota hai?',
        rotation: -3,
        aspect: 'portrait',
      },
      {
        id: 'girl-2',
        src: '/images/hero/2.jpeg',
        alt: 'Deepa portrait 2',
        caption: 'Certified cutie.',
        hiddenHoverNote: 'Arey meri Neko Nano, itni cute hona zaroori tha kya?',
        rotation: 2.5,
        aspect: 'square',
      },
      {
        id: 'girl-3',
        src: '/images/hero/3.jpeg',
        alt: 'Deepa portrait 3',
        caption: 'How can someone look this pretty?',
        hiddenHoverNote: 'So beautiful in my trads too.',
        rotation: -2,
        aspect: 'tall',
      },
      {
        id: 'girl-4',
        src: '/images/hero/4.jpeg',
        alt: 'Deepa portrait 4',
        caption: 'Tum meri favourite notification ho.',
        hiddenHoverNote: 'Neko Nano spotted. Ab mera attention gaya.',
        rotation: 3.5,
        aspect: 'landscape',
      },
      {
        id: 'girl-5',
        src: '/images/hero/5.jpeg',
        alt: 'Deepa portrait 5',
        caption: "Excuse me, ma'am. You're gorgeous.",
        hiddenHoverNote: 'Accha suno, aaj bhi bohot pretty lag rahi ho. Bas bata raha tha.',
        rotation: -2.5,
        aspect: 'portrait',
      },
      {
        id: 'girl-6',
        src: '/images/hero/6.jpeg',
        alt: 'Deepa portrait 6',
        caption: 'One girl. Too many photographs. Zero regrets.',
        hiddenHoverNote: 'Deepa, tum na... alag hi piece ho.',
        rotation: 2,
        aspect: 'square',
      },
      {
        id: 'girl-7',
        src: '/images/hero/7.jpeg',
        alt: 'Deepa portrait 7',
        caption: "Pretty doesn't even begin to describe you.",
        hiddenHoverNote: 'Devi jesa figure huhhhh.',
        rotation: -3.5,
        aspect: 'tall',
      },
      {
        id: 'girl-8',
        src: '/images/hero/8.jpeg',
        alt: 'Deepa portrait 8',
        caption: 'Effortlessly stealing my heart again.',
        hiddenHoverNote: 'Pata hai, tumhari smile dekh ke mera mood kitna jaldi thik ho jata hai?',
        rotation: 1.8,
        aspect: 'portrait',
      },
      {
        id: 'girl-9',
        src: '/images/hero/9.jpeg',
        alt: 'Deepa portrait 9',
        caption: 'Piche to muro meri jaan.',
        hiddenHoverNote: 'Everything suits you my luv',
        rotation: -1.5,
        aspect: 'landscape',
      },
    ] as PhotoItem[],
  },

  reasonsSection: {
    eyebrow: 'Tap any card to flip it over',
    title: '19 little reasons why I adore you.',
    subtitle:
      'One for every year you have made this world a softer, brighter place.',
    reasons: [
      {
        id: 1,
        title: 'Reason No. 01',
        frontHint: 'Just by existing',
        message: "Because you're you. And that's already enough.",
        badge: '♡',
      },
      {
        id: 2,
        title: 'Reason No. 02',
        frontHint: 'Instant sunshine',
        message: 'Because your cute and goofy smile can make a bad day feel better.',
        badge: '☀',
      },
      {
        id: 3,
        title: 'Reason No. 03',
        frontHint: 'Every tiny detail',
        message: 'Because I love the little things about you.',
        badge: '✿',
      },
      {
        id: 4,
        title: 'Reason No. 04',
        frontHint: 'The way you care',
        message: 'You cared for me ,even when you were crying.',
        badge: '✦',
      },
      {
        id: 5,
        title: 'Reason No. 05',
        frontHint: 'My favourite sound',
        message: 'Because I love listening to you talk.',
        badge: '♪',
      },
      {
        id: 6,
        title: 'Reason No. 06',
        frontHint: 'Safe space',
        message:
          "Because you don't have to pretend to be someone else around me. I will mak eyou feel safe around me again my luv",
        badge: '♡',
      },
      {
        id: 7,
        title: 'Reason No. 07',
        frontHint: 'Pure joy',
        message: 'Because I love your childish side.',
        badge: '★',
      },
      {
        id: 8,
        title: 'Reason No. 08',
        frontHint: 'Sparkling eyes',
        message: 'Because I love seeing you excited about something.',
        badge: '✧',
      },
      {
        id: 9,
        title: 'Reason No. 09',
        frontHint: 'Always curious about you',
        message:
          "Because you're someone I want to know more about every day.",
        badge: '❀',
      },
      {
        id: 10,
        title: 'Reason No. 10',
        frontHint: 'Miles mean nothing',
        message: 'Because even distance cannot make you less special.',
        badge: '✉',
      },
      {
        id: 11,
        title: 'Reason No. 11',
        frontHint: 'Always first',
        message: 'Because your happiness matters to me.',
        badge: '♡',
      },
      {
        id: 12,
        title: 'Reason No. 12',
        frontHint: 'Through every season',
        message:
          'Because I want to be there for your good days and difficult ones.',
        badge: '☾',
      },
      {
        id: 13,
        title: 'Reason No. 13',
        frontHint: 'BOOBS',
        message: 'Because i wanted to see ur reaction to this.hehe.',
        badge: '✦',
      },
      {
        id: 14,
        title: 'Reason No. 14',
        frontHint: 'My motivation',
        message: 'Because push me towards my goals even when you were lost.',
        badge: '✿',
      },
      {
        id: 15,
        title: 'Reason No. 15',
        frontHint: 'Your biggest fan',
        message:
          'Because I want to see you achieve everything you dream about.',
        badge: '★',
      },
      {
        id: 16,
        title: 'Reason No. 16',
        frontHint: 'Always in your corner',
        message: 'Because I want to be someone you can depend on.',
        badge: '♡',
      },
      {
        id: 17,
        title: 'Reason No. 17',
        frontHint: 'Never doubt it',
        message: 'Because you deserve to feel appreciated.',
        badge: '✧',
      },
      {
        id: 18,
        title: 'Reason No. 18',
        frontHint: 'Real over flawless',
        message: "Because I don't need you to be perfect.",
        badge: '❀',
      },
      {
        id: 19,
        title: 'Reason No. 19',
        frontHint: 'One of one',
        message: "Because there's only one Deepa, and I'm glad I met her.",
        badge: '♥',
      },
    ] as ReasonCardItem[],
    finalCard:
      "And if I had another 19 reasons to write, I'd still run out of ways to explain how much you mean to me . And well 19 years hena so 19 suit karta teko hehe.",
  },

  gallerySection: {
    eyebrow: '60 little frames of my favourite human',
    title: 'Our Little Gallery',
    subtitle:
      'Hover or tap any Polaroid for a hidden whisper, or click to view full screen.',
    collections: [
      {
        id: 'collection-1',
        number: '01',
        title: 'THE GIRL HERSELF',
        caption: 'Some people are simply beautiful.',
        photos: Array.from({ length: 10 }, (_, i) => {
          const num = String(i + 1).padStart(2, '0');
          const aspects: PhotoItem['aspect'][] = [
            'portrait',
            'landscape',
            'square',
            'tall',
            'portrait',
            'square',
            'landscape',
            'portrait',
            'tall',
            'square',
          ];
          const captions = [
            'Effortlessly unforgettable.',
            'Main character energy, always.',
            'A frame I stare at way too long.',
            'Golden hour had nothing on you.',
            'How are you even real?',
            'Soft eyes, softer heart.',
            'My favourite portrait.',
            'Simply breathtaking.',
            'Zero effort, hundred percent gorgeous.',
            'Still not over this one.',
          ];
          const hiddenNotes = [
            'Acha ji, itni sundar kaun hota hai?(background wala nanga banda kaun h lol',
            'Our unfiltred side luv.',
            'Neko Nano i Miss you ',
            'Deepa, tum na... alag hi piece ho.',
            'Luv, ek baat bolu? Tum bohot pyaari ho.',
            'Tumhara face dekhne ke liye toh koi bhi bahana chalega.',
            'Kuchu Puchu, tumhe pata bhi hai tum kitni special ho?',
            'Arey meri Neko Nano, itni cute hona zaroori tha kya?',
            'I miss your lap',
            'Meri choti si pagal ladki.',
          ];
          return {
            id: `c1-${num}`,
            src: `/images/gallery/collection-1/${i + 1}.jpeg`,
            alt: `The Girl Herself — photo ${i + 1}`,
            caption: captions[i],
            hiddenHoverNote: hiddenNotes[i],
            rotation: i % 2 === 0 ? -1.8 : 1.8,
            aspect: aspects[(i + 1) % aspects.length],
          };
        }),
      },
      {
        id: 'collection-2',
        number: '02',
        title: 'THAT SMILE',
        caption: 'My favourite kind of sunshine.',
        photos: Array.from({ length: 10 }, (_, i) => {
          const num = String(i + 1).padStart(2, '0');
          const aspects: PhotoItem['aspect'][] = [
            'square',
            'portrait',
            'tall',
            'landscape',
            'square',
            'portrait',
            'tall',
            'landscape',
            'portrait',
            'square',
          ];
          const captions = [
            'Instant serotonin.',
            'Grorgeoususususs af',
            'If happiness had a photograph.',
            'I tried for the photo okay.soryyyyyy🥺🥺',
            'Could brighten the dullest Monday.',
            'Pure warmth.',
            'HMM who is this Diva?',
            'Caught mid-laugh.',
            'Sunshine in human form.',
            'The reason I grin at my phone.',
          ];
          const hiddenNotes = [
            'Pata hai, tumhari smile dekh ke mera mood kitna jaldi thik ho jata hai?',
            'Babe, bas aise hi haste rehna. Accha lagta hai.',
            'Tum meri jaan ho meri jahhan hoo.',
            'Luv still sundar lagri is photo me bhi.',
            'I hope you are smiling right now.',
            'Tumhari hasi meri favourite cheez hai.',
            'Arey ye to meri neko nanoo hhhhhhh',
            'Tumhare nakhre bhi cute lagte hain. Haan, kabhi kabhi.',
            'Luv, tumse baat karna meri daily routine ka favourite part hai.',
            'I wish abhi tumhare paas hota.',
          ];
          return {
            id: `c2-${num}`,
            src: `/images/gallery/collection-2/${i + 1}.jpeg`,
            alt: `That Smile — photo ${i + 1}`,
            caption: captions[i],
            hiddenHoverNote: hiddenNotes[i],
            rotation: i % 2 === 0 ? 1.5 : -2,
            aspect: aspects[(i + 2) % aspects.length],
          };
        }),
      },
      {
        id: 'collection-3',
        number: '03',
        title: 'THE PRETTY LITTLE MOMENTS',
        caption: 'The little things that make you, you.',
        photos: Array.from({ length: 10 }, (_, i) => {
          const num = String(i + 1).padStart(2, '0');
          const aspects: PhotoItem['aspect'][] = [
            'tall',
            'square',
            'portrait',
            'landscape',
            'portrait',
            'tall',
            'square',
            'portrait',
            'landscape',
            'portrait',
          ];
          const captions = [
            'Quiet magic in ordinary seconds.',
            'The little details I notice.',
            'Candid and completely lovely.',
            'The day I hade to leave the city.',
            'Soft afternoon light wit h my jaan❤️',
            'Goddam that back.(chaat lu kya?)',
            'A moment worth framing twice.',
            'Sweetness in the everyday.',
            'First shared screen with you',
            'One of my secret favourites.',
          ];
          const hiddenNotes = [
            'Yeh wali photo dekh ke mera din ban gaya, seriously.',
            'Itni cute ho ki camera bhi sharma gaya hoga.',
            'Pata nahi kaise, but tum har frame mein perfect lagti ho.',
            'Is photo ko maine zaroorat se zyada baar dekha hai. Judge mat karna.',
            'Tumhari yeh aankhein... bas, mera focus gaya.',
            'Neko Nano mode: ON. Mera dil: OFF.',
            'Kuchu Puchu, tum jaisi koi nahi hai. Fact.',
            'Itni pyaari ho ki kabhi kabhi unfair lagta hai.',
            'Tumhe pata hai tum meri gallery ki sabse favourite ho?',
            'Jaan, yeh smile mat chhodna kabhi. Promise?',
          ];
          return {
            id: `c3-${num}`,
            src: `/images/gallery/collection-3/${i + 1}.${i === 3 ? 'png' : 'jpeg'}`,
            alt: `The Pretty Little Moments — photo ${i + 1}`,
            caption: captions[i],
            hiddenHoverNote: hiddenNotes[i],
            rotation: i % 2 === 0 ? -1.4 : 2.1,
            aspect: aspects[(i + 3) % aspects.length],
          };
        }),
      },
      {
        id: 'collection-4',
        number: '04',
        title: 'US TOGETHER',
        caption: 'My favourite troublemaker.',
        photos: Array.from({ length: 10 }, (_, i) => {
          const num = String(i + 1).padStart(2, '0');
          const aspects: PhotoItem['aspect'][] = [
            'landscape',
            'portrait',
            'square',
            'portrait',
            'tall',
            'landscape',
            'square',
            'portrait',
            'square',
            'tall',
          ];
          const captions = [
            'Zero seriousness detected.',
            'My favourite chaos.',
            'Goofy and somehow still cute.',
            'Huggiee',
            'Proof you never take life too seriously.',
            'Looking like a apsara. Again😒',
            'Unfiltered Deepa.',
            'The photo in my wallet',
            'Always keeping me on my toes.',
            'Wouldn’t trade this silliness for anything.',
          ];
          const hiddenNotes = [
            'Hum dono sath mein kitne cute lagte hain na? Bas nazar na lage.',
            'Tumhare sath har ek lamha cinematic lagta hai, meri jaan.',
            'Meri favourite photo of us. You are light weight ako',
            'I miss this comfort.',
            'I also miss your kisses.',
            'Dekho zara, kiski girlfriend itni pyaari aur stylish hai? Meri!',
            'Ye moment yaad hai? ',
            '1st year ki larki and 4th year ka Darinda',
            'Tumhare sath hasna meri life ka sabse easy aur best kaam hai.',
            'Mera favorite person, mera safe space, mera sab kuch.',
          ];
          return {
            id: `c4-${num}`,
            src: `/images/gallery/collection-4/${i + 1}.jpeg`,
            alt: `The Silly Side — photo ${i + 1}`,
            caption: captions[i],
            hiddenHoverNote: hiddenNotes[i],
            rotation: i % 2 === 0 ? 2.2 : -1.7,
            aspect: aspects[(i + 4) % aspects.length],
          };
        }),
      },
      {
        id: 'collection-5',
        number: '05',
        title: 'My Life',
        caption: "My grace.",
        photos: Array.from({ length: 10 }, (_, i) => {
          const num = String(i + 1).padStart(2, '0');
          const aspects: PhotoItem['aspect'][] = [
            'portrait',
            'tall',
            'landscape',
            'square',
            'portrait',
            'landscape',
            'tall',
            'square',
            'portrait',
            'landscape',
          ];
          const captions = [
            'A day I still think about.',
            'So cute yaarrr.',
            'Saved forever my jaan.',
            'One for the scrapbook.',
            'Wish we could rewind to this.',
            'I love YOU',
            'Nothing beats this chapter.',
            'Held onto this feeling.',
            'The kind of day that stays.',
            'To a hundred more like this.',
          ];
          const hiddenNotes = [
            'Is din ki hawa bhi kitni pyari thi, kyunki tum sath thi.',
            'Ye date yaad karke aaj bhi gaand faat jati hai.',
            'Sundar Mahila.',
            'Distance chahe kitna bhi ho, ye memories hamesha dil ke paas rehti hain.',
            'Hamari choti choti nok-jhok aur phir ye pyaari si photo.',
            'Meri dil ka tukra nei mera pura dil ho tum.',
            'Har ek memory tumhare sath ek treasure jaisi hai, Deepa.',
            'You are the flower to that Flower',
            'Kitni baatein ki thi humne is din... aur phir bhi dil nahi bhara tha.',
            'Words khatam ho rahe thak gaya likhte likhte yaar😭',
          ];
          return {
            id: `c5-${num}`,
            src: `/images/gallery/collection-5/${i + 1}.jpeg`,
            alt: `Memories — photo ${i + 1}`,
            caption: captions[i],
            hiddenHoverNote: hiddenNotes[i],
            rotation: i % 2 === 0 ? -2.2 : 1.4,
            aspect: aspects[(i + 5) % aspects.length],
          };
        }),
      },
      {
        id: 'collection-6',
        number: '06',
        title: 'JUST YOU, LUV',
        caption: "Because one lifetime of pictures wouldn't be enough.",
        photos: Array.from({ length: 10 }, (_, i) => {
          const num = String(i + 1).padStart(2, '0');
          const aspects: PhotoItem['aspect'][] = [
            'square',
            'tall',
            'portrait',
            'square',
            'landscape',
            'portrait',
            'square',
            'tall',
            'portrait',
            'landscape',
          ];
          const captions = [
            'Just you. Always you.',
            'My favourite chapter.',
            'Endlessly endearing.',
            'If I could bottle a person.',
            'My heart in a photograph.',
            'No filter could ever compete.',
            'Forever my Luv.',
            'Every angle is my favourite.',
            'The prettiest soul I know.',
            'Frame 60 of infinity.',
          ];
          const hiddenNotes = [
            'Meri Deepa... itni pure, itni genuine, itni khoobsurat.',
            'Tumhe dekh ke lagta hai ki bhagwan ne bohot fursat mein banaya hai.',
            'Har angle se bas ek hi baat nikalti hai: absolute perfection.',
            'Kha jaunga tumko me fr',
            'Meri Neko Nano, tum jitni innocent lagti ho utni ho nahi, par meri ho!',
            'Just you, being your effortless, adorable self.',
            'Main 100 lifetimes bhi jeelu, tab bhi tum meri pehli aur aakhri pasand rahogi.',
            'Duniya mein 8 billion log hain, par mera dil sirf tum pe atka hai.',
            'Ek choti si muskaan aur mera poora din ban gaya.',
            'Always you, forever you, only you, meri jaan.',
          ];
          return {
            id: `c6-${num}`,
            src: `/images/gallery/collection-6/${i + 1}.jpeg`,
            alt: `Just You, Luv — photo ${i + 1}`,
            caption: captions[i],
            hiddenHoverNote: hiddenNotes[i],
            rotation: i % 2 === 0 ? 1.7 : -1.9,
            aspect: aspects[(i + 6) % aspects.length],
          };
        }),
      },
    ] as GalleryCollection[],
  },

  wishYouKnew: {
    eyebrow: 'Quiet truths from my heart',
    title: 'Things I Wish You Knew',
    subtitle:
      'Read slowly, sweetheart. Every single word here is something I mean.',
    cards: [
      {
        id: 'know-1',
        label: '01 / 05',
        title: "YOU DON'T ALWAYS HAVE TO BE OKAY",
        body: "You don't have to pretend everything is fine with me. Some days will be beautiful, some days will be messy, and some days you might not even understand what you're feeling. That's okay.",
      },
      {
        id: 'know-2',
        label: '02 / 05',
        title: 'YOU DESERVE GOOD THINGS',
        body: 'I hope you never settle for less than what makes you genuinely happy. Keep chasing your dreams, discovering new things and becoming the person you want to be.',
      },
      {
        id: 'know-3',
        label: '03 / 05',
        title: "YOU DON'T NEED TO BE PERFECT",
        body: "I didn't fall for some imaginary perfect version of you. You're human. You have your moods, habits, silly moments and flaws. I want us to understand each other, not become perfect people.",
      },
      {
        id: 'know-4',
        label: '04 / 05',
        title: 'DISTANCE',
        body: "I wish I could be there today. Annoy you in person, steal a few hugs and see your birthday smile myself. Until then, here's a little piece of me on your screen.",
      },
      {
        id: 'know-5',
        label: '05 / 05',
        title: "LET'S GROW TOGETHER",
        body: "I don't want to change who you are. I want us to grow, learn, make mistakes, understand each other and become better together.(hindi likne ka mn ni tha so english me likha sab)",
      },
    ] as WishYouKnewCard[],
  },

  openWhenSection: {
    eyebrow: 'Sealed with love — open whenever you need me',
    title: 'Open When...',
    subtitle:
      'Ten little vintage envelopes for ten different days. Break the wax seal whenever the moment arrives.',
    envelopes: [
      {
        id: 1,
        prompt: "Open when you're sad.",
        sealText: '♡',
        salutation: 'Hey sweetheart,',
        message:
          "Take one slow breath for me. Whatever feels heavy right now, you don't have to carry it by yourself. Cry if you need to, sit quietly if you want to, and text me the second you feel like talking — or even if you just want me to distract you with nonsense.",
        closing: 'Always right beside you, even from afar.',
      },
      {
        id: 2,
        prompt: 'Open when you miss me.',
        sealText: 'L',
        salutation: 'My Luv,',
        message:
          "If you're opening this, I promise there's a 99.9% chance I'm already thinking about you too. Close your eyes for five seconds, picture me annoying you until you laugh, and then send me a message so I can hear your voice.",
        closing: 'Counting down until next time.',
      },
      {
        id: 3,
        prompt: 'Open when you feel insecure.',
        sealText: '✿',
        salutation: 'Hey gorgeous,',
        message:
          "Pause whatever mean thought just crossed your mind. You are so much softer, kinder, smarter, and prettier than your overthinking ever lets you believe. If only you could see yourself for five minutes the way I see you.",
        closing: 'Still completely crazy about you.',
      },
      {
        id: 4,
        prompt: "Open when you're stressed.",
        sealText: '☾',
        salutation: 'Breathe, Deepa,',
        message:
          "Drop your shoulders. Unclench your jaw. Drink a glass of water. You don't have to solve the whole month tonight — just the next tiny step. And remember, even on your most overwhelmed days, I'm proud of how hard you try.",
        closing: 'One step at a time, Luv.',
      },
      {
        id: 5,
        prompt: "Open when you can't sleep.",
        sealText: '★',
        salutation: 'Midnight note for you,',
        message:
          "Put the phone down right after reading this, pull the blanket up, and let your mind rest. Whatever is swirling around in your head can wait until morning. Imagine it's quiet, warm, and safe — because you're deeply loved.",
        closing: 'Sweet dreams, sleepyhead.',
      },
      {
        id: 6,
        prompt: "Open when you're angry at me.",
        sealText: '!',
        salutation: 'Dear mad-at-me Luv,',
        message:
          "Okay, first: you're probably right (or at least mostly right). Second: I never want to win an argument against you — I only ever want us to understand each other. Give me a minute to listen properly, and let me make it up to you.",
        closing: 'Still yours, even when I’m an idiot.',
      },
      {
        id: 7,
        prompt: 'Open when you feel alone.',
        sealText: '♥',
        salutation: 'Sweetheart,',
        message:
          "Even when a room feels empty or the distance feels loud, you are never truly alone. Someone out here cares about your day, your little worries, your weird thoughts, and your heartbeat. Call me. Anytime.",
        closing: 'Always in your corner.',
      },
      {
        id: 8,
        prompt: 'Open when you need a laugh.',
        sealText: '☺',
        salutation: 'Hi cutie,',
        message:
          'Reminder that somewhere out there, I am still thinking about the funniest silly moment of ours and smiling like an absolute fool. Also, you look ridiculously cute when you try not to laugh and fail immediately.',
        closing: 'Now go smile at least once for me.',
      },
      {
        id: 9,
        prompt: 'Open when you need motivation.',
        sealText: '✦',
        salutation: 'To my favourite dreamer,',
        message:
          "Look how far you've already come. You've survived hard days, learned so much, and kept your heart kind through it all. Don't underestimate yourself for a second — I'm cheering for you louder than anyone.",
        closing: 'You’ve got this, 19.',
      },
      {
        id: 10,
        prompt: 'Open when you miss being a child.',
        sealText: '❀',
        salutation: 'Little Deepa,',
        message:
          "Growing up is weird, isn't it? Turning 19 feels big, but please never lose the part of you that gets excited over tiny surprises, laughs without holding back, and looks at the world with wonder. You're always allowed to be soft and playful with me.",
        closing: 'Forever protecting your inner kid.',
      },
    ] as OpenWhenEnvelope[],
  },

  wishesSection: {
    eyebrow: 'Tap each glowing star in the night sky (and try tapping the moon too)',
    title: '19 wishes for your 19th year.',
    subtitle: 'Every star holds a wish I whispered for you.',
    wishes: [
      { id: 1, wish: 'I wish you endless happiness.', x: 12, y: 22, size: 'lg', delay: 0.1 },
      { id: 2, wish: 'I wish you confidence in yourself.', x: 25, y: 14, size: 'md', delay: 0.5 },
      { id: 3, wish: 'I wish you courage to chase your dreams.', x: 40, y: 19, size: 'lg', delay: 0.9 },
      { id: 4, wish: 'I wish you genuine friendships.', x: 56, y: 12, size: 'sm', delay: 1.2 },
      { id: 5, wish: 'I wish you peaceful nights.', x: 72, y: 20, size: 'md', delay: 0.3 },
      { id: 6, wish: 'I wish you exciting mornings.', x: 86, y: 15, size: 'lg', delay: 1.5 },
      { id: 7, wish: 'I wish you success.', x: 18, y: 42, size: 'md', delay: 0.8 },
      { id: 8, wish: 'I wish you more reasons to laugh.', x: 33, y: 36, size: 'lg', delay: 0.2 },
      { id: 9, wish: 'I wish you beautiful surprises.', x: 48, y: 44, size: 'md', delay: 1.1 },
      { id: 10, wish: 'I wish you a life full of adventures.', x: 64, y: 35, size: 'lg', delay: 0.6 },
      { id: 11, wish: 'I wish you strength during difficult days.', x: 80, y: 40, size: 'sm', delay: 1.4 },
      { id: 12, wish: 'I wish you never stop being curious.', x: 10, y: 64, size: 'sm', delay: 0.4 },
      { id: 13, wish: 'I wish you countless memories.', x: 27, y: 60, size: 'lg', delay: 1.3 },
      { id: 14, wish: 'I wish you always feel appreciated.', x: 42, y: 68, size: 'md', delay: 0.7 },
      { id: 15, wish: 'I wish you love that makes you feel safe.', x: 58, y: 60, size: 'lg', delay: 0.15 },
      { id: 16, wish: 'I wish you opportunities to discover yourself.', x: 74, y: 65, size: 'md', delay: 1.0 },
      { id: 17, wish: 'I wish you the courage to try new things.', x: 88, y: 58, size: 'md', delay: 0.55 },
      { id: 18, wish: 'I wish you unforgettable experiences.', x: 34, y: 83, size: 'md', delay: 1.6 },
      { id: 19, wish: 'I wish you a year that makes you proud.', x: 65, y: 82, size: 'lg', delay: 0.35 },
    ] as StarWish[],
    closingLine:
      "I can't promise every day will be perfect. But I hope every year gives you more reasons to smile.",
  },

  cakeSection: {
    eyebrow: 'Before you read my letter... (psst: tap the cake too!)',
    title: 'Make a wish, birthday girl.',
    subtitle: '19 tiny flames waiting for you. Close your eyes and blow them out.',
    buttonLabel: 'Make a wish ✨',
    relightLabel: 'Light the candles again',
    wishGrantedMessage:
      "I hope at least one of your wishes comes true. And if it doesn't, we'll try again next year.",
  },

  birthdayLetter: {
    eyebrow: 'Read with your whole heart',
    title: 'Something I wanted to tell you...',
    dateStamp: '29 November 2026',
    paragraphs: [
      'Dear Luv,',
      "Sooo, my Kuchu Puchu is finally 19. Happy Birthday, jaan! ❤️ First of all, ek baat bataun? I genuinely wish I could be there with you right now. I wish I could see your face when the clock strikes twelve, wish you in person, annoy you a little, give you the tightest hug possible and just spend the day with you. But filhaal distance ke chakkar mein, mujhe ye sab tumhari screen ke through karna pad raha hai. So I thought, why not make something that you can keep coming back to whenever you feel like it? Something that's entirely yours. Something that reminds you how special you are to me.",
      "Deepa, I don't think I tell you enough how much you mean to me. Kabhi kabhi toh khud bhi sochta hu ki kitni ajeeb baat hai na? Itni badi duniya mein kitne saare log hain, kitni saari stories hain, aur somehow meri story mein tum aa gayi. And I'm genuinely glad that you did. Tumhare saath woh random conversations, silly baatein, choti choti nok-jhok, hasi-mazaak, ek dusre ko tang karna... all of it. Maybe individually these things seem pretty ordinary, but they're the kind of little things that make my days better. I don't need every conversation to be special or every day to be perfect. Sometimes bas tumse thodi der baat karna hi kaafi hota hai.",
      "And listen, Neko Nano, I hope you never feel like you have to be someone else around me. You don't have to be happy all the time, you don't have to have everything figured out, and you definitely don't have to pretend that everything is okay when it isn't. I want to know you in all your versions. The happy Deepa, the sleepy Deepa, the excited Deepa, the overthinking Deepa, the angry Deepa, the childish Deepa and even the Deepa who sometimes doesn't know what she wants. I want us to understand each other better with time. We might disagree, we might misunderstand each other sometimes, and we might have our own silly arguments, but I hope we never stop communicating and trying. I don't want us to compete against each other. I want us to grow together. I don't want to change you into someone else, and I don't expect you to change me into someone else either. Bas dono thoda thoda seekhte rahein, samajhte rahein aur ek dusre ke liye better bante rahein.",
      "And babe, please don't ever underestimate yourself. You have so much ahead of you. So many things to experience, places to see, people to meet, dreams to chase and memories to make. I hope you get into the things you've always wanted, achieve the things you've been working towards and discover things you didn't even know you wanted. I hope college gives you beautiful memories, I hope you meet people who genuinely appreciate you, and I hope you become someone YOU are proud of. Aur haan, apna khayal rakhna bhi seekho. Properly khana, enough rest lena, unnecessary overthinking thodi kam karna (I know, easier said than done 😭), and please don't be too hard on yourself. You deserve the same kindness you sometimes give everyone else.",
      "Also, one very important thing. I hope you never stop being the little Kuchu Puchu that you are. Keep laughing at stupid things, keep being curious, keep getting excited over little things, keep being silly and keep finding happiness in the smallest moments. Growing up doesn't mean you have to leave behind everything childish about yourself. You're allowed to be mature and still be a little pagal. In fact, I think I'll always have a soft spot for that side of you.",
      "I wish I could put into words every little thing I like about you, but honestly, I could probably keep writing and still miss something. And no, this isn't me saying you're perfect. You're human, just like me. We both have things to learn, habits to work on and ways in which we can understand each other better. But that's okay. I don't want some imaginary perfect relationship. I want something real, something where we can be ourselves, talk about things, laugh together, support each other and keep making memories.",
      "I hope this 19th year of your life treats you beautifully. I hope you cry less because of sadness and more because you're overwhelmed with happiness. I hope you laugh until your stomach hurts, take a thousand pictures, eat all your favourite food, receive unexpected surprises and have countless reasons to smile. And whenever life gets a little difficult, I hope you remember that one bad day doesn't define your entire life. You've got so much more waiting for you.",
      'And selfishly, I hope I get to be a part of many more birthdays. More photographs, more random calls, more good mornings, more good nights, more stupid arguments, more teasing, more hugs, more memories and more moments where I get to call you my Luv.',
      'So here’s to you, Deepa. My Luv, my Jaan, my Neko Nano, my Kuchu Puchu. I hope this little website makes you smile even half as much as you make me smile. I spent time putting this together because I wanted to give you something a little different this year. Every photograph, every little message and every section is here for one reason: to celebrate YOU.',
      'Happy 19th Birthday, sweetheart.',
      'I love you, meri pagal ladki. ❤️',
      'And one last thing...',
      'Ab itna sab padh liya hai toh ek smile toh banti hai na? Hehe. Come here, virtual hug first.(something pokes virtually too😭🤣) The actual one is still pending. 🫂❤️',
    ],
    signature: 'Forever your annoying boy.',
  },

  finalSurprise: {
    eyebrow: 'Almost the end of the page, never the end of us',
    teaser: 'Wait... there’s one last thing.',
    boxHint: 'Tap the gift box to open your final surprise',
    photo: {
      src: '/images/final/First%20kiss.jpeg',
      alt: 'My favourite photograph of Deepa',
      caption: 'My favourite person, today and always.',
    },
    quote:
      "Out of all the people I could've met in this enormous world, I'm glad I met you.",
    headline: 'Happy Birthday, Deepa.',
    subline: "Here's to 19. And hopefully, many more birthdays together.",
    hugButton: 'ONE LAST HUG? ❤️',
    hugMessage:
      'Sending you the biggest hug until I can give you one myself.',
  },
};
