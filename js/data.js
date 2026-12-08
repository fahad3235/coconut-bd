// coconut-bd - data (offline, no network).
// Every dated/numbered claim is one of the verified facts below, sourced
// from BBS Yearbook 2025, FAOSTAT 2024, DAE, BARI and USDA FoodData
// Central. No invented prices, phones or addresses.
// Bengali text is stored as raw UTF-8 (the push step ASCII-escapes it).
var COCONUT_DATA = {
 "VARIETIES": [
  {
   "id": "bari1",
   "name": { "en": "BARI Narikel-1", "bn": "বারি নারিকেল-১" },
   "type": "bari",
   "origin": "BARI-bred",
   "desc": {
    "en": "Selected from local Deshi Narikel germplasm; a medium palm that fruits all year round.",
    "bn": "দেশি নারিকেলের জার্মপ্লাজম থেকে বাছাই করা; মাঝারি আকারের গাছ, সারা বছর ফল দেয়।"
   },
   "detail": {
    "en": "65–75 nuts per mature palm. Fruit 1,200–1,300 g, kernel 370–390 g, oil 55–60%. Tolerant of stem bleeding; suited to all regions. Approved 1997 (one BARI table lists 1996 — the year is disputed).",
    "bn": "পূর্ণবয়স্ক গাছে ৬৫–৭৫টি নারিকেল। ফল ১,২০০–১,৩০০ গ্রাম, শাঁস ৩৭০–৩৯০ গ্রাম, তেল ৫৫–৬০%। কাণ্ড থেকে রস ঝরা রোগ সহনশীল; সব অঞ্চলে উপযোগী। ১৯৯৭ সালে অনুমোদিত (বারির একটি তালিকায় ১৯৯৬ লেখা আছে — সালটি নিয়ে মতভেদ আছে)।"
   }
  },
  {
   "id": "bari2",
   "name": { "en": "BARI Narikel-2", "bn": "বারি নারিকেল-২" },
   "type": "bari",
   "origin": "BARI-bred",
   "desc": {
    "en": "Introduced from abroad — a Malayan Tall type; high-yielding and fruits all year round.",
    "bn": "বিদেশ থেকে আনা — মালয়ান টল ধরনের; উচ্চ ফলনশীল, সারা বছর ফল দেয়।"
   },
   "detail": {
    "en": "65–75 nuts per palm. Fruit 1.5–1.7 kg, kernel 10–12 mm thick, oil 50–55%. Tolerates leaf spot; suits the south better.",
    "bn": "গাছপ্রতি ৬৫–৭৫টি নারিকেল। ফল ১.৫–১.৭ কেজি, শাঁস ১০–১২ মিমি পুরু, তেল ৫০–৫৫%। পাতার দাগ রোগ সহনশীল; দক্ষিণাঞ্চলে বেশি ভালো হয়।"
   }
  },
  {
   "id": "deshi",
   "name": { "en": "Deshi Narikel", "bn": "দেশি নারিকেল" },
   "type": "tall",
   "origin": "Local tall",
   "desc": {
    "en": "The traditional local tall coconut grown across Bangladesh.",
    "bn": "বাংলাদেশজুড়ে জন্মানো ঐতিহ্যবাহী দেশি লম্বা নারিকেল।"
   },
   "detail": {
    "en": "BARI Narikel-1 was selected from this local germplasm. Tall palms fruit year-round in home gardens and coastal groves.",
    "bn": "বারি নারিকেল-১ এই দেশি জার্মপ্লাজম থেকেই বাছাই করা হয়েছে। বাড়ির আঙিনা ও উপকূলীয় বাগানে লম্বা গাছ সারা বছর ফল দেয়।"
   }
  },
  {
   "id": "rahmatpur-tall",
   "name": { "en": "Rahmatpur Tall (Singhalese Tall)", "bn": "রহমতপুর টল (সিংহলি টল)" },
   "type": "tall",
   "origin": "BARI germplasm",
   "desc": {
    "en": "A tall population conserved at BARI's Rahmatpur station; also called Singhalese Tall.",
    "bn": "বারির রহমতপুর কেন্দ্রে সংরক্ষিত একটি লম্বা জাত; সিংহলি টল নামেও পরিচিত।"
   },
   "detail": {
    "en": "One of seven coconut populations conserved by BARI (Bangladesh J. Agril. Res. 34(1), 2009). No verified yield figure is published for this population.",
    "bn": "বারি সংরক্ষিত সাতটি নারিকেল জাতের একটি (Bangladesh J. Agril. Res. 34(1), 2009)। এই জাতের কোনো যাচাইকৃত ফলনের সংখ্যা প্রকাশিত হয়নি।"
   }
  },
  {
   "id": "rahmatpur-yellow",
   "name": { "en": "Rahmatpur Yellow Dwarf", "bn": "রহমতপুর হলুদ বামন" },
   "type": "dwarf",
   "origin": "BARI germplasm",
   "desc": {
    "en": "A yellow dwarf population conserved at BARI's Rahmatpur station.",
    "bn": "বারির রহমতপুর কেন্দ্রে সংরক্ষিত একটি হলুদ বামন জাত।"
   },
   "detail": {
    "en": "Dwarf palms are shorter and easier to harvest from. One of the seven populations conserved by BARI in 2009; no verified yield figure is published.",
    "bn": "বামন গাছ খাটো হয়, তাই ফল পাড়া সহজ। ২০০৯ সালে বারি সংরক্ষিত সাতটি জাতের একটি; কোনো যাচাইকৃত ফলনের সংখ্যা প্রকাশিত হয়নি।"
   }
  },
  {
   "id": "khairtala",
   "name": { "en": "Khairtala Tall", "bn": "খাইরতলা টল" },
   "type": "tall",
   "origin": "BARI germplasm",
   "desc": {
    "en": "A tall population conserved by BARI, named after Khairtala.",
    "bn": "খাইরতলার নামে বারি সংরক্ষিত একটি লম্বা জাত।"
   },
   "detail": {
    "en": "One of seven coconut populations conserved by BARI (Bangladesh J. Agril. Res. 34(1), 2009). No verified yield figure is published for this population.",
    "bn": "বারি সংরক্ষিত সাতটি নারিকেল জাতের একটি (Bangladesh J. Agril. Res. 34(1), 2009)। এই জাতের কোনো যাচাইকৃত ফলনের সংখ্যা প্রকাশিত হয়নি।"
   }
  },
  {
   "id": "hathazari",
   "name": { "en": "Hathazari Tall", "bn": "হাটহাজারী টল" },
   "type": "tall",
   "origin": "BARI germplasm",
   "desc": {
    "en": "A tall population from Hathazari, conserved by BARI.",
    "bn": "হাটহাজারী থেকে বারি সংরক্ষিত একটি লম্বা জাত।"
   },
   "detail": {
    "en": "One of seven coconut populations conserved by BARI (Bangladesh J. Agril. Res. 34(1), 2009). No verified yield figure is published for this population.",
    "bn": "বারি সংরক্ষিত সাতটি নারিকেল জাতের একটি (Bangladesh J. Agril. Res. 34(1), 2009)। এই জাতের কোনো যাচাইকৃত ফলনের সংখ্যা প্রকাশিত হয়নি।"
   }
  },
  {
   "id": "hathazari-red",
   "name": { "en": "Hathazari Red Tall (Bini / Shundhi Narikel)", "bn": "হাটহাজারী লাল টল (বিনি / শুন্ধি নারিকেল)" },
   "type": "tall",
   "origin": "BARI germplasm",
   "desc": {
    "en": "A red tall population from Hathazari, also called Bini or Shundhi Narikel.",
    "bn": "হাটহাজারীর একটি লাল লম্বা জাত, বিনি বা শুন্ধি নারিকেল নামেও পরিচিত।"
   },
   "detail": {
    "en": "One of seven coconut populations conserved by BARI (Bangladesh J. Agril. Res. 34(1), 2009). No verified yield figure is published for this population.",
    "bn": "বারি সংরক্ষিত সাতটি নারিকেল জাতের একটি (Bangladesh J. Agril. Res. 34(1), 2009)। এই জাতের কোনো যাচাইকৃত ফলনের সংখ্যা প্রকাশিত হয়নি।"
   }
  },
  {
   "id": "jamalpur",
   "name": { "en": "Jamalpur Tall", "bn": "জামালপুর টল" },
   "type": "tall",
   "origin": "BARI germplasm",
   "desc": {
    "en": "A tall population from Jamalpur, conserved by BARI.",
    "bn": "জামালপুর থেকে বারি সংরক্ষিত একটি লম্বা জাত।"
   },
   "detail": {
    "en": "One of seven coconut populations conserved by BARI (Bangladesh J. Agril. Res. 34(1), 2009). No verified yield figure is published for this population.",
    "bn": "বারি সংরক্ষিত সাতটি নারিকেল জাতের একটি (Bangladesh J. Agril. Res. 34(1), 2009)। এই জাতের কোনো যাচাইকৃত ফলনের সংখ্যা প্রকাশিত হয়নি।"
   }
  },
  {
   "id": "ishurdi",
   "name": { "en": "Ishurdi Tall", "bn": "ঈশ্বরদী টল" },
   "type": "tall",
   "origin": "BARI germplasm",
   "desc": {
    "en": "A tall population from Ishurdi, conserved by BARI.",
    "bn": "ঈশ্বরদী থেকে বারি সংরক্ষিত একটি লম্বা জাত।"
   },
   "detail": {
    "en": "One of seven coconut populations conserved by BARI (Bangladesh J. Agril. Res. 34(1), 2009). No verified yield figure is published for this population.",
    "bn": "বারি সংরক্ষিত সাতটি নারিকেল জাতের একটি (Bangladesh J. Agril. Res. 34(1), 2009)। এই জাতের কোনো যাচাইকৃত ফলনের সংখ্যা প্রকাশিত হয়নি।"
   }
  }
 ],
 "NUTRITION_MEAT": [
  { "name": { "en": "Energy", "bn": "শক্তি" }, "value": "354", "unit": "kcal" },
  { "name": { "en": "Fat", "bn": "চর্বি" }, "value": "33.49", "unit": "g" },
  { "name": { "en": "Saturated fat", "bn": "সম্পৃক্ত চর্বি" }, "value": "29.7", "unit": "g" },
  { "name": { "en": "Carbohydrate", "bn": "শর্করা" }, "value": "15.23", "unit": "g" },
  { "name": { "en": "Fibre", "bn": "আঁশ" }, "value": "9.0", "unit": "g" },
  { "name": { "en": "Sugars", "bn": "চিনি" }, "value": "6.23", "unit": "g" },
  { "name": { "en": "Protein", "bn": "আমিষ" }, "value": "3.33", "unit": "g" },
  { "name": { "en": "Potassium", "bn": "পটাশিয়াম" }, "value": "356", "unit": "mg" },
  { "name": { "en": "Manganese", "bn": "ম্যাঙ্গানিজ" }, "value": "1.5", "unit": "mg" },
  { "name": { "en": "Iron", "bn": "লোহা" }, "value": "2.43", "unit": "mg" },
  { "name": { "en": "Vitamin C", "bn": "ভিটামিন সি" }, "value": "3.3", "unit": "mg" }
 ],
 "NUTRITION_WATER": [
  { "name": { "en": "Energy", "bn": "শক্তি" }, "value": "19", "unit": "kcal" },
  { "name": { "en": "Protein", "bn": "আমিষ" }, "value": "0.72", "unit": "g" },
  { "name": { "en": "Carbohydrate", "bn": "শর্করা" }, "value": "3.71", "unit": "g" },
  { "name": { "en": "Sugars", "bn": "চিনি" }, "value": "2.61", "unit": "g" },
  { "name": { "en": "Fibre", "bn": "আঁশ" }, "value": "1.1", "unit": "g" },
  { "name": { "en": "Fat", "bn": "চর্বি" }, "value": "0.20", "unit": "g" },
  { "name": { "en": "Potassium", "bn": "পটাশিয়াম" }, "value": "250", "unit": "mg" },
  { "name": { "en": "Sodium", "bn": "সোডিয়াম" }, "value": "105", "unit": "mg" },
  { "name": { "en": "Calcium", "bn": "ক্যালসিয়াম" }, "value": "24", "unit": "mg" },
  { "name": { "en": "Magnesium", "bn": "ম্যাগনেসিয়াম" }, "value": "25", "unit": "mg" }
 ],
 "STAGES": [
  {
   "stage": 1,
   "name": { "en": "Young daab", "bn": "কচি ডাব" },
   "husk": { "en": "Bright green, soft", "bn": "উজ্জ্বল সবুজ, নরম" },
   "kernel": { "en": "Very thin, almost none", "bn": "খুব পাতলা, প্রায় নেই" },
   "water": { "en": "Little, very sweet", "bn": "অল্প, খুব মিষ্টি" },
   "use": { "en": "Drink young — tender and sweet", "bn": "কচি অবস্থায় খান — নরম ও মিষ্টি" }
  },
  {
   "stage": 2,
   "name": { "en": "Daab", "bn": "ডাব" },
   "husk": { "en": "Green", "bn": "সবুজ" },
   "kernel": { "en": "Thin, jelly-like", "bn": "পাতলা, জেলির মতো" },
   "water": { "en": "Full and sweet — the best for drinking", "bn": "ভরপুর ও মিষ্টি — খাওয়ার জন্য সেরা" },
   "use": { "en": "Drink now — daab water", "bn": "এখনই খান — ডাবের পানি" }
  },
  {
   "stage": 3,
   "name": { "en": "Jhuna starting", "bn": "ঝুনা ধরছে" },
   "husk": { "en": "Green turning brown", "bn": "সবুজ থেকে বাদামি হচ্ছে" },
   "kernel": { "en": "Thickening", "bn": "ঘন হচ্ছে" },
   "water": { "en": "Less, and less sweet", "bn": "কম, আর কম মিষ্টি" },
   "use": { "en": "Start cooking with it", "bn": "রান্নায় ব্যবহার শুরু করুন" }
  },
  {
   "stage": 4,
   "name": { "en": "Jhuna", "bn": "ঝুনা" },
   "husk": { "en": "Brown", "bn": "বাদামি" },
   "kernel": { "en": "Firm and thick", "bn": "শক্ত ও পুরু" },
   "water": { "en": "Very little", "bn": "খুব অল্প" },
   "use": { "en": "Grate for cooking, sweets and oil", "bn": "কুরে রান্না, মিষ্টি ও তেলের কাজে লাগান" }
  },
  {
   "stage": 5,
   "name": { "en": "Dry / copra", "bn": "শুকনা / কোপরা" },
   "husk": { "en": "Dry, brown", "bn": "শুকনো, বাদামি" },
   "kernel": { "en": "Dried hard (copra)", "bn": "শুকিয়ে শক্ত (কোপরা)" },
   "water": { "en": "None", "bn": "নেই" },
   "use": { "en": "Dry to copra — press for oil", "bn": "কোপরা করে শুকান — তেল বের করুন" }
  }
 ],
 "FACTS": [
  {
   "id": "yearround",
   "en": "Coconut fruits all year round in Bangladesh — BARI Narikel-1 and Narikel-2 both fruit in every season.",
   "bn": "বাংলাদেশে নারিকেল সারা বছর ফলে — বারি নারিকেল-১ ও নারিকেল-২ দুটোই প্রতিটি মৌসুমে ফল দেয়।",
   "source": "BARI"
  },
  {
   "id": "bbs2025",
   "en": "In 2024–25 Bangladesh grew ripe coconut on 61,000 acres (398,000 tonnes) and green coconut (daab) on 54,000 acres (459,000 tonnes). BBS counts ripe and green as separate crops.",
   "bn": "২০২৪–২৫ সালে বাংলাদেশে পাকা নারিকেল চাষ হয়েছে ৬১,০০০ একরে (৩,৯৮,০০০ টন) এবং সবুজ নারিকেল (ডাব) ৫৪,০০০ একরে (৪,৫৯,০০০ টন)। বিবিএস পাকা ও সবুজকে আলাদা ফসল হিসেবে গোনে।",
   "source": "BBS Yearbook 2025"
  },
  {
   "id": "faostat",
   "en": "FAOSTAT 2024: Bangladesh produced 400,392 tonnes of coconuts in shell on 26,320 hectares — world rank 15 of 84, 0.6% of world output, yield 15.2 t/ha.",
   "bn": "FAOSTAT ২০২৪: বাংলাদেশ খোসাসহ ৪,০০,৩৯২ টন নারিকেল উৎপাদন করেছে ২৬,৩২০ হেক্টরে — বিশ্বে ১৫তম (৮৪টি দেশের মধ্যে), বিশ্ব উৎপাদনের ০.৬%, ফলন ১৫.২ টন/হেক্টর।",
   "source": "FAOSTAT 2024"
  },
  {
   "id": "decline",
   "en": "Coconut area fell from 46,960 ha (2016–17) to 38,221 ha (2022–23), and output from 688,691 tonnes to 457,088 tonnes.",
   "bn": "নারিকেলের জমি কমেছে ৪৬,৯৬০ হেক্টর (২০১৬–১৭) থেকে ৩৮,২২১ হেক্টরে (২০২২–২৩), আর উৎপাদন ৬,৮৮,৬৯১ টন থেকে ৪,৫৭,০৮৮ টনে।",
   "source": "DAE via Deshkal News, May 2025"
  },
  {
   "id": "plan",
   "en": "The DAE 2025–2035 plan aims for 250,000 ha of coconut in 15 coastal districts, 20–25 billion nuts by 2035, and a 20–30% cut in edible-oil imports.",
   "bn": "কৃষি সম্প্রসারণ অধিদপ্তরের ২০২৫–২০৩৫ পরিকল্পনায় ১৫টি উপকূলীয় জেলায় ২,৫০,০০০ হেক্টর নারিকেল, ২০৩৫ সালের মধ্যে ২০–২৫ বিলিয়ন নারিকেল, এবং ভোজ্য তেল আমদানি ২০–৩০% কমানোর লক্ষ্য রয়েছে।",
   "source": "DAE 2025–2035 plan"
  },
  {
   "id": "oil",
   "en": "Bangladesh produced 31,000 tonnes of coconut oil in MY 2025/26, and 17,000 tonnes of copra meal.",
   "bn": "বাংলাদেশ ২০২৫/২৬ বিপণন বছরে ৩১,০০০ টন নারিকেল তেল এবং ১৭,০০০ টন কোপরা খৈল উৎপাদন করেছে।",
   "source": "USDA FAS"
  }
 ],
 "DISTRICTS": [
  { "en": "Pirojpur", "bn": "পিরোজপুর" },
  { "en": "Bhola", "bn": "ভোলা" },
  { "en": "Patuakhali", "bn": "পটুয়াখালী" },
  { "en": "Barguna", "bn": "বরগুনা" },
  { "en": "Jhalakathi", "bn": "ঝালকাঠি" },
  { "en": "Barishal", "bn": "বরিশাল" }
 ],
 "HARVEST": {
  "en": "Green coconut (daab) is harvested 5–6 months after flowering; matured fruit after 11–12 months.",
  "bn": "সবুজ নারিকেল (ডাব) ফুল ফোটার ৫–৬ মাস পর তোলা হয়; পাকা ফল তোলা হয় ১১–১২ মাস পর।"
 },
 "PRODUCTION": {
  "faoTonnes": "400,392",
  "faoAreaHa": "26,320",
  "rank": "15th",
  "ripeAreaAcres": "61,000",
  "ripeTonnes": "398,000",
  "greenAreaAcres": "54,000",
  "greenTonnes": "459,000",
  "divisionTonnes": "89,472",
  "divisionHa": "7,411",
  "top": [
   { "d": { "en": "Pirojpur", "bn": "পিরোজপুর" }, "t": "29,004", "ha": "2,417" },
   { "d": { "en": "Bhola", "bn": "ভোলা" }, "t": "22,200", "ha": "1,850" },
   { "d": { "en": "Patuakhali", "bn": "পটুয়াখালী" }, "t": "17,460", "ha": "1,455" },
   { "d": { "en": "Barguna", "bn": "বরগুনা" }, "t": "8,012", "ha": "641" },
   { "d": { "en": "Jhalakathi", "bn": "ঝালকাঠি" }, "t": "7,284", "ha": "607" },
   { "d": { "en": "Barishal", "bn": "বরিশাল" }, "t": "5,112", "ha": "441" }
  ]
 },
 "WHAT": [
  {
   "en": "Coconut (narikel, Cocos nucifera) is the fruit of the coconut palm, a member of the palm family (Arecaceae). The fruit is a drupe: a fibrous husk around a hard shell, with white kernel (meat) and sweet water inside.",
   "bn": "নারিকেল (Cocos nucifera) তাল পরিবারের (Arecaceae) নারিকেল গাছের ফল। ফলটি একটি ড্রুপ: আঁশযুক্ত খোসার ভেতরে শক্ত খোল, তার ভেতরে সাদা শাঁস ও মিষ্টি পানি থাকে।"
  },
  {
   "en": "In Bangladesh the coconut grows best along the coast — Barishal division leads production — and fruits all year round. The green nut (daab) is drunk for its water; the mature nut (jhuna) is grated into cooking and sweets, and dried to copra for oil.",
   "bn": "বাংলাদেশে নারিকেল সবচেয়ে ভালো হয় উপকূলে — বরিশাল বিভাগ উৎপাদনে এগিয়ে — আর সারা বছর ফলে। সবুজ নারিকেল (ডাব) পানির জন্য খাওয়া হয়; পাকা নারিকেল (ঝুনা) কুরে রান্না ও মিষ্টিতে দেওয়া হয়, আর শুকিয়ে কোপরা করে তেল বের করা হয়।"
  }
 ]
};
COCONUT_DATA.RECIPES = [
  {
   "id": "nadu",
   "name": { "en": "Narikeler Nadu (coconut-jaggery balls)", "bn": "নারিকেলের নাড়ু" },
   "minutes": 20,
   "timeCat": "quick",
   "ingredients": [
    { "qty": 2, "unit": { "en": "cups", "bn": "কাপ" }, "item": { "en": "grated coconut (jhuna)", "bn": "কোরানো নারিকেল (ঝুনা)" } },
    { "qty": 1, "unit": { "en": "cup", "bn": "কাপ" }, "item": { "en": "jaggery (gur), grated", "bn": "গুড়, কোরানো" } },
    { "qty": 0.5, "unit": { "en": "tsp", "bn": "চা চামচ" }, "item": { "en": "cardamom powder", "bn": "এলাচ গুঁড়া" } },
    { "qty": 1, "unit": { "en": "tbsp", "bn": "টেবিল চামচ" }, "item": { "en": "ghee", "bn": "ঘি" } }
   ],
   "steps": [
    { "en": "Heat the ghee in a pan, add the grated coconut and stir on medium heat for 2 minutes.", "bn": "কড়াইয়ে ঘি গরম করে কোরানো নারিকেল দিয়ে মাঝারি আঁচে ২ মিনিট নাড়ুন।" },
    { "en": "Add the jaggery and cardamom. Keep stirring until the mixture thickens and leaves the sides of the pan.", "bn": "গুড় ও এলাচ দিন। মিশ্রণ ঘন হয়ে কড়াইয়ের গা ছাড়া পর্যন্ত নাড়তে থাকুন।" },
    { "en": "Let it cool just enough to handle, then roll into small balls with oiled palms.", "bn": "একটু ঠান্ডা হতে দিন, তারপর তেল মাখা হাতে ছোট ছোট বল বানান।" },
    { "en": "Cool fully before storing — the nadu firms up as it cools.", "bn": "সংরক্ষণের আগে পুরো ঠান্ডা করুন — ঠান্ডা হলে নাড়ু শক্ত হয়।" }
   ]
  },
  {
   "id": "chutney",
   "name": { "en": "Narikel Chutney", "bn": "নারিকেল চাটনি" },
   "minutes": 15,
   "timeCat": "quick",
   "ingredients": [
    { "qty": 1, "unit": { "en": "cup", "bn": "কাপ" }, "item": { "en": "grated coconut", "bn": "কোরানো নারিকেল" } },
    { "qty": 2, "unit": { "en": "pieces", "bn": "টি" }, "item": { "en": "green chillies", "bn": "কাঁচা মরিচ" } },
    { "qty": 1, "unit": { "en": "tbsp", "bn": "টেবিল চামচ" }, "item": { "en": "roasted chana dal", "bn": "ভাজা ছোলার ডাল" } },
    { "qty": 0.5, "unit": { "en": "tsp", "bn": "চা চামচ" }, "item": { "en": "salt, to taste", "bn": "লবণ, স্বাদমতো" } },
    { "qty": 1, "unit": { "en": "tbsp", "bn": "টেবিল চামচ" }, "item": { "en": "mustard oil", "bn": "সরিষার তেল" } },
    { "qty": 1, "unit": { "en": "tsp", "bn": "চা চামচ" }, "item": { "en": "lemon juice", "bn": "লেবুর রস" } }
   ],
   "steps": [
    { "en": "Grind the coconut, green chillies and roasted chana dal with a little water into a smooth paste.", "bn": "নারিকেল, কাঁচা মরিচ ও ভাজা ছোলার ডাল সামান্য পানি দিয়ে মসৃণ করে বেটে নিন।" },
    { "en": "Mix in the salt, mustard oil and lemon juice.", "bn": "লবণ, সরিষার তেল ও লেবুর রস মিশিয়ে নিন।" },
    { "en": "Serve fresh with rice, panta bhat or pitha.", "bn": "ভাত, পান্তা ভাত বা পিঠার সঙ্গে তাজা পরিবেশন করুন।" }
   ]
  },
  {
   "id": "malai",
   "name": { "en": "Chingri Malai Curry (prawn in coconut milk)", "bn": "চিংড়ি মালাইকারি" },
   "minutes": 45,
   "timeCat": "longer",
   "ingredients": [
    { "qty": 8, "unit": { "en": "pieces", "bn": "টি" }, "item": { "en": "large prawns, cleaned", "bn": "বড় চিংড়ি, পরিষ্কার করা" } },
    { "qty": 1, "unit": { "en": "cup", "bn": "কাপ" }, "item": { "en": "coconut milk", "bn": "নারিকেলের দুধ" } },
    { "qty": 1, "unit": { "en": "piece", "bn": "টি" }, "item": { "en": "onion, sliced", "bn": "পেঁয়াজ, কুচি" } },
    { "qty": 2, "unit": { "en": "tbsp", "bn": "টেবিল চামচ" }, "item": { "en": "mustard oil", "bn": "সরিষার তেল" } },
    { "qty": 1, "unit": { "en": "tsp", "bn": "চা চামচ" }, "item": { "en": "turmeric powder", "bn": "হলুদ গুঁড়া" } },
    { "qty": 1, "unit": { "en": "tsp", "bn": "চা চামচ" }, "item": { "en": "salt, to taste", "bn": "লবণ, স্বাদমতো" } },
    { "qty": 2, "unit": { "en": "pieces", "bn": "টি" }, "item": { "en": "green chillies", "bn": "কাঁচা মরিচ" } },
    { "qty": 0.5, "unit": { "en": "tsp", "bn": "চা চামচ" }, "item": { "en": "sugar", "bn": "চিনি" } }
   ],
   "steps": [
    { "en": "Rub the prawns with a pinch of turmeric and salt, then fry lightly in the mustard oil and set aside.", "bn": "চিংড়িতে সামান্য হলুদ ও লবণ মাখিয়ে সরিষার তেলে হালকা ভেজে তুলে রাখুন।" },
    { "en": "In the same oil, fry the onion until soft, then add the remaining turmeric and salt.", "bn": "একই তেলে পেঁয়াজ নরম হওয়া পর্যন্ত ভাজুন, তারপর বাকি হলুদ ও লবণ দিন।" },
    { "en": "Pour in the coconut milk and bring to a gentle simmer — do not boil hard or the milk may split.", "bn": "নারিকেলের দুধ ঢেলে হালকা আঁচে ফুটতে দিন — জোরে ফোটাবেন না, দুধ ফেটে যেতে পারে।" },
    { "en": "Add the prawns, green chillies and sugar. Simmer covered for 8–10 minutes until the prawns are cooked, then serve with rice.", "bn": "চিংড়ি, কাঁচা মরিচ ও চিনি দিন। ঢেকে ৮–১০ মিনিট রান্না করুন, চিংড়ি সেদ্ধ হলে ভাতের সঙ্গে পরিবেশন করুন।" }
   ]
  },
  {
   "id": "puli",
   "name": { "en": "Narikel Puli Pitha", "bn": "নারিকেল পুলি পিঠা" },
   "minutes": 60,
   "timeCat": "longer",
   "ingredients": [
    { "qty": 2, "unit": { "en": "cups", "bn": "কাপ" }, "item": { "en": "rice flour", "bn": "চালের গুঁড়া" } },
    { "qty": 1, "unit": { "en": "cup", "bn": "কাপ" }, "item": { "en": "grated coconut", "bn": "কোরানো নারিকেল" } },
    { "qty": 1, "unit": { "en": "cup", "bn": "কাপ" }, "item": { "en": "jaggery (gur)", "bn": "গুড়" } },
    { "qty": 1, "unit": { "en": "cup", "bn": "কাপ" }, "item": { "en": "hot water", "bn": "গরম পানি" } },
    { "qty": 0.5, "unit": { "en": "tsp", "bn": "চা চামচ" }, "item": { "en": "cardamom powder", "bn": "এলাচ গুঁড়া" } },
    { "qty": 1, "unit": { "en": "cup", "bn": "কাপ" }, "item": { "en": "oil for frying", "bn": "ভাজার তেল" } }
   ],
   "steps": [
    { "en": "Cook the grated coconut with the jaggery and cardamom until thick — this is the filling. Let it cool.", "bn": "কোরানো নারিকেল, গুড় ও এলাচ একসঙ্গে ঘন হওয়া পর্যন্ত রান্না করুন — এটাই পুর। ঠান্ডা হতে দিন।" },
    { "en": "Knead the rice flour with hot water into a soft, smooth dough. Rest for 10 minutes.", "bn": "চালের গুঁড়া গরম পানি দিয়ে মেখে নরম মসৃণ খামির বানান। ১০ মিনিট রেখে দিন।" },
    { "en": "Roll small discs, place a spoonful of filling in the middle, fold into a half-moon and press the edges shut.", "bn": "ছোট ছোট গোল রুটি বেলে মাঝখানে এক চামচ পুর দিয়ে অর্ধচন্দ্রাকারে ভাঁজ করে কিনারা চেপে বন্ধ করুন।" },
    { "en": "Fry in medium-hot oil until golden on both sides. Drain and serve warm.", "bn": "মাঝারি গরম তেলে দুই পাশ সোনালি হওয়া পর্যন্ত ভাজুন। তেল ঝরিয়ে গরম গরম পরিবেশন করুন।" }
   ]
  },
  {
   "id": "daab-chingri",
   "name": { "en": "Daab Chingri (prawn in green coconut)", "bn": "ডাব চিংড়ি" },
   "minutes": 40,
   "timeCat": "longer",
   "ingredients": [
    { "qty": 2, "unit": { "en": "pieces", "bn": "টি" }, "item": { "en": "green coconuts (daab)", "bn": "সবুজ নারিকেল (ডাব)" } },
    { "qty": 8, "unit": { "en": "pieces", "bn": "টি" }, "item": { "en": "prawns, cleaned", "bn": "চিংড়ি, পরিষ্কার করা" } },
    { "qty": 1, "unit": { "en": "tbsp", "bn": "টেবিল চামচ" }, "item": { "en": "mustard oil", "bn": "সরিষার তেল" } },
    { "qty": 1, "unit": { "en": "tsp", "bn": "চা চামচ" }, "item": { "en": "turmeric powder", "bn": "হলুদ গুঁড়া" } },
    { "qty": 2, "unit": { "en": "pieces", "bn": "টি" }, "item": { "en": "green chillies", "bn": "কাঁচা মরিচ" } },
    { "qty": 0.5, "unit": { "en": "tsp", "bn": "চা চামচ" }, "item": { "en": "salt, to taste", "bn": "লবণ, স্বাদমতো" } }
   ],
   "steps": [
    { "en": "Cut the top off each daab, pour out the water into a bowl and scoop out the soft kernel.", "bn": "প্রতিটি ডাবের ওপরের অংশ কেটে পানি বাটিতে ঢেলে নিন, আর নরম শাঁস তুলে নিন।" },
    { "en": "Rub the prawns with turmeric and salt, then fry lightly in mustard oil.", "bn": "চিংড়িতে হলুদ ও লবণ মাখিয়ে সরিষার তেলে হালকা ভেজে নিন।" },
    { "en": "Put the prawns, kernel, chillies and daab water back into the coconut shells.", "bn": "চিংড়ি, শাঁস, কাঁচা মরিচ ও ডাবের পানি আবার নারিকেলের খোলের ভেতরে দিন।" },
    { "en": "Cover with the cut tops and steam on low heat for 15 minutes. Serve in the shell.", "bn": "কাটা অংশ দিয়ে ঢেকে কম আঁচে ১৫ মিনিট ভাপে রান্না করুন। খোলসহ পরিবেশন করুন।" }
   ]
  },
  {
   "id": "bhat",
   "name": { "en": "Narikel Bhat (coconut rice)", "bn": "নারিকেল ভাত" },
   "minutes": 35,
   "timeCat": "longer",
   "ingredients": [
    { "qty": 2, "unit": { "en": "cups", "bn": "কাপ" }, "item": { "en": "rice, washed", "bn": "চাল, ধোয়া" } },
    { "qty": 1, "unit": { "en": "cup", "bn": "কাপ" }, "item": { "en": "coconut milk", "bn": "নারিকেলের দুধ" } },
    { "qty": 1, "unit": { "en": "cup", "bn": "কাপ" }, "item": { "en": "water", "bn": "পানি" } },
    { "qty": 1, "unit": { "en": "tbsp", "bn": "টেবিল চামচ" }, "item": { "en": "ghee", "bn": "ঘি" } },
    { "qty": 0.5, "unit": { "en": "tsp", "bn": "চা চামচ" }, "item": { "en": "salt", "bn": "লবণ" } },
    { "qty": 2, "unit": { "en": "pieces", "bn": "টি" }, "item": { "en": "bay leaves", "bn": "তেজপাতা" } }
   ],
   "steps": [
    { "en": "Heat the ghee, fry the bay leaves for 30 seconds until fragrant.", "bn": "ঘি গরম করে তেজপাতা ৩০ সেকেন্ড ভাজুন, সুগন্ধ বের হওয়া পর্যন্ত।" },
    { "en": "Add the washed rice and stir for 1 minute so every grain is coated.", "bn": "ধোয়া চাল দিয়ে ১ মিনিট নাড়ুন, যাতে প্রতিটি দানা ঘিয়ে মাখে।" },
    { "en": "Pour in the coconut milk, water and salt. Bring to a boil, then cover and cook on low heat for 20 minutes.", "bn": "নারিকেলের দুধ, পানি ও লবণ দিন। ফুটে উঠলে ঢেকে কম আঁচে ২০ মিনিট রান্না করুন।" },
    { "en": "Rest covered for 5 minutes, then fluff with a fork and serve.", "bn": "ঢেকে ৫ মিনিট রেখে দিন, তারপর কাঁটা চামচে ঝুরঝুরে করে পরিবেশন করুন।" }
   ]
  }
];
COCONUT_DATA.QUIZ = [
  {
   "q": { "en": "What is Bangladesh's world rank in coconut production (FAOSTAT 2024)?", "bn": "FAOSTAT ২০২৪ অনুযায়ী নারিকেল উৎপাদনে বিশ্বে বাংলাদেশের অবস্থান কত?" },
   "opts": [
    { "en": "5th", "bn": "৫ম" },
    { "en": "10th", "bn": "১০ম" },
    { "en": "15th", "bn": "১৫তম" },
    { "en": "25th", "bn": "২৫তম" }
   ],
   "answer": 2,
   "fact": {
    "en": "FAOSTAT 2024: Bangladesh produced 400,392 tonnes and ranked 15th of 84 coconut-producing countries.",
    "bn": "FAOSTAT ২০২৪: বাংলাদেশ ৪,০০,৩৯২ টন উৎপাদন করে ৮৪টি নারিকেল উৎপাদনকারী দেশের মধ্যে ১৫তম।"
   }
  },
  {
   "q": { "en": "How much ripe coconut did Bangladesh produce in 2024–25 (BBS)?", "bn": "বিবিএস অনুযায়ী ২০২৪–২৫ সালে বাংলাদেশে পাকা নারিকেল কত উৎপাদন হয়েছে?" },
   "opts": [
    { "en": "398,000 tonnes", "bn": "৩,৯৮,০০০ টন" },
    { "en": "459,000 tonnes", "bn": "৪,৫৯,০০০ টন" },
    { "en": "688,691 tonnes", "bn": "৬,৮৮,৬৯১ টন" },
    { "en": "457,088 tonnes", "bn": "৪,৫৭,০৮৮ টন" }
   ],
   "answer": 0,
   "fact": {
    "en": "BBS Yearbook 2025: ripe coconut 398,000 tonnes from 61,000 acres. 459,000 tonnes is the green coconut (daab) figure.",
    "bn": "BBS Yearbook 2025: ৬১,০০০ একর থেকে পাকা নারিকেল ৩,৯৮,০০০ টন। ৪,৫৯,০০০ টন হলো সবুজ নারিকেলের (ডাব) সংখ্যা।"
   }
  },
  {
   "q": { "en": "Which district produced the most coconut in Barishal division in 2024–25?", "bn": "২০২৪–২৫ সালে বরিশাল বিভাগে কোন জেলায় সবচেয়ে বেশি নারিকেল উৎপাদন হয়েছে?" },
   "opts": [
    { "en": "Pirojpur", "bn": "পিরোজপুর" },
    { "en": "Bhola", "bn": "ভোলা" },
    { "en": "Patuakhali", "bn": "পটুয়াখালী" },
    { "en": "Barguna", "bn": "বরগুনা" }
   ],
   "answer": 0,
   "fact": {
    "en": "DAE: Pirojpur produced 29,004 tonnes from 2,417 ha — the most in Barishal division.",
    "bn": "কৃষি সম্প্রসারণ অধিদপ্তর: পিরোজপুর ২,৪১৭ হেক্টর থেকে ২৯,০০৪ টন উৎপাদন করেছে — বরিশাল বিভাগে সবচেয়ে বেশি।"
   }
  },
  {
   "q": { "en": "How many nuts does a mature BARI Narikel-1 palm give per year?", "bn": "একটি পূর্ণবয়স্ক বারি নারিকেল-১ গাছ বছরে কয়টি নারিকেল দেয়?" },
   "opts": [
    { "en": "35–45 nuts", "bn": "৩৫–৪৫টি" },
    { "en": "50–60 nuts", "bn": "৫০–৬০টি" },
    { "en": "65–75 nuts", "bn": "৬৫–৭৫টি" },
    { "en": "90–100 nuts", "bn": "৯০–১০০টি" }
   ],
   "answer": 2,
   "fact": {
    "en": "BARI: BARI Narikel-1 gives 65–75 nuts per mature palm per year. BARI Narikel-2 gives the same.",
    "bn": "বারি: বারি নারিকেল-১ পূর্ণবয়স্ক গাছে বছরে ৬৫–৭৫টি নারিকেল দেয়। বারি নারিকেল-২-ও একই।"
   }
  },
  {
   "q": { "en": "How many calories are in 100 g of raw coconut meat (USDA)?", "bn": "USDA অনুযায়ী ১০০ গ্রাম কাঁচা নারিকেলের শাঁসে কত কিলোক্যালরি থাকে?" },
   "opts": [
    { "en": "154 kcal", "bn": "১৫৪ কিলোক্যালরি" },
    { "en": "254 kcal", "bn": "২৫৪ কিলোক্যালরি" },
    { "en": "354 kcal", "bn": "৩৫৪ কিলোক্যালরি" },
    { "en": "454 kcal", "bn": "৪৫৪ কিলোক্যালরি" }
   ],
   "answer": 2,
   "fact": {
    "en": "USDA FoodData Central (FDC 170169): 354 kcal per 100 g of raw coconut meat.",
    "bn": "USDA FoodData Central (FDC 170169): ১০০ গ্রাম কাঁচা নারিকেলের শাঁসে ৩৫৪ কিলোক্যালরি।"
   }
  },
  {
   "q": { "en": "How much potassium is in 100 g of coconut water (USDA)?", "bn": "USDA অনুযায়ী ১০০ গ্রাম ডাবের পানিতে কত পটাশিয়াম থাকে?" },
   "opts": [
    { "en": "150 mg", "bn": "১৫০ মিলিগ্রাম" },
    { "en": "250 mg", "bn": "২৫০ মিলিগ্রাম" },
    { "en": "350 mg", "bn": "৩৫০ মিলিগ্রাম" },
    { "en": "450 mg", "bn": "৪৫০ মিলিগ্রাম" }
   ],
   "answer": 1,
   "fact": {
    "en": "USDA FoodData Central (FDC 170174): 250 mg of potassium per 100 g of coconut water.",
    "bn": "USDA FoodData Central (FDC 170174): ১০০ গ্রাম ডাবের পানিতে ২৫০ মিলিগ্রাম পটাশিয়াম।"
   }
  },
  {
   "q": { "en": "Green coconut (daab) is harvested how many months after flowering?", "bn": "সবুজ নারিকেল (ডাব) ফুল ফোটার কত মাস পর তোলা হয়?" },
   "opts": [
    { "en": "3–4 months", "bn": "৩–৪ মাস" },
    { "en": "5–6 months", "bn": "৫–৬ মাস" },
    { "en": "8–9 months", "bn": "৮–৯ মাস" },
    { "en": "11–12 months", "bn": "১১–১২ মাস" }
   ],
   "answer": 1,
   "fact": {
    "en": "BARI PBRG report: daab is harvested 5–6 months after flowering; matured fruit after 11–12 months.",
    "bn": "বারি PBRG প্রতিবেদন: ডাব তোলা হয় ফুল ফোটার ৫–৬ মাস পর; পাকা ফল ১১–১২ মাস পর।"
   }
  },
  {
   "q": { "en": "The DAE 2025–2035 plan aims for how many hectares of coconut?", "bn": "কৃষি সম্প্রসারণ অধিদপ্তরের ২০২৫–২০৩৫ পরিকল্পনায় কত হেক্টর নারিকেলের লক্ষ্য?" },
   "opts": [
    { "en": "25,000 ha", "bn": "২৫,০০০ হেক্টর" },
    { "en": "100,000 ha", "bn": "১,০০,০০০ হেক্টর" },
    { "en": "250,000 ha", "bn": "২,৫০,০০০ হেক্টর" },
    { "en": "500,000 ha", "bn": "৫,০০,০০০ হেক্টর" }
   ],
   "answer": 2,
   "fact": {
    "en": "DAE 2025–2035 plan: 250,000 ha of coconut in 15 coastal districts, targeting 20–25 billion nuts by 2035.",
    "bn": "কৃষি সম্প্রসারণ অধিদপ্তরের ২০২৫–২০৩৫ পরিকল্পনা: ১৫টি উপকূলীয় জেলায় ২,৫০,০০০ হেক্টর নারিকেল, ২০৩৫ সালের মধ্যে ২০–২৫ বিলিয়ন নারিকেলের লক্ষ্য।"
   }
  }
];
COCONUT_DATA.CHECKS = [
  {
   "id": "shake",
   "label": { "en": "Shake sound", "bn": "ঝাঁকানোর শব্দ" },
   "options": [
    { "en": "Lots of water sloshing", "bn": "অনেক পানি ছলছল করছে" },
    { "en": "A little sloshing", "bn": "সামান্য ছলছল করছে" },
    { "en": "No sound at all", "bn": "কোনো শব্দ নেই" }
   ]
  },
  {
   "id": "husk",
   "label": { "en": "Husk colour", "bn": "খোসার রং" },
   "options": [
    { "en": "Green", "bn": "সবুজ" },
    { "en": "Green turning brown", "bn": "সবুজ থেকে বাদামি হচ্ছে" },
    { "en": "Brown and dry", "bn": "বাদামি ও শুকনো" }
   ]
  },
  {
   "id": "weight",
   "label": { "en": "Weight for its size", "bn": "আকার অনুযায়ী ওজন" },
   "options": [
    { "en": "Heavy, full of water", "bn": "ভারী, পানিতে ভরা" },
    { "en": "Medium", "bn": "মাঝারি" },
    { "en": "Light for its size", "bn": "আকারের তুলনায় হালকা" }
   ]
  },
  {
   "id": "kernel",
   "label": { "en": "Kernel firmness", "bn": "শাঁসের শক্ততা" },
   "options": [
    { "en": "Thin jelly", "bn": "পাতলা জেলি" },
    { "en": "Thick but soft", "bn": "পুরু কিন্তু নরম" },
    { "en": "Firm and hard", "bn": "শক্ত ও কঠিন" }
   ]
  },
  {
   "id": "water",
   "label": { "en": "Water sweetness and amount", "bn": "পানির মিষ্টতা ও পরিমাণ" },
   "options": [
    { "en": "Sweet and plenty", "bn": "মিষ্টি ও অনেক" },
    { "en": "Less sweet, less water", "bn": "কম মিষ্টি, কম পানি" },
    { "en": "Hardly any water", "bn": "প্রায় কোনো পানি নেই" }
   ]
  }
];
COCONUT_DATA.BANDS = [
  {
   "id": "daab",
   "min": 0,
   "max": 2,
   "title": { "en": "Daab — drink it now", "bn": "ডাব — এখনই খান" },
   "text": { "en": "Green, heavy and full of sweet water. This one is for drinking, not cooking.", "bn": "সবুজ, ভারী ও মিষ্টি পানিতে ভরা। এটা খাওয়ার জন্য, রান্নার জন্য নয়।" },
   "use": { "en": "Drink the water; scoop the jelly kernel", "bn": "পানি খান; জেলির মতো শাঁস তুলে খান" }
  },
  {
   "id": "almost",
   "min": 3,
   "max": 4,
   "title": { "en": "Almost jhuna — drink or start cooking", "bn": "প্রায় ঝুনা — খান বা রান্না শুরু করুন" },
   "text": { "en": "The husk is turning and the kernel is thickening. Good for drinking today, or start using it in cooking.", "bn": "খোসা বদলাচ্ছে আর শাঁস ঘন হচ্ছে। আজ খাওয়ার জন্য ভালো, আবার রান্নায়ও ব্যবহার শুরু করা যায়।" },
   "use": { "en": "Drink today, or grate into a curry", "bn": "আজই খান, অথবা কুরে তরকারিতে দিন" }
  },
  {
   "id": "jhuna",
   "min": 5,
   "max": 7,
   "title": { "en": "Jhuna — cook with it, or press for oil", "bn": "ঝুনা — রান্না করুন, অথবা তেল বের করুন" },
   "text": { "en": "Brown husk, firm thick kernel, very little water. This is the cooking nut.", "bn": "বাদামি খোসা, শক্ত পুরু শাঁস, খুব অল্প পানি। এটাই রান্নার নারিকেল।" },
   "use": { "en": "Grate for sweets and curries; dry to copra for oil", "bn": "কুরে মিষ্টি ও তরকারিতে দিন; কোপরা করে তেল বের করুন" }
  },
  {
   "id": "over",
   "min": 8,
   "max": 10,
   "title": { "en": "Over-mature — copra only", "bn": "বেশি পাকা — শুধু কোপরা" },
   "text": { "en": "Dry, light and hard. The water is gone and the kernel is past eating fresh.", "bn": "শুকনো, হালকা ও শক্ত। পানি শেষ, আর শাঁস তাজা খাওয়ার অবস্থায় নেই।" },
   "use": { "en": "Dry it fully to copra and press for oil", "bn": "পুরো শুকিয়ে কোপরা করে তেল বের করুন" }
  }
];
var VARIETIES = COCONUT_DATA.VARIETIES;
var NUTRITION_MEAT = COCONUT_DATA.NUTRITION_MEAT;
var NUTRITION_WATER = COCONUT_DATA.NUTRITION_WATER;
var STAGES = COCONUT_DATA.STAGES;
var FACTS = COCONUT_DATA.FACTS;
var DISTRICTS = COCONUT_DATA.DISTRICTS;
var HARVEST = COCONUT_DATA.HARVEST;
var PRODUCTION = COCONUT_DATA.PRODUCTION;
var WHAT = COCONUT_DATA.WHAT;
var RECIPES = COCONUT_DATA.RECIPES;
var QUIZ = COCONUT_DATA.QUIZ;
var CHECKS = COCONUT_DATA.CHECKS;
var BANDS = COCONUT_DATA.BANDS;

