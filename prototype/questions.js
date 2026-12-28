// Reviewed by AI only, not by a licensed nurse. The page shuffles them.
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
  "brief": {
   "A": "Pneumonia, day 3 of antibiotics. Oxygen 93% on 2 L, unchanged since morning",
   "B": "2 hours after open belly surgery. Pain up from 3 to 6 despite IV medicine"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "Mr. Cole is on oxygen, but nothing suggests his breathing is getting worse. Ms. Reyes is expected to have some pain after surgery, but pain that rises despite medicine needs assessing now. It could be a complication such as bleeding, and normal vital signs do not rule that out early on.",
  "change": "Mr. Cole is suddenly confused, and his oxygen level is 86% on the same 2 L.",
  "answer2": "A",
  "why2": "Mr. Cole's new confusion with a falling oxygen level is a sign of worsening hypoxia. That is an immediate breathing problem and comes before Ms. Reyes's pain.",
  "tempt": {
   "1": {
    "A": "Pneumonia and oxygen sound like a breathing emergency. The clue is \"unchanged since this morning\": nothing is getting worse."
   },
   "2": {
    "B": "Her pain was the answer a moment ago, so it is easy to stay with it. The clue is new confusion with oxygen at 86%."
   }
  },
  "takeaway": "First ask whether airway, breathing or circulation is threatened. If not, see the patient whose condition is changing.",
  "sources": [
   {
    "title": "Open RN Nursing Skills, 11.2 Basic Concepts of Oxygenation",
    "url": "https://wtcs.pressbooks.pub/nursingskills/chapter/11-2-basic-concepts-of-oxygenation/"
   },
   {
    "title": "Open RN, 2.3 Tools for Prioritizing",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/"
   },
   {
    "title": "Merck Manual, Shock",
    "url": "https://www.merckmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock"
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
  "tempt": {
   "Dry, hacking cough": "A cough is a well-known side effect, but of ACE inhibitors, which many heart failure patients also take.",
   "Overgrowth of the gums": "This is a real drug side effect, but it belongs to phenytoin.",
   "Less ankle swelling than last week": "It is a change, so it can look like a warning. Less swelling means the treatment is working."
  },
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
  "tempt": {
   "Pulmonary embolism": "Low oxygen after knee surgery fits. A clot usually makes breathing fast, and this patient breathes 7 times a minute.",
   "Hypovolemic shock": "Sleepiness after surgery can mean blood loss. The clue is a pulse of 62: shock usually makes it fast.",
   "Hypoglycemia": "Low sugar can make a patient hard to wake. It does not explain pinpoint pupils right after an opioid.",
   "Start a heparin infusion": "This treats a clot. The slow breathing and pinpoint pupils point to the opioid.",
   "Let the patient sleep and recheck in an hour": "Sleep after surgery sounds normal. A respiratory rate of 7 and oxygen at 87% can't wait.",
   "Give IV dextrose": "This is for a confirmed low sugar. Do check it, but slow breathing and pinpoint pupils point to the opioid.",
   "Calf circumference": "This looks for a leg clot. The danger now is breathing.",
   "Urine ketones": "These matter in diabetic ketoacidosis, which nothing here suggests.",
   "Knee range of motion": "It fits the surgery, but it can wait until the patient is breathing safely."
  },
  "takeaway": "Increasing sleepiness often comes before breathing slows. Check sedation, not only pain.",
  "sources": [
   {
    "title": "MedlinePlus, Naloxone Injection",
    "url": "https://medlineplus.gov/druginfo/meds/a612022.html"
   },
   {
    "title": "Merck Manual, Opioid Toxicity and Withdrawal",
    "url": "https://www.merckmanuals.com/professional/psychiatric-disorders/opioid-use-disorder/opioid-toxicity-and-withdrawal"
   },
   {
    "title": "AHRQ PSNet, Fatal PCA Opioid-Induced Respiratory Depression",
    "url": "https://psnet.ahrq.gov/web-mm/fatal-patient-controlled-analgesia-pca-opioid-induced-respiratory-depression"
   },
   {
    "title": "MedlinePlus, Pulmonary Embolus",
    "url": "https://medlineplus.gov/ency/article/000132.htm"
   },
   {
    "title": "MedlinePlus, Hypovolemic Shock",
    "url": "https://medlineplus.gov/ency/article/000167.htm"
   },
   {
    "title": "American Nurse, Reversing Opioid-Induced Respiratory Depression",
    "url": "https://www.myamericannurse.com/reversing-opioid-induced-respiratory-depression/"
   },
   {
    "title": "Merck Manual, Overview of Coma and Impaired Consciousness",
    "url": "https://www.merckmanuals.com/professional/neurologic-disorders/coma-and-impaired-consciousness/overview-of-coma-and-impaired-consciousness"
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
  "tempt": "Gloves often feel like the first step because they protect your hands. They go on last here, so they can cover the cuffs of the gown.",
  "takeaway": "Putting on: gown, mask, eyes, gloves. Work from the body up, and hands last.",
  "sources": [
   {
    "title": "CDC, Sequence for Putting On PPE",
    "url": "https://www.cdc.gov/healthcare-associated-infections/media/pdfs/ppe-sequence-p.pdf"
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
  "brief": {
   "A": "1 day after hip replacement. Sudden chest pain and shortness of breath, oxygen 90%",
   "B": "Chronic heart failure. Swelling unchanged, oxygen 96%, furosemide due"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "A",
  "why": "Mr. Okafor's sudden chest pain and breathlessness after hip surgery could be a pulmonary embolism. Mrs. Lindqvist's swelling is expected and stable, and the dose can wait a few minutes.",
  "change": "Mrs. Lindqvist's daughter is upset. She says they have waited 40 minutes and asks for the charge nurse. She reports no new symptoms.",
  "answer2": "A",
  "why2": "The daughter's concern deserves a response, and someone else can help her now. Nothing about Mrs. Lindqvist's condition has changed, so Mr. Okafor is still the emergency.",
  "tempt": {
   "1": {
    "B": "Heart failure sounds serious and the dose is due. The clue is \"has not changed all week\", with easy breathing."
   },
   "2": {
    "B": "An upset family member feels urgent. The clue is \"no new symptoms\": the pressure changed, not the patient."
   }
  },
  "takeaway": "Waiting time, complaints and routine tasks do not make a patient sicker. Always ask whether the family has noticed a new symptom, because that can change the order.",
  "sources": [
   {
    "title": "CDC, Understanding Your Risk for Healthcare-Associated VTE (Blood Clots)",
    "url": "https://www.cdc.gov/blood-clots/risk-factors/ha-vte.html"
   },
   {
    "title": "Open RN, 2.3 Tools for Prioritizing",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/"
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
  "brief": {
   "A": "Heart failure, weak and confused. Bed alarm on, needs the bathroom",
   "B": "Cardioversion yesterday. Fluttering chest, chest pain, shortness of breath"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "Chest pain and shortness of breath with a possible return of the fast rhythm threaten breathing and circulation, so Ms. Vance is critical. Mr. Abbott is urgent because of the fall risk, so call for someone to help him while you go.",
  "change": "Mr. Abbott's bed alarm is sounding. A nursing assistant is standing outside his door.",
  "answer2": "B",
  "why2": "Mr. Abbott needs someone this second, and the assistant can be there before you. Tell the assistant to go in and stay with Mr. Abbott. Ms. Vance still needs a nurse's assessment, which the assistant cannot do.",
  "tempt": {
   "1": {
    "A": "A confused patient with a bed alarm could fall, so it feels urgent. Someone else can keep him safe, but chest pain needs a nurse."
   },
   "2": {
    "A": "The alarm makes it feel like your job right now. The clue is the assistant standing outside his door."
   }
  },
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
   "A": "68-year-old, two days after a knee replacement. Ready to go home and waiting for discharge teaching. His ride comes in 30 minutes.",
   "B": "74-year-old admitted for tiredness. You checked her ten minutes ago: resting, no complaints, vital signs normal. Routine blood work has been sent."
  },
  "brief": {
   "A": "2 days after knee replacement. Waiting for discharge teaching, ride in 30 minutes",
   "B": "Admitted for tiredness. Vital signs normal ten minutes ago, blood work sent"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "A",
  "why": "Neither patient is in danger right now. Mrs. Flores was just checked and is stable, and the blood results are not back yet. Mr. Ito has a deadline, so do his teaching now.",
  "change": "The lab calls. Mrs. Flores's hemoglobin is 6.9 g/dL.",
  "answer2": "B",
  "why2": "This is a critical result. Mrs. Flores may not be carrying enough oxygen in her blood and could be bleeding. Assess her now and call the provider, who may order a transfusion. The teaching can wait.",
  "tempt": {
   "1": {
    "B": "Tiredness with blood work pending feels unfinished. The clue is \"ten minutes ago\": she was just checked and stable."
   },
   "2": {
    "A": "His ride is on the way, so the clock is loud. A hemoglobin of 6.9 is a critical result, and the ride can wait."
   }
  },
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
  "brief": {
   "A": "Pneumonia. Oxygen fell to 88% at 5:30, with more crackles. Now 92% on 2 L",
   "B": "1 day after hip replacement, on a PCA pump. Pain 3, awake, vital signs steady"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "A",
  "why": "92% looks fine by itself, but Mrs. Grant now needs oxygen to reach it and has more crackles than last night. That trend means her breathing may be getting worse. Mr. Silva is steady.",
  "change": "As you leave the desk, the nursing assistant says Mr. Silva is very hard to wake and breathing 8 times a minute.",
  "answer2": "B",
  "why2": "Mr. Silva may have opioid-induced respiratory depression from the PCA. That is an immediate threat to airway and breathing. Go to Mr. Silva now, stop the PCA, support breathing and call for help. Ask another nurse to check Mrs. Grant.",
  "tempt": {
   "1": {
    "B": "A new hip and a PCA pump sound risky. The clue is \"steady all night\", while the other patient is getting worse."
   },
   "2": {
    "A": "Her oxygen was the worry in report. The clue is 8 breaths a minute in a patient who is hard to wake."
   }
  },
  "takeaway": "In report, listen for direction as well as numbers: is this patient getting better, worse or staying the same?",
  "sources": [
   {
    "title": "Open RN, 2.3 Tools for Prioritizing",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/"
   },
   {
    "title": "Merck Manual, Opioid Toxicity and Withdrawal",
    "url": "https://www.merckmanuals.com/professional/psychiatric-disorders/opioid-use-disorder/opioid-toxicity-and-withdrawal"
   },
   {
    "title": "AHRQ PSNet, Fatal PCA Opioid-Induced Respiratory Depression",
    "url": "https://psnet.ahrq.gov/web-mm/fatal-patient-controlled-analgesia-pca-opioid-induced-respiratory-depression"
   },
   {
    "title": "Royal Cornwall Hospitals, Patient Controlled Analgesia Adult Guideline, 2.2.5 Respiratory Depression",
    "url": "https://doclibrary-rcht.cornwall.nhs.uk/DocumentsLibrary/RoyalCornwallHospitalsTrust/Clinical/Pain/PatientControlledAnalgesiaPCAAdultClinicalGuideline.pdf"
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
  "why": "The patient is short of oxygen and has a dangerously fast rhythm. Oxygen, an EKG and IV access come right away. The blood test checks potassium, which can upset the rhythm, but it must not delay treatment. Never give potassium by IV push, because it can stop the heart. Lying flat can make breathing harder. No signs of a stroke are described, so a full stroke scale would only cause delay.",
  "tempt": {
   "Lay the bed flat": "Lying flat is used for some patients with low BP. This BP is 152/90, and lying flat makes shortness of breath worse.",
   "Give potassium 20 mEq by IV push": "Potassium does affect the rhythm. It is never given by IV push, because it can stop the heart.",
   "Do a full NIH Stroke Scale first": "Atrial fibrillation can cause strokes. No face droop, weakness or speech trouble is described, and the unstable rhythm comes first."
  },
  "takeaway": "A fast rhythm with chest pain, shortness of breath or cool, clammy skin means the patient is unstable. Call for help and prepare for a shock to reset the rhythm (cardioversion).",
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
  "tempt": "A pain score of 9 is hard to leave, so it is easy to put it first. New confusion with shortness of breath can mean the brain is short of oxygen.",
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
  "id": "acute-vs-chronic-pain",
  "type": "pair",
  "skill": "Expected or unexpected?",
  "question": "Both patients report pain. Who do you assess first?",
  "patients": {
   "A": "Admitted a few hours ago with acute appendicitis. Reports pain in the lower right belly.",
   "B": "In the hospital for observation because of weakness. Has osteoarthritis and reports the same knee pain she has had for years."
  },
  "brief": {
   "A": "Appendicitis, admitted a few hours ago. Pain in the lower right belly",
   "B": "Here for weakness. Osteoarthritis, with the same knee pain for years"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "A",
  "why": "Acute pain needs assessment first. It can be the first sign that a patient's condition is changing. Mrs. Tran's pain is chronic and has not changed.",
  "change": "Both patients now report nausea and have a slightly raised temperature. Mr. Rossi's pain, pulse and BP have not changed.",
  "answer2": "B",
  "why2": "Nausea and a mild fever are expected with appendicitis. They are not expected with osteoarthritis, so something new is going on with Mrs. Tran. Assess Mrs. Tran promptly, and keep watching Mr. Rossi closely. If that pain spreads or suddenly changes, or the fever or pulse climbs, Mr. Rossi comes first, because the appendix may have burst.",
  "tempt": {
   "1": {
    "B": "Years of pain deserve care too. The clue is \"the same knee pain\": it is chronic and has not changed."
   },
   "2": {
    "A": "Fever and nausea with appendicitis look alarming. They fit what you already know about him, and his pain, pulse and BP have not changed."
   }
  },
  "takeaway": "Ask whether a finding fits what you already know about the patient. The unexpected one needs you sooner.",
  "sources": [
   {
    "title": "Open RN, Nursing Management and Professional Concepts 2e, 2.3 Tools for Prioritizing",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/"
   },
   {
    "title": "Open RN, Health Alterations, 11.5 Appendicitis",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/11-5-appendicitis/"
   },
   {
    "title": "MedlinePlus, Appendicitis",
    "url": "https://medlineplus.gov/ency/article/000256.htm"
   }
  ],
  "credit": {
   "title": "2.3 Tools for Prioritizing",
   "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/",
   "book": "Nursing Management and Professional Concepts 2e",
   "changes": "some patient details added, including that Mr. Rossi's pain and vital signs are unchanged"
  }
 },
 {
  "id": "pain-after-dinner",
  "type": "bowtie",
  "skill": "Pain after a fatty meal",
  "stem": "38-year-old with pain in the upper right belly that spreads to the back, often after fatty food. Tonight it won't stop. Nausea, sweating, lies very still. Pushes your hand away when you press under the right ribs as they breathe in. BP 148/95, pulse 106, temperature 38.1 C (100.6 F), oxygen level 98%. White blood cell count and CRP are high.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Cholecystitis"
   ],
   "wrong": [
    "Kidney stone",
    "Appendicitis",
    "Pneumonia"
   ]
  },
  "actions": {
   "right": [
    "Give pain medicine and antibiotics as prescribed",
    "Prepare the patient for an ultrasound"
   ],
   "wrong": [
    "Offer a high-fat snack to settle the stomach",
    "Encourage a brisk walk",
    "Start oxygen by mask"
   ]
  },
  "monitor": {
   "right": [
    "Temperature and white blood cell count",
    "Pain that gets worse or spreads across the whole belly"
   ],
   "wrong": [
    "Peak flow",
    "Pedal pulses",
    "Urine ketones"
   ]
  },
  "why": "Fatty food makes the gallbladder squeeze, which hurts when it is inflamed. Pain on breathing in while you press under the right ribs is called Murphy's sign. The fever and high white count point to inflammation or infection. An ultrasound looks for stones. If pain spreads across the whole belly, the gallbladder may have burst.",
  "tempt": {
   "Kidney stone": "It also causes severe pain and sweating. Stone pain usually starts in the side or back, and it is not tied to fatty meals.",
   "Appendicitis": "Belly pain, fever and a high white count fit. Appendix pain usually settles in the lower right, not the upper right.",
   "Pneumonia": "Pain on breathing in and fever fit. The clues are oxygen at 98% and pain when you press under the ribs.",
   "Offer a high-fat snack to settle the stomach": "Food can feel comforting, but fat makes the gallbladder squeeze and the pain worse.",
   "Encourage a brisk walk": "Staying active sounds healthy. This patient has a fever and lies very still because it hurts to move.",
   "Start oxygen by mask": "It feels safe to give oxygen. At 98%, it is not needed.",
   "Peak flow": "This shows how fast a patient can blow air out, as in asthma. Nothing here points to the airways.",
   "Pedal pulses": "These check blood flow to the feet, which is not at risk here.",
   "Urine ketones": "These matter in diabetic ketoacidosis, which nothing here suggests."
  },
  "takeaway": "Upper right pain after fatty food, plus fever: think gallbladder.",
  "sources": [
   {
    "title": "Open RN, Health Alterations, 11.17 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/11-16-learning-activities/"
   },
   {
    "title": "Open RN, Health Alterations, Chapter 11 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-11/"
   },
   {
    "title": "Open RN, Health Alterations, 11.6 Cholecystitis",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/11-6-cholecystitis/"
   },
   {
    "title": "MedlinePlus, Acute cholecystitis",
    "url": "https://medlineplus.gov/ency/article/000264.htm"
   },
   {
    "title": "MedlinePlus, Appendicitis",
    "url": "https://medlineplus.gov/ency/article/000256.htm"
   }
  ],
  "credit": {
   "title": "11.17 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthalts/chapter/11-16-learning-activities/",
   "book": "Health Alterations",
   "changes": "reworded and shortened, several questions combined into one bow-tie, with the monitoring items and wrong choices added"
  }
 },
 {
  "id": "vancomycin-trough",
  "type": "one",
  "skill": "Medication safety",
  "stem": "A patient is due for IV vancomycin now. A trough level was ordered before this dose, but the blood has not been drawn yet.",
  "question": "What should you do?",
  "right": [
   "Hold the dose and ask the lab to draw the trough now"
  ],
  "wrong": [
   "Give the dose on time and draw the blood afterward",
   "Give half the dose while you wait",
   "Skip this dose and wait for the next one"
  ],
  "why": "A trough shows the lowest level of the drug, so it has to be drawn just before the next dose. If you give the dose first, the result can't be used to judge whether the amount is safe. Ask the lab to make it a priority so the dose is not late for long.",
  "tempt": {
   "Give the dose on time and draw the blood afterward": "Giving medicine on time is a good habit. Blood drawn after the dose no longer shows the lowest level.",
   "Give half the dose while you wait": "It sounds like a safe middle ground. A nurse can't change a dose without an order, and it would spoil the trough.",
   "Skip this dose and wait for the next one": "It avoids giving too much. Skipping leaves the infection undertreated, when the lab can draw the trough now."
  },
  "takeaway": "Trough first, then the dose.",
  "sources": [
   {
    "title": "Open RN, Nursing Pharmacology 2e, Chapter 3 Answer Key, 3.20",
    "url": "https://wtcs.pressbooks.pub/pharmacology2e/chapter/chapter-3/"
   },
   {
    "title": "Open RN, Nursing Pharmacology 2e, 3.20 Glycopeptides",
    "url": "https://wtcs.pressbooks.pub/pharmacology2e/chapter/3-20-misc-antibacterials-glycopeptides/"
   },
   {
    "title": "Guidelines for Therapeutic Drug Monitoring of Vancomycin: A Systematic Review",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4059638/"
   }
  ],
  "credit": {
   "title": "3.20 Miscellaneous Antibacterials: Glycopeptides",
   "url": "https://wtcs.pressbooks.pub/pharmacology2e/chapter/3-20-misc-antibacterials-glycopeptides/",
   "book": "Nursing Pharmacology 2e",
   "changes": "reworded and shortened, with answer choices added"
  }
 },
 {
  "id": "delegate-to-cna",
  "type": "sata",
  "skill": "Delegation",
  "stem": "You are an RN working with an experienced nursing assistant (CNA). Your patients: a 77-year-old one day after hip surgery, a 42-year-old with asthmatic bronchitis, and a stable 52-year-old after colon surgery.",
  "question": "Which tasks can you give the CNA? Select all that apply.",
  "right": [
   "Turn the hip surgery patient every two hours",
   "Record intake and output",
   "Remind the colon surgery patient to use the incentive spirometer"
  ],
  "wrong": [
   "Check the hip surgery patient's foot pulses with a Doppler",
   "Assess the bronchitis patient's lung sounds",
   "Give Pepcid by IV push"
  ],
  "why": "Turning, measuring and reminding are routine tasks with a clear result to report. Checking pulses and lungs needs a nurse's judgment. IV push medicine is outside a CNA's role.",
  "tempt": {
   "Check the hip surgery patient's foot pulses with a Doppler": "It looks like a simple task with a machine. Judging blood flow after surgery is an assessment, so it stays with the nurse.",
   "Assess the bronchitis patient's lung sounds": "An experienced CNA may hear a change. The clue is the word \"assess\", which means nurse.",
   "Give Pepcid by IV push": "It is a common, familiar medicine. IV push medicine is still outside a CNA's role."
  },
  "takeaway": "You can hand off a task, but not the assessment or the judgment.",
  "sources": [
   {
    "title": "Open RN, Health Alterations, 1.11 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/1-11-learning-activities/"
   },
   {
    "title": "Open RN, Health Alterations, Chapter 1 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-1/"
   }
  ],
  "credit": {
   "title": "1.11 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthalts/chapter/1-11-learning-activities/",
   "book": "Health Alterations",
   "changes": "reworded and shortened, and changed to select all that apply, with tasks from several patients combined"
  }
 },
 {
  "id": "infant-heart-defect",
  "type": "one",
  "skill": "Which finding can't wait?",
  "stem": "Two-month-old with a ventricular septal defect, a hole between the lower chambers of the heart. The parents report poor feeding, and sweating during feeds.",
  "question": "Which finding needs follow-up right away?",
  "right": [
   "Respirations 56 with retractions and nasal flaring"
  ],
  "wrong": [
   "A harsh murmur at the left lower sternal border",
   "Weight below the 10th percentile",
   "Oxygen level 96% on room air"
  ],
  "why": "Retractions and nasal flaring mean the baby is working hard to breathe. It may be a sign that heart failure is getting worse. The murmur and slow weight gain are expected with this defect, and 96% is normal.",
  "tempt": {
   "A harsh murmur at the left lower sternal border": "A harsh murmur sounds alarming. It is the expected sound of this defect.",
   "Weight below the 10th percentile": "Slow growth matters and needs a plan. It is expected with this defect, so it is not today's emergency.",
   "Oxygen level 96% on room air": "Any oxygen number draws the eye. This one is normal."
  },
  "takeaway": "With a known condition, look for the finding that shows trouble now, not the one that explains the diagnosis.",
  "sources": [
   {
    "title": "Open RN, Nursing Health Promotion, 17.7 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthpromo/chapter/17-7-learning-activities/"
   },
   {
    "title": "Open RN, Nursing Health Promotion, Chapter 17 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthpromo/chapter/chapter-17/"
   },
   {
    "title": "MedlinePlus, Ventricular septal defect",
    "url": "https://medlineplus.gov/ency/article/001099.htm"
   }
  ],
  "credit": {
   "title": "17.7 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthpromo/chapter/17-7-learning-activities/",
   "book": "Nursing Health Promotion",
   "changes": "reworded and shortened"
  }
 },
 {
  "id": "start-of-shift-order",
  "type": "order",
  "skill": "Plan the first round",
  "stem": "You are the RN starting your shift. You have report on four patients.",
  "question": "Put them in the order you would see them.",
  "steps": [
   "Stomach surgery yesterday. Systolic BP 88 to 102, pulse 90 to 106, 675 mL of bloody NG drainage",
   "Hip surgery yesterday. Foot on that side is cooler, and you can't feel its pulses",
   "Asthmatic bronchitis. Respirations 24, oxygen level 92% on 2 L, blood gases due at 0800",
   "Colon surgery yesterday. Vital signs checked hourly and normal, pain controlled with a PCA"
  ],
  "why": "Low BP, a fast pulse and bloody drainage suggest internal bleeding, which can kill quickly. A cool foot without pulses may be losing its blood supply. The patient with bronchitis needs a breathing assessment but is holding steady on oxygen. The last patient is stable.",
  "tempt": "\"Breathing first\" makes the bronchitis patient tempting. That patient is holding at 92% on oxygen, while one patient may be bleeding and another may lose a foot.",
  "takeaway": "Active bleeding and a limb without a pulse come before a breathing problem that is stable and being treated. If breathing gets worse, that patient moves up.",
  "sources": [
   {
    "title": "Open RN, Health Alterations, 1.11 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/1-11-learning-activities/"
   },
   {
    "title": "Open RN, Health Alterations, Chapter 1 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-1/"
   },
   {
    "title": "Merck Manual, Acute Limb Ischemia",
    "url": "https://www.merckmanuals.com/professional/cardiovascular-disorders/peripheral-artery-disorders/acute-limb-ischemia"
   }
  ],
  "credit": {
   "title": "1.11 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthalts/chapter/1-11-learning-activities/",
   "book": "Health Alterations",
   "changes": "shortened from six patients to four, and changed to put in order"
  }
 },
 {
  "id": "tb-admission",
  "type": "bowtie",
  "skill": "A cough that lasts",
  "stem": "38-year-old with three weeks of tiredness, night sweats, weight loss and a dry cough. Temperature 38.3 C (101 F), pulse 100, respirations 24. Chest X-ray shows cavities in the right upper lobe. Sputum is positive for acid-fast bacilli.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Active pulmonary tuberculosis"
   ],
   "wrong": [
    "Influenza",
    "COPD",
    "Asthma"
   ]
  },
  "actions": {
   "right": [
    "Place the patient in a negative pressure room",
    "Give isoniazid, rifampin, pyrazinamide and ethambutol as prescribed"
   ],
   "wrong": [
    "Move the patient to a shared room",
    "Wear only a surgical mask in the room",
    "Stop the medicines once the cough is gone"
   ]
  },
  "monitor": {
   "right": [
    "Liver function tests",
    "Changes in vision"
   ],
   "wrong": [
    "Blood sugar every hour",
    "Urine ketones",
    "Digoxin level"
   ]
  },
  "why": "Night sweats, weight loss, lung cavities and a positive acid-fast test point to active TB, which spreads through the air. Staff need a fitted respirator such as an N95. Treatment with these four medicines usually lasts at least six months. These medicines can harm the liver, and ethambutol can affect vision.",
  "tempt": {
   "Influenza": "Fever, tiredness and cough fit. Three weeks of symptoms and cavities on the X-ray do not.",
   "COPD": "A lasting cough fits. Night sweats, fever and a positive acid-fast test do not.",
   "Asthma": "A dry cough can be asthma. Weight loss, fever and lung cavities can't be explained by it.",
   "Move the patient to a shared room": "Beds are often short, but TB spreads through the air to anyone sharing the room.",
   "Wear only a surgical mask in the room": "A mask feels like enough. TB is airborne, so staff need a fitted respirator such as an N95.",
   "Stop the medicines once the cough is gone": "Feeling better feels like a cure. Treatment usually lasts at least six months.",
   "Blood sugar every hour": "Close monitoring sounds careful, but these medicines don't call for hourly blood sugar.",
   "Urine ketones": "These matter in diabetic ketoacidosis, which nothing here suggests.",
   "Digoxin level": "Drug levels are a good thought, but this patient does not take digoxin."
  },
  "takeaway": "Think airborne: negative pressure room and an N95. Then protect the liver and the eyes.",
  "sources": [
   {
    "title": "Open RN, Health Alterations, 6.12 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/6-12-learning-activities/"
   },
   {
    "title": "Open RN, Health Alterations, Chapter 6 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-6/"
   },
   {
    "title": "CDC, Treatment for Drug-Susceptible Tuberculosis Disease",
    "url": "https://www.cdc.gov/tb/hcp/treatment/tuberculosis-disease.html"
   },
   {
    "title": "CDC, Adverse Events During TB Treatment",
    "url": "https://www.cdc.gov/tb/hcp/treatment/adverse-events.html"
   },
   {
    "title": "CDC, Tuberculosis Infection Control",
    "url": "https://www.cdc.gov/tb-healthcare-settings/hcp/infection-control/index.html"
   },
   {
    "title": "CDC, Signs and Symptoms of Flu",
    "url": "https://www.cdc.gov/flu/signs-symptoms/index.html"
   }
  ],
  "credit": {
   "title": "6.12 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthalts/chapter/6-12-learning-activities/",
   "book": "Health Alterations",
   "changes": "reworded and shortened, and several questions combined into one bow-tie, with wrong choices added"
  }
 },
 {
  "id": "levofloxacin-heel-pain",
  "type": "one",
  "skill": "Know the boxed warning",
  "stem": "A patient with pneumonia is taking levofloxacin. Today they tell you they have a new pain just above the heel. It is over the Achilles tendon.",
  "question": "What should you do next?",
  "right": [
   "Hold the levofloxacin and tell the provider"
  ],
  "wrong": [
   "Give the next dose with food",
   "Help the patient stretch the calf and walk it off",
   "Give the dose and check the heel again tomorrow"
  ],
  "why": "Levofloxacin and related antibiotics carry a boxed warning for tendinitis and tendon rupture. Tendon pain means the medicine should stop right away. The provider can choose a different antibiotic. Until then, the patient should rest that leg.",
  "tempt": {
   "Give the next dose with food": "Food helps with an upset stomach. It does nothing for a tendon at risk of tearing.",
   "Help the patient stretch the calf and walk it off": "Stretching helps ordinary stiffness. This tendon is at risk of tearing, so the leg should rest.",
   "Give the dose and check the heel again tomorrow": "The pain is new and may seem minor. Tendon pain on this medicine means stop now, not after another dose."
  },
  "takeaway": "Tendon pain on a drug ending in -floxacin: stop and call.",
  "sources": [
   {
    "title": "Open RN, Nursing Pharmacology 2e, 3.10 Fluoroquinolones",
    "url": "https://wtcs.pressbooks.pub/pharmacology2e/chapter/3-10-fluoroquinolones/"
   },
   {
    "title": "Open RN, Nursing Pharmacology 2e, Chapter 3 Answer Key",
    "url": "https://wtcs.pressbooks.pub/pharmacology2e/chapter/chapter-3/"
   },
   {
    "title": "MedlinePlus, Levofloxacin",
    "url": "https://medlineplus.gov/druginfo/meds/a697040.html"
   },
   {
    "title": "DailyMed, Levofloxacin Label",
    "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ecc5ff4e-9ce4-4778-9b92-c84f6b82b5b4"
   }
  ],
  "credit": {
   "title": "3.10 Fluoroquinolones",
   "url": "https://wtcs.pressbooks.pub/pharmacology2e/chapter/3-10-fluoroquinolones/",
   "book": "Nursing Pharmacology 2e",
   "changes": "reworded and shortened, with answer choices added"
  }
 },
 {
  "id": "too-much-levothyroxine",
  "type": "sata",
  "skill": "Too much or too little?",
  "stem": "A patient had their thyroid removed three months ago and takes levothyroxine every day. You think the dose may be too high.",
  "question": "Which findings fit a dose that is too high? Select all that apply.",
  "right": [
   "Pulse 112",
   "Weight loss even though they eat all the time",
   "Feels hot while wearing shorts in January",
   "Trouble sleeping"
  ],
  "wrong": [
   "Constipation",
   "Dry skin and always feeling cold",
   "Always tired and gaining weight"
  ],
  "why": "Too much thyroid hormone speeds the body up: fast pulse, weight loss, feeling hot, restlessness and poor sleep. Constipation, dry skin, feeling cold, tiredness and weight gain are signs of too little.",
  "tempt": {
   "Constipation": "It is a thyroid symptom, but it comes from too little hormone, which slows the gut.",
   "Dry skin and always feeling cold": "These are thyroid symptoms too, but of too little hormone. Too much makes a patient feel hot.",
   "Always tired and gaining weight": "This is the classic picture of too little hormone. Too much causes weight loss."
  },
  "takeaway": "Too much thyroid hormone runs hot and fast. Too little runs cold and slow.",
  "sources": [
   {
    "title": "Open RN, Health Alterations, 7.9 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/7-9-learning-activities/"
   },
   {
    "title": "Open RN, Health Alterations, Chapter 7 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-7/"
   },
   {
    "title": "MedlinePlus, Levothyroxine",
    "url": "https://medlineplus.gov/druginfo/meds/a682461.html"
   }
  ],
  "credit": {
   "title": "7.9 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthalts/chapter/7-9-learning-activities/",
   "book": "Health Alterations",
   "changes": "reworded and shortened, and changed to select all that apply"
  }
 },
 {
  "id": "crackers-after-bleed",
  "type": "one",
  "skill": "Is it safe to eat yet?",
  "stem": "33-year-old admitted tonight with a probable upper GI bleed after vomiting blood. An endoscopy found an ulcer. BP 108/60, pulse 88, hemoglobin 11 g/dL. The team is still watching for more bleeding and has not cleared them to eat or drink. They feel a little better and ask for crackers and ginger ale.",
  "question": "What is the best response?",
  "right": [
   "Explain that they can't eat or drink until the team is sure the bleeding has stopped"
  ],
  "wrong": [
   "Bring both, since bland food settles the stomach",
   "Bring the ginger ale but not the crackers",
   "Offer ibuprofen first, then a light snack"
  ],
  "why": "Until the team is sure the bleeding has stopped, solid food and clear liquids both wait. The patient may need another procedure. How long depends on what the endoscopy showed. Once they are cleared, start with small sips of clear liquid, then bland food. Ibuprofen makes ulcers and bleeding worse.",
  "tempt": {
   "Bring both, since bland food settles the stomach": "Bland food does help later. The clue is \"has not cleared them to eat or drink\".",
   "Bring the ginger ale but not the crackers": "Clear liquids feel safe. They wait too, because the patient may need another procedure.",
   "Offer ibuprofen first, then a light snack": "It sounds caring, but ibuprofen makes ulcers and bleeding worse."
  },
  "takeaway": "With a possible GI bleed, nothing by mouth until the team clears it.",
  "sources": [
   {
    "title": "Open RN, Health Alterations, 11.17 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/11-16-learning-activities/"
   },
   {
    "title": "Open RN, Health Alterations, Chapter 11 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-11/"
   },
   {
    "title": "Early nutrition after upper gastrointestinal bleeding: systematic review",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11087503/"
   },
   {
    "title": "MedlinePlus, Peptic ulcer",
    "url": "https://medlineplus.gov/ency/article/000206.htm"
   }
  ],
  "credit": {
   "title": "11.17 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthalts/chapter/11-16-learning-activities/",
   "book": "Health Alterations",
   "changes": "reworded and shortened, with answer choices and the team's instructions added"
  }
 },
 {
  "id": "consent-not-ready",
  "type": "one",
  "skill": "Informed consent",
  "stem": "A patient is waiting for a hysterectomy. It is their first surgery. When you bring the consent form, they say, \"I'm not really sure what they are going to do.\"",
  "question": "What should you do first?",
  "right": [
   "Ask the surgeon to come and explain it before the patient signs"
  ],
  "wrong": [
   "Explain the surgery and its risks yourself, then have them sign",
   "Give the ordered midazolam to calm them, then have them sign",
   "Ask a family member to sign instead"
  ],
  "why": "Consent only counts if the patient understands the surgery, and explaining it is the surgeon's job. You can check understanding and speak up for the patient. Midazolam affects thinking, so consent has to come before it.",
  "tempt": {
   "Explain the surgery and its risks yourself, then have them sign": "You may know the surgery well. Explaining it and its risks is the surgeon's job.",
   "Give the ordered midazolam to calm them, then have them sign": "It is ordered, and a first surgery is scary. It affects thinking, so consent has to come first.",
   "Ask a family member to sign instead": "Family often helps with decisions. This patient can decide and needs a clear explanation."
  },
  "takeaway": "Confused about the surgery? Stop, and call the surgeon.",
  "sources": [
   {
    "title": "Open RN, Health Alterations, Chapter 2 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-2/"
   },
   {
    "title": "Open RN, Health Alterations, 2.3 Preoperative Nursing Care",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/2-3-preoperative-nursing-care/"
   }
  ],
  "credit": {
   "title": "Chapter 2 Answer Key",
   "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-2/",
   "book": "Health Alterations",
   "changes": "reworded and shortened, with answer choices added"
  }
 },
 {
  "id": "asthma-red-zone",
  "type": "bowtie",
  "skill": "When the inhaler doesn't help",
  "stem": "13-year-old brought in after sudden trouble breathing during basketball. Chest tightness and wheezing you can hear across the room. Used a salmeterol inhaler at home with no relief. Peak flow 180 L/min (personal best 425). Oxygen level 90% on room air. The family has had colds.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Acute asthma attack"
   ],
   "wrong": [
    "Pulmonary tuberculosis",
    "Panic attack",
    "Heart failure"
   ]
  },
  "actions": {
   "right": [
    "Give albuterol as prescribed",
    "Give oxygen as prescribed"
   ],
   "wrong": [
    "Repeat the salmeterol inhaler",
    "Lay the patient flat",
    "Teach about asthma triggers first"
   ]
  },
  "monitor": {
   "right": [
    "Peak flow",
    "Breath sounds and oxygen level"
   ],
   "wrong": [
    "Blood sugar every hour",
    "Pedal pulses",
    "Urine ketones"
   ]
  },
  "why": "A peak flow of 180 is about 42% of this patient's best. Below 50% is the red zone, which needs quick-relief medicine right away. Salmeterol is a long-acting medicine for control. It does not work fast enough to rescue.",
  "tempt": {
   "Pulmonary tuberculosis": "It affects the lungs, but it builds up over weeks. This started suddenly during basketball.",
   "Panic attack": "Chest tightness and sudden trouble breathing fit. Loud wheezing and a very low peak flow do not.",
   "Heart failure": "It can cause breathlessness. A 13-year-old with sudden wheezing and a low peak flow points to asthma.",
   "Repeat the salmeterol inhaler": "An inhaler sounds right for wheezing. This one is long-acting, so it can't rescue them now.",
   "Lay the patient flat": "Rest sounds right, but lying flat makes breathing harder.",
   "Teach about asthma triggers first": "Teaching matters, once the patient can breathe.",
   "Blood sugar every hour": "Close monitoring sounds careful, but nothing here points to blood sugar.",
   "Pedal pulses": "These check blood flow to the feet, which is not at risk here.",
   "Urine ketones": "These matter in diabetic ketoacidosis, which nothing here suggests."
  },
  "takeaway": "Albuterol rescues. Salmeterol maintains.",
  "sources": [
   {
    "title": "Open RN, Health Alterations, 6.12 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/6-12-learning-activities/"
   },
   {
    "title": "Open RN, Health Alterations, Chapter 6 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-6/"
   },
   {
    "title": "NHLBI, Asthma Action Plan",
    "url": "https://www.nhlbi.nih.gov/sites/default/files/publications/Asthma-Action-Plan-2020_rev_508.pdf"
   },
   {
    "title": "MedlinePlus, Salmeterol",
    "url": "https://medlineplus.gov/druginfo/meds/a695001.html"
   },
   {
    "title": "NHLBI, Managing Exacerbations of Asthma",
    "url": "https://www.nhlbi.nih.gov/files/docs/guidelines/11_sec5_exacerb.pdf"
   }
  ],
  "credit": {
   "title": "6.12 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthalts/chapter/6-12-learning-activities/",
   "book": "Health Alterations",
   "changes": "reworded and shortened, several questions combined into one bow-tie, with oxygen, the monitoring items and wrong choices added"
  }
 },
 {
  "id": "newborn-jaundice",
  "type": "one",
  "skill": "Which finding can't wait?",
  "stem": "A newborn girl, born at 38 weeks, is under phototherapy for jaundice. Her bilirubin has been rising.",
  "question": "Which finding worries you most?",
  "right": [
   "High-pitched cry and hard to wake"
  ],
  "wrong": [
   "Yellow color in the whites of the eyes",
   "More wet diapers than before",
   "Refused one feeding"
  ],
  "why": "A high-pitched cry with lethargy can mean bilirubin is affecting the brain. That is an emergency. Yellow eyes are common with jaundice. More wet diapers is a good sign. One refused feeding needs watching, but it is less urgent.",
  "tempt": {
   "Yellow color in the whites of the eyes": "It looks striking, but it is common with jaundice.",
   "More wet diapers than before": "Any change can look like a warning. This one is good, because it shows she is well hydrated.",
   "Refused one feeding": "Poor feeding does need watching. One feeding is less urgent than a change in cry and alertness."
  },
  "takeaway": "In a jaundiced newborn, a change in cry or alertness is an emergency.",
  "sources": [
   {
    "title": "Open RN, Nursing Health Promotion, 12.8 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthpromo/chapter/12-8-learning-activities/"
   },
   {
    "title": "Open RN, Nursing Health Promotion, Chapter 12 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthpromo/chapter/chapter-12/"
   },
   {
    "title": "MedlinePlus, Bilirubin encephalopathy",
    "url": "https://medlineplus.gov/ency/article/007309.htm"
   }
  ],
  "credit": {
   "title": "12.8 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthpromo/chapter/12-8-learning-activities/",
   "book": "Nursing Health Promotion",
   "changes": "reworded and shortened"
  }
 },
 {
  "id": "radioactive-iodine",
  "type": "sata",
  "skill": "Going home safely",
  "stem": "A patient with thyroid cancer has just swallowed a capsule of radioactive iodine and is going home.",
  "question": "What should you teach? Select all that apply.",
  "right": [
   "Keep your distance from others, especially pregnant people, for as long as your team says",
   "Flush the toilet more than once after you use it",
   "Wash your laundry separately",
   "Don't share cups or utensils"
  ],
  "wrong": [
   "It is fine to hug and hold small children tonight",
   "Take a crowded bus home",
   "Share a bed as usual"
  ],
  "why": "For days after treatment, the patient's body and body fluids give off radiation. Distance and separate items protect other people. Some limits, such as sleeping apart, can last longer than a week. The care team sets how many days, because it depends on the dose.",
  "tempt": {
   "It is fine to hug and hold small children tonight": "The patient may feel well. Their body gives off radiation, so children need distance, just as pregnant people do.",
   "Take a crowded bus home": "It is an easy way home, but it puts other people close by for the whole ride.",
   "Share a bed as usual": "It feels harmless. Hours of close contact add up, so sleeping apart is part of the plan."
  },
  "takeaway": "After radioactive iodine: keep your distance, flush two or three times, and share nothing.",
  "sources": [
   {
    "title": "Open RN, Health Alterations, 7.9 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/7-9-learning-activities/"
   },
   {
    "title": "Open RN, Health Alterations, Chapter 7 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-7/"
   },
   {
    "title": "MedlinePlus, Radioiodine therapy",
    "url": "https://medlineplus.gov/ency/article/007702.htm"
   },
   {
    "title": "NRC, Regulatory Guide 8.39",
    "url": "https://www.nrc.gov/docs/ML1923/ML19232A081.pdf"
   }
  ],
  "credit": {
   "title": "7.9 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthalts/chapter/7-9-learning-activities/",
   "book": "Health Alterations",
   "changes": "reworded and shortened, changed to select all that apply, with going home and the wrong choices added"
  }
 },
 {
  "id": "flank-pain",
  "type": "bowtie",
  "skill": "Sudden flank pain",
  "stem": "32-year-old with right flank pain that came on suddenly and has been getting worse for four hours. Pale and sweating. BP 140/90, pulse 120, respirations 26, temperature 37.2 C (99 F). Tender over the right flank and very dehydrated.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Kidney stone"
   ],
   "wrong": [
    "Appendicitis",
    "Cholecystitis",
    "Diverticulitis"
   ]
  },
  "actions": {
   "right": [
    "Give pain medicine as prescribed",
    "Give fluids as ordered"
   ],
   "wrong": [
    "Limit fluids to rest the kidneys",
    "Offer spinach and nuts as a snack",
    "Wait for the CT result before treating the pain"
   ]
  },
  "monitor": {
   "right": [
    "Urine output and blood in the urine",
    "Temperature, for signs of infection"
   ],
   "wrong": [
    "Peak flow",
    "Pedal pulses",
    "Bilirubin level"
   ]
  },
  "why": "Sudden, severe flank pain is typical of a kidney stone. The pain is intense, so treat it early. Fluids correct the dehydration. A blocked kidney can become infected, so watch for fever and falling urine output.",
  "tempt": {
   "Appendicitis": "It is also on the right. Appendix pain usually settles in the lower right belly, not the flank.",
   "Cholecystitis": "It is also right-sided. Gallbladder pain sits under the ribs in front, often after fatty food.",
   "Diverticulitis": "It causes belly pain, usually in the lower left and often with a fever.",
   "Limit fluids to rest the kidneys": "Resting an organ sounds logical. The clue is \"very dehydrated\": this patient needs fluid.",
   "Offer spinach and nuts as a snack": "They are healthy foods, but both are high in oxalate, which can form stones.",
   "Wait for the CT result before treating the pain": "It feels careful to be sure first. The pain is severe, and treating it doesn't have to wait.",
   "Peak flow": "This shows how fast a patient can blow air out, as in asthma. The fast breathing here fits severe pain.",
   "Pedal pulses": "These check blood flow to the feet, which is not at risk here.",
   "Bilirubin level": "This fits a gallbladder or liver problem, not flank pain."
  },
  "takeaway": "Flank pain: control it, treat dehydration, and watch the urine and the temperature.",
  "sources": [
   {
    "title": "Open RN, Health Alterations, 8.14 Learning Activities",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/8-14-learning-activities/"
   },
   {
    "title": "Open RN, Health Alterations, Chapter 8 Answer Key",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/chapter-8/"
   },
   {
    "title": "Merck Manual, Urinary Calculi",
    "url": "https://www.merckmanuals.com/professional/genitourinary-disorders/urinary-calculi/urinary-calculi"
   },
   {
    "title": "NIDDK, Treatment for Kidney Stones",
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/treatment"
   },
   {
    "title": "MedlinePlus, Appendicitis",
    "url": "https://medlineplus.gov/ency/article/000256.htm"
   },
   {
    "title": "MedlinePlus, Diverticulitis",
    "url": "https://medlineplus.gov/ency/article/000257.htm"
   }
  ],
  "credit": {
   "title": "8.14 Learning Activities",
   "url": "https://wtcs.pressbooks.pub/healthalts/chapter/8-14-learning-activities/",
   "book": "Health Alterations",
   "changes": "reworded and shortened, several questions combined into one bow-tie, with some answer choices and the monitoring items added"
  }
 },
 {
  "id": "low-glucose-vs-copd-baseline",
  "type": "pair",
  "skill": "Judge numbers against the patient's normal",
  "question": "Who do you see first?",
  "patients": {
   "A": "67-year-old with COPD. Oxygen level 90% on 2 L, which is usual for him. Long-standing cough, no new shortness of breath. Prescribed target is 88 to 92%.",
   "B": "24-year-old with type 1 diabetes. Blood sugar 58 mg/dL, shaky and sweating, awake and able to swallow."
  },
  "brief": {
   "A": "COPD. Oxygen 90% on 2 L, usual for him. Target 88 to 92%",
   "B": "Type 1 diabetes. Blood sugar 58, shaky and sweating, able to swallow"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "Kai has low blood sugar with symptoms, which can get worse quickly and needs fast-acting sugar now. Mr. Haddad is at his usual level and inside his target.",
  "change": "Mr. Haddad's oxygen level now reads 89%. He feels the same as before.",
  "answer2": "B",
  "why2": "89% is still inside Mr. Haddad's target range, with no new symptoms. Kai still has an active problem that needs treating now.",
  "tempt": {
   "1": {
    "A": "90% looks low, so it pulls your eye. The clue is \"usual for him\", inside his target of 88 to 92%."
   },
   "2": {
    "A": "The number dropped, so it feels like a change. 89% is still in his target, and he feels the same."
   }
  },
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
  "tempt": {
   "Wear an N95 respirator": "More protection sounds safer. C. diff spreads by contact, not through the air.",
   "Move the patient to a negative-pressure room": "It sounds right for an outbreak, but these rooms are for airborne germs. C. diff is not one.",
   "Use alcohol hand rub alone after removing gloves": "It is the usual quick step. Alcohol does not reliably kill or remove the spores."
  },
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
  "tempt": {
   "Mild allergic reaction": "It can also start early in a transfusion. It causes itching and hives, not low BP and dark urine.",
   "Transfusion-associated circulatory overload": "It is also a transfusion emergency. Too much fluid usually raises BP, and this BP fell to 88/50.",
   "Febrile non-hemolytic reaction": "Fever and chills fit. Low BP and dark urine point to red cells being destroyed.",
   "Slow the transfusion and recheck in 15 minutes": "It feels like a careful middle step. Every extra drop can do more harm, so stop the blood.",
   "Flush the blood left in the tubing into the vein": "Flushing is routine. Here it pushes more of the donor blood into the patient.",
   "Give furosemide": "It may be ordered later to protect the kidneys. At 88/50, stop the blood and give saline first.",
   "Bowel sounds": "A routine check, but the dangers here are shock and kidney injury.",
   "Pupil size": "It is part of a brain check. The dangers here are shock and kidney injury.",
   "Blood sugar": "A quick test that is easy to add, but nothing here points to it."
  },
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
    "title": "PMC, Blood Transfusion Reactions: A Comprehensive Review",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9144124/"
   },
   {
    "title": "Merck Manual, Complications of Transfusion",
    "url": "https://www.merckmanuals.com/professional/hematology/transfusion-medicine/complications-of-transfusion"
   },
   {
    "title": "Open RN Nursing Advanced Skills, 3.2 Basic Concepts",
    "url": "https://wtcs.pressbooks.pub/nursingadvancedskills/chapter/3-2-basic-concepts/"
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
  "tempt": "It is easy to mix up which vial gets air first and which is drawn first. Air goes into cloudy first, but clear is drawn first, so NPH never gets into the regular vial.",
  "takeaway": "For NPH and regular: air to cloudy, air to clear, draw clear, draw cloudy. Never mix insulin glargine with another insulin.",
  "sources": [
   {
    "title": "MedlinePlus, Giving an Insulin Injection",
    "url": "https://medlineplus.gov/ency/patientinstructions/000660.htm"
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
  "tempt": {
   "\"I'll take ibuprofen when I get a headache.\"": "It is an everyday medicine. With warfarin, it raises the risk of bleeding.",
   "\"If I miss a dose, I'll take two the next day.\"": "Catching up sounds responsible. A double dose is unsafe.",
   "\"I can stop taking it once my INR is in range.\"": "In range sounds like finished. It means the dose is working."
  },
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
  "brief": {
   "A": "5 hours after thyroid removal. Pain 4, normal voice, breathing easily",
   "B": "Heart failure. Up 3 lb, newly short of breath walking, oxygen 92%, was 96%"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "Mr. Diaz's heart failure is getting worse, with new breathlessness and a falling oxygen level. Ms. Park's soreness is expected and there are no airway warning signs now. Ms. Park is still in the highest-risk hours for bleeding, so she needs frequent neck and breathing checks.",
  "change": "Ms. Park says her neck feels tight, and you hear a high-pitched sound when she breathes in.",
  "answer2": "A",
  "why2": "Neck tightness with a high-pitched sound on breathing in (stridor) after thyroid surgery can mean bleeding or swelling that is closing the airway. Stay with Ms. Park and call the emergency team now, even if the oxygen level still looks normal.",
  "tempt": {
   "1": {
    "A": "Neck surgery makes you think airway. The clues are a normal voice, easy breathing and no swelling."
   },
   "2": {
    "B": "His breathing was the priority a moment ago. A high-pitched sound on breathing in means her airway may be closing, which is faster."
   }
  },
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
  "tempt": {
   "Feeling warm and flushed": "It is a new symptom from the drug, but a common and expected one.",
   "Knee reflexes of 2+": "Reflexes are the thing to check, and 2+ is normal. Lost reflexes are the warning.",
   "BP of 138/86, was 164/112": "It is a big change, but in the right direction."
  },
  "takeaway": "On magnesium, keep checking reflexes, breathing and urine output. If you suspect toxicity, stop the infusion, call for help and have calcium gluconate ready.",
  "sources": [
   {
    "title": "DailyMed, Magnesium Sulfate Label",
    "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=752f55bb-c4ca-4545-94b3-3deea66888d4"
   },
   {
    "title": "AHRQ, Safe Medication Administration: Magnesium Sulfate",
    "url": "https://www.ahrq.gov/patient-safety/settings/labor-delivery/perinatal-care/modules/strategies/medication/tool-safe-mgso4.html"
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
  "tempt": {
   "Hyperosmolar hyperglycemic state": "Very high sugar and dehydration fit. Fruity breath and deep rapid breathing point to high ketones, which are not typical of this state.",
   "Hypoglycemia": "Diabetes with vomiting and no food makes it a fair thought. The blood sugar is 486.",
   "Panic attack": "Fast breathing and a fast pulse fit. Fruity breath and a sugar of 486 do not.",
   "Give 15 g of fast-acting sugar": "This is the rule for low sugar. Here it is 486.",
   "Hold all insulin until the patient is eating": "Not eating makes insulin feel risky. Stopping insulin can cause DKA, and insulin treats it.",
   "Give an oral diabetes medicine": "It lowers sugar in type 2 diabetes. This patient makes little or no insulin and needs it by IV.",
   "Cholesterol level": "It matters in long-term diabetes care, not in this emergency.",
   "Hemoglobin A1C": "It shows the average over about three months. You need to know what is happening this hour.",
   "Hemoglobin level": "It is easy to confuse with A1C, and it does not track this emergency."
  },
  "takeaway": "In DKA, check potassium before insulin. If it is low, hold the insulin and call the provider. Keep checking, because insulin lowers it.",
  "sources": [
   {
    "title": "MedlinePlus, Diabetic Ketoacidosis",
    "url": "https://medlineplus.gov/ency/article/000320.htm"
   },
   {
    "title": "CDC, Type 1 Diabetes",
    "url": "https://www.cdc.gov/diabetes/about/about-type-1-diabetes.html"
   },
   {
    "title": "CDC, A1C Test",
    "url": "https://www.cdc.gov/diabetes/diabetes-testing/prediabetes-a1c-test.html"
   },
   {
    "title": "PMC, Hyperglycaemic Crises in Adults With Diabetes: A Consensus Report",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900"
   },
   {
    "title": "MedlinePlus, Diabetic Hyperglycemic Hyperosmolar Syndrome",
    "url": "https://medlineplus.gov/ency/article/000304.htm"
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
  "tempt": "Shaking makes you want to give sugar at once, or a full meal. Here you can check first, then fast sugar, then recheck. The snack comes last because it works slowly.",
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
  "brief": {
   "A": "Dehydration, now stable. No swallowing problems, arthritis in the hands",
   "B": "Stroke, admitted this morning. Hungry, no swallow screen done"
  },
  "options": [
   "A",
   "B",
   "Both",
   "Neither"
  ],
  "answer": "A",
  "why": "Mrs. Bell is stable and has no swallowing problem, so helping with lunch is a routine task with a predictable result. Mr. Novak should have nothing by mouth, including medicines, until he has passed a swallow screen.",
  "change": "During lunch, the UAP reports that Mrs. Bell coughs after every sip and now has a wet-sounding voice.",
  "answer2": "Neither",
  "why2": "These are possible signs of aspiration, so Mrs. Bell is no longer stable and predictable. Stop the meal, keep Mrs. Bell upright and give nothing more by mouth. Assess her yourself now, because the UAP can report findings but cannot assess her, then tell the provider.",
  "tempt": {
   "1": {
    "B": "He is hungry and asking. The clue is \"no swallow screen\": with a new stroke, he could choke.",
    "Both": "Helping with meals is a common UAP task. One of these patients has had no swallow screen since his stroke.",
    "Neither": "It feels safer to keep it all yourself. Mrs. Bell is stable with no swallowing problem, so you can hand this off."
   },
   "2": {
    "A": "She was safe to feed a moment ago. Coughing after sips and a wet voice mean that has changed.",
    "B": "With one patient off the list, the other looks like the answer. He still has had no swallow screen.",
    "Both": "Both need lunch, but now both have a swallowing risk."
   }
  },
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
   },
   {
    "title": "American Stroke Association, Trouble Swallowing After Stroke",
    "url": "https://www.stroke.org/en/about-stroke/effects-of-stroke/physical-effects/dysphagia"
   }
  ]
 },
 {
  "id": "chest-pressure-vs-groin-bleed",
  "type": "pair",
  "skill": "Bleeding can't wait",
  "question": "Who do you see first?",
  "patients": {
   "A": "64-year-old, two hours after a cardiac catheterization through the right groin. Lying flat as ordered. Groin dressing dry and soft, foot warm, pulses the same as before.",
   "B": "70-year-old admitted with angina. Reports new chest pressure, 5 out of 10, that started five minutes ago while resting. Oxygen level 95%."
  },
  "brief": {
   "A": "2 hours after heart catheter through the groin. Dressing dry, foot warm",
   "B": "Angina. New chest pressure at rest, started five minutes ago"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "New chest pressure at rest can mean the heart is not getting enough blood (unstable angina). Mr. Chen needs an EKG and vital signs now. Ms. Alvarez's groin and foot are as expected.",
  "change": "Ms. Alvarez calls out that the bed feels wet. Bright red blood is soaking through the groin dressing.",
  "answer2": "A",
  "why2": "This is heavy bleeding from where the catheter went in. Press firmly on the site and call for help. Ask another nurse to go to Mr. Chen.",
  "tempt": {
   "1": {
    "A": "A fresh procedure through an artery sounds risky. The clue is a dry, soft site and a warm foot."
   },
   "2": {
    "B": "Chest pain was the answer a moment ago. Mr. Chen still needs a nurse, but Ms. Alvarez is bleeding now."
   }
  },
  "takeaway": "Heavy bleeding comes first: apply pressure and call for help.",
  "sources": [
   {
    "title": "Open RN Health Alterations, 5.7 Coronary Artery Disease",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/5-7-coronary-artery-disease/"
   },
   {
    "title": "MedlinePlus, Cardiac catheterization",
    "url": "https://medlineplus.gov/ency/article/003419.htm"
   },
   {
    "title": "MedlinePlus, Cardiac catheterization, discharge",
    "url": "https://medlineplus.gov/ency/patientinstructions/000096.htm"
   },
   {
    "title": "MedlinePlus, Bleeding",
    "url": "https://medlineplus.gov/ency/article/000045.htm"
   },
   {
    "title": "Open RN Nursing Management, 2.3 Tools for Prioritizing",
    "url": "https://wtcs.pressbooks.pub/nursingmpc/chapter/2-3-tools-for-prioritizing/"
   }
  ]
 },
 {
  "id": "tonsillectomy-swallowing",
  "type": "pair",
  "skill": "Spot hidden bleeding",
  "question": "Which child do you see first?",
  "patients": {
   "A": "6-year-old, four hours after a tonsillectomy. Says the throat hurts. Taking small sips of water. Pulse 96, same as before.",
   "B": "4-year-old with vomiting and diarrhea. No urine for 10 hours, dry mouth, no tears, very sleepy."
  },
  "brief": {
   "A": "Four hours after tonsil surgery. Sore throat, sipping water, pulse 96",
   "B": "Vomiting and diarrhea. No urine for 10 hours, very sleepy"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "Leo has signs of serious dehydration, which can lead to shock in a young child. Mia's sore throat is expected and nothing has changed.",
  "change": "Mia is now swallowing over and over, even while dozing, and her pulse is 128.",
  "answer2": "A",
  "why2": "Swallowing again and again after a tonsillectomy can mean Mia is bleeding and swallowing the blood. A rising pulse fits blood loss. Stay with Mia, look at the throat and call the surgeon now.",
  "tempt": {
   "1": {
    "A": "Surgery today sounds more urgent than a stomach bug. The clue is Leo's 10 hours without urine and his sleepiness."
   },
   "2": {
    "B": "Leo was the sicker child a moment ago. Mia's change can mean bleeding, which can get dangerous fast."
   }
  },
  "takeaway": "After a tonsillectomy, frequent swallowing means look for bleeding.",
  "sources": [
   {
    "title": "Open RN Nursing Health Promotion, 15.7 Tonsillitis",
    "url": "https://wtcs.pressbooks.pub/healthpromo/chapter/15-7-pharyngitis-tonsillitis-adenoiditis/"
   },
   {
    "title": "MedlinePlus, Tonsillectomy",
    "url": "https://medlineplus.gov/ency/article/003013.htm"
   },
   {
    "title": "MedlinePlus, Tonsil and adenoid removal, discharge",
    "url": "https://medlineplus.gov/ency/patientinstructions/000155.htm"
   },
   {
    "title": "MedlinePlus, Dehydration",
    "url": "https://medlineplus.gov/ency/article/000982.htm"
   }
  ]
 },
 {
  "id": "suicide-risk-sudden-calm",
  "type": "pair",
  "skill": "Safety before comfort",
  "question": "Who do you see first?",
  "patients": {
   "A": "45-year-old admitted with depression. Told the night nurse, \"I've been thinking about how I would do it.\"",
   "B": "33-year-old with an anxiety disorder, pacing the hall and asking to talk. Says her heart is racing, as it did during earlier panic attacks."
  },
  "brief": {
   "A": "Depression. Told the night nurse about thinking how to do it",
   "B": "Anxiety disorder. Pacing, racing heart like earlier panic attacks"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "A",
  "why": "Thinking about a method is a warning sign of suicide, so Mr. Owens needs a nurse with him now. Ms. Kim is distressed and needs care soon, and another staff member can stay with her.",
  "change": "Mr. Owens now says he feels calm and fine, and gives his watch to another patient.",
  "answer2": "A",
  "why2": "Sudden calm and giving away belongings are warning signs, so the risk may be higher now. Stay with Mr. Owens, ask him directly about suicide and follow your unit's safety precautions.",
  "tempt": {
   "1": {
    "B": "Pacing and a racing heart are loud and visible. The quiet statement about a plan is the bigger danger."
   },
   "2": {
    "B": "Mr. Owens says he feels fine, so it is easy to move on. Sudden calm with gift-giving is a warning."
   }
  },
  "takeaway": "Sudden calm or giving things away can raise suicide risk. Ask directly and stay.",
  "sources": [
   {
    "title": "MedlinePlus, Suicide and suicidal behavior",
    "url": "https://medlineplus.gov/ency/article/001554.htm"
   },
   {
    "title": "Open RN Mental Health and Community Concepts, 1.6 Establishing Safety",
    "url": "https://wtcs.pressbooks.pub/nursingmhcc/chapter/1-6-safety/"
   }
  ]
 },
 {
  "id": "chest-tube-vs-confusion",
  "type": "pair",
  "skill": "Breathing beats a new change",
  "question": "Who do you see first?",
  "patients": {
   "A": "59-year-old, one day after lung surgery, with a chest tube. The water level in the drainage system rises and falls with breathing. Breathing easily, oxygen level 95%.",
   "B": "78-year-old with a urinary tract infection. Newly confused this morning. Temperature 38.3 C (101 F), pulse 112, BP 98/60."
  },
  "brief": {
   "A": "Chest tube after lung surgery. Water level moving with breaths, oxygen 95%",
   "B": "Urine infection. Newly confused, temperature 38.3, pulse 112"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "B",
  "why": "New confusion, fever, a fast pulse and low BP in someone with an infection can mean sepsis. Mr. Hale's water level moving with breaths is expected.",
  "change": "Mr. Hale is suddenly very short of breath. His oxygen level is 84%, and his windpipe has shifted to one side.",
  "answer2": "A",
  "why2": "These are signs of a tension pneumothorax, where trapped air presses on the heart and lungs. It is an emergency. Go to Mr. Hale, give oxygen, check the tube for kinks and call the rapid response team.",
  "tempt": {
   "1": {
    "A": "A chest tube looks serious. The clue is that the water moves with breathing and he is comfortable."
   },
   "2": {
    "B": "Possible sepsis is urgent. A shifted windpipe with oxygen at 84% is the more immediate danger."
   }
  },
  "takeaway": "A shifted windpipe and sudden breathlessness mean an emergency right now.",
  "sources": [
   {
    "title": "Open RN Advanced Skills, 6.2 Chest Tubes",
    "url": "https://wtcs.pressbooks.pub/nursingadvancedskills/chapter/6-2-basic-concepts/"
   },
   {
    "title": "Open RN Advanced Skills, 6.3 Chest Tube Care",
    "url": "https://wtcs.pressbooks.pub/nursingadvancedskills/chapter/6-3-nursing-responsibilities-for-clients-with-chest-tube-drainage-systems/"
   },
   {
    "title": "Open RN Advanced Skills, 6.4 Troubleshooting",
    "url": "https://wtcs.pressbooks.pub/nursingadvancedskills/chapter/6-4-troubleshooting-problems-and-complications/"
   },
   {
    "title": "MedlinePlus, Sepsis",
    "url": "https://medlineplus.gov/ency/article/000666.htm"
   }
  ]
 },
 {
  "id": "high-potassium-bad-sample",
  "type": "pair",
  "skill": "Trust the patient's signs",
  "question": "Who do you see first?",
  "patients": {
   "A": "66-year-old with kidney disease who missed dialysis. Potassium 6.8 mEq/L. The heart monitor shows tall, peaked T waves.",
   "B": "71-year-old taking furosemide. Potassium 3.4 mEq/L this morning. No weakness or cramps, steady pulse."
  },
  "brief": {
   "A": "Missed dialysis. Potassium 6.8, peaked T waves",
   "B": "Takes furosemide. Potassium 3.4, no symptoms"
  },
  "options": [
   "A",
   "B"
  ],
  "answer": "A",
  "why": "High potassium with EKG changes can turn into a deadly rhythm at any moment. Ms. Lane's level is only slightly low and she has no symptoms.",
  "change": "The lab calls. Mr. Yusuf's blood sample was damaged, which can make potassium read falsely high. They want a new sample.",
  "answer2": "A",
  "why2": "The number may be wrong, but the peaked T waves are still there and he missed dialysis. Treat him as at risk: see him, keep him on the monitor, call the provider and get the new sample.",
  "tempt": {
   "1": {
    "B": "A low potassium on a water pill is a real concern. It is slight, and she has no symptoms."
   },
   "2": {
    "B": "If the result is wrong, the worry seems gone. The heart monitor has not changed."
   }
  },
  "takeaway": "A doubtful lab result does not cancel a worrying heart tracing.",
  "sources": [
   {
    "title": "Clinical and ECG presentations of patients with high potassium (CC BY 4.0)",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9137132/"
   },
   {
    "title": "MedlinePlus, High potassium level",
    "url": "https://medlineplus.gov/ency/article/001179.htm"
   },
   {
    "title": "MedlinePlus, Potassium test",
    "url": "https://medlineplus.gov/ency/article/003484.htm"
   },
   {
    "title": "Open RN Nursing Fundamentals, 15.4 Electrolytes",
    "url": "https://wtcs.pressbooks.pub/nursingfundamentals/chapter/15-4-electrolytes/"
   }
  ]
 },
 {
  "id": "autonomic-dysreflexia",
  "type": "bowtie",
  "skill": "Pounding headache after a spinal injury",
  "stem": "28-year-old with a spinal cord injury at T4 from last year. Sudden pounding headache. BP 188/102, usually 104/66. Pulse 52. Face flushed and sweaty, legs pale and cool. No urine in the catheter bag for four hours.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Autonomic dysreflexia"
   ],
   "wrong": [
    "Migraine",
    "Spinal shock",
    "Hemorrhagic stroke"
   ]
  },
  "actions": {
   "right": [
    "Sit the patient upright",
    "Check the catheter for kinks or blockage"
   ],
   "wrong": [
    "Lay the patient flat with legs raised",
    "Give acetaminophen and dim the lights",
    "Give a bolus of IV fluid"
   ]
  },
  "monitor": {
   "right": [
    "Blood pressure every few minutes",
    "Bladder, bowel and skin for other triggers"
   ],
   "wrong": [
    "Calf circumference",
    "Blood sugar",
    "Breath sounds for wheezing"
   ]
  },
  "why": "After a spinal cord injury above T6, something irritating below the injury, often a full bladder, can drive the BP dangerously high. Sitting up helps lower it. Removing the trigger is the fix.",
  "tempt": {
   "Migraine": "A pounding headache fits. A BP far above this patient's usual does not fit a simple migraine.",
   "Spinal shock": "It also follows a spinal injury. This injury is a year old, and this BP is very high.",
   "Hemorrhagic stroke": "Headache with high BP is a fair worry. The blocked catheter and flushed face above the injury point elsewhere.",
   "Lay the patient flat with legs raised": "This is for low BP. It would push this BP higher.",
   "Give acetaminophen and dim the lights": "It treats the headache and leaves the dangerous cause in place.",
   "Give a bolus of IV fluid": "Empty catheter bags can suggest dry. Here the urine is likely stuck, and fluid raises BP.",
   "Calf circumference": "This looks for a leg clot. The danger now is blood pressure.",
   "Blood sugar": "A quick check that is easy to add, but nothing here points to sugar.",
   "Breath sounds for wheezing": "Nothing here points to the airways."
  },
  "takeaway": "Spinal injury above T6 plus sudden high BP: sit up, then find the trigger.",
  "sources": [
   {
    "title": "Open RN Health Alterations, 9.12 Other Nervous System Disorders",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/9-12-other-nervous-system-disorders/"
   },
   {
    "title": "MedlinePlus, Autonomic dysreflexia",
    "url": "https://medlineplus.gov/ency/article/001431.htm"
   }
  ]
 },
 {
  "id": "anaphylaxis",
  "type": "bowtie",
  "skill": "Trouble after a first dose",
  "stem": "41-year-old, five minutes into a first dose of IV ceftriaxone. Itching, hives, swollen lips and a hoarse voice. Wheezing. BP 84/48, pulse 124, oxygen level 90%.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Anaphylaxis"
   ],
   "wrong": [
    "Acute asthma attack",
    "Panic attack",
    "Mild drug rash"
   ]
  },
  "actions": {
   "right": [
    "Stop the antibiotic infusion",
    "Give epinephrine into the thigh as ordered"
   ],
   "wrong": [
    "Give an oral antihistamine first and watch",
    "Slow the infusion and recheck",
    "Sit the patient in a chair to breathe easier"
   ]
  },
  "monitor": {
   "right": [
    "Airway, voice and breathing",
    "Blood pressure and pulse"
   ],
   "wrong": [
    "Urine ketones",
    "Temperature every four hours",
    "Bowel sounds"
   ]
  },
  "why": "Hives with swelling, wheezing and low BP minutes after a drug is anaphylaxis. Stop the drug. Epinephrine is the first-line medicine because it helps breathing and blood pressure. Antihistamines only come after it.",
  "tempt": {
   "Acute asthma attack": "Wheezing fits. Hives, swollen lips and low BP after a drug point further.",
   "Panic attack": "Feeling unable to breathe can cause panic. Panic does not cause hives or low BP.",
   "Mild drug rash": "Hives are a rash. Low BP and a hoarse voice make this far from mild.",
   "Give an oral antihistamine first and watch": "Antihistamines help itching and hives. Epinephrine is the drug that rescues.",
   "Slow the infusion and recheck": "It feels careful. Any more of the drug can make the reaction worse.",
   "Sit the patient in a chair to breathe easier": "Sitting up can ease breathing, but with a BP of 84/48 a chair is unsafe.",
   "Urine ketones": "These matter in diabetic ketoacidosis, which nothing here suggests.",
   "Temperature every four hours": "Far too slow and it misses the danger.",
   "Bowel sounds": "A routine check, but the airway and BP are what can fail."
  },
  "takeaway": "Anaphylaxis: stop the trigger and give epinephrine first.",
  "sources": [
   {
    "title": "Open RN Health Alterations, 4.5 Hypersensitivity Reactions",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/4-5-autoimmune-and-hypersensitivity-reactions/"
   },
   {
    "title": "MedlinePlus, Anaphylaxis",
    "url": "https://medlineplus.gov/ency/article/000844.htm"
   }
  ]
 },
 {
  "id": "sepsis-older-adult",
  "type": "bowtie",
  "skill": "Confusion that is new",
  "stem": "82-year-old from a care home. Newly confused since this morning. Cloudy, strong-smelling urine. Temperature 38.6 C (101.5 F), pulse 118, respirations 26, BP 88/52, oxygen level 94%.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Sepsis from a urinary infection"
   ],
   "wrong": [
    "Dementia getting worse",
    "Stroke",
    "Heart failure"
   ]
  },
  "actions": {
   "right": [
    "Draw blood cultures, then give antibiotics as ordered",
    "Give IV fluid as ordered"
   ],
   "wrong": [
    "Wait for culture results before any antibiotic",
    "Give a sleeping medicine to settle the patient",
    "Give furosemide"
   ]
  },
  "monitor": {
   "right": [
    "Blood pressure and urine output",
    "Lactate level"
   ],
   "wrong": [
    "Pedal edema once a day",
    "Peak flow",
    "Cholesterol level"
   ]
  },
  "why": "Infection with new confusion, fever, fast breathing and low BP suggests sepsis. Cultures first, so the germ can be found, but antibiotics must not wait long. Fluid supports the BP.",
  "tempt": {
   "Dementia getting worse": "Confusion in an 82-year-old is easy to put down to age. Dementia does not change in one morning with a fever.",
   "Stroke": "Sudden confusion can be a stroke. Check for weakness, but fever, cloudy urine and low BP point to infection.",
   "Heart failure": "Fast breathing fits. Nothing shows fluid overload, and fever points to infection.",
   "Wait for culture results before any antibiotic": "Knowing the germ helps. Results take days, and sepsis can't wait.",
   "Give a sleeping medicine to settle the patient": "It may calm the patient and hides the change you need to watch.",
   "Give furosemide": "It removes fluid and would lower this BP further.",
   "Pedal edema once a day": "A daily check is far too slow here.",
   "Peak flow": "This is for asthma. The fast breathing fits sepsis.",
   "Cholesterol level": "Nothing here needs it now."
  },
  "takeaway": "New confusion in an older adult: check for infection and sepsis.",
  "sources": [
   {
    "title": "MedlinePlus, Sepsis",
    "url": "https://medlineplus.gov/ency/article/000666.htm"
   },
   {
    "title": "Using the 2026 Surviving Sepsis Campaign Guidelines in Practice",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13124120/"
   },
   {
    "title": "MedlinePlus, Lactate test",
    "url": "https://medlineplus.gov/lab-tests/lactate-test/"
   },
   {
    "title": "MedlinePlus, Furosemide",
    "url": "https://medlineplus.gov/druginfo/meds/a682858.html"
   },
   {
    "title": "MedlinePlus, Asthma",
    "url": "https://medlineplus.gov/ency/article/000141.htm"
   },
   {
    "title": "MedlinePlus, Blood culture",
    "url": "https://medlineplus.gov/ency/article/003744.htm"
   }
  ]
 },
 {
  "id": "acute-stroke",
  "type": "bowtie",
  "skill": "Sudden one-sided weakness",
  "stem": "68-year-old eating breakfast 30 minutes ago with no problems. Now the right side of the face droops, the right arm drifts down and speech is slurred. BP 172/94, pulse 88 and irregular.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Acute stroke"
   ],
   "wrong": [
    "Bell's palsy",
    "Migraine",
    "Seizure"
   ]
  },
  "actions": {
   "right": [
    "Call the stroke team and note when last seen normal",
    "Check blood sugar"
   ],
   "wrong": [
    "Give aspirin right away",
    "Offer water to test swallowing",
    "Let the patient rest and recheck in an hour"
   ]
  },
  "monitor": {
   "right": [
    "Neurological checks",
    "Airway and swallowing safety"
   ],
   "wrong": [
    "Bowel sounds",
    "Calf circumference",
    "Urine ketones"
   ]
  },
  "why": "Face droop, arm drift and slurred speech that start suddenly are stroke signs. Treatment depends on time, so note when the patient was last normal. Check blood sugar, because low sugar can cause weakness too. A CT scan looks for bleeding.",
  "tempt": {
   "Bell's palsy": "It droops one side of the face. It does not weaken the arm.",
   "Migraine": "Migraine can cause odd nerve symptoms. Sudden one-sided weakness is treated as a stroke first.",
   "Seizure": "Weakness can follow a seizure, but none is described.",
   "Give aspirin right away": "Aspirin is used for clot strokes. If this is a bleed, it can make it worse, so scan first.",
   "Offer water to test swallowing": "It seems helpful. Nothing goes in the mouth until a swallow screen.",
   "Bowel sounds": "A routine check that says nothing about the brain.",
   "Calf circumference": "This looks for a leg clot.",
   "Urine ketones": "These matter in diabetic ketoacidosis, which nothing here suggests.",
   "Let the patient rest and recheck in an hour": "Symptoms can come and go. Stroke treatment has a short time window."
  },
  "takeaway": "Stroke signs: note the time, check sugar, scan before any blood thinner.",
  "sources": [
   {
    "title": "Open RN Health Alterations, 9.9 Cerebrovascular Accident",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/9-9-cerebrovascular-accident/"
   },
   {
    "title": "MedlinePlus, Stroke",
    "url": "https://medlineplus.gov/ency/article/000726.htm"
   },
   {
    "title": "MedlinePlus, Bell palsy",
    "url": "https://medlineplus.gov/ency/article/000773.htm"
   },
   {
    "title": "MedlinePlus, Low blood sugar",
    "url": "https://medlineplus.gov/ency/article/000386.htm"
   },
   {
    "title": "MedlinePlus, Migraine",
    "url": "https://medlineplus.gov/ency/article/000709.htm"
   },
   {
    "title": "MedlinePlus, Epilepsy",
    "url": "https://medlineplus.gov/ency/article/000694.htm"
   }
  ]
 },
 {
  "id": "alcohol-withdrawal",
  "type": "bowtie",
  "skill": "Shaky two days after admission",
  "stem": "52-year-old, two days after admission for a broken leg. Shaky, sweating, anxious and cannot sleep. Says bugs are crawling on the sheets. Pulse 116, BP 162/96, temperature 37.8 C (100 F), respirations 18, oxygen level 97%. Drinks heavily every day at home.",
  "question": "Complete the bow-tie: the most likely condition, 2 actions to take, and 2 things to monitor.",
  "conditions": {
   "right": [
    "Alcohol withdrawal"
   ],
   "wrong": [
    "Opioid overdose",
    "Low blood sugar",
    "Fat embolism"
   ]
  },
  "actions": {
   "right": [
    "Give a benzodiazepine as ordered",
    "Start seizure precautions"
   ],
   "wrong": [
    "Give naloxone",
    "Tie the patient down to prevent falls",
    "Turn up the TV for distraction"
   ]
  },
  "monitor": {
   "right": [
    "Withdrawal score and vital signs",
    "Orientation and seeing things that aren't there"
   ],
   "wrong": [
    "Peak flow",
    "Pupils for pinpoint size only",
    "Leg pulses, once a shift"
   ]
  },
  "why": "Heavy daily drinking that stops, then tremor, sweating, fast pulse and seeing bugs, points to alcohol withdrawal. It can lead to seizures and delirium. Benzodiazepines calm the overactive nervous system.",
  "tempt": {
   "Opioid overdose": "Pain medicine for a broken leg makes it worth a thought. Overdose causes sleepiness and slow breathing.",
   "Low blood sugar": "Shaking and sweating fit. Do check it, but the daily drinking and timing point to withdrawal.",
   "Fat embolism": "A broken leg can cause one. Breathing and oxygen are normal here, and the drinking history fits better.",
   "Give naloxone": "This reverses opioids. This patient is overstimulated, not sedated.",
   "Tie the patient down to prevent falls": "Falls are a risk. Restraints can cause struggling and injury, and are a last resort.",
   "Peak flow": "This is for asthma.",
   "Pupils for pinpoint size only": "Pinpoint pupils suggest opioids, which is not the problem here.",
   "Turn up the TV for distraction": "Distraction sounds kind. More noise can make agitation worse, so keep the room quiet.",
   "Leg pulses, once a shift": "Leg checks matter for a broken leg, but this misses the withdrawal danger."
  },
  "takeaway": "Agitation a few days into a stay: ask about alcohol.",
  "sources": [
   {
    "title": "A case of fat embolism syndrome and literature review",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13886318/"
   },
   {
    "title": "Open RN Mental Health and Community Concepts, 14.3 Withdrawal Management",
    "url": "https://wtcs.pressbooks.pub/nursingmhcc/chapter/14-3-withdrawal-management-and-detoxification/"
   },
   {
    "title": "MedlinePlus, Alcohol withdrawal",
    "url": "https://medlineplus.gov/ency/article/000764.htm"
   },
   {
    "title": "Open RN Nursing Fundamentals, 6.2 Delirium",
    "url": "https://wtcs.pressbooks.pub/nursingfundamentals/chapter/6-2-basic-concepts/"
   },
   {
    "title": "Open RN Nursing Fundamentals, 5.7 Restraints",
    "url": "https://wtcs.pressbooks.pub/nursingfundamentals/chapter/5-7-restraints/"
   },
   {
    "title": "Open RN Health Alterations, 9.7 Seizures",
    "url": "https://wtcs.pressbooks.pub/healthalts/chapter/9-7-seizures-and-epilepsy/"
   },
   {
    "title": "MedlinePlus, Opioid intoxication",
    "url": "https://medlineplus.gov/ency/article/000948.htm"
   },
   {
    "title": "MedlinePlus, Naloxone injection",
    "url": "https://medlineplus.gov/druginfo/meds/a612022.html"
   }
  ]
 }
];
