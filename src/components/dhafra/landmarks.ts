import mezairaaImage from "../../assets/mezairaa-fort-illustrative.jpg";

export type LandmarkSection = { title: string; titleAr: string; body: string; bodyAr: string };
export type Landmark = {
  id: string;
  destinationId: string;
  name: string;
  nameAr: string;
  location: string;
  locationAr: string;
  period: string;
  periodAr: string;
  status: string;
  statusAr: string;
  intro: string;
  introAr: string;
  sections: LandmarkSection[];
  facts: string[];
  factsAr: string[];
  image: string;
  imageIsIllustrative: boolean;
  /** What the recogniser should look for. Used only for matching, never shown as history. */
  visualCues: string;
};

/** Known landmarks for Dhafra Lens. Facts are limited to verified, carefully qualified statements. */
export const landmarks: Landmark[] = [
  {
    id: "mezairaa-fort",
    destinationId: "liwa",
    name: "Mezairaa Fort",
    nameAr: "حصن مزيرعة",
    location: "Mezairaa, Liwa Oasis, Al Dhafra",
    locationAr: "مزيرعة، واحة ليوا، الظفرة",
    period: "Origins around 1800 CE; present structure rebuilt in 1988",
    periodAr: "تعود أصوله إلى نحو عام 1800م؛ وأُعيد بناء المبنى الحالي عام 1988",
    status: "Reconstruction — the present fort is not the original structure",
    statusAr: "إعادة بناء — الحصن الحالي ليس المبنى الأصلي",
    intro:
      "Mezairaa Fort stands in the heart of the Liwa Oasis. A fort first rose here around 1800 and is associated with the Qubaisat section of the Bani Yas and with the Al Nahyan rulers in Liwa. The building you see today is a reconstruction completed in 1988 that marks the site of the earlier fort.",
    introAr:
      "يقف حصن مزيرعة في قلب واحة ليوا. شُيّد أول حصن في هذا الموقع نحو عام 1800، ويرتبط بفخذ القبيسات من قبيلة بني ياس وبحكّام آل نهيان في ليوا. أما المبنى الذي تراه اليوم فهو إعادة بناء اكتملت عام 1988، وتُخلّد موقع الحصن الأقدم.",
    sections: [
      {
        title: "Historical background",
        titleAr: "الخلفية التاريخية",
        body: "Mezairaa was one of the important settlements near the centre of Liwa and was generally lived in all year round. Its early fort is associated with the Qubaisat of the Bani Yas, and with the Al Nahyan rulers whose family roots lie in Liwa. Written records of the Liwa forts are scarce, so many details come from oral history.",
        bodyAr:
          "كانت مزيرعة من المستوطنات المهمة قرب وسط ليوا، وكانت مأهولة عادةً على مدار العام. ويرتبط حصنها الأول بالقبيسات من بني ياس، وبحكّام آل نهيان الذين تعود جذور أسرتهم إلى ليوا. والسجلات المكتوبة عن حصون ليوا قليلة، لذا يأتي كثير من التفاصيل من الرواية الشفهية.",
      },
      {
        title: "Original purpose and significance",
        titleAr: "الغرض الأصلي وأهميته",
        body: "Forts like this protected oasis communities, their water, date palms and homes. A guard on a tower could spot approaching riders and raise the alarm so that residents could defend their property or shelter inside the walls.",
        bodyAr:
          "كانت الحصون من هذا النوع تحمي مجتمعات الواحات ومياهها ونخيلها ومساكنها. وكان الحارس على البرج يرصد القادمين من بعيد ويطلق الإنذار ليتمكّن الأهالي من الدفاع عن ممتلكاتهم أو الاحتماء داخل الأسوار.",
      },
      {
        title: "Architecture",
        titleAr: "الطابع المعماري",
        body: "The present fort follows the classic Liwa layout: high walls, a grand wooden gateway and three watchtowers on the outer circuit, with a central courtyard and rooms arranged around it.",
        bodyAr:
          "يتبع الحصن الحالي الطراز الكلاسيكي لحصون ليوا: أسوار عالية، وبوابة خشبية كبيرة، وثلاثة أبراج مراقبة على السور الخارجي، مع فناء داخلي تحيط به الغرف.",
      },
      {
        title: "Original, restored or reconstructed?",
        titleAr: "أصلي أم مرمَّم أم مُعاد بناؤه؟",
        body: "The current building is a 1988 reconstruction by the former Department of Antiquities. Little or nothing of the earlier fort survived, so its design drew on the memories of local residents. It marks the historic site rather than preserving the original walls.",
        bodyAr:
          "المبنى الحالي إعادة بناء أنجزتها دائرة الآثار السابقة عام 1988. ولم يتبقَّ من الحصن الأقدم إلا القليل أو لا شيء، لذا استند تصميمه إلى ذاكرة الأهالي. فهو يُخلّد الموقع التاريخي ولا يحفظ الأسوار الأصلية.",
      },
    ],
    facts: [
      "The fort sits close to the Liwa Presidential Palace, which is not open to visitors; avoid photographing the palace.",
      "Liwa’s forts sit among oasis villages at the edge of the Empty Quarter, the world’s largest continuous sand desert.",
    ],
    factsAr: [
      "يقع الحصن بالقرب من القصر الرئاسي في ليوا، وهو غير مفتوح للزوار؛ يُرجى عدم تصوير القصر.",
      "تقع حصون ليوا بين قرى الواحة على حافة الربع الخالي، أكبر صحراء رملية متصلة في العالم.",
    ],
    image: mezairaaImage,
    imageIsIllustrative: true,
    visualCues:
      "Reconstructed sand-coloured mud-brick fort in a desert oasis setting: high crenellated walls, a large round or tapered watchtower plus smaller towers (three towers in total), a grand wooden gateway, a central courtyard, date palms and dunes nearby.",
  },
];
export const getLandmark = (id: string) => landmarks.find((item) => item.id === id);
/** Text read aloud by the narration, matching what is shown on screen. */
export const narrationText = (landmark: Landmark, lang: "en" | "ar") =>
  lang === "ar"
    ? [
        landmark.nameAr + ".",
        landmark.introAr,
        ...landmark.sections.map((s) => `${s.titleAr}. ${s.bodyAr}`),
      ].join("\n\n")
    : [
        landmark.name + ".",
        landmark.intro,
        ...landmark.sections.map((s) => `${s.title}. ${s.body}`),
      ].join("\n\n");
