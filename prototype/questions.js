// Reviewed by AI only, not by a licensed nurse. Listed in the order they are first shown.
const QUESTIONS = [
 {
  "id": "pneumonia-vs-postop-pain",
  "type": "pair",
  "skill": "New change beats known problem",
  "question": "Who do you see first?",
  "patients": {
   "A": "58-year-old with pneumonia, on day 3 of antibiotics. Oxygen level 93% on 2 L nasal cannula and respiratory rate 18, both unchanged since this morning. Talking comfortably, no shortness of breath.",
   "B": "45-year-old, two hours after open abdominal surgery. Pain has gone from 3 to 6 out of 10 despite IV pain medicine 30 minutes ago. BP 128/76, pulse 88, dressing dry."
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "A is on oxygen, but nothing suggests their breathing is getting worse. Some pain after surgery is expected, but pain that rises despite medicine needs assessing now. It could be a complication such as bleeding, and normal vital signs do not rule that out early on.",
  "change": "Patient A is suddenly confused, and their oxygen level is 86% on the same 2 L.",
  "answer2": "A",
  "why2": "New confusion with a falling oxygen level is a sign of worsening hypoxia. That is an immediate breathing problem and comes before B's pain.",
  "takeaway": "First ask whether airway, breathing or circulation is threatened. If not, see the patient whose condition is changing.",
  "sources": [
   {
    "title": "Open RN Nursing Skills, 11.2 Basic Concepts of Oxygenation",
    "url": "https://wtcs.pressbooks.pub/nursingskills/chapter/11-2-basic-concepts-of-oxygenation/"
   },
   {
    "title": "Nursing Leadership and Management, 2.3 Tools for Prioritizing",
    "url": "https://pressbooks.txst.edu/nursinglm/chapter/2-3-tools-for-prioritizing/"
   }
  ]
 },
 {
  "id": "digoxin-toxicity",
  "type": "sata",
  "skill": "Medicine safety",
  "stem": "A patient with heart failure takes digoxin every day.",
  "question": "Which findings could be signs of digoxin toxicity? Select all that apply.",
  "right": [
   "Nausea and loss of appetite",
   "Yellow-tinted vision or halos around lights",
   "Pulse of 48"
  ],
  "wrong": [
   "Dry, hacking cough",
   "Overgrowth of the gums",
   "Less ankle swelling than last week"
  ],
  "why": "Digoxin toxicity can cause stomach upset, vision changes and a slow or irregular pulse. A dry cough is linked to ACE inhibitors and gum overgrowth to phenytoin. Less swelling suggests treatment is working.",
  "takeaway": "Check the apical pulse for a full minute before giving digoxin. If it is under 60 in an adult, hold the dose and call the provider. Low potassium raises the risk of toxicity.",
  "sources": [
   {
    "title": "MedlinePlus, Digitalis Toxicity",
    "url": "https://medlineplus.gov/ency/article/000165.htm"
   },
   {
    "title": "Open RN Nursing Pharmacology, 6.7 Cardiac Glycosides",
    "url": "https://wtcs.pressbooks.pub/pharmacology2e/chapter/6-7-cardiac-glycosides/"
   },
   {
    "title": "PMC, Spectrum of Digoxin-Induced Ocular Toxicity",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4546820/"
   },
   {
    "title": "MedlinePlus, Phenytoin",
    "url": "https://medlineplus.gov/druginfo/meds/a682022.html"
   },
   {
    "title": "MedlinePlus, ACE Inhibitors",
    "url": "https://medlineplus.gov/ency/patientinstructions/000087.htm"
   }
  ]
 },
 {
  "id": "opioid-sedation",
  "type": "bowtie",
  "skill": "Spot the emergency behind sleepiness",
  "stem": "54-year-old, four hours after a knee replacement. Received IV hydromorphone 30 minutes ago. Now very hard to wake. Respiratory rate 7, oxygen level 87% on room air, BP 108/64, pulse 62, pinpoint pupils.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Opioid-induced respiratory depression"
   ],
   "wrong": [
    "Pulmonary embolism",
    "Hypovolemic shock",
    "Hypoglycemia"
   ]
  },
  "actions": {
   "right": [
    "Open the airway, support breathing and give oxygen",
    "Give naloxone as prescribed"
   ],
   "wrong": [
    "Start a heparin infusion",
    "Let the patient sleep and recheck in an hour",
    "Give IV dextrose"
   ]
  },
  "monitor": {
   "right": [
    "Respiratory rate and effort",
    "Level of sedation"
   ],
   "wrong": [
    "Calf circumference",
    "Urine ketones",
    "Knee range of motion"
   ]
  },
  "why": "A recent IV opioid, slow breathing, pinpoint pupils and being hard to wake point to opioid-induced respiratory depression. Support breathing first and reverse the opioid. Naloxone can wear off before the opioid does, so keep watching breathing and sedation.",
  "takeaway": "Increasing sleepiness often comes before breathing slows. Check sedation, not only pain.",
  "sources": [
   {
    "title": "MedlinePlus, Naloxone Injection",
    "url": "https://medlineplus.gov/druginfo/meds/a612022.html"
   },
   {
    "title": "NCBI Bookshelf, Opioid Toxicity",
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK470415/"
   },
   {
    "title": "PMC, Fatal PCA Adverse Events Continue To Happen",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5132411/"
   }
  ]
 },
 {
  "id": "ppe-on",
  "type": "order",
  "skill": "Infection control",
  "stem": "You are about to enter a room that needs a gown, mask, eye protection and gloves.",
  "question": "Put the steps in order for putting them on. Your hands are already clean.",
  "steps": [
   "Gown",
   "Mask or respirator",
   "Goggles or face shield",
   "Gloves"
  ],
  "why": "Gloves go on last so they can cover the wrists of the gown.",
  "takeaway": "Putting on: gown, mask, eyes, gloves. Work from the body up, and hands last.",
  "sources": [
   {
    "title": "CDC, Sequence for Putting On PPE",
    "url": "https://www.cdc.gov/hai/pdfs/ppe/ppe-sequence.pdf"
   }
  ]
 },
 {
  "id": "chest-pain-vs-angry-family",
  "type": "pair",
  "skill": "Pressure is not priority",
  "question": "Who do you see first?",
  "patients": {
   "A": "66-year-old, one day after hip replacement. Sudden chest pain and shortness of breath that started a few minutes ago. Oxygen level 90% on room air.",
   "B": "70-year-old with chronic heart failure. Ankle swelling that has not changed all week, breathing easily, oxygen level 96% on room air. A scheduled furosemide dose is due now."
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "A",
  "why": "Sudden chest pain and breathlessness after hip surgery could be a pulmonary embolism. B's swelling is expected and stable, and the dose can wait a few minutes.",
  "change": "Patient B's daughter is upset. She says they have waited 40 minutes and asks for the charge nurse. She reports no new symptoms.",
  "answer2": "A",
  "why2": "The daughter's concern deserves a response, and someone else can help her now. Nothing about B's condition has changed, so A is still the emergency.",
  "takeaway": "Waiting time, complaints and routine tasks do not make a patient sicker. Always ask whether the family has noticed a new symptom, because that can change the order.",
  "sources": [
   {
    "title": "CDC, Understanding Your Risk for Healthcare-Associated VTE (Blood Clots)",
    "url": "https://www.cdc.gov/blood-clots/risk-factors/ha-vte.html"
   },
   {
    "title": "Nursing Leadership and Management, 2.3 Tools for Prioritizing",
    "url": "https://pressbooks.txst.edu/nursinglm/chapter/2-3-tools-for-prioritizing/"
   }
  ]
 },
 {
  "id": "two-call-lights",
  "type": "pair",
  "skill": "Critical before urgent",
  "question": "Two call lights go on at once. Who do you go to yourself, right now?",
  "patients": {
   "A": "87-year-old with heart failure, weak and confused, with a bed alarm on. Had a diuretic 30 minutes ago and needs the bathroom.",
   "B": "47-year-old who had a cardioversion yesterday for rapid atrial fibrillation. Now has a fluttering chest, chest pain and shortness of breath."
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "Chest pain and shortness of breath with a possible return of the fast rhythm threaten breathing and circulation, so B is critical. A is urgent because of the fall risk, so call for someone to help A while you go.",
  "change": "Patient A's bed alarm is sounding. A nursing assistant is standing outside A's door.",
  "answer2": "B",
  "why2": "A needs someone this second, and the assistant can be there before you. Tell the assistant to go in and stay with A. B still needs a nurse's assessment, which the assistant cannot do.",
  "takeaway": "When two patients need help at once, ask which one needs a nurse and who else can go to the other.",
  "sources": [
   {
    "title": "Open RN, 2.3 Tools for Prioritizing",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/"
   },
   {
    "title": "Open RN, 3.4 Delegation",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/3-4-delegation/"
   }
  ],
  "credit": {
   "title": "2.3 Tools for Prioritizing",
   "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/",
   "changes": "shortened, with a new second half"
  }
 },
 {
  "id": "critical-lab-call",
  "type": "pair",
  "skill": "Let new results change the plan",
  "question": "Who do you go to next?",
  "patients": {
   "A": "68-year-old, two days after a knee replacement. Ready to go home and waiting for discharge teaching. Their ride comes in 30 minutes.",
   "B": "74-year-old admitted for tiredness. You checked them ten minutes ago: resting, no complaints, vital signs normal. Routine blood work has been sent."
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "A",
  "why": "Neither patient is in danger right now. B was just checked and is stable, and the blood results are not back yet. A has a deadline, so do A's teaching now.",
  "change": "The lab calls. Patient B's hemoglobin is 6.9 g/dL.",
  "answer2": "B",
  "why2": "This is a critical result. B may not be carrying enough oxygen in the blood and could be bleeding. Assess B now and call the provider, who may order a transfusion. The teaching can wait.",
  "takeaway": "A plan is only good until new information arrives. A critical lab result moves that patient ahead of stable patients.",
  "sources": [
   {
    "title": "Open RN, 2.3 Tools for Prioritizing",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/"
   },
   {
    "title": "MedlinePlus, Hemoglobin",
    "url": "https://medlineplus.gov/ency/article/003645.htm"
   }
  ],
  "credit": {
   "title": "2.3 Tools for Prioritizing",
   "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/",
   "changes": "changed patient details, with a new first half"
  }
 },
 {
  "id": "handoff-report",
  "type": "pair",
  "skill": "Hear the trend in report",
  "question": "You just got report from the night nurse. Who do you assess first?",
  "patients": {
   "A": "72-year-old with pneumonia. Oxygen level was 93% on room air last evening. At 5:30 it fell to 88% after a walk to the bathroom, with more crackles. Now 92% on 2 L.",
   "B": "63-year-old, one day after a hip replacement, using a PCA pump for pain. Pain 3 out of 10, awake and talking, vital signs steady all night."
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "A",
  "why": "92% looks fine by itself, but A now needs oxygen to reach it and has more crackles than last night. That trend means their breathing may be getting worse. B is steady.",
  "change": "As you leave the desk, the nursing assistant says Patient B is very hard to wake and breathing 8 times a minute.",
  "answer2": "B",
  "why2": "B may have opioid-induced respiratory depression from the PCA. That is an immediate threat to airway and breathing. Go to B now, stop the PCA, support breathing and call for help. Ask another nurse to check A.",
  "takeaway": "In report, listen for direction as well as numbers: is this patient getting better, worse or staying the same?",
  "sources": [
   {
    "title": "Open RN, 2.3 Tools for Prioritizing",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/"
   },
   {
    "title": "NCBI Bookshelf, Opioid Toxicity",
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK470415/"
   },
   {
    "title": "PMC, Fatal PCA Adverse Events Continue To Happen",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5132411/"
   }
  ],
  "credit": {
   "title": "2.3 Tools for Prioritizing",
   "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/",
   "changes": "changed patient details, with a second patient and a new second half"
  }
 },
 {
  "id": "fast-afib-actions",
  "type": "sata",
  "skill": "Act on an unstable rhythm",
  "stem": "70-year-old with atrial fibrillation, high blood pressure and stage 2 chronic kidney disease. Dizzy, short of breath, chest pain 9 out of 10. Pulse 182 and irregular, respirations 36, BP 152/90, oxygen level 88% on room air. Skin cool and clammy.",
  "question": "Which actions are indicated now, with orders or protocols in place? Select all that apply.",
  "right": [
   "Start oxygen at 2 L by nasal cannula and adjust as ordered",
   "Get a STAT EKG",
   "Make sure there is working IV access",
   "Send blood for a metabolic panel"
  ],
  "wrong": [
   "Lay the bed flat",
   "Give potassium 20 mEq by IV push",
   "Do a full NIH Stroke Scale first"
  ],
  "why": "The patient is short of oxygen and has a dangerously fast rhythm. Call for urgent help. Oxygen, an EKG and IV access come right away, and the patient may need an urgent shock to reset the rhythm. The blood test checks potassium, because a level that is too high or too low can cause rhythm problems, but it must not delay treatment. Never give potassium by IV push, because it can stop the heart. Lying flat can make breathing harder. No face droop, arm weakness or speech trouble is described, so a full stroke scale now would only cause delay.",
  "takeaway": "A fast rhythm with chest pain, shortness of breath or cool, clammy skin means the patient is unstable. Call for help and prepare for cardioversion.",
  "sources": [
   {
    "title": "Open RN, 2.7 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-7-learning-activities/"
   },
   {
    "title": "Open RN, Chapter 2 Answer Key",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/chapter-2/"
   },
   {
    "title": "Open RN, 15.4 Electrolytes",
    "url": "https://wtcs.pressbooks.pub/nursingfundamentals/chapter/15-4-electrolytes/"
   },
   {
    "title": "Open RN, 11.2 Basic Concepts of Oxygenation",
    "url": "https://wtcs.pressbooks.pub/nursingskills/chapter/11-2-basic-concepts-of-oxygenation/"
   },
   {
    "title": "MedlinePlus, Arrhythmias",
    "url": "https://medlineplus.gov/ency/article/001101.htm"
   }
  ],
  "credit": {
   "title": "2.7 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-7-learning-activities/",
   "changes": "shortened, with some actions reworded or left out, and changed to select all that apply"
  }
 },
 {
  "id": "cure-order",
  "type": "order",
  "skill": "Critical, urgent, routine, extra",
  "stem": "Four patients need something at the same time, and you are the only nurse free.",
  "question": "Put them in the order you would respond.",
  "steps": [
   "New shortness of breath and confusion",
   "Incision pain, 9 out of 10, asking for pain medicine",
   "Scheduled amlodipine due, BP 120/80, pulse 68",
   "Can't sleep and would like a back rub"
  ],
  "why": "New shortness of breath with confusion is critical. Severe pain is urgent. A scheduled medicine for a stable patient is routine. A back rub is a kind extra when everyone is safe.",
  "takeaway": "CURE: critical, urgent, routine, extra.",
  "sources": [
   {
    "title": "Open RN, 2.7 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-7-learning-activities/"
   },
   {
    "title": "Open RN, 2.3 Tools for Prioritizing",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/"
   }
  ],
  "credit": {
   "title": "2.7 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-7-learning-activities/",
   "changes": "shortened to four patients, with some details changed, and changed to put in order"
  }
 },
 {
  "id": "low-glucose-vs-copd-baseline",
  "type": "pair",
  "skill": "Judge numbers against the patient's normal",
  "question": "Who do you see first?",
  "patients": {
   "A": "67-year-old with COPD. Oxygen level 90% on 2 L, which is usual for them. Long-standing cough, no new shortness of breath. Prescribed target is 88 to 92%.",
   "B": "24-year-old with type 1 diabetes. Blood sugar 58 mg/dL, shaky and sweating, awake and able to swallow."
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "B has low blood sugar with symptoms, which can get worse quickly and needs fast-acting sugar now. A is at their usual level and inside their target.",
  "change": "Patient A's oxygen level now reads 89%. They feel the same as before.",
  "answer2": "B",
  "why2": "89% is still inside A's target range and A has no new symptoms. B still has an active problem that needs treating now.",
  "takeaway": "Compare a number with the patient's baseline and prescribed target, and check for new symptoms, before deciding it is safe.",
  "sources": [
   {
    "title": "CDC, Treatment of Low Blood Sugar",
    "url": "https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html"
   },
   {
    "title": "Open RN Health Alterations, 6.6 COPD",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/6-6-copd/"
   },
   {
    "title": "CDC, Low Blood Sugar (Hypoglycemia)",
    "url": "https://www.cdc.gov/diabetes/about/low-blood-sugar-hypoglycemia.html"
   }
  ]
 },
 {
  "id": "c-diff-precautions",
  "type": "sata",
  "skill": "Infection control",
  "stem": "There is a C. diff outbreak on your unit. Your patient has diarrhea from a confirmed C. diff infection.",
  "question": "Which precautions do you take? Select all that apply.",
  "right": [
   "Wear a gown and gloves to enter the room",
   "Wash hands with soap and water after care",
   "Keep a stethoscope and BP cuff in the room for this patient only"
  ],
  "wrong": [
   "Wear an N95 respirator",
   "Move the patient to a negative-pressure room",
   "Use alcohol hand rub alone after removing gloves"
  ],
  "why": "C. diff spreads by contact, through spores on hands, surfaces and equipment. Alcohol does not reliably kill or remove the spores, so in an outbreak wash with soap and water. Gloves matter too, because washing may not remove every spore. C. diff is not airborne, so an N95 and a negative-pressure room are not needed.",
  "takeaway": "C. diff on the NCLEX: contact precautions, soap and water, dedicated equipment. At work, follow your unit's hand hygiene policy.",
  "sources": [
   {
    "title": "CDC, C. diff: Facts for Clinicians",
    "url": "https://www.cdc.gov/c-diff/hcp/clinical-overview/index.html"
   },
   {
    "title": "CDC, Clinical Guidance for C. diff Infection Prevention in Acute Care Facilities",
    "url": "https://www.cdc.gov/c-diff/hcp/clinical-guidance/index.html"
   },
   {
    "title": "CDC, Clinical Safety: Hand Hygiene for Healthcare Workers",
    "url": "https://www.cdc.gov/clean-hands/hcp/clinical-safety/index.html"
   }
  ]
 },
 {
  "id": "transfusion-reaction",
  "type": "bowtie",
  "skill": "Stop the cause first",
  "stem": "61-year-old, ten minutes into a red blood cell transfusion. New chills and low back pain. Temperature 38.9 C (102 F), was 36.9 C (98.4 F). BP 88/50, was 124/76. Pulse 118. Urine has turned dark.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Acute hemolytic transfusion reaction"
   ],
   "wrong": [
    "Mild allergic reaction",
    "Transfusion-associated circulatory overload",
    "Febrile non-hemolytic reaction"
   ]
  },
  "actions": {
   "right": [
    "Stop the transfusion",
    "Keep the vein open with normal saline through new tubing"
   ],
   "wrong": [
    "Slow the transfusion and recheck in 15 minutes",
    "Flush the blood left in the tubing into the vein",
    "Give furosemide"
   ]
  },
  "monitor": {
   "right": [
    "Blood pressure and other vital signs",
    "Urine output and color"
   ],
   "wrong": [
    "Bowel sounds",
    "Pupil size",
    "Blood sugar"
   ]
  },
  "why": "Fever, chills, back pain, low blood pressure and dark urine soon after the start of a transfusion suggest red cells are being destroyed. Stop the blood first. New tubing keeps more of the donor blood from going in. Shock and kidney injury are the main dangers, so watch blood pressure and urine.",
  "takeaway": "With any suspected transfusion reaction, stop the blood before you do anything else.",
  "sources": [
   {
    "title": "MedlinePlus, Hemolytic Transfusion Reaction",
    "url": "https://medlineplus.gov/ency/article/001303.htm"
   },
   {
    "title": "Open RN Nursing Advanced Skills, 3.3 Applying the Nursing Process",
    "url": "https://wtcs.pressbooks.pub/nursingadvancedskills/chapter/3-3-applying-the-nursing-process/"
   },
   {
    "title": "PMC, Hemolytic Transfusion Reactions",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3076326/"
   }
  ]
 },
 {
  "id": "mix-insulin",
  "type": "order",
  "skill": "Medicine safety",
  "stem": "You need to draw up NPH (cloudy) and regular (clear) insulin in one syringe. Your hands are clean, the vials are checked and wiped, and the NPH has been rolled.",
  "question": "Put the steps in order.",
  "steps": [
   "Inject air into the NPH vial",
   "Inject air into the regular vial",
   "Draw up the regular insulin",
   "Draw up the NPH insulin"
  ],
  "why": "Drawing up the clear insulin first keeps NPH from getting into the regular vial and contaminating it.",
  "takeaway": "For NPH and regular: air to cloudy, air to clear, draw clear, draw cloudy. Never mix insulin glargine with another insulin.",
  "sources": [
   {
    "title": "MedlinePlus, Giving an Insulin Injection",
    "url": "https://medlineplus.gov/ency/patientinstructions/000660.htm"
   },
   {
    "title": "NDSU Nursing, Drawing Up More Than One Type of Insulin",
    "url": "https://ndsu.edu/pubweb/bismarcknursing/advanced/skill/U004.html"
   },
   {
    "title": "MedlinePlus, Insulin Glargine Injection",
    "url": "https://medlineplus.gov/druginfo/meds/a600027.html"
   }
  ]
 },
 {
  "id": "warfarin-teaching",
  "type": "sata",
  "skill": "Teaching that keeps patients safe",
  "stem": "You are teaching a patient who is going home on warfarin.",
  "question": "Which statements show the patient understands? Select all that apply.",
  "right": [
   "\"I'll keep the amount of leafy greens I eat about the same each week.\"",
   "\"I'll call if my stools turn black.\"",
   "\"I'll tell my dentist that I take warfarin.\""
  ],
  "wrong": [
   "\"I'll take ibuprofen when I get a headache.\"",
   "\"If I miss a dose, I'll take two the next day.\"",
   "\"I can stop taking it once my INR is in range.\""
  ],
  "why": "Steady vitamin K intake keeps the INR steady. Black stools can mean bleeding, and dental work can cause it. Ibuprofen raises bleeding risk, doubling a dose is unsafe, and an INR in range means the dose is working, not that treatment is finished.",
  "takeaway": "With warfarin, aim for consistency: the same diet, the same dose time and regular INR checks.",
  "sources": [
   {
    "title": "MedlinePlus, Warfarin",
    "url": "https://medlineplus.gov/druginfo/meds/a682277.html"
   },
   {
    "title": "MedlinePlus, Taking Warfarin",
    "url": "https://medlineplus.gov/ency/patientinstructions/000292.htm"
   },
   {
    "title": "AHRQ, Blood Thinner Pills: Your Guide to Using Them Safely",
    "url": "https://www.ahrq.gov/patients-consumers/diagnosis-treatment/treatments/btpills/btpills.html"
   }
  ]
 },
 {
  "id": "thyroidectomy-vs-heart-failure",
  "type": "pair",
  "skill": "Airway comes first",
  "question": "Who do you see first?",
  "patients": {
   "A": "39-year-old, five hours after a total thyroidectomy. Sore incision, pain 4 out of 10. Normal voice, breathing easily, dressing dry, neck not swollen.",
   "B": "72-year-old with heart failure. Gained 3 lb since yesterday and is newly short of breath walking to the bathroom. Oxygen level 92% on room air, was 96% yesterday."
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "B's heart failure is getting worse, with new breathlessness and a falling oxygen level. A's soreness is expected and there are no airway warning signs now. A is still in the highest-risk hours for bleeding, so A needs frequent neck and breathing checks.",
  "change": "Patient A says their neck feels tight, and you hear a high-pitched sound when they breathe in.",
  "answer2": "A",
  "why2": "Neck tightness with a high-pitched sound on breathing in (stridor) after thyroid surgery can mean bleeding or swelling that is closing the airway. Stay with A and call the emergency team now, even if the oxygen level still looks normal.",
  "takeaway": "A closing airway comes before a breathing problem that is not immediately life-threatening.",
  "sources": [
   {
    "title": "AHRQ PSNet, Respiratory Distress after Neck Surgery",
    "url": "https://psnet.ahrq.gov/web-mm/respiratory-distress-after-neck-surgery-two-cases-postoperative-cervical-hematoma"
   },
   {
    "title": "American Heart Association, Managing Heart Failure Symptoms",
    "url": "https://heart.org/en/health-topics/heart-failure/warning-signs-of-heart-failure/managing-heart-failure-symptoms"
   }
  ]
 },
 {
  "id": "magnesium-toxicity",
  "type": "sata",
  "skill": "Know the expected from the dangerous",
  "stem": "A pregnant patient with severe preeclampsia is receiving IV magnesium sulfate.",
  "question": "Which findings do you report right away? Select all that apply.",
  "right": [
   "Knee reflexes have disappeared",
   "Respiratory rate of 10",
   "Urine output of 20 mL in the last hour"
  ],
  "wrong": [
   "Feeling warm and flushed",
   "Knee reflexes of 2+",
   "BP of 138/86, was 164/112"
  ],
  "why": "Lost reflexes and slow breathing are signs of magnesium toxicity. The kidneys clear magnesium, so urine output under 30 mL an hour lets it build up. Feeling warm is a common, expected effect, 2+ reflexes are normal, and the lower blood pressure is an improvement, not a sign of toxicity.",
  "takeaway": "On magnesium, keep checking reflexes, breathing and urine output. If you suspect toxicity, stop the infusion, call for help and have calcium gluconate ready.",
  "sources": [
   {
    "title": "NCBI Bookshelf, Magnesium Sulfate",
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK554553/"
   },
   {
    "title": "Open RN Health Promotion, 19.5 High Blood Pressure Disorders of Pregnancy",
    "url": "https://wtcs.pressbooks.pub/healthpromo/chapter/19-5-high-blood-pressure-disorders-of-pregnancy/"
   }
  ]
 },
 {
  "id": "dka",
  "type": "bowtie",
  "skill": "Connect the clues",
  "stem": "19-year-old with type 1 diabetes. Vomiting for two days and stopped taking insulin because they were not eating. Blood sugar 486 mg/dL, deep rapid breathing, fruity breath. BP 96/58, pulse 122, potassium 5.3 mEq/L.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Diabetic ketoacidosis"
   ],
   "wrong": [
    "Hyperosmolar hyperglycemic state",
    "Hypoglycemia",
    "Panic attack"
   ]
  },
  "actions": {
   "right": [
    "Start IV isotonic fluid as prescribed",
    "Start IV regular insulin as prescribed"
   ],
   "wrong": [
    "Give 15 g of fast-acting sugar",
    "Hold all insulin until the patient is eating",
    "Give an oral diabetes medicine"
   ]
  },
  "monitor": {
   "right": [
    "Potassium level",
    "Blood sugar every hour"
   ],
   "wrong": [
    "Cholesterol level",
    "Hemoglobin A1C",
    "Hemoglobin level"
   ]
  },
  "why": "Missed insulin, very high blood sugar, fruity breath and deep rapid breathing point to diabetic ketoacidosis. Fluids treat the dehydration and insulin stops ketones forming. Insulin also moves potassium into cells, so a normal or high level can drop quickly.",
  "takeaway": "In DKA, check potassium before insulin. If it is low, hold the insulin and call the provider. Keep checking, because insulin lowers it.",
  "sources": [
   {
    "title": "MedlinePlus, Diabetic Ketoacidosis",
    "url": "https://medlineplus.gov/ency/article/000320.htm"
   },
   {
    "title": "NCBI Bookshelf, Adult Diabetic Ketoacidosis",
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK560723/"
   },
   {
    "title": "PMC, Hyperglycaemic Crises in Adults With Diabetes: A Consensus Report",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900"
   }
  ]
 },
 {
  "id": "treat-low-glucose",
  "type": "order",
  "skill": "First things first",
  "stem": "A patient with diabetes is shaky and sweating. They are awake and can swallow.",
  "question": "Put your actions in order.",
  "steps": [
   "Check the blood sugar: it is 61 mg/dL",
   "Give 15 g of fast-acting sugar, such as half a cup of juice",
   "Wait 15 minutes and recheck: it is now 84 mg/dL",
   "Give a snack or meal with protein and carbohydrate"
  ],
  "why": "Confirm the low reading, treat it with fast sugar, then recheck after 15 minutes. If it were still under 70, you would repeat the sugar. The snack comes last because foods high in fat or fiber can slow sugar down when it is needed quickly.",
  "takeaway": "15 grams, 15 minutes, recheck. This is only for a patient who can swallow safely.",
  "sources": [
   {
    "title": "CDC, Treatment of Low Blood Sugar",
    "url": "https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html"
   }
  ]
 },
 {
  "id": "delegating-feeding",
  "type": "pair",
  "skill": "Delegate only what is stable and predictable",
  "question": "Which patient can you ask the UAP to help with lunch?",
  "patients": {
   "A": "80-year-old being treated for dehydration, now stable. Eats a regular diet with no swallowing problems. Needs help holding utensils because of arthritis.",
   "B": "68-year-old admitted this morning with a stroke. Hungry and asking for lunch. No swallow screen has been done."
  },
  "options": [
   "A",
   "B",
   "Both",
   "Neither"
  ],
  "answer": "A",
  "why": "Helping a stable patient with no swallowing problem is a routine task with a predictable result. B should have nothing by mouth, including medicines, until they have passed a swallow screen.",
  "change": "During lunch, the UAP reports that Patient A coughs after every sip and now has a wet-sounding voice.",
  "answer2": "Neither",
  "why2": "These are possible signs of aspiration, so A is no longer stable and predictable. Stop the meal, keep A upright and give nothing more by mouth. Assess A yourself now, because the UAP can report findings but cannot assess them, then tell the provider.",
  "takeaway": "Delegation depends on the patient's condition right now, not only on the task.",
  "sources": [
   {
    "title": "Canadian Stroke Best Practices, Swallowing, Nutrition and Oral Care",
    "url": "https://www.strokebestpractices.ca/recommendations/stroke-rehabilitation-delivery/6-swallowing-nutrition-and-oral-care"
   },
   {
    "title": "Open RN Nursing Management, 3.4 Delegation",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/3-4-delegation/"
   },
   {
    "title": "Open RN Nursing Skills, 7.3 Common Conditions of the Head and Neck",
    "url": "https://wtcs.pressbooks.pub/nursingskills/chapter/7-3-common-conditions-of-the-head-and-neck/"
   }
  ]
 }
];