// ---------- pure logic (shared by browser + node tests) ----------
var BN_DIGITS = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
function bnDigits(s) {
  return String(s).replace(/[0-9]/g, function (d) { return BN_DIGITS[+d]; });
}
function fmtNum(n, lang) {
  var s = Number(n).toLocaleString('en-US');
  return lang === 'bn' ? bnDigits(s) : s;
}
function fmt1(x) {
  var r = Math.round(x * 10) / 10;
  return (r % 1 === 0) ? String(r) : r.toFixed(1);
}

// Daab-water calculator: n daab, typical ~300 ml each (range 200-500 ml).
// Stated assumption, not a measured fact. Returns null for invalid n.
function daabWater(n) {
  if (typeof n !== 'number' || n % 1 !== 0 || n < 1 || n > 24) return null;
  return { count: n, typicalMl: n * 300, lowMl: n * 200, highMl: n * 500 };
}

// Coconut-milk calculator: n mature nuts, kernel 380 g each (assumption;
// BARI Narikel-1 kernel is 370-390 g). Hot water 1:1 with kernel weight;
// expected milk is about the water volume (kitchen rule of thumb).
function milkCalc(n) {
  if (typeof n !== 'number' || n % 1 !== 0 || n < 1 || n > 12) return null;
  var kernel = n * 380;
  return { count: n, kernelG: kernel, waterMl: kernel, milkMl: kernel };
}

