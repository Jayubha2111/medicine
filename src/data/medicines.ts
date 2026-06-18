export interface Medicine {
  name: string
  dose: string
  timing: string
  duration: string
  note: string
}

export interface Illness {
  keywords: string[]
  illnessName: string
  severity: "mild" | "moderate" | "severe"
  medicines: Medicine[]
  homeRemedies: string[]
  warnings: string[]
  doctorAdvice: string
}

function med(name: string, dose: string, timing: string, duration: string, note: string): Medicine {
  return { name, dose, timing, duration, note }
}

export const illnesses: Illness[] = [
  {
    keywords: ["sir dard", "सिरदर्द", "sardard", "headache", "sar dard", "sir mein dard"],
    illnessName: "Sirdard (Headache) — Tension ya migrain ho sakta hai",
    severity: "mild",
    medicines: [
      med("Crocin (Paracetamol 500mg)", "1 tablet", "Jab dard ho tab", "4-6 ghante mein repeat kar sakte hain", "Khali pet na lein"),
      med("Saridon", "1 tablet", "Dard utni hi der mein", "6 ghante tak", "Zaroorat se zyada na lein"),
      med("Zandu Balm / Tiger Balm", "Thodi si", "Mathe aur kanpatti par lagayein", "Jitni der aaram lage", "External use only"),
    ],
    homeRemedies: [
      "Thande pani ki patti (cold compress) mathe par rakhain",
      "Andhere aur khaamosh kamre mein aaram karein",
      "Halki chai ya coffee (agar migrain na ho)",
      "Kafi neela patta (peppermint oil) mathe par malish karein",
    ],
    warnings: [
      "Agar sirdar bahut tez ho aur achanak ho",
      "Agar gardi mein chot lagi ho",
      "Agar dard ke saath ultee ya behoshi ho",
      "Agar aankhon ki raushni dhundhli ho",
    ],
    doctorAdvice: "Agar sirdar 2-3 din se zyada rahe ya dawai se bhi na ruke, toh doctor se zaruur milein. Agar headache achanak bahut tez ho, to emergency mein jaayein.",
  },
  {
    keywords: ["bukhar", "बुखार", "bukhār", "bukhaar", "fever", "temperature", "garmi", "taap", "jukaam bukhar"],
    illnessName: "Bukhaar (Fever) — Viral infection ka sambhavit lakshan",
    severity: "moderate",
    medicines: [
      med("Crocin 650 / Dolo 650 (Paracetamol)", "1 tablet", "4-6 ghante mein ek", "Bukhaar utarne tak", "24 ghante mein 4 se zyada tablets na lein"),
      med("Calpol 500mg", "1-2 tablets", "Har 6 ghante mein", "3-4 din", "Bachon ke liye alag dose"),
      med("Allegra / Cetrizine", "1 tablet raat ko", "Agar bukhar ke saath chheenk aaye toh", "Jab tak symptoms hain", "Nind aati hai, gadi na chalayein"),
    ],
    homeRemedies: [
      "Gunguna paani baar baar peete rahein (hydration)",
      "Halka garam seeken (sponge) se poche karain",
      "Poora aaram karein, body ko ladne de",
      "Garm soup aur khichdi khayein",
    ],
    warnings: [
      "Bukhaar 103°F (39.4°C) se upar ho",
      "Bukhaar 3 din se zyada chale",
      "Saans lene mein taklif ho",
      "Bacho mein bukhar ke saath chehare ya hot par daane (rash) nikale",
    ],
    doctorAdvice: "Agar bukhaar 3 din se zyada rahe, ya 103°F se upar ho, ya saans lene mein taklif ho to turant doctor se milein. Bacho aur budho mein bukhaar jaldi serious ho sakta hai.",
  },
  {
    keywords: ["khansi", "खांसी", "khansee", "khaansi", "khoj khaansi", "sukhi khansi", "cough", "kof"],
    illnessName: "Khansi (Cough) — Common cold ya throat infection",
    severity: "mild",
    medicines: [
      med("Benadryl / Alex Cough Syrup", "2 teaspoon (10ml)", "Din mein 3 baar", "5-7 din", "Gari na chalayein, nind aati hai"),
      med("Honey + Tulsi drops / Vicks Cough Drops", "Need ke mutabik", "Jab khansi ho tab", "Jab tak symptoms hain", "Ek baar mein 2-3 drops"),
      med("Sansh (Koflet / Honitus)", "1 tablet", "Din mein 3-4 baar", "Jab tak khansi hai", "Chusne wali goli hai"),
    ],
    homeRemedies: [
      "Namak aur haldi wale garam paani se garein gargle karein",
      "Adrak ka chhotasa tukda + shahad khaayein",
      "Bhap lekar aram lein (steam inhalation)",
      "Tulsi aur adrak ki chai peein",
    ],
    warnings: [
      "Khansi 2 hafte se zyada chale",
      "Khun ke saath balgam aaye",
      "Saans lene mein taklif ho",
      "Chest mein dard ho",
    ],
    doctorAdvice: "Agar khansi do hafte se zyada chale, ya saans lene mein taklif ho, ya balgam mein khun dikhe to doctor se turant milein.",
  },
  {
    keywords: ["jukam", "जुकाम", "cold", "common cold", "chheenk", "naak behna", "blocked nose"],
    illnessName: "Jukam (Common Cold) — Viral infection",
    severity: "mild",
    medicines: [
      med("Sinarest / Coldact", "1 tablet", "Jab symptoms ho tab", "2-3 din", "Nind aati hai, gadi na chalayein"),
      med("Vicks Vaporub", "Thodi si", "Chest aur naak ke neeche", "Jab tak aram lage", "External use, andar na lein"),
      med("Nasivion / Otrivin Nasal Drops", "1-2 boondein", "Har 12 ghante mein", "3 din se zyada na lein", "Zaroorat hoti tabhi lein"),
    ],
    homeRemedies: [
      "Gungune paani mein namak daal ke gargle karein",
      "Bhap lein (steam) — naak khulegi",
      "Adrak aur tulsi ki chai peein",
      "Haldi wala doodh pi kar so jaayein",
    ],
    warnings: [
      "Jukam 2 hafte se zyada chale",
      "Aankhon mein jalan aur paani aaye",
      "Saans lene mein taklif ho",
      "Chest mein infection fail jaaye",
    ],
    doctorAdvice: "Agar cold ke saath tez bukhar ho ya saans lene mein taklif ho to doctor se milein.",
  },
  {
    keywords: ["pet dard", "पेट दर्द", "stomach pain", "pet mein dard", "stomachache", "abdominal pain"],
    illnessName: "Pet Dard (Stomachache) — Indigestion, gas ya infection",
    severity: "mild",
    medicines: [
      med("Cyclopam / Meftal Spas (antispasmodic)", "1 tablet", "Dard utni der mein", "Jab tak dard hai", "Dawai khaane ke baad lein"),
      med("Digene / Pudinhara / Gelusil", "1-2 tablets", "Khaane ke baad", "Jab tak dard ya gas hai", "Chaba kar khayein"),
      med("Enterogermina (probiotic)", "1 ampoule", "Din mein 2 baar", "3-5 din", "Paani mein milakar peein"),
    ],
    homeRemedies: [
      "Haldi ka paani ya haldi wala doodh peein",
      "Pudina ki chai peein ya pudina khaayein",
      "Ajwain garam karke pet par sekein",
      "Halka khaana khayein — khichdi, soup",
    ],
    warnings: [
      "Pet dard bahut tez ho ya badh raha ho",
      "Pet mein se hila hila ki awaaz aaye",
      "Dard ke saath khun ki ulti ya potty",
      "Pet akar jaaye (hard ho) aur dard ho",
    ],
    doctorAdvice: "Agar pet dard bahut tez ho, ya lagatar 24 ghante se zyada rahe, ya potty mein khun aaye to turant doctor se milein.",
  },
  {
    keywords: ["ulti", "उल्टी", "vomiting", "ultee", "nausea", "matli", "jee matlana", "ulati"],
    illnessName: "Ullti / Jee Matlana (Vomiting/Nausea) — Food poisoning ya stomach infection",
    severity: "moderate",
    medicines: [
      med("Domstal / Domperidone (Anti-emetic)", "1 tablet", "Khaane se pehle ya ultee aane par", "1-2 din", "Khali pet lein"),
      med("Electral / ORS powder", "1 packet", "1 litre paani mein gholkar", "Jab tak dehydration na utre", "Baar baar sip karein"),
      med("Eldoper / Imodium (loperamide)", "Cap 1", "Agar dast bhi ho toh", "Sirf 2 din tak", "Bachon ko na dein"),
    ],
    homeRemedies: [
      "Thoda thoda paani baar baar peetin — electral zyada behtar",
      "Pudina ki chai peein — jee matlana kam kare",
      "Khaane mein halka khichdi, dahi, aur kela khayein",
      "Limboo paani (nimbu pani) — thoda namak aur cheeni ke saath",
    ],
    warnings: [
      "Ultee 24 ghante se zyada ho",
      "Ultee mein khun ho ya kali cheez aaye",
      "Paani bhi nahi pachta ho",
      "Body mein pani ki kami ke lakshan (sukhi jild, kam urine)",
    ],
    doctorAdvice: "Agar ultee 24 ghante se zyada chale ya paani bhi na ruke to turant doctor se milein. Bachon aur budho mein dehydration jaldi hota hai.",
  },
  {
    keywords: ["dast", "दस्त", "diarrhea", "losse motion", "paani lagne", "paani ki potty", "dast lagna"],
    illnessName: "Dast (Diarrhea) — Infection ya food poisoning",
    severity: "moderate",
    medicines: [
      med("ORS / Electral powder", "1 packet", "1 litre paani mein, har potty ke baad", "Jab tak potty normal na ho", "Sabse zyada important — dehydration roke"),
      med("Eldoper / Loperamide", "1 capsule", "Har dast ke baad (max 4/day)", "2 din se zyada na lein", "Bachon ko na dein"),
      med("Enterogermina (probiotic)", "1 ampoule", "Din mein 2 baar", "3-5 din", "Paani mein mix karein"),
    ],
    homeRemedies: [
      "Chawal ka paani (rice water) peein",
      "Kela aur dahi khayein (probiotic)",
      "Nimbu paani mein thoda namak aur cheeni",
      "Halka khaana — khichdi, curd rice",
    ],
    warnings: [
      "Dast 2 din se zyada chale",
      "Potty mein khun ya mucus ho",
      "Tez bukhar ho",
      "Body mein pani ki kami ho (dehydration)",
    ],
    doctorAdvice: "Agar dast 2 din se zyada ho, ya potty mein khun aaye, ya tez bukhar ho to turant doctor se milein. ORS peena na chhodein.",
  },
  {
    keywords: ["esiditi", "एसिडिटी", "acidity", "gas", "khatta dakhna", "jaljan", "seene mein jalan", "heartburn", "gerd"],
    illnessName: "Esiditi (Acidity/GERD) — Pet mein acid ka badhna ya gas ban na",
    severity: "mild",
    medicines: [
      med("Digene / Gelusil (Antacid)", "1-2 tablets", "Khaane ke baad ya jalan par", "Jab tak symptoms hain", "Chaba kar khayein"),
      med("Pantodac / Pantoprazole (PPI)", "1 tablet", "Subah khali pet (khaane se 30 min pehle)", "5-7 din", "Dr se consult karein agar long-term lena hai"),
      med("Pudin Hara / Gas-O-Fast", "1 capsule ya liquid", "Khaane ke baad", "Jab tak gas ho", "Paani ke saath lein"),
    ],
    homeRemedies: [
      "Thanda doodh pi lein — turant aram milega",
      "Nariyal paani peein",
      "Saunf aur mishri khaane ke baad khaayein",
      "Haldi ka paneer ya giloya ka juice"
    ],
    warnings: [
      "Seene mein jalan bahut tez ho aur dawai se na ruke",
      "Khaana ya paani bhi nahi utarta",
      "Achanak weight loss ho",
      "Potty kali ho",
    ],
    doctorAdvice: "Agar acidity ki dawai se bhi aaram na aaye, ya baar baar acidity ho, ya weight loss ho raha ho to doctor se milein.",
  },
  {
    keywords: ["gala dard", "गले में दर्द", "gale mein dard", "gale mein jalan", "sore throat", "throat pain", "gala kharaab"],
    illnessName: "Gale ki Jalan (Sore Throat) — Viral ya bacterial infection",
    severity: "mild",
    medicines: [
      med("Uni-Enza / Coldact", "1 tablet", "Din mein 2-3 baar", "2-3 din", "Nind aati hai, gadi na chalayein"),
      med("Strepsils / Vicks Throat Drops (Lozenges)", "1 tablet", "Need ke mutabik", "Jab tak gala kharaab hai", "Chusne ka hi hai, nigalna nahi"),
      med("Betadine Gargle", "1 cap + 1 glass paani", "Din mein 2-3 baar", "3-5 din", "Gargle karein, na pee jaayein"),
    ],
    homeRemedies: [
      "Namak aur haldi wale garam paani se gargle karein — din mein 3 baar",
      "Tulsi aur adrak ki chai pi kar",
      "Gungune paani mein nimbu aur shahad mila kar peein",
      "Garm seken (gale par garam patti)"
    ],
    warnings: [
      "Gala itna suj jaaye ki saans lena mushkil ho",
      "Bukhaar bahut tez ho",
      "Gale mein white patches ho ya pus (peep) dikhe",
      "Safed yaara (abscess) dikhe to",
    ],
    doctorAdvice: "Agar gale mein dard 3 din se zyada rahe ya saans lene mein taklif ho ya bukhar tez ho to doctor se milein.",
  },
  {
    keywords: ["peeth dard", "पीठ दर्द", "back pain", "kamar dard", "पीठ", "kamir dard", "low back pain"],
    illnessName: "Pith / Kamar Dard (Back Pain) — Muscle strain ya poor posture",
    severity: "mild",
    medicines: [
      med("Volini / Moov (Pain relief gel)", "Thodi si", "Dard wali jagah par malish karein", "Din mein 2-3 baar", "External use only"),
      med("Combiflam / Brufen (Ibuprofen)", "1 tablet", "Jab dard ho tab", "3-5 din", "Khane ke baad lein"),
      med("Sanalin Plus (Flexon MR type)", "1 tablet raat ko", "Agar muscle tight ho", "2-3 din", "Sirf doctor ki salah se lein"),
    ],
    homeRemedies: [
      "Garm patti (hot compress) se dard kam karein",
      "Firsh (floor) par seedhe let jaayein aur ghodne morkar rakhein",
      "Halka stretching — bacho ki pozy (child pose)",
      "Lambai me letne se pressure kam hota hai"
    ],
    warnings: [
      "Dard taang mein utarta ho (sciatica)",
      "Paani ya potty control na ho",
      "Dard ke saath bukhar ho",
      "Pair mein feeling na ho ya kamzori ho",
    ],
    doctorAdvice: "Agar kamar dard 1 hafte se zyada rahe, ya taang mein utarta ho, ya pair mein feeling na ho to doctor se milein.",
  },
  {
    keywords: ["jodo ka dard", "जोड़ों का दर्द", "jod ka dard", "joint pain", "gathiya", "arthritis", "godi ka dard"],
    illnessName: "Jodo ka Dard (Joint Pain) — Gathiya ya bodyache",
    severity: "moderate",
    medicines: [
      med("Combiflam / Brufen (Ibuprofen)", "1 tablet", "Khaane ke baad", "3-5 din", "Khali pet na lein, kidney ke patients na lein"),
      med("Volini Spray / Omnigel (Diclofenac gel)", "2-3 spray ya thodi gel", "Dard wale jodo par", "Din mein 2-3 baar", "Halki malish karein"),
      med("Calcium + Vitamin D tablets", "1 tablet", "Khaane ke saath", "Roz, long term", "Doctors consult me le"),
    ],
    homeRemedies: [
      "Garm seken (hot compress) karein",
      "Nariyal ya sarso ka tel halka garm karke malish karein",
      "Haldi wala doodh pi kar so jaayein",
      "Halka hath pair hilaayein, na ki aaram karein",
    ],
    warnings: [
      "Jodo mein sujan (swelling) aur garmi ho",
      "Chalna phirna mushkil ho jaye",
      "Bukhaar bhi ho saath mein",
      "Ek jod se doosre jod mein dard badhe",
    ],
    doctorAdvice: "Agar joint pain 2 hafte se zyada ho, ya sujan aur garmi ho, ya chalna mushkil ho to doctor se milein.",
  },
  {
    keywords: ["ankh lal", "आँख लाल", "red eyes", "ankh surkh", "conjunctivitis", "aankh lal hona", "aakhe lal"],
    illnessName: "Aankh Lal hona (Conjunctivitis / Pink Eye) — Infection ya allergy",
    severity: "mild",
    medicines: [
      med("Moisture Drops / Refresh Tears", "1-2 boondein", "Jab aankh sukhi ho", "Jab tak aaram lage", "Preservative-free zyada acha"),
      med("Chloramphenicol Eye Drops (antibiotic)", "1-2 boondein", "Din mein 3-4 baar", "5-7 din", "Doctor se bata ke hi lein"),
      med("Himalaya Ophthacare Eye Drops", "1-2 boondein", "Din mein 2-3 baar", "Jab tak symptoms hain", "Natural, safe hai"),
    ],
    homeRemedies: [
      "Gungune paani mein namak mila kar aankh dhoein",
      "Gulab jal ki boondein daalein",
      "Thande seken (cold compress) se aaram aata hai",
      "Aankhon ko haath na lagaayein, infection fail sakta hai"
    ],
    warnings: [
      "Aankh mein light intense ho jaye (photophobia)",
      "Dard bahut zyada ho ya vision dhundhla ho",
      "Aankh se pus (peep) nikle",
      "Bukhaar bhi ho saath mein",
    ],
    doctorAdvice: "Agar aankh ka lalpan 2 din mein na utre, ya vision dhundhla ho, ya dard ho to eye doctor se milein.",
  },
  {
    keywords: ["khujli", "खुजली", "itching", "skin rash", "chhamach", "daane", "daad", "skin allergy"],
    illnessName: "Khujli / Daane (Allergic Reaction / Rash) — Contact allergy ya infection",
    severity: "mild",
    medicines: [
      med("Cetrizine / Allegra (Antihistamine)", "1 tablet", "Raat ko so-ne se pehle", "3-5 din", "Nind aati hai, gadi na chalayein"),
      med("Caladryl / Calamine Lotion", "Jagah par lagaayein", "Din mein 2-3 baar", "Jab tak khujli ho", "Hila kar lagaayein"),
      med("Candid Powder / Ringguard", "Jagah par dalein", "Din mein 2 baar", "7-14 din", "Agar fungal infection ho toh"),
    ],
    homeRemedies: [
      "Thande paani se nahaayein, garam paani se na hai",
      "Nariyal tel lagayein — skin ko moisturize kare",
      "Neem patte ka paste lagayein / neem paani se naayein",
      "Multani mitti ka lepe (face pack) lagayein"
    ],
    warnings: [
      "Khujli poori body mein phail jaaye",
      "Saans lene mein taklif ho",
      "Skin par chhale (blisters) pad jaayein",
      "Tez bukhar ho",
    ],
    doctorAdvice: "Agar khujli aur daane zyada phail rahe ho, ya saans lene mein taklif ho to turant doctor se milein.",
  },
  {
    keywords: ["nind", "नींद", "sleep", "neend", "sleeplessness", "nind na ana", "insomnia"],
    illnessName: "Nind Na Ana (Insomnia) — Stress ya irregular routine",
    severity: "mild",
    medicines: [
      med("Supradyn Multivitamin / Health OK", "1 tablet", "Subah khaane ke saath", "Roz din mein", "Vitamin deficiency ho toh lein"),
      med("Tryptophan supplement", "1 tablet", "Raat ko", "Doctor ki salah se", "Natural sleep helper"),
      med("Ashwagandha (Himalaya / Patanjali)", "1 tablet", "Doodh ke saath raat ko", "1-2 mahine", "Stress kam karta hai"),
    ],
    homeRemedies: [
      "Garam doodh mein shahad daal kar pi kar so jaayein",
      "Mobile phone so-ne se 1 ghanta pehle band karein",
      "Halka music — meditation ya calm music sunein",
      "Deep breathing — 4 sec andar, 4 sec bahar"
    ],
    warnings: [
      "Nind 2 hafte se zyada na aaye",
      "Depression ya anxiety ke saath ho",
      "Sehat par asar dikhe — weight loss, thakaan",
      "Dawaai ya sharaab ke karan na ho",
    ],
    doctorAdvice: "Agar nind na ane ki problem 2 hafte se zyada ho ya daily life par asar daal rahi ho to doctor se milein.",
  },
  {
    keywords: ["thakan", "थकान", "fatigue", "thakaan", "kamzori", "weakness", "energy kam"],
    illnessName: "Thakaan (Fatigue) — Kamzori ya vitamin deficiency",
    severity: "mild",
    medicines: [
      med("Becosule (Vitamin B complex)", "1 tablet", "Subah khaane ke saath", "2-4 hafte", "Energy ke liye"),
      med("Supradyn / Seven Seas Multivitamin", "1 tablet", "Khaane ke saath", "Roz", "Daily nutrition ke liye"),
      med("Ferradol / Iron supplements", "1 tablet", "Khaane ke baad", "Doctor ki salah se", "Agar khoon ki kami ho"),
    ],
    homeRemedies: [
      "Khajoor aur badam bhigokar khaayein",
      "Nariyal paani peein — electrolites puri kare",
      "Shakkar aur ghee — energy boost karta hai",
      "Parishram aur aaram ke beech balance karein"
    ],
    warnings: [
      "Thakaan 2 hafte se zyada ho",
      "Saans lene mein taklif ho",
      "Chest mein dard ho",
      "Achanak weight loss ho",
    ],
    doctorAdvice: "Agar thakaan 2 hafte se zyada chale, ya saans lene mein taklif ho, ya achanak weight loss ho to doctor se milein.",
  },
  {
    keywords: ["chakkar", "चक्कर", "dizziness", "chakar", "giddiness", "ghoomna", "bhore chakkar"],
    illnessName: "Chakkar (Dizziness) — Kamzori, low BP, ya dehydration",
    severity: "moderate",
    medicines: [
      med("ORS / Electral powder", "1 packet", "1 litre paani mein gholkar", "Jab tak dehydration na ho", "Chakkar ka sabse safe ilaaj"),
      med("Fortege (Vitamin + Minerals)", "1 tablet", "Subah khaane ke baad", "1 mahina", "General kamzori ke liye"),
      med("Domstal / Vomistop", "1 tablet", "Agar chakkar ke saath ulti ho", "2-3 din", "Baith kar lein"),
    ],
    homeRemedies: [
      "Turan neebu paani ya ORS pi kar let jaayein",
      "Kali mirch aur pudina — chusne se aram aata hai",
      "Namak aur paani — BP low hai toh faida hoga",
      "Seedhe baithhe rahein, achanak na uthein"
    ],
    warnings: [
      "Chakkar ke saath behosh ho jaayein",
      "Baat karte huye lapatna (slurred speech)",
      "Chest mein dard ho ya saans phoole",
      "Chakkar baar baar aaye",
    ],
    doctorAdvice: "Agar chakkar ke saath behoshi ho, ya baat lapat-jaye, ya chest mein dard ho to 108 ambulance bulayein. Emergency hai.",
  },
  {
    keywords: ["dant dard", "दांत दर्द", "tooth pain", "daant dard", "dant mein dard", "toothache"],
    illnessName: "Dant Dard (Toothache) — Cavity ya gum infection",
    severity: "moderate",
    medicines: [
      med("Combiflam / Brufen (Ibuprofen)", "1 tablet", "Jab dard ho tab", "2-3 din", "Khali pet na lein"),
      med("Camphor + Clove Oil / Sensodyne (toothpaste)", "Ek boond rui par", "Dant par lagaayein", "Jab tak aaram lage", "External use"),
      med("Rincinol / Zytee (Gel)", "Thodi si", "Dant aur masure par", "Din mein 2-3 baar", "Halki malish karein"),
    ],
    homeRemedies: [
      "Laung (clove) dant ke neeche rakhne se aaram aata hai",
      "Laung ka tel rui par daal kar dant par lagaayein",
      "Namak ke paani se gargle karein",
      "Ice pack cheekh par rakhain — sujan kam karta hai"
    ],
    warnings: [
      "Cheekh ya gala suj na jaaye",
      "Tekar ya bukhar ho",
      "Dant ka dard 2 din se zyada ho",
      "Pus (peep) nikle masure se",
    ],
    doctorAdvice: "Agar dant ka dard 2 din mein na utre, ya cheekh suj jaaye, ya pus dikhe to dentist se turant milein.",
  },
  {
    keywords: ["badan dard", "बदन दर्द", "body pain", "badan dard", "bodyache", "mascular pain"],
    illnessName: "Badan Dard (Bodyache) — Viral fever ya overexertion",
    severity: "mild",
    medicines: [
      med("Crocin 650 / Dolo 650 (Paracetamol)", "1 tablet", "Jab dard ho tab", "3-4 din", "24 ghante mein 4 se zyada na lein"),
      med("Volini Spray / Moov Spray", "Jagah par spray karein", "Din mein 3-4 baar", "Jab tak dard ho", "Halki malish karein"),
      med("Kurkuma / Haldi tablets (natural anti-inflammatory)", "1-2 tablets", "Khaane ke saath", "Jab tak dard ho", "Natural hai, safe hai"),
    ],
    homeRemedies: [
      "Garm paani mein namak daal ke nahaayein",
      "Sarso ka tel halka garm karke malish karein",
      "Haldi wala doodh pi kar aaram karein",
      "Halka stretching aur massage karein"
    ],
    warnings: [
      "Body pain ke saath tez bukhar ho",
      "Dard ek jagah par aakar ruk jaaye",
      "Saans lene mein taklif ho",
      "Skin par daane (rash) aayein",
    ],
    doctorAdvice: "Agar body ache ke saath tez bukhar ho ya dard ek jagah par ho jaye to doctor se milein.",
  },
  {
    keywords: ["kan dard", "कान दर्द", "ear pain", "kann dard", "khan mein dard", "earache", "kana"],
    illnessName: "Kaan Dard (Earache) — Ear infection ya water in ear",
    severity: "moderate",
    medicines: [
      med("Crocin / Dolo (Pain relief)", "1 tablet", "Jab dard ho tab", "2-3 din", "Khaane ke baad lein"),
      med("Earwax Drops / WAXSOL", "2-3 boondein", "Kaan mein daalein", "3-4 din", "Sirf bahar ki infection ke liye"),
      med("Ciprofloxacin Ear Drops (antibiotic)", "2-3 boondein", "Din mein 2 baar", "5-7 din", "Doctor se bata ke lein"),
    ],
    homeRemedies: [
      "Garm patti (hot compress) kaan ke bahar rakhain",
      "Lahsun ka tel bana kar 1-2 boondein daalein",
      "Kaan mein paani na jaane dein",
      "Sir ko uncha rakh kar soyein"
    ],
    warnings: [
      "Kaan se pus (peep) ya khun nikle",
      "Bukhaar tez ho",
      "Sunnai kam ho jaye ya band ho",
      "Kaan ke peeche sujan ho",
    ],
    doctorAdvice: "Agar kaan dard 2 din mein na utre ya kaan se kuch nikle ya sunnai kam ho to ENT doctor se milein.",
  },
  {
    keywords: ["ankh jalan", "आँख जलन", "ankh mein jalan", "aankh mein jalan", "eye burning", "anjo ki jalan"],
    illnessName: "Aankh Jalan (Eye Irritation) — Thakaan, allergy ya dryness",
    severity: "mild",
    medicines: [
      med("Refresh Tears / Moisture Drops", "1-2 boondein", "Jab aankh jalegi tab", "Jab tak symptoms hain", "Preservative-free drops behtar"),
      med("Himalaya Ophthacare Drops", "1-2 boondein", "Din mein 2-3 baar", "Jab tak aaram lage", "Natural aushadhi"),
      med("Zinc + Multivitamin tablets", "1 tablet", "Khaane ke saath", "Roz", "General eye health ke liye"),
    ],
    homeRemedies: [
      "Gulab jal ki boondein aankhon mein daalein",
      "Thanda seken (cold compress) aankhon par rakhain",
      "Kheera / potato ke slices aankhon par rakhain",
      "Aankhon ko baar baar thande paani se dhoein"
    ],
    warnings: [
      "Aankh bahut zyada lal ho aur dard ho",
      "Vision dhundhla ho jaye",
      "Roshni mein dekhna mushkil ho (photophobia)",
      "Aankh se pus ya paani zyada aaye",
    ],
    doctorAdvice: "Agar aankh ki jalan 2 din mein theek na ho ya vision dhundhla ho ya dard ho to eye specialist se milein.",
  },
  {
    keywords: ["jukaam", "khansi jukaam", "cough cold", "cough and cold", "sardi khansi", "nazar lagana"],
    illnessName: "Sardi aur Khansi (Cold & Cough) — Common viral infection",
    severity: "mild",
    medicines: [
      med("Coldact / Sinarest", "1 tablet", "Din mein 2-3 baar", "2-3 din", "Nind aati hai, gadi na chalayein"),
      med("Benadryl / Alex Syrup", "2 teaspoon (10ml)", "Din mein 3 baar", "3-5 din", "Gari na chalayein"),
      med("Vicks Vaporub", "Chest aur gale par lagaayein", "Raat ko so-ne se pehle", "Jab tak aaram lage", "External use"),
    ],
    homeRemedies: [
      "Tulsi aur adrak ki chai peein",
      "Namak paani se gargle karein",
      "Bhap (steam) lein",
      "Haldi wala doodh peein"
    ],
    warnings: [
      "Saans lene mein taklif ho",
      "Tez bukhar ho",
      "Chest mein infection ho",
      "2 hafte se zyada chale",
    ],
    doctorAdvice: "Agar cold aur khansi 2 hafte se zyada ho ya saans lene mein taklif ho to doctor se milein.",
  },
  {
    keywords: ["pet kharab", "पेट ख़राब", "indigestion", "hazam na hona", "apach", "badhazmi"],
    illnessName: "Pet Kharab (Indigestion) — Khane ka sahi se na pachna",
    severity: "mild",
    medicines: [
      med("Digene / Gelusil", "1-2 tablets", "Khaane ke baad", "Jab tak aaram lage", "Chaba kar khayein"),
      med("Pudin Hara / Gas-O-Fast", "1 capsule ya 10 drops", "Khaane ke baad", "Jab tak gas ya bechaini ho", "Paani ke saath lein"),
      med("Hajmola / Patanjali Avipattikar Churna", "1 tablet ya chutki", "Khaane ke baad", "Rozana", "Natural digestive helper"),
    ],
    homeRemedies: [
      "Adrak ka chhota tukda namak daal kar khaayein",
      "Nimbu paani (nimbu + namak + kali mirch)",
      "Jeera aur ajwain ka paani peein",
      "Thoda walk karein, turant na letein"
    ],
    warnings: [
      "Pet mein tez dard ho",
      "Ultee ho aur paani bhi na pachta ho",
      "Pet ke saath chest mein jalan ho",
      "Dast ya constipation (kabz) ho jaye",
    ],
    doctorAdvice: "Agar pet kharab rahe, ya dawai se bhi aram na aaye, ya ultee ho to doctor se milein.",
  },
]

