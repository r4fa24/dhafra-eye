export type Language = "en" | "ar";

export interface LandmarkContent {
  name: string;
  shortLocation: string;
  location: string;
  storyTitle: string;
  story: string[];
  architectureTitle: string;
  architectureIntro: string;
  architecture: string[];
  cultureTitle: string;
  culture: string[];
  factsTitle: string;
  facts: string[];
  exploreTitle: string;
  exploreIntro: string;
  places: string[];
}

export interface UiCopy {
  nav: string[];
  userName: string;
  userNotice: string;
  languageLabel: string;
  eyebrow: string;
  heading: string;
  description: string;
  framePrompt: string;
  takePhoto: string;
  uploadImage: string;
  replaceImage: string;
  tryDemo: string;
  demoName: string;
  discover: string;
  privacy: string;
  cameraNotice: string;
  invalidImage: string;
  selectedPhoto: string;
  scanMessages: string[];
  scanLabel: string;
  skipScan: string;
  discovered: string;
  preparedGuide: string;
  fortAlt: string;
  uploadedAlt: string;
  audio: {
    eyebrow: string;
    title: string;
    description: string;
    listen: string;
    pause: string;
    resume: string;
    replay: string;
    stop: string;
    playing: string;
    paused: string;
    complete: string;
    ready: string;
    progress: string;
    unsupported: string;
    arabicUnavailable: string;
    playbackError: string;
    deviceVoices: string;
  };
  locationLabel: string;
  mapCaption: string;
  mapNote: string;
  another: string;
  uploadAnother: string;
  footer: string;
}

export const uiCopy: Record<Language, UiCopy> = {
  en: {
    nav: ["Home", "Events", "Explore", "Dhafra AI", "Dhafra Lens", "My Dhafra"],
    userName: "Rafa",
    userNotice: "Signed in as Rafa. Accounts are not connected in this standalone Lens demo.",
    languageLabel: "Language",
    eyebrow: "Dhafra Lens",
    heading: "Point. Discover. Listen.",
    description:
      "Photograph or upload a historic fort or heritage landmark in Al Dhafra, and hear its story in Arabic or English.",
    framePrompt: "Frame the whole landmark in good light.",
    takePhoto: "Take a photo",
    uploadImage: "Upload an image",
    replaceImage: "Replace image",
    tryDemo: "Try the Mezaira’a Fort demo",
    demoName: "Mezaira’a Fort demonstration photograph",
    discover: "Discover this landmark",
    privacy:
      "Demonstration guide: your photo opens the prepared Mezaira’a Fort story. Images stay on your device and are not stored.",
    cameraNotice:
      "Camera capture is visual only in this demo. Choose Upload an image to continue with a photograph from your device.",
    invalidImage: "Please choose a JPG, PNG or WEBP image.",
    selectedPhoto: "Selected photograph",
    scanMessages: [
      "Examining the landmark…",
      "Exploring its heritage…",
      "Preparing your historical guide…",
    ],
    scanLabel: "Preparing your Dhafra Lens guide",
    skipScan: "Skip animation",
    discovered: "Landmark discovered",
    preparedGuide: "Prepared heritage guide",
    fortAlt: "Mezaira’a Fort with its defensive walls and rounded watchtowers in Liwa Oasis",
    uploadedAlt: "Your selected photograph for the Mezaira’a Fort heritage guide",
    audio: {
      eyebrow: "Your personal heritage guide",
      title: "Listen to the story",
      description:
        "Let the story of Mezaira’a Fort unfold as a guided tour, from its origins to its place in Liwa today.",
      listen: "Listen to the story",
      pause: "Pause narration",
      resume: "Resume narration",
      replay: "Replay the story",
      stop: "Stop",
      playing: "Playing your audio guide",
      paused: "Narration paused",
      complete: "Your tour is complete",
      ready: "Ready when you are",
      progress: "Narration progress",
      unsupported:
        "Audio narration is not supported by this browser. You can still read the full story below.",
      arabicUnavailable:
        "No Arabic speech voice is available on this device. You can read the Arabic story below or try a device with an Arabic voice installed.",
      playbackError: "The audio guide could not start. Please try again or read the story below.",
      deviceVoices: "Uses the voices already available on your device.",
    },
    locationLabel: "Mezaira’a, Liwa Oasis, Al Dhafra, Abu Dhabi, UAE",
    mapCaption: "A place within the Liwa heritage landscape",
    mapNote: "Illustrative location guide",
    another: "Analyse another photograph",
    uploadAnother: "Upload another image",
    footer: "DHAFRA EYE · Stories of Al Dhafra, told where they belong.",
  },
  ar: {
    nav: ["الرئيسية", "الفعاليات", "استكشف", "الظفرة AI", "عدسة الظفرة", "ظفرتي"],
    userName: "Rafa",
    userNotice: "أنت مسجّل كـ Rafa. الحسابات غير متصلة في هذه التجربة المستقلة لعدسة الظفرة.",
    languageLabel: "اللغة",
    eyebrow: "عدسة الظفرة",
    heading: "وجّه. اكتشف. استمع.",
    description:
      "التقط صورة أو حمّل صورة لحصن تاريخي أو معلم تراثي في منطقة الظفرة، واستمع إلى قصته بالعربية أو الإنجليزية.",
    framePrompt: "التقط المعلم كاملاً في إضاءة جيدة.",
    takePhoto: "التقاط صورة",
    uploadImage: "تحميل صورة",
    replaceImage: "استبدال الصورة",
    tryDemo: "تجربة حصن مزيرعة",
    demoName: "صورة توضيحية لحصن مزيرعة",
    discover: "اكتشف هذا المعلم",
    privacy: "دليل تجريبي: تفتح صورتك قصة معدّة عن حصن مزيرعة. تبقى الصور على جهازك ولا تُحفظ.",
    cameraNotice:
      "زر التقاط الصورة للعرض فقط في هذه التجربة. اختر «تحميل صورة» للمتابعة بصورة من جهازك.",
    invalidImage: "يرجى اختيار صورة بصيغة JPG أو PNG أو WEBP.",
    selectedPhoto: "الصورة المختارة",
    scanMessages: ["نفحص المعلم…", "نستكشف تراثه…", "نجهّز دليلك التاريخي…"],
    scanLabel: "نجهّز دليلك من عدسة الظفرة",
    skipScan: "تخطّي المؤثر",
    discovered: "تم اكتشاف المعلم",
    preparedGuide: "دليل تراثي معدّ مسبقاً",
    fortAlt: "حصن مزيرعة بأسواره الدفاعية وأبراجه المستديرة في واحة ليوا",
    uploadedAlt: "صورتك المختارة لدليل حصن مزيرعة التراثي",
    audio: {
      eyebrow: "دليلك التراثي الشخصي",
      title: "استمع إلى القصة",
      description: "استمع إلى قصة حصن مزيرعة في جولة إرشادية، من بداياته إلى مكانته في ليوا اليوم.",
      listen: "استمع إلى القصة",
      pause: "إيقاف السرد مؤقتاً",
      resume: "متابعة السرد",
      replay: "إعادة الاستماع",
      stop: "إيقاف",
      playing: "الدليل الصوتي قيد التشغيل",
      paused: "السرد متوقف مؤقتاً",
      complete: "اكتملت جولتك",
      ready: "جاهز عندما تكون مستعداً",
      progress: "تقدم السرد الصوتي",
      unsupported:
        "السرد الصوتي غير مدعوم في هذا المتصفح. لا يزال بإمكانك قراءة القصة كاملة أدناه.",
      arabicUnavailable:
        "لا يتوفر صوت عربي على هذا الجهاز. يمكنك قراءة القصة العربية أدناه أو تجربة جهاز يحتوي على صوت عربي.",
      playbackError: "تعذر بدء الدليل الصوتي. حاول مرة أخرى أو اقرأ القصة أدناه.",
      deviceVoices: "يستخدم الأصوات المتوفرة أصلاً على جهازك.",
    },
    locationLabel: "مزيرعة، واحة ليوا، منطقة الظفرة، أبوظبي، الإمارات",
    mapCaption: "موقع ضمن المشهد التراثي في ليوا",
    mapNote: "دليل موقع توضيحي",
    another: "تحليل صورة أخرى",
    uploadAnother: "تحميل صورة أخرى",
    footer: "عين الظفرة · حكايات منطقة الظفرة تُروى حيث تنتمي.",
  },
};