// Oil-from-copra calculator: kg copra -> oil kg at 60-65% extraction
// (typical industry extraction range, labelled as such).
function oilCalc(kg) {
  if (typeof kg !== 'number' || isNaN(kg) || kg < 0.5 || kg > 100) return null;
  return { kg: kg, lowKg: Math.round(kg * 0.60 * 100) / 100,
    highKg: Math.round(kg * 0.65 * 100) / 100 };
}

// Meat nutrition: n mature nuts, kernel 380 g each (assumption above).
// Per 100 g USDA FDC 170169: 354 kcal, 33.49 g fat, 9.0 g fibre.
function meatNutrition(n) {
  if (typeof n !== 'number' || n % 1 !== 0 || n < 1 || n > 12) return null;
  var kernel = n * 380;
  return { count: n, kernelG: kernel,
    kcal: Math.round(kernel * 354 / 100),
    fatG: Math.round(kernel * 33.49 / 100 * 10) / 10,
    fibreG: Math.round(kernel * 9.0 / 100 * 10) / 10 };
}

// Maturity checker: 5 checks, each scored 0/1/2. Total 0..10.
// Bands: 0-2 daab, 3-4 almost jhuna, 5-7 jhuna, 8-10 over-mature.
function bandFor(total) {
  if (total <= 2) return 'daab';
  if (total <= 4) return 'almost';
  if (total <= 7) return 'jhuna';
  return 'over';
}
function maturityScore(scores) {
  if (!Array.isArray(scores) || scores.length !== CHECKS.length) return null;
  for (var i = 0; i < scores.length; i++) {
    if (scores[i] !== 0 && scores[i] !== 1 && scores[i] !== 2) return null;
  }
  var total = 0;
  scores.forEach(function (s) { total += s; });
  return { total: total, band: bandFor(total) };
}