export function findBestMatch(input: string): Illness | null {
  const tokens = input.toLowerCase().split(/[\s,]+/).filter(Boolean)

  let bestScore = 0
  let bestIllness: Illness | null = null

  for (const illness of illnesses) {
    let score = 0
    for (const token of tokens) {
      if (token.length < 2) continue
      for (const keyword of illness.keywords) {
        if (keyword.includes(token) || token.includes(keyword)) {
          score++
          break
        }
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestIllness = illness
    }
  }

  if (bestScore >= 1 && bestIllness) {
    return bestIllness
  }
  return null
}

export function formatIllnessResult(illness: Illness): {
  type: "result"
  condition: string
  medicines: string
  home: string
  doctor: string
  disclaimer: string
} {
  return {
    type: "result",
    condition: `${illness.illnessName}\n\nSeverity: ${illness.severity === "mild" ? "Halka" : illness.severity === "moderate" ? "Madhyam" : "Gambhir"}`,
    medicines: illness.medicines.map((m) => `• ${m.name} — ${m.dose} — ${m.timing} — ${m.duration} — ${m.note}`).join("\n"),
    home: illness.homeRemedies.map((r) => `• ${r}`).join("\n"),
    doctor: illness.warnings.map((w) => `• ${w}`).join("\n") + `\n\n${illness.doctorAdvice}`,
    disclaimer: "⚠️ Yeh sirf general guidance hai. Koi bhi medicine lene se pehle doctor ya pharmacist se consult karein. Self-medication se bachein.",
  }
}