export const landmarkContent: Record<Language, LandmarkContent> = {
  en: {
    name: "Mezaira’a Fort",
    shortLocation: "Mezaira’a, Liwa Oasis",
    location: "Mezaira’a, Liwa Oasis, Al Dhafra, Abu Dhabi, UAE",
    storyTitle: "The story behind the fort",
    story: [
      "Mezaira’a Fort has a history dating back to around 1800 CE. It was originally built by the Qubaisat, part of the Bani Yas, on the orders of Sheikh Tahnun bin Shakhbut Al Nahyan.",
      "The fort served as a seat of the Al Nahyan rulers in Liwa, reflecting the historical importance of Mezaira’a within the oasis.",
      "The original structure did not survive. The present fort was rebuilt in 1988, based on the design of Sultan Fort in Al Ain.",
    ],
    architectureTitle: "Architecture and design",
    architectureIntro:
      "Mezaira’a Fort reflects the traditional architecture of the region’s fortified buildings, shaped around protection, community and the oasis landscape.",
    architecture: [
      "A square fortified layout.",
      "Mud-brick and plaster construction.",
      "High defensive walls.",
      "Rounded corner watchtowers.",
      "A traditional courtyard layout.",
      "The use of palm trunks in the structure.",
    ],
    cultureTitle: "Cultural significance",
    culture: [
      "The fort is closely connected to the historical importance of Liwa Oasis and to Mezaira’a’s place within its settlement clusters.",
      "Its story reflects the relationship between the Bani Yas and the region, including the Al Nahyan rulers’ presence in Liwa.",
      "It also reveals the importance of forts in protecting settlements, resources and communities. Today, the fort helps preserve and share the heritage of the Al Dhafra region.",
    ],
    factsTitle: "Did you know?",
    facts: [
      "Mezaira’a was one of the important settlement clusters in central Liwa.",
      "Liwa’s historic forts were connected to the protection of settlements and palm groves.",
      "The present Mezaira’a Fort preserves the historical identity of an important location even though the original structure did not survive.",
    ],
    exploreTitle: "Explore the location",
    exploreIntro:
      "Set within the Liwa Oasis, Mezaira’a Fort belongs to a wider landscape of settlements, palm groves and heritage sites in Al Dhafra.",
    places: ["Mezaira’a, Liwa Oasis.", "Al Dhafra Region.", "Nearby Liwa heritage surroundings."],
  },
  ar: {
    name: "حصن مزيرعة",
    shortLocation: "مزيرعة، واحة ليوا",
    location: "مزيرعة، واحة ليوا، منطقة الظفرة، أبوظبي، الإمارات",
    storyTitle: "القصة وراء الحصن",
    story: [
      "يعود تاريخ حصن مزيرعة إلى نحو عام 1800م. وقد بناه القبيسات، وهم جزء من بني ياس، بأمر من الشيخ طحنون بن شخبوط آل نهيان.",
      "كان الحصن مقراً لحكام آل نهيان في ليوا، بما يعكس الأهمية التاريخية لمزيرعة داخل الواحة.",
      "لم تبقَ البنية الأصلية للحصن. وأعيد بناء الحصن الحالي عام 1988م، استناداً إلى تصميم حصن سلطان في مدينة العين.",
    ],
    architectureTitle: "العمارة والتصميم",
    architectureIntro:
      "يعكس حصن مزيرعة سمات العمارة التقليدية لمباني المنطقة المحصّنة، التي ارتبطت بالحماية والمجتمع ومشهد الواحة.",
    architecture: [
      "مخطط مربع محصّن.",
      "البناء باللبن والجص.",
      "أسوار دفاعية عالية.",
      "أبراج مراقبة مستديرة في الزوايا.",
      "فناء داخلي على النمط التقليدي.",
      "استخدام جذوع النخيل في البنية الإنشائية.",
    ],
    cultureTitle: "الأهمية الثقافية",
    culture: [
      "يرتبط الحصن ارتباطاً وثيقاً بالأهمية التاريخية لواحة ليوا وبمكانة مزيرعة ضمن تجمعاتها السكانية.",
      "تعكس قصته العلاقة بين بني ياس والمنطقة، بما في ذلك حضور حكام آل نهيان في ليوا.",
      "كما يوضح أهمية الحصون في حماية المستوطنات والموارد والمجتمعات. واليوم، يساعد الحصن على حفظ تراث منطقة الظفرة ومشاركته مع الزوار.",
    ],
    factsTitle: "هل تعلم؟",
    facts: [
      "كانت مزيرعة واحدة من التجمعات السكانية المهمة في وسط ليوا.",
      "ارتبطت حصون ليوا التاريخية بحماية المستوطنات وبساتين النخيل.",
      "يحافظ حصن مزيرعة الحالي على الهوية التاريخية لموقع مهم، رغم أن بنيته الأصلية لم تبقَ.",
    ],
    exploreTitle: "استكشف الموقع",
    exploreIntro:
      "يقع حصن مزيرعة ضمن واحة ليوا، في مشهد أوسع يضم المستوطنات وبساتين النخيل والمواقع التراثية في منطقة الظفرة.",
    places: ["مزيرعة، واحة ليوا.", "منطقة الظفرة.", "محيط ليوا التراثي القريب."],
  },
};