// Manual calendar validation: YYYY-MM-DD, real month/day, leap years.
function isLeapYear(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
function daysInMonth(y, m) {
  var dm = [31, isLeapYear(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return dm[m - 1];
}
function isValidDate(str) {
  if (typeof str !== 'string') return false;
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if (!m) return false;
  var y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
  if (y < 1900 || y > 2100 || mo < 1 || mo > 12) return false;
  return d >= 1 && d <= daysInMonth(y, mo);
}

// Price notebook: row {date, market, dozens, total}.
function validatePriceRow(row) {
  if (!row || typeof row !== 'object') return false;
  if (!isValidDate(row.date)) return false;
  if (typeof row.market !== 'string' || row.market.trim().length === 0 || row.market.length > 60) return false;
  if (typeof row.dozens !== 'number' || isNaN(row.dozens) || row.dozens < 0.25 || row.dozens > 100) return false;
  if (typeof row.total !== 'number' || isNaN(row.total) || row.total < 1 || row.total > 100000) return false;
  return true;
}
function pricePerDozen(row) { return row.total / row.dozens; }
function pricePerBanana(row) { return row.total / (row.dozens * 12); }
function priceSummary(rows) {
  var spent = 0, dozens = 0;
  (rows || []).forEach(function (r) { spent += r.total; dozens += r.dozens; });
  return { count: (rows || []).length, totalSpent: Math.round(spent * 100) / 100,
    totalDozens: Math.round(dozens * 100) / 100,
    avgPerDozen: dozens > 0 ? Math.round(spent / dozens * 100) / 100 : 0 };
}

// Recipe scaler: base is 4 servings; servings must be 2, 4, 6 or 8.
function scaleRecipe(recipe, servings) {
  if (!recipe || [2, 4, 6, 8].indexOf(servings) === -1) return null;
  var f = servings / 4;
  return recipe.ingredients.map(function (ing) {
    var q = Math.round(ing.qty * f * 100) / 100;
    return { qty: q, unit: ing.unit, item: ing.item };
  });
}

function filterVarieties(q, type) {
  var needle = (q || '').trim().toLowerCase();
  return VARIETIES.filter(function (v) {
    if (type && type !== 'all' && v.type !== type) return false;
    if (!needle) return true;
    var hay = [v.name.en, v.name.bn, v.origin, v.desc.en, v.desc.bn,
      v.detail.en, v.detail.bn].join(' ').toLowerCase();
    return needle.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  });
}
function filterRecipes(timeCat) {
  if (!timeCat || timeCat === 'all') return RECIPES.slice();
  return RECIPES.filter(function (r) { return r.timeCat === timeCat; });
}

function quizScore(answers) {
  var n = 0;
  for (var i = 0; i < QUIZ.length; i++) {
    if (answers[i] === QUIZ[i].answer) n++;
  }
  return n;
}
function quizExpected() { return QUIZ.map(function (q) { return q.answer; }); }

function validateImport(obj) {
  if (!obj || obj.app !== 'coconut-bd' || !obj.state) return null;
  var s = obj.state;
  var lang = s.lang === 'bn' ? 'bn' : 'en';
  var varIds = VARIETIES.map(function (v) { return v.id; });
  var recIds = RECIPES.map(function (r) { return r.id; });
  var favVarieties = (s.favVarieties || []).filter(function (id) { return varIds.indexOf(id) !== -1; });
  var favRecipes = (s.favRecipes || []).filter(function (id) { return recIds.indexOf(id) !== -1; });
  var notes = [];
  if (Array.isArray(s.notes)) {
    s.notes.forEach(function (nt) {
      if (nt && typeof nt.id === 'string' && typeof nt.text === 'string' &&
          nt.text.trim().length > 0 && nt.text.length <= 500 &&
          isValidDate(nt.date)) {
        notes.push({ id: nt.id, text: nt.text, date: nt.date });
      }
    });
  }
  var prices = [];
  if (Array.isArray(s.prices)) {
    s.prices.forEach(function (p) {
      if (validatePriceRow(p)) prices.push({ date: p.date, market: p.market.trim(), dozens: p.dozens, total: p.total });
    });
  }
  var quizBest = Math.max(0, Math.min(QUIZ.length, parseInt(s.quizBest, 10) || 0));
  return { lang: lang, favVarieties: favVarieties, favRecipes: favRecipes,
    notes: notes, prices: prices, quizBest: quizBest };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { VARIETIES: VARIETIES, NUTRITION_MEAT: NUTRITION_MEAT,
    NUTRITION_WATER: NUTRITION_WATER, STAGES: STAGES,
    FACTS: FACTS, DISTRICTS: DISTRICTS, HARVEST: HARVEST,
    PRODUCTION: PRODUCTION, WHAT: WHAT, RECIPES: RECIPES, QUIZ: QUIZ,
    CHECKS: CHECKS, BANDS: BANDS, bnDigits: bnDigits, fmtNum: fmtNum, fmt1: fmt1,
    daabWater: daabWater, milkCalc: milkCalc, oilCalc: oilCalc,
    meatNutrition: meatNutrition, bandFor: bandFor, maturityScore: maturityScore,
    isLeapYear: isLeapYear, daysInMonth: daysInMonth, isValidDate: isValidDate,
    validatePriceRow: validatePriceRow, pricePerDozen: pricePerDozen,
    pricePerBanana: pricePerBanana, priceSummary: priceSummary,
    scaleRecipe: scaleRecipe, filterVarieties: filterVarieties,
    filterRecipes: filterRecipes, quizScore: quizScore, quizExpected: quizExpected,
    validateImport: validateImport };
}