export function createNarration(content: LandmarkContent, language: Language): string {
  if (language === "ar") {
    return [
      `مرحباً بك في ${content.name}، في قلب واحة ليوا. بين بساتين النخيل في منطقة الظفرة، يحمل هذا المعلم قصة تمتد لأكثر من قرنين.`,
      ...content.story,
      `والآن، تأمل تفاصيل عمارة الحصن. ${content.architectureIntro} تتميز بنيته بما يلي: ${content.architecture.join(" ")}`,
      `وتتجاوز أهمية هذا المكان جدرانه وأبراجه. ${content.culture.join(" ")}`,
      `وإليك بعض المعلومات المميزة. ${content.facts.join(" ")}`,
      `${content.exploreIntro} نشكرك على الاستماع إلى قصة ${content.name} مع عين الظفرة.`,
    ].join(" ");
  }

  return [
    `Welcome to ${content.name}, in the heart of Liwa Oasis. Standing among the palm groves of Al Dhafra, this landmark carries a story that reaches back more than two centuries.`,
    ...content.story,
    `Now, take a closer look at the fort around you. ${content.architectureIntro} Its defining features are ${content.architecture.join(" ")}`,
    `The significance of this place reaches beyond its walls and towers. ${content.culture.join(" ")}`,
    `Before we finish, here are a few details worth remembering. ${content.facts.join(" ")}`,
    `${content.exploreIntro} Thank you for listening to the story of ${content.name} with DHAFRA EYE.`,
  ].join(" ");
}
