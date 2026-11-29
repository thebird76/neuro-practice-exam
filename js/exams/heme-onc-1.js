// Question bank for Heme/Onc Practice Exam 1.
// Same format as exam-1.js; the field notes at the top of that file apply here too.

window.EXAM = {
  id: "heme-onc-practice-1",
  title: "Heme/Onc Practice Exam 1",
  subtitle: "30 questions across hematology and oncology, from anemia and bleeding to leukemia, lymphoma and cancer therapy, plus a few Step 1 favorites.",
  topics: [
    "Anemias & hemoglobin",
    "Bleeding & platelets",
    "Thrombosis & anticoagulants",
    "Transfusion",
    "Oncogenesis & screening",
    "Cancer therapies",
    "Solid tumors & emergencies",
    "Leukemias & MPNs",
    "Plasma cells & lymphoma"
  ],
  questions: [
    {
      id: "q01",
      topic: "Anemias & hemoglobin",
      source: "Curriculum",
      stem: [
        "A 64-year-old woman with long-standing, poorly controlled rheumatoid arthritis has had increasing fatigue. Hemoglobin is 9.8 g/dL, MCV is 79 fL, and the reticulocyte count is low.",
        "Serum iron is low, total iron-binding capacity is low, transferrin saturation is 14%, and ferritin is 410 ng/mL. Stool testing for blood is negative."
      ],
      question: "Which of the following best explains her anemia?",
      choices: [
        { text: "Chronic gastrointestinal blood loss depleting her iron stores", why: "Iron deficiency causes a low ferritin and a high TIBC, as the body makes more transferrin to grab scarce iron. Her ferritin is high and TIBC is low." },
        { text: "Increased hepcidin trapping iron inside macrophages and gut cells", why: "Correct. Inflammation (IL-6) drives the liver to make hepcidin, which degrades the iron exporter ferroportin. Iron gets stuck in storage (high ferritin) and can't reach developing red cells (low serum iron)." },
        { text: "Impaired heme synthesis from a defect in δ-ALA synthase", why: "Sideroblastic anemia causes iron overload: high serum iron and high transferrin saturation, with ring sideroblasts in the marrow." },
        { text: "Reduced α-globin chain production", why: "Thalassemia trait causes microcytosis with normal iron studies and a high red cell count. It wouldn't explain the low serum iron and high ferritin." },
        { text: "Antibody-mediated destruction of red cells in the spleen", why: "Hemolysis raises the reticulocyte count, LDH, and indirect bilirubin. Her reticulocyte count is low, pointing to underproduction." }
      ],
      answer: "B",
      explanation: "This is anemia of chronic disease (anemia of inflammation). Inflammatory cytokines, especially IL-6, raise hepcidin. Hepcidin binds ferroportin and causes its breakdown, so iron isn't absorbed from the gut and isn't released from macrophages. Ferritin, a storage protein and acute phase reactant, is normal or high; serum iron and TIBC are both low. The anemia is usually normocytic but can be mildly microcytic. Treat the underlying disease. Quick comparison: iron deficiency = low ferritin, high TIBC; chronic disease = high ferritin, low TIBC; sideroblastic = high iron and saturation.",
      takeaway: "Low iron + low TIBC + high ferritin = anemia of chronic disease: inflammation raises hepcidin, which locks iron away by degrading ferroportin."
    },
    {
      id: "q02",
      topic: "Bleeding & platelets",
      source: "Curriculum",
      stem: [
        "A 17-year-old girl has had heavy menstrual periods since her first period, soaking a pad every hour for the first 2 days. She has frequent nosebleeds lasting more than 15 minutes and bled for a full day after a tooth extraction. Her mother has similar problems.",
        "Platelet count is 260,000/mm³, PT is normal, and PTT is slightly prolonged. Ristocetin-induced platelet aggregation is decreased."
      ],
      question: "Which of the following is most likely to reduce her bleeding risk before a planned procedure?",
      choices: [
        { text: "Vitamin K", why: "Vitamin K helps make factors II, VII, IX, and X. A deficiency prolongs the PT, which is normal here." },
        { text: "Platelet transfusion", why: "Her platelet count is normal. The problem is the plasma protein that helps platelets stick to injured vessel walls, not the platelets themselves." },
        { text: "Recombinant factor IX", why: "Factor IX replaces what's missing in hemophilia B, which causes joint and muscle bleeding, mostly in males, with a normal ristocetin test." },
        { text: "Desmopressin", why: "Correct. Desmopressin releases stored von Willebrand factor (and factor VIII) from endothelial cells, which corrects bleeding in most patients with type 1 von Willebrand disease." },
        { text: "Prednisone", why: "Steroids treat immune thrombocytopenia, which causes a low platelet count. Her count is normal." }
      ],
      answer: "D",
      explanation: "Von Willebrand disease is the most common inherited bleeding disorder, usually autosomal dominant. Von Willebrand factor bridges platelet GPIb to exposed collagen (primary hemostasis), so deficiency causes mucosal bleeding: nosebleeds, heavy periods, and bleeding after dental work. vWF also carries and protects factor VIII, so the PTT may be mildly prolonged. The ristocetin test is decreased because ristocetin needs vWF to make platelets clump. Desmopressin works in type 1 (a quantitative deficiency); vWF-containing concentrates are used for severe types, and tranexamic acid or hormonal therapy helps heavy periods.",
      takeaway: "Mucosal bleeding + normal platelet count + abnormal ristocetin test = von Willebrand disease. Desmopressin releases stored vWF from endothelium."
    },
    {
      id: "q03",
      topic: "Oncogenesis & screening",
      source: "Curriculum",
      stem: [
        "A 14-year-old boy is diagnosed with osteosarcoma of the femur. His mother had breast cancer at age 31, his maternal uncle had an adrenocortical carcinoma as a child, and his maternal grandfather died of a brain tumor in his early 40s.",
        "Genetic testing shows a mutation that is present in every cell of his body."
      ],
      question: "A germline mutation in which gene is most likely?",
      choices: [
        { text: "TP53", why: "Correct. Germline TP53 mutations cause Li-Fraumeni syndrome: sarcomas, early breast cancer, brain tumors, adrenocortical carcinoma, and leukemias across generations." },
        { text: "RB1", why: "Germline RB1 mutations cause retinoblastoma and later osteosarcoma, but not the family's breast cancer, adrenocortical carcinoma, and brain tumor pattern." },
        { text: "BRCA1", why: "BRCA1 mutations cause breast and ovarian cancer. They don't explain childhood sarcoma or adrenocortical carcinoma." },
        { text: "APC", why: "APC mutations cause familial adenomatous polyposis, with hundreds of colon polyps and colon cancer." },
        { text: "MLH1", why: "MLH1 is a DNA mismatch repair gene; mutations cause Lynch syndrome, mainly colorectal and endometrial cancer." }
      ],
      answer: "A",
      explanation: "Li-Fraumeni syndrome is autosomal dominant and caused by germline TP53 mutations. p53, the “guardian of the genome,” senses DNA damage and either pauses the cell cycle at G1/S (through p21) to allow repair or triggers apoptosis. Tumor suppressor genes follow Knudson's two-hit model: both copies must be lost. Someone born with one bad copy needs only one more hit, so cancers come earlier and in multiple sites. Oncogenes are different: a gain-of-function change in one copy is enough.",
      takeaway: "Early sarcoma, breast cancer, brain tumors, and adrenocortical carcinoma in one family = Li-Fraumeni (germline TP53). Inheriting one hit in a tumor suppressor makes cancers early and multiple."
    },
    {
      id: "q04",
      topic: "Cancer therapies",
      source: "Curriculum",
      stem: [
        "A 58-year-old man with diffuse large B-cell lymphoma is on his fourth cycle of R-CHOP (rituximab, cyclophosphamide, doxorubicin, vincristine, and prednisone). He reports burning and numbness in both feet, trouble buttoning his shirt, and constipation that has worsened with each cycle.",
        "Ankle reflexes are absent. His blood counts have recovered normally between cycles."
      ],
      question: "The drug most likely responsible for these symptoms acts by which mechanism?",
      choices: [
        { text: "Alkylating DNA, forming cross-links between strands", why: "This is cyclophosphamide. Its main toxicities are myelosuppression and hemorrhagic cystitis, not neuropathy." },
        { text: "Intercalating into DNA and inhibiting topoisomerase II", why: "This is doxorubicin, whose signature toxicity is cardiomyopathy." },
        { text: "Binding CD20 on B cells and triggering their destruction", why: "This is rituximab. It can cause infusion reactions and hepatitis B reactivation, not a stocking-glove neuropathy." },
        { text: "Activating glucocorticoid receptors in lymphocytes", why: "This is prednisone, which kills lymphoma cells and can cause high glucose and mood changes, not neuropathy." },
        { text: "Binding tubulin and preventing microtubule assembly", why: "Correct. Vincristine stops the mitotic spindle from forming. Nerves rely on microtubules to move material along their axons, so the dose-limiting toxicity is peripheral and autonomic neuropathy." }
      ],
      answer: "E",
      explanation: "Vinca alkaloids (vincristine, vinblastine) bind β-tubulin and block polymerization, arresting cells in M phase. Vincristine's dose-limiting toxicity is neuropathy: numbness, weakness, lost reflexes, and autonomic effects like constipation and ileus. It causes little marrow suppression, which is why it fits into combinations. Vinblastine causes more myelosuppression. Taxanes do the opposite (they stabilize microtubules) but also cause neuropathy.",
      takeaway: "Vincristine blocks microtubule assembly (M phase). Its dose-limiting toxicity is neuropathy and constipation, not marrow suppression."
    },
    {
      id: "q05",
      topic: "Leukemias & MPNs",
      source: "Curriculum",
      stem: [
        "A 34-year-old man has 1 week of bleeding gums, easy bruising, and fatigue. He has petechiae and large bruises. WBC is 2,100/mm³, hemoglobin 8.2 g/dL, and platelets 18,000/mm³. PT and PTT are prolonged, fibrinogen is low, and D-dimer is markedly elevated.",
        "The peripheral smear shows abnormal promyelocytes with heavy granules and bundles of rod-shaped cytoplasmic inclusions."
      ],
      question: "Which treatment targets the underlying molecular defect?",
      choices: [
        { text: "Imatinib", why: "Imatinib inhibits the BCR-ABL tyrosine kinase in chronic myeloid leukemia." },
        { text: "Rituximab", why: "Rituximab targets CD20 on B cells and is used in B-cell lymphomas and CLL, not myeloid leukemia." },
        { text: "All-trans retinoic acid", why: "Correct. The PML-RARA fusion blocks maturation at the promyelocyte stage. All-trans retinoic acid (with arsenic trioxide) overcomes the block and makes the cells mature." },
        { text: "Hydroxyurea", why: "Hydroxyurea lowers blood counts in myeloproliferative neoplasms and raises fetal hemoglobin in sickle cell disease. It doesn't target this defect." },
        { text: "Cladribine", why: "Cladribine is a purine analog used for hairy cell leukemia." }
      ],
      answer: "C",
      explanation: "Acute promyelocytic leukemia is caused by t(15;17), which fuses PML and the retinoic acid receptor α (RARA). The fusion protein blocks differentiation at the promyelocyte stage. Rod-shaped Auer rods, sometimes in bundles, are typical. Promyelocyte granules release procoagulants and fibrinolytic factors, causing DIC, which makes APL a medical emergency. Start all-trans retinoic acid as soon as APL is suspected; with arsenic trioxide, cure rates are very high. Watch for differentiation syndrome (fever, breathing trouble, fluid retention).",
      takeaway: "Promyelocytes with Auer rods + DIC = APL, t(15;17) PML-RARA. Start all-trans retinoic acid (± arsenic) immediately."
    },
    {
      id: "q06",
      topic: "Plasma cells & lymphoma",
      source: "Curriculum",
      stem: [
        "A 68-year-old man has 3 months of low back pain and fatigue. Hemoglobin is 9.1 g/dL, calcium 11.8 mg/dL, creatinine 1.9 mg/dL, total protein 9.4 g/dL, and albumin 3.4 g/dL. Alkaline phosphatase is normal.",
        "X-rays show multiple “punched-out” lytic lesions in the skull and spine, but a nuclear bone scan is normal. His serum protein electrophoresis is shown."
      ],
      image: {
        src: "images/spep.svg",
        alt: "Serum protein electrophoresis tracing with peaks labeled albumin, alpha-1, alpha-2, and beta, followed by a single tall, narrow spike in the gamma region instead of the usual broad, low gamma hump.",
        caption: "Serum protein electrophoresis"
      },
      question: "Which mechanism best explains his bone lesions?",
      choices: [
        { text: "Malignant plasma cells activate osteoclasts through RANKL while suppressing osteoblasts", why: "Correct. Myeloma cells increase RANKL signaling (and IL-6) to drive bone resorption and release factors like DKK1 that block osteoblasts. Bone is destroyed without new bone forming, so the lesions are purely lytic." },
        { text: "The tumor secretes PTH-related peptide that acts throughout the skeleton", why: "PTHrP causes humoral hypercalcemia in squamous cell carcinomas. It acts diffusely and doesn't explain discrete punched-out lesions." },
        { text: "Osteoblastic metastases from prostate cancer", why: "Prostate metastases are sclerotic (bone-forming), raise alkaline phosphatase, and light up on bone scan." },
        { text: "Deposition of light chains as amyloid in bone", why: "AL amyloid deposits in the heart, kidneys, nerves, and tongue. It doesn't cause lytic lesions." },
        { text: "The malignant cells produce calcitriol (active vitamin D)", why: "Calcitriol-driven hypercalcemia occurs with some lymphomas and granulomatous diseases. It increases gut calcium absorption rather than causing focal lytic lesions." }
      ],
      answer: "A",
      explanation: "The tall, narrow spike in the γ region is a monoclonal (M) protein. Together with hypercalcemia, renal insufficiency, anemia, and bone lesions (CRAB), it points to multiple myeloma. Myeloma shifts the RANKL/osteoprotegerin balance toward osteoclasts and suppresses osteoblasts. With no new bone forming, alkaline phosphatase stays normal and the nuclear bone scan (which detects osteoblast activity) can miss the lesions. Image with a skeletal survey, low-dose whole-body CT, MRI, or PET instead. Rouleaux on the smear and an increased gap between total protein and albumin are other clues. Bisphosphonates or denosumab protect bone.",
      takeaway: "Myeloma lesions are purely lytic (RANKL-driven osteoclasts, suppressed osteoblasts), so alkaline phosphatase and the bone scan can be normal."
    },
    {
      id: "q07",
      topic: "Anemias & hemoglobin",
      source: "Step 1",
      stem: [
        "A 3-year-old boy is brought in for irritability, constipation, and intermittent abdominal pain. His family lives in an old house with peeling paint that is being renovated, and he has been seen eating paint chips.",
        "Hemoglobin is 9.4 g/dL with an MCV of 68 fL. The peripheral smear shows red cells with coarse basophilic stippling."
      ],
      question: "Inhibition of which enzymes best explains his anemia?",
      choices: [
        { text: "δ-Aminolevulinic acid synthase", why: "This rate-limiting enzyme of heme synthesis is affected in X-linked sideroblastic anemia and by vitamin B6 deficiency, not lead." },
        { text: "Uroporphyrinogen decarboxylase", why: "Deficiency causes porphyria cutanea tarda, with blistering skin on sun-exposed areas, not anemia with stippling." },
        { text: "Porphobilinogen deaminase", why: "Deficiency causes acute intermittent porphyria: abdominal pain and neuropsychiatric symptoms, but without anemia or basophilic stippling." },
        { text: "Ferrochelatase and δ-aminolevulinic acid dehydratase", why: "Correct. Lead inhibits both enzymes, so heme synthesis stalls, causing a microcytic, sideroblastic anemia." },
        { text: "Glucose-6-phosphate dehydrogenase", why: "G6PD deficiency causes episodes of hemolysis after oxidant stress, with bite cells and Heinz bodies." }
      ],
      answer: "D",
      explanation: "Lead blocks ALA dehydratase (so ALA builds up) and ferrochelatase (so iron can't be inserted into protoporphyrin, and zinc protoporphyrin rises). The result is a microcytic anemia with ring sideroblasts in the marrow. Basophilic stippling comes from lead inhibiting pyrimidine 5′-nucleotidase, so ribosomal RNA isn't broken down. Children get abdominal pain, constipation, irritability, developmental problems, and encephalopathy; adults can get wrist or foot drop. Treat by removing the source and chelating (succimer in children; EDTA plus dimercaprol for severe toxicity).",
      takeaway: "Microcytic anemia + basophilic stippling + old paint = lead, which inhibits ferrochelatase and ALA dehydratase. Treat children with succimer."
    },
    {
      id: "q08",
      topic: "Thrombosis & anticoagulants",
      source: "Curriculum",
      stem: [
        "A 66-year-old man is on day 7 of unfractionated heparin after a knee replacement. His platelet count has fallen from 245,000/mm³ on admission to 98,000/mm³. Today his left calf is swollen and tender, and ultrasound shows a new femoral vein thrombosis.",
        "He has no bleeding."
      ],
      question: "Which of the following is the most appropriate next step?",
      choices: [
        { text: "Continue heparin and transfuse platelets", why: "Heparin keeps driving the antibody, and transfused platelets can be activated and add to clotting." },
        { text: "Stop heparin and start argatroban", why: "Correct. This is heparin-induced thrombocytopenia with thrombosis. Stop all heparin and start a non-heparin anticoagulant such as argatroban, a direct thrombin inhibitor." },
        { text: "Switch to enoxaparin", why: "Low-molecular-weight heparin cross-reacts with the same antibodies and is not safe in HIT." },
        { text: "Stop heparin and start warfarin", why: "Starting warfarin alone in acute HIT drops protein C quickly and can cause venous limb gangrene. Warfarin is started only after platelets recover, overlapping with a non-heparin anticoagulant." },
        { text: "Stop heparin and give no anticoagulant", why: "HIT is strongly prothrombotic, and he already has a clot. Stopping heparin alone leaves a high risk of new clots." }
      ],
      answer: "B",
      explanation: "In heparin-induced thrombocytopenia, IgG antibodies form against complexes of platelet factor 4 and heparin. The immune complexes activate platelets through Fc receptors, so platelets drop (usually by more than 50%, 5–10 days after starting heparin) and clots form. Use the 4Ts score to judge likelihood, and confirm with an anti-PF4 antibody test and a functional assay such as the serotonin release assay. Stop all heparin, including line flushes, and anticoagulate with argatroban, bivalirudin, fondaparinux, or a direct oral anticoagulant.",
      takeaway: "Platelets fall more than 50% 5–10 days into heparin, with new clots = HIT. Stop all heparin and start a non-heparin anticoagulant (e.g., argatroban)."
    },
    {
      id: "q09",
      topic: "Transfusion",
      source: "Curriculum",
      stem: [
        "A 52-year-old woman with cirrhosis receives 2 units of fresh frozen plasma before a liver biopsy. Within 2 hours, she becomes short of breath. Temperature is 38.4 °C, blood pressure 88/50 mm Hg, and oxygen saturation 84% on room air.",
        "Chest x-ray shows new bilateral infiltrates. Jugular venous pressure is not elevated, BNP is normal, and an echocardiogram shows normal heart function."
      ],
      question: "Which of the following best explains her respiratory distress?",
      choices: [
        { text: "Volume overload from the transfused plasma", why: "Transfusion-associated circulatory overload causes high blood pressure, elevated jugular venous pressure, a high BNP, and improves with diuretics. She is hypotensive with normal filling pressures." },
        { text: "An ABO-incompatible acute hemolytic reaction", why: "This causes fever, hypotension, back pain, and dark urine from hemoglobin, but not isolated lung injury with bilateral infiltrates." },
        { text: "Anaphylaxis from anti-IgA antibodies in an IgA-deficient recipient", why: "Anaphylaxis starts within minutes with hives, wheezing, and swelling, usually without fever or new lung infiltrates." },
        { text: "Cytokines from donor white cells causing a febrile reaction", why: "A febrile nonhemolytic reaction causes fever and chills but not hypoxemia or lung infiltrates." },
        { text: "Donor antibodies activating the recipient's neutrophils in the lungs", why: "Correct. This is transfusion-related acute lung injury (TRALI): donor anti-HLA or anti-neutrophil antibodies bind primed recipient neutrophils in the lung capillaries, which then damage the vessel walls." }
      ],
      answer: "E",
      explanation: "TRALI is noncardiogenic pulmonary edema within 6 hours of a transfusion, often with fever and hypotension. Plasma-rich products such as fresh frozen plasma and platelets carry the most risk, especially from donors sensitized by pregnancy. Treatment is supportive (oxygen, ventilation if needed), and the reaction should be reported so the donor can be deferred. Diuretics don't help and may worsen hypotension. Compare TACO: hypertension, high BNP, cardiogenic edema, and improvement with diuretics.",
      takeaway: "Hypoxemia and bilateral infiltrates within 6 hours of a transfusion, with fever and low blood pressure but no volume overload = TRALI. TACO has high blood pressure and a high BNP."
    },
    {
      id: "q10",
      topic: "Solid tumors & emergencies",
      source: "Curriculum",
      stem: [
        "A 63-year-old man with a 50-pack-year smoking history has 2 weeks of confusion and nausea. He appears euvolemic. Serum sodium is 121 mEq/L, serum osmolality 255 mOsm/kg, urine osmolality 540 mOsm/kg, and urine sodium 52 mEq/L. Thyroid and adrenal function are normal.",
        "CT shows a large central mass near the hilum with bulky mediastinal lymph nodes."
      ],
      question: "A biopsy of the mass is most likely to show which of the following?",
      choices: [
        { text: "Keratin pearls and intercellular bridges", why: "This is squamous cell carcinoma. It is also central and smoking-related, but its classic paraneoplastic syndrome is hypercalcemia from PTHrP." },
        { text: "Gland-forming cells that stain for TTF-1 and mucin", why: "This is adenocarcinoma, the most common lung cancer overall and in nonsmokers. It is usually peripheral and rarely causes SIADH." },
        { text: "Small cells with scant cytoplasm that stain for neuroendocrine markers", why: "Correct. Small cell lung cancer is central, strongly linked to smoking, and neuroendocrine. It often secretes ADH, causing SIADH." },
        { text: "Large pleomorphic cells without glandular or squamous differentiation", why: "Large cell carcinoma is usually peripheral and isn't classically linked to SIADH." },
        { text: "Uniform neuroendocrine cells in a polyp-like mass inside a bronchus", why: "Carcinoid tumors are low-grade, often in younger nonsmokers, and rarely cause SIADH." }
      ],
      answer: "C",
      explanation: "SIADH causes euvolemic hyponatremia with inappropriately concentrated urine and a high urine sodium. In a heavy smoker with a central mass, think small cell lung cancer. Its cells are small with scant cytoplasm, finely granular chromatin, and nuclear molding, and stain for neuroendocrine markers (chromogranin, synaptophysin, CD56). Other paraneoplastic syndromes include ectopic ACTH (Cushing syndrome) and Lambert-Eaton syndrome. It is usually treated with chemotherapy, with or without radiation, rather than surgery. Correct the sodium slowly to avoid osmotic demyelination.",
      takeaway: "Central mass in a smoker + euvolemic hyponatremia with concentrated urine = small cell lung cancer making ADH. Squamous cell makes PTHrP instead."
    },
    {
      id: "q11",
      topic: "Anemias & hemoglobin",
      source: "Curriculum",
      stem: [
        "A 24-year-old man of Mediterranean descent is started on primaquine after returning from a malaria-endemic area. Two days later he has dark urine, fatigue, and yellow eyes. Hemoglobin has fallen from 14.5 to 8.6 g/dL. The reticulocyte count and LDH are elevated, and haptoglobin is low.",
        "The smear shows red cells that look as if a bite has been taken out of them, and a supravital stain shows dark inclusions inside red cells. The direct antiglobulin test is negative."
      ],
      question: "Which of the following best explains why his red cells are vulnerable?",
      choices: [
        { text: "Too little NADPH to keep glutathione in its reduced form", why: "Correct. G6PD makes NADPH in the pentose phosphate pathway. Without enough NADPH, glutathione can't neutralize oxidants, so hemoglobin is damaged when an oxidant drug is given." },
        { text: "Defective spectrin, causing loss of membrane", why: "This is hereditary spherocytosis, which causes chronic hemolysis with spherocytes, not sudden hemolysis after a drug." },
        { text: "Missing GPI-anchored proteins that block complement", why: "This is paroxysmal nocturnal hemoglobinuria, which is acquired and not triggered by oxidant drugs." },
        { text: "Low ATP from pyruvate kinase deficiency", why: "Pyruvate kinase deficiency causes chronic hemolysis from birth that isn't triggered by oxidant drugs." },
        { text: "IgG antibodies coating the red cells", why: "This would make the direct antiglobulin test positive. His is negative." }
      ],
      answer: "A",
      explanation: "G6PD deficiency is X-linked. G6PD is the first enzyme of the pentose phosphate pathway and the red cell's only source of NADPH. NADPH keeps glutathione reduced so it can neutralize hydrogen peroxide. Under oxidant stress (primaquine, dapsone, sulfonamides, nitrofurantoin, fava beans, infection), hemoglobin denatures into Heinz bodies, and splenic macrophages bite them out, leaving bite cells. Avoid triggers. Testing G6PD activity during an acute episode can be falsely normal, because young red cells have more enzyme.",
      takeaway: "Hemolysis after an oxidant drug, with Heinz bodies and bite cells = G6PD deficiency: not enough NADPH to keep glutathione reduced."
    },
    {
      id: "q12",
      topic: "Cancer therapies",
      source: "Curriculum",
      stem: [
        "A 55-year-old woman with metastatic melanoma started combination immune checkpoint inhibitor therapy 10 weeks ago. She now has a new, persistent headache, profound fatigue, and lightheadedness on standing. Blood pressure is 92/58 mm Hg.",
        "Serum sodium is 129 mEq/L and potassium 4.2 mEq/L. Morning cortisol and ACTH are both low, and TSH and free T4 are both low. MRI shows an enlarged pituitary gland with no metastases."
      ],
      question: "Which of the following best explains her findings?",
      choices: [
        { text: "Melanoma metastases to both adrenal glands", why: "Adrenal destruction causes primary adrenal insufficiency: ACTH would be high, potassium often high, and TSH normal." },
        { text: "Ectopic ADH secretion by the melanoma", why: "SIADH could lower sodium, but it wouldn't lower ACTH, cortisol, and TSH together." },
        { text: "Pituitary apoplexy from a metastasis", why: "Apoplexy causes a sudden, severe headache, often with visual loss, and the MRI would show hemorrhage or a mass. Her MRI shows no metastasis." },
        { text: "Immune-mediated inflammation of the pituitary from checkpoint blockade", why: "Correct. Checkpoint inhibitors release the brakes on T cells, which can attack the pituitary. Low ACTH and low TSH with an enlarged pituitary point to hypophysitis." },
        { text: "Weight loss and dehydration from advanced cancer", why: "Dehydration can cause low blood pressure, but it doesn't make ACTH, cortisol, TSH, and T4 all low." }
      ],
      answer: "D",
      explanation: "Immune checkpoint inhibitors block CTLA-4 (ipilimumab) or PD-1/PD-L1 (nivolumab, pembrolizumab, atezolizumab), unleashing T cells against the tumor and sometimes against normal tissue. Immune-related adverse events can hit any organ: skin, colon, liver, lungs, and endocrine glands. Hypophysitis is classic with anti-CTLA-4 therapy and combinations; thyroiditis is more common with PD-1 blockade. Because the adrenal problem here is secondary (low ACTH), aldosterone still works and potassium stays normal. Give hydrocortisone before thyroid hormone, since replacing thyroid hormone first can trigger adrenal crisis. Endocrine damage is often permanent.",
      takeaway: "Headache + low ACTH, cortisol, and TSH on a checkpoint inhibitor = immune-related hypophysitis (classically anti-CTLA-4). Give hydrocortisone before thyroid hormone."
    },
    {
      id: "q13",
      topic: "Leukemias & MPNs",
      source: "Curriculum",
      stem: [
        "A 4-year-old boy has 3 weeks of fatigue, pallor, easy bruising, and leg pain that makes him refuse to walk. He has enlarged lymph nodes and an enlarged liver and spleen. WBC is 38,000/mm³ with 70% blasts, hemoglobin 6.9 g/dL, and platelets 21,000/mm³.",
        "Flow cytometry shows the blasts express CD10, CD19, and terminal deoxynucleotidyl transferase (TdT)."
      ],
      question: "Which additional finding would most strongly predict a favorable outcome?",
      choices: [
        { text: "t(9;22) BCR-ABL1 (Philadelphia chromosome)", why: "The Philadelphia chromosome is an unfavorable finding in ALL, though tyrosine kinase inhibitors have improved outcomes." },
        { text: "t(12;21) ETV6-RUNX1", why: "Correct. ETV6-RUNX1 is one of the most common and most favorable genetic changes in childhood B-ALL." },
        { text: "KMT2A (MLL) gene rearrangement", why: "KMT2A rearrangements are typical of infant ALL and carry a poor prognosis." },
        { text: "Hypodiploidy (fewer than 44 chromosomes)", why: "Hypodiploidy is a high-risk feature. Hyperdiploidy (extra chromosomes) is the favorable one." },
        { text: "WBC above 50,000/mm³ at diagnosis", why: "A WBC of 50,000/mm³ or more is a high-risk feature." }
      ],
      answer: "B",
      explanation: "TdT marks immature lymphoid cells; with CD10 and CD19 this is precursor B-cell acute lymphoblastic leukemia, the most common childhood cancer, peaking at ages 2–5. Bone pain, cytopenias, and organ enlargement come from marrow and tissue infiltration. Favorable features: age 1–9 years, WBC under 50,000/mm³, hyperdiploidy, t(12;21), and a rapid response to therapy. Unfavorable: infancy, high WBC, t(9;22), KMT2A rearrangements, and hypodiploidy. Down syndrome raises the risk of ALL. With modern therapy, about 90% of children are cured.",
      takeaway: "Child with TdT+, CD10+ blasts = B-ALL. Good prognosis: age 1–9, WBC under 50,000, hyperdiploidy, t(12;21). Poor: t(9;22), KMT2A, infancy."
    },
    {
      id: "q14",
      topic: "Plasma cells & lymphoma",
      source: "Curriculum",
      stem: [
        "A 22-year-old woman notices a painless lump on the left side of her neck. She has had night sweats and itching for 2 months, and the lump aches after she drinks alcohol. CT shows enlarged neck nodes and a large anterior mediastinal mass.",
        "Excisional biopsy shows bands of collagen dividing the node into nodules, with scattered large cells with two-lobed nuclei and prominent “owl-eye” nucleoli in a background of lymphocytes and eosinophils."
      ],
      question: "The large cells are most likely positive for which markers?",
      choices: [
        { text: "CD5 and CD23", why: "This pattern marks chronic lymphocytic leukemia/small lymphocytic lymphoma, a disease of older adults with small, mature lymphocytes." },
        { text: "CD20 and BCL2, with t(14;18)", why: "This is follicular lymphoma, an indolent lymphoma of older adults with painless, waxing and waning nodes." },
        { text: "CD5 and cyclin D1, with t(11;14)", why: "This is mantle cell lymphoma, usually in older men." },
        { text: "CD10 and CD20, with a MYC rearrangement", why: "This is Burkitt lymphoma: sheets of medium-sized cells in a “starry sky” pattern, not scattered large cells in an inflammatory background." },
        { text: "CD15 and CD30", why: "Correct. These are Reed-Sternberg cells of classic Hodgkin lymphoma, which typically express CD15 and CD30 and lack CD45." }
      ],
      answer: "E",
      explanation: "Classic Hodgkin lymphoma has few malignant Reed-Sternberg cells in a large reactive background of lymphocytes, eosinophils, and plasma cells. Nodular sclerosis, the most common subtype, typically affects young adults (often women) with a mediastinal mass; collagen bands divide the node into nodules. B symptoms, itching, and pain after alcohol are classic. Hodgkin lymphoma spreads to neighboring node groups in order, unlike non-Hodgkin lymphoma. It is highly curable with chemotherapy (such as ABVD) with or without radiation. Survivors need watching for late effects such as second cancers and heart disease.",
      takeaway: "Young adult + mediastinal mass + owl-eye Reed-Sternberg cells = classic Hodgkin lymphoma (CD15+, CD30+). Nodular sclerosis is the most common type."
    },
    {
      id: "q15",
      topic: "Bleeding & platelets",
      source: "Curriculum",
      stem: [
        "A 31-year-old woman has 3 days of fatigue, headache, and episodes of confusion with trouble finding words. Temperature is 37.9 °C. Hemoglobin is 7.8 g/dL, platelets 14,000/mm³, and creatinine 1.4 mg/dL. LDH is markedly elevated, haptoglobin is undetectable, and indirect bilirubin is elevated.",
        "The smear shows many schistocytes. PT, PTT, and fibrinogen are normal, and the direct antiglobulin test is negative."
      ],
      question: "Which of the following best explains her condition?",
      choices: [
        { text: "Consumption of clotting factors from widespread activation of coagulation", why: "This is DIC, in which PT and PTT are prolonged and fibrinogen is low. Hers are normal." },
        { text: "Antibodies against platelet glycoprotein IIb/IIIa", why: "This is immune thrombocytopenia: isolated low platelets without hemolysis or schistocytes." },
        { text: "Autoantibodies against ADAMTS13, leaving very large von Willebrand factor multimers", why: "Correct. This is thrombotic thrombocytopenic purpura. Without ADAMTS13 to cut them, giant vWF multimers trigger platelet clots in small vessels, shredding red cells and using up platelets." },
        { text: "Shiga toxin damaging the glomerular endothelium", why: "This is hemolytic uremic syndrome, usually in children after bloody diarrhea, with kidney failure as the main feature." },
        { text: "Antibodies against platelet factor 4–heparin complexes", why: "This is heparin-induced thrombocytopenia, which needs heparin exposure and causes clotting, not hemolysis." }
      ],
      answer: "C",
      explanation: "TTP is a thrombotic microangiopathy: hemolytic anemia with schistocytes, low platelets, and organ damage from small-vessel clots (brain, kidney, heart), sometimes with fever. ADAMTS13 normally cuts von Willebrand factor into smaller pieces; in acquired TTP, autoantibodies inhibit it. Normal PT, PTT, and fibrinogen separate TTP from DIC. It is a medical emergency: start plasma exchange (removes the antibody and replaces ADAMTS13), plus steroids, often rituximab, and caplacizumab (an anti-vWF antibody). Platelet transfusion is generally avoided unless there is life-threatening bleeding.",
      takeaway: "Hemolysis with schistocytes + low platelets + normal PT/PTT = TTP: anti-ADAMTS13 antibodies leave giant vWF multimers. Start plasma exchange urgently."
    },
    {
      id: "q16",
      topic: "Oncogenesis & screening",
      source: "Curriculum",
      stem: [
        "A 62-year-old man comes for a routine visit. He smoked 1 pack of cigarettes a day for 35 years and quit 8 years ago. He feels well, with no cough, weight loss, or blood in his sputum. Physical examination is normal."
      ],
      question: "Which of the following is the most appropriate lung cancer screening?",
      choices: [
        { text: "Chest x-ray every year", why: "Screening chest x-rays don't reduce lung cancer deaths." },
        { text: "Low-dose CT of the chest every year", why: "Correct. He is between 50 and 80, has at least 20 pack-years, and quit within the past 15 years, so annual low-dose CT is recommended. It reduces lung cancer deaths." },
        { text: "Sputum cytology every year", why: "Sputum cytology doesn't reduce lung cancer deaths and isn't recommended for screening." },
        { text: "No screening, because he quit more than 5 years ago", why: "Former smokers remain eligible until 15 years after quitting." },
        { text: "CT of the chest only if symptoms develop", why: "That would be a diagnostic test, not screening. Screening looks for cancer before symptoms start, when it's more often curable." }
      ],
      answer: "B",
      explanation: "Annual low-dose CT is recommended for adults aged 50 to 80 with at least a 20-pack-year history who smoke now or quit within the past 15 years. He has 35 pack-years and quit 8 years ago. In large trials, low-dose CT screening reduced lung cancer mortality by about 20%. The harms include false positives that lead to further tests, overdiagnosis, and radiation exposure, so shared decision-making and smoking cessation support go with it. Screening works best when a cancer is common, has a detectable early phase, and is more curable when found early.",
      takeaway: "Lung cancer screening: annual low-dose CT for ages 50–80 with at least 20 pack-years who smoke now or quit within 15 years. Chest x-rays and sputum cytology don't reduce mortality."
    },
    {
      id: "q17",
      topic: "Anemias & hemoglobin",
      source: "Curriculum",
      stem: [
        "A 26-year-old woman of Greek descent has mild anemia on routine labs before a planned pregnancy. She feels well. Hemoglobin is 11.2 g/dL, MCV 64 fL, red cell count 5.9 million/mm³ (high), and RDW is normal. Ferritin is normal.",
        "The smear shows small, pale red cells with target cells. Hemoglobin electrophoresis shows hemoglobin A2 of 5.2% (elevated) and hemoglobin F of 1.8%."
      ],
      question: "Which of the following best explains her findings?",
      choices: [
        { text: "Iron deficiency", why: "Iron deficiency causes a low ferritin, a high RDW, and a low red cell count. Her ferritin is normal and her red cell count is high." },
        { text: "Deletion of two α-globin genes", why: "α-Thalassemia trait also causes microcytosis with a high red cell count, but hemoglobin A2 is normal (electrophoresis is usually normal in adults)." },
        { text: "Anemia of chronic disease", why: "This needs an inflammatory condition, causes a high ferritin, and rarely makes cells this small." },
        { text: "Sideroblastic anemia", why: "Sideroblastic anemia causes iron overload with high serum iron and ring sideroblasts, not a raised hemoglobin A2." },
        { text: "A mutation in one β-globin gene", why: "Correct. In β-thalassemia minor, less β-globin is made, so the body makes relatively more hemoglobin A2 (α2δ2). An A2 above about 3.5% confirms it." }
      ],
      answer: "E",
      explanation: "Thalassemia trait causes microcytosis out of proportion to the anemia, with a high red cell count and a normal RDW. The Mentzer index (MCV divided by red cell count) is under 13, here about 11, while iron deficiency gives over 13. β-Thalassemia minor raises hemoglobin A2 and sometimes F. It needs no treatment, and iron should not be given unless she is also iron deficient. Because she's planning a pregnancy, test her partner: if both carry β-thalassemia, each child has a 25% chance of β-thalassemia major, which causes severe, transfusion-dependent anemia.",
      takeaway: "Marked microcytosis with a high red cell count and normal RDW and ferritin = thalassemia trait. Elevated HbA2 = β-thalassemia minor; α-thalassemia trait has a normal electrophoresis."
    },
    {
      id: "q18",
      topic: "Cancer therapies",
      source: "Curriculum",
      stem: [
        "A 24-year-old man with a nonseminomatous testicular germ cell tumor is receiving bleomycin, etoposide, and cisplatin. After his third cycle he notices ringing in both ears and trouble hearing high-pitched voices, along with tingling in his toes.",
        "His creatinine has risen from 0.9 to 1.6 mg/dL, and his magnesium is low. His lungs are clear, and his blood counts have recovered between cycles."
      ],
      question: "The drug most likely responsible for these findings acts by which mechanism?",
      choices: [
        { text: "Binding DNA and forming cross-links between and within strands", why: "Correct. Cisplatin forms platinum-DNA cross-links. Its signature toxicities are kidney injury (with magnesium wasting), high-frequency hearing loss and tinnitus, and sensory neuropathy." },
        { text: "Generating free radicals that break DNA strands", why: "This is bleomycin. Its signature toxicity is pulmonary fibrosis (dry cough and breathlessness), along with skin darkening; it causes little marrow suppression. His lungs are clear." },
        { text: "Inhibiting topoisomerase II, leaving double-strand breaks", why: "This is etoposide, whose main toxicity is myelosuppression. It doesn't typically damage hearing or kidneys." },
        { text: "Binding tubulin and preventing microtubule assembly", why: "This is the vinca alkaloids (such as vincristine). They cause neuropathy but not hearing loss or kidney injury, and aren't part of his regimen." },
        { text: "Inhibiting dihydrofolate reductase", why: "This is methotrexate, which causes mucositis, myelosuppression, and liver toxicity, and isn't part of his regimen." }
      ],
      answer: "A",
      explanation: "Cisplatin and carboplatin act like alkylating agents: they cross-link DNA, block replication and transcription, and trigger apoptosis, regardless of cell-cycle phase. Cisplatin's toxicities: nephrotoxicity with magnesium and potassium wasting (prevent with aggressive hydration; amifostine is protective), ototoxicity, peripheral neuropathy, and severe nausea and vomiting. That nausea is prevented with a 5-HT3 antagonist (ondansetron), an NK1 antagonist (aprepitant), and dexamethasone. Carboplatin is gentler on the kidneys and ears but more myelosuppressive. Bleomycin in the same regimen can cause pulmonary fibrosis, so watch for cough and avoid high oxygen concentrations; etoposide inhibits topoisomerase II.",
      takeaway: "Cisplatin cross-links DNA. Its signature toxicities are kidney injury (low magnesium), hearing loss, neuropathy, and severe vomiting (prevent with an NK1 antagonist). Bleomycin's is pulmonary fibrosis."
    },
    {
      id: "q19",
      topic: "Thrombosis & anticoagulants",
      source: "Curriculum",
      stem: [
        "A 27-year-old woman develops a swollen, painful left leg 4 months after starting a combined oral contraceptive. Ultrasound shows a deep vein thrombosis. Her father had a pulmonary embolism at age 45.",
        "An activated protein C resistance assay is abnormal."
      ],
      question: "Which of the following best describes her inherited defect?",
      choices: [
        { text: "Deficiency of antithrombin", why: "Antithrombin deficiency also causes venous clots, but the APC resistance assay is normal, and patients may respond poorly to heparin." },
        { text: "A prothrombin gene mutation that raises prothrombin levels", why: "The prothrombin G20210A mutation is the second most common inherited thrombophilia, but it doesn't cause resistance to activated protein C." },
        { text: "Antibodies against phospholipid-binding proteins", why: "Antiphospholipid syndrome is acquired, causes arterial and venous clots and pregnancy loss, and often prolongs the PTT." },
        { text: "Factor V that resists being cut by activated protein C", why: "Correct. Factor V Leiden is a point mutation (R506Q) that removes a cleavage site, so activated factor V keeps working and more thrombin is made." },
        { text: "Deficiency of protein C", why: "Protein C deficiency also causes clots, but the APC resistance assay is normal; the problem is too little protein C, not a factor that ignores it." }
      ],
      answer: "D",
      explanation: "Factor V Leiden is the most common inherited thrombophilia in people of European descent. Activated protein C normally shuts down coagulation by cleaving factors Va and VIIIa; the mutant factor Va resists that cleavage. Most clots are venous (DVT, PE). Risk multiplies with estrogen, pregnancy, surgery, and immobility, which together with vessel injury make up Virchow's triad. Treat with anticoagulation, and advise avoiding estrogen-containing contraception.",
      takeaway: "DVT on estrogen + family history + abnormal APC resistance test = factor V Leiden: factor Va can't be shut off by activated protein C."
    },
    {
      id: "q20",
      topic: "Leukemias & MPNs",
      source: "Curriculum",
      stem: [
        "A 52-year-old man has fatigue, early fullness when eating, and a heavy feeling in his left upper abdomen. His spleen is palpable 8 cm below the ribs. WBC is 142,000/mm³ with neutrophils at every stage of maturation, including myelocytes and metamyelocytes; basophils and eosinophils are increased, and blasts are 1%.",
        "Platelets are 520,000/mm³. Leukocyte alkaline phosphatase activity is low."
      ],
      question: "The drug of choice for this condition works by inhibiting which of the following?",
      choices: [
        { text: "JAK2 kinase", why: "JAK2 inhibitors such as ruxolitinib treat myelofibrosis and polycythemia vera." },
        { text: "CD20 on B cells", why: "Anti-CD20 antibodies treat B-cell lymphomas and CLL, not a myeloid neoplasm." },
        { text: "The constantly active BCR-ABL tyrosine kinase", why: "Correct. This is chronic myeloid leukemia, driven by the BCR-ABL fusion from t(9;22). Imatinib blocks its ATP-binding site." },
        { text: "The PML-RARA fusion protein", why: "PML-RARA drives acute promyelocytic leukemia and is targeted by all-trans retinoic acid and arsenic." },
        { text: "Ribonucleotide reductase", why: "Hydroxyurea inhibits this enzyme. It can quickly lower counts, but it doesn't target the cause." }
      ],
      answer: "C",
      explanation: "CML is a myeloproliferative neoplasm defined by the Philadelphia chromosome, t(9;22), which creates the BCR-ABL1 tyrosine kinase that is always switched on. Clues: a very high WBC with all stages of granulocyte maturation, basophilia, splenomegaly, and a low leukocyte alkaline phosphatase (high in a reactive leukemoid reaction). Diagnosis is confirmed by finding BCR-ABL1 by PCR or FISH. Untreated, it can progress to blast crisis (acute leukemia). Imatinib and later tyrosine kinase inhibitors (dasatinib, nilotinib; ponatinib for the T315I resistance mutation) give most patients a near-normal life expectancy.",
      takeaway: "Very high WBC with all stages of maturation + basophilia + big spleen = CML, t(9;22) BCR-ABL. Imatinib blocks the BCR-ABL tyrosine kinase."
    },
    {
      id: "q21",
      topic: "Anemias & hemoglobin",
      source: "Curriculum",
      stem: [
        "A 9-year-old girl with sickle cell disease (HbSS) has been hospitalized 4 times for pain crises and once for acute chest syndrome in the past year. Her spleen is not palpable, and her smear shows sickled cells and Howell-Jolly bodies. She is started on daily hydroxyurea.",
        "She returns 3 months later for follow-up labs."
      ],
      question: "Which laboratory change would best show that the drug is having its intended effect?",
      choices: [
        { text: "A decrease in MCV", why: "Hydroxyurea raises the MCV (macrocytosis). A rising MCV is often used as a sign she is taking it." },
        { text: "An increase in the reticulocyte count", why: "As hemolysis eases, the reticulocyte count usually falls, not rises." },
        { text: "An increase in the percentage of hemoglobin S", why: "The goal is to dilute HbS with a hemoglobin that doesn't sickle, so the HbS percentage should fall." },
        { text: "An increase in the absolute neutrophil count", why: "Hydroxyurea suppresses the marrow and lowers neutrophils, which is a toxicity to monitor but also reduces vaso-occlusion. It doesn't raise them." },
        { text: "An increase in the percentage of hemoglobin F", why: "Correct. Hydroxyurea reactivates γ-globin production. Fetal hemoglobin (α2γ2) doesn't join HbS polymers, so more HbF means less sickling." }
      ],
      answer: "E",
      explanation: "HbS comes from a glutamate-to-valine change in β-globin; when deoxygenated, HbS polymerizes and the cells sickle. Fetal hemoglobin interrupts polymerization, which is why symptoms start only around 6 months of age as HbF falls. Hydroxyurea inhibits ribonucleotide reductase; the resulting stress on red cell production switches γ-globin back on. It also lowers neutrophils and reduces cell stickiness. It reduces pain crises, acute chest syndrome, transfusions, and mortality. Monitor the CBC for marrow suppression. Her Howell-Jolly bodies point to another key issue: functional asplenia from repeated splenic infarcts, so fever is an emergency because of encapsulated bacteria like S. pneumoniae (prevented with penicillin and vaccines).",
      takeaway: "Hydroxyurea works by raising HbF, which blocks HbS polymerization; HbF % (and MCV) rise on treatment. Watch for neutropenia."
    },
    {
      id: "q22",
      topic: "Plasma cells & lymphoma",
      source: "Curriculum",
      stem: [
        "A 66-year-old woman has an elevated total protein on routine blood work. She feels well. Serum protein electrophoresis shows an IgG kappa monoclonal protein of 1.1 g/dL.",
        "Hemoglobin, calcium, and creatinine are normal, and whole-body low-dose CT shows no bone lesions. A bone marrow biopsy shows 6% clonal plasma cells."
      ],
      question: "Which of the following is the most appropriate management?",
      choices: [
        { text: "Combination chemotherapy for multiple myeloma", why: "She has no anemia, kidney damage, high calcium, or bone lesions, and fewer than 10% plasma cells, so she doesn't meet criteria for myeloma." },
        { text: "Periodic monitoring of the M protein and blood counts, without treatment", why: "Correct. This is monoclonal gammopathy of undetermined significance (MGUS). It isn't treated; it is monitored because a small fraction progress each year." },
        { text: "Autologous stem cell transplant", why: "Transplant is part of treatment for active myeloma in eligible patients, not MGUS." },
        { text: "A bisphosphonate to prevent fractures", why: "Bisphosphonates protect bone in myeloma. She has no bone disease, so it isn't indicated for MGUS itself." },
        { text: "Plasmapheresis to remove the monoclonal protein", why: "Plasmapheresis treats hyperviscosity, most often from IgM in Waldenström macroglobulinemia. Her protein level is low and she has no symptoms." }
      ],
      answer: "B",
      explanation: "Plasma cell disorders form a spectrum. MGUS: M protein under 3 g/dL, under 10% clonal plasma cells, and no end-organ damage. Smoldering myeloma: M protein of 3 g/dL or more, or 10–59% plasma cells, still without damage. Multiple myeloma: 10% or more clonal plasma cells plus a myeloma-defining event, either CRAB (hypercalcemia, renal insufficiency, anemia, bone lesions) or a biomarker (60% or more plasma cells, a free light chain ratio of 100 or more, or more than one focal lesion on MRI). MGUS is common in older adults and progresses at about 1% per year, so it is followed rather than treated.",
      takeaway: "M protein under 3 g/dL, under 10% marrow plasma cells, and no CRAB = MGUS: monitor, don't treat. About 1% per year progress."
    },
    {
      id: "q23",
      topic: "Cancer therapies",
      source: "Curriculum",
      stem: [
        "A 21-year-old man with relapsed B-cell acute lymphoblastic leukemia receives chimeric antigen receptor (CAR) T cells directed against CD19. Two days later his temperature is 39.4 °C, blood pressure 84/50 mm Hg despite 2 liters of IV fluid, and oxygen saturation 89% on room air.",
        "He is alert and fully oriented, with a normal neurologic exam. Ferritin and C-reactive protein are markedly elevated. Blood cultures are drawn and empiric antibiotics are started."
      ],
      question: "The first-line drug for this complication blocks which of the following?",
      choices: [
        { text: "The interleukin-6 receptor", why: "Correct. This is cytokine release syndrome, driven largely by IL-6. Tocilizumab, an antibody against the IL-6 receptor, is first-line once the CRS is more than mild." },
        { text: "Tumor necrosis factor-α", why: "TNF-α blockers such as infliximab are used for severe checkpoint inhibitor colitis, not as first-line treatment of cytokine release syndrome." },
        { text: "CD20 on B cells", why: "Anti-CD20 antibodies treat B-cell lymphomas. They don't calm the cytokine storm from activated CAR T cells." },
        { text: "CTLA-4 on T cells", why: "Blocking CTLA-4 (ipilimumab) activates T cells further, the opposite of what's needed." },
        { text: "The interleukin-2 receptor (CD25)", why: "IL-2 receptor antibodies (basiliximab) are used to prevent transplant rejection, not to treat cytokine release syndrome." }
      ],
      answer: "A",
      explanation: "CAR T cells are the patient's own T cells, engineered to recognize a tumor antigen such as CD19 without needing MHC. When they find their target, they expand and release cytokines. Cytokine release syndrome usually starts within the first days: fever, then hypotension and hypoxia in more severe cases, with very high IL-6, ferritin, and CRP. Treatment is supportive care plus tocilizumab, with steroids added for severe or refractory cases. Because fever may also be infection in a neutropenic patient, cultures and antibiotics are started too. The other major toxicity, immune effector cell-associated neurotoxicity syndrome (confusion, word-finding trouble, tremor, seizures), is treated mainly with steroids. Long-term, CD19 CAR T cells wipe out normal B cells, causing low antibody levels.",
      takeaway: "Fever, hypotension, and hypoxia days after CAR T cells = cytokine release syndrome. Block IL-6 signaling with tocilizumab; neurotoxicity is treated mainly with steroids."
    },
    {
      id: "q24",
      topic: "Solid tumors & emergencies",
      source: "Curriculum",
      stem: [
        "A 9-year-old boy with a rapidly growing abdominal mass is diagnosed with Burkitt lymphoma and begins chemotherapy. Thirty-six hours later, he is making less urine and has muscle cramps.",
        "Potassium is 6.4 mEq/L, phosphate 9.1 mg/dL, calcium 6.8 mg/dL, uric acid 14 mg/dL, and creatinine 2.1 mg/dL (0.5 at diagnosis)."
      ],
      question: "Which of the following would most rapidly lower his uric acid?",
      choices: [
        { text: "Allopurinol", why: "Allopurinol blocks xanthine oxidase, which stops new uric acid from forming but doesn't remove the uric acid already there." },
        { text: "Febuxostat", why: "Febuxostat also blocks xanthine oxidase, preventing new uric acid without clearing existing uric acid." },
        { text: "Probenecid", why: "Probenecid increases uric acid excretion in the urine, which would worsen crystal injury in his kidneys." },
        { text: "Rasburicase", why: "Correct. Rasburicase is a recombinant urate oxidase that converts existing uric acid into allantoin, which dissolves easily and is excreted. Check for G6PD deficiency first, since the hydrogen peroxide it makes can cause hemolysis." },
        { text: "Colchicine", why: "Colchicine reduces inflammation in gout and doesn't lower uric acid." }
      ],
      answer: "D",
      explanation: "Tumor lysis syndrome happens when a fast-growing, chemotherapy-sensitive cancer (Burkitt lymphoma, ALL, AML with a high WBC) breaks down quickly. Dying cells release potassium, phosphate, and nucleic acids that are broken down to uric acid. Phosphate binds calcium (low calcium, calcium phosphate deposits), and uric acid crystallizes in the kidneys, causing acute kidney injury. Prevent it with aggressive IV fluids and allopurinol or rasburicase in high-risk patients; treat high potassium urgently, and dialyze if needed. Burkitt lymphoma (MYC, t(8;14), “starry sky”) divides so fast that nearly every cell is proliferating.",
      takeaway: "Tumor lysis = high potassium, high phosphate, low calcium, high uric acid, and kidney injury after chemo for a fast-growing tumor. Rasburicase breaks down existing uric acid; allopurinol only prevents new uric acid."
    },
    {
      id: "q25",
      topic: "Leukemias & MPNs",
      source: "Step 1",
      stem: [
        "A 55-year-old man has fatigue and fullness in his left upper abdomen. He has a massively enlarged spleen and no enlarged lymph nodes. Blood counts show pancytopenia with very few monocytes. Bone marrow aspiration yields no fluid (a “dry tap”), and the biopsy shows fibrosis.",
        "The peripheral smear shows small B cells with fine, hair-like projections from their cytoplasm. The cells stain for tartrate-resistant acid phosphatase (TRAP) and carry a BRAF V600E mutation."
      ],
      question: "Which of the following is the most appropriate initial treatment?",
      choices: [
        { text: "Imatinib", why: "Imatinib targets BCR-ABL in chronic myeloid leukemia." },
        { text: "All-trans retinoic acid", why: "This treats acute promyelocytic leukemia." },
        { text: "Cladribine", why: "Correct. Cladribine, a purine analog that resists breakdown by adenosine deaminase, builds up in lymphocytes and produces long remissions in hairy cell leukemia." },
        { text: "Hydroxyurea", why: "Hydroxyurea lowers counts in myeloproliferative neoplasms; this patient's counts are already low." },
        { text: "Ruxolitinib", why: "Ruxolitinib, a JAK inhibitor, treats myelofibrosis and polycythemia vera." }
      ],
      answer: "C",
      explanation: "Hairy cell leukemia is an indolent mature B-cell neoplasm, usually in middle-aged men. Clues: massive splenomegaly, pancytopenia with very few monocytes, a dry tap from marrow fibrosis, and cells with hair-like projections. Markers include TRAP, CD11c, CD25, and CD103, and nearly all cases carry BRAF V600E (BRAF inhibitors are an option in relapse). Purine analogs (cladribine, or pentostatin, an adenosine deaminase inhibitor) give high response rates.",
      takeaway: "Massive spleen + pancytopenia + dry tap + TRAP+ cells with hair-like projections = hairy cell leukemia (BRAF V600E). Treat with cladribine."
    },
    {
      id: "q26",
      topic: "Plasma cells & lymphoma",
      source: "Step 1",
      stem: [
        "A 61-year-old man has had itchy, scaly, red patches on his buttocks and trunk for 4 years that never fully cleared with topical steroids. Some have thickened into raised plaques.",
        "A skin biopsy shows atypical lymphocytes with folded, brain-like (cerebriform) nuclei invading the epidermis and forming small clusters within it."
      ],
      question: "The atypical cells are most likely which of the following?",
      choices: [
        { text: "CD4+ T cells", why: "Correct. This is mycosis fungoides, the most common cutaneous T-cell lymphoma, a malignancy of skin-homing CD4+ helper T cells." },
        { text: "CD8+ cytotoxic T cells", why: "Mycosis fungoides is almost always a helper (CD4+) T-cell lymphoma." },
        { text: "CD20+ B cells", why: "B-cell lymphomas of the skin form nodules in the dermis and don't invade the epidermis with cerebriform cells." },
        { text: "Langerhans cells (CD1a+)", why: "Langerhans cell histiocytosis has cells with Birbeck granules and coffee bean-shaped nuclei, usually in children." },
        { text: "Mast cells", why: "Mast cell skin disease causes brown spots that welt when rubbed (Darier sign), not scaly plaques." }
      ],
      answer: "A",
      explanation: "Mycosis fungoides progresses slowly from patches to plaques to tumors and is often mistaken for eczema or psoriasis for years. Malignant CD4+ T cells with cerebriform nuclei move into the epidermis and form Pautrier microabscesses. When the cells circulate in the blood (Sézary cells) with widespread redness of the skin (erythroderma) and enlarged lymph nodes, it is called Sézary syndrome.",
      takeaway: "Chronic scaly patches and plaques + cerebriform cells in the epidermis (Pautrier microabscesses) = mycosis fungoides, a CD4+ T-cell lymphoma. Spread to the blood = Sézary syndrome."
    },
    {
      id: "q27",
      topic: "Thrombosis & anticoagulants",
      source: "Step 1",
      stem: [
        "A 50-year-old woman with a new pulmonary embolism is started on warfarin without an overlapping heparin. On day 3 she develops painful, dark purple, sharply outlined patches on her thighs and breasts that blister and turn black.",
        "Later testing shows she has an inherited partial deficiency of one of the body's natural anticoagulant proteins."
      ],
      question: "Which of the following best explains her skin findings?",
      choices: [
        { text: "An allergic vasculitis caused by warfarin", why: "Drug vasculitis causes palpable purpura, usually on the legs, not sudden necrosis of fatty areas in the first days of warfarin." },
        { text: "Immune-mediated platelet activation", why: "This describes heparin-induced thrombocytopenia, which requires heparin. She didn't receive any." },
        { text: "Calciphylaxis from blocking vitamin K-dependent matrix Gla protein", why: "Calciphylaxis is a calcification of small vessels, mainly in kidney failure, that develops over months, not days." },
        { text: "Disseminated intravascular coagulation", why: "DIC causes widespread bleeding and clotting with prolonged PT and PTT and low platelets and fibrinogen, not localized necrosis after starting warfarin." },
        { text: "A rapid fall in protein C activity, creating a temporary clotting tendency", why: "Correct. Protein C has a short half-life, so warfarin lowers it within a day or two, before the clotting factors with longer half-lives fall. Clots form in small skin vessels, especially in people with a protein C deficiency." }
      ],
      answer: "E",
      explanation: "Warfarin blocks vitamin K epoxide reductase, lowering factors II, VII, IX, and X and the anticoagulant proteins C and S. Protein C (half-life about 8 hours) falls quickly, while prothrombin (about 60 hours) takes days. For the first few days, warfarin can therefore promote clotting, causing skin necrosis in fatty areas (breasts, thighs, buttocks). That's why warfarin is overlapped with heparin for at least 5 days and until the INR has been therapeutic for 24 hours. Treat by stopping warfarin and giving vitamin K, a heparin, and protein C concentrate if available.",
      takeaway: "Skin necrosis in the first days of warfarin = protein C (short half-life) falls before the procoagulant factors. Always overlap with heparin."
    },
    {
      id: "q28",
      topic: "Anemias & hemoglobin",
      source: "Step 1",
      stem: [
        "A 32-year-old man has fatigue and dark, cola-colored urine that is worst in the morning. Last month he was treated for a clot in his hepatic veins. Hemoglobin is 8.9 g/dL with a high reticulocyte count, LDH is very high, and haptoglobin is undetectable. WBC is 3,200/mm³ and platelets 96,000/mm³.",
        "His urine contains hemosiderin. The direct antiglobulin test is negative. Flow cytometry shows his red cells and granulocytes lack CD55 and CD59."
      ],
      question: "Which treatment most directly targets the cause of his hemolysis?",
      choices: [
        { text: "Prednisone", why: "Steroids treat warm autoimmune hemolytic anemia, which has a positive direct antiglobulin test. His is negative." },
        { text: "Eculizumab", why: "Correct. Eculizumab, an antibody against complement C5, blocks formation of the membrane attack complex, which is what destroys his unprotected red cells." },
        { text: "Splenectomy", why: "Splenectomy helps hereditary spherocytosis, in which the spleen removes misshapen cells. His hemolysis happens inside blood vessels, driven by complement." },
        { text: "Folate and iron supplements alone", why: "These replace what's lost but don't stop the hemolysis." },
        { text: "Hydroxyurea", why: "Hydroxyurea raises fetal hemoglobin in sickle cell disease. It doesn't affect complement." }
      ],
      answer: "B",
      explanation: "Paroxysmal nocturnal hemoglobinuria comes from an acquired PIGA mutation in a blood stem cell. Without PIGA, cells can't build GPI anchors, so they lose the complement regulators CD55 (DAF) and CD59 (MIRL). Complement then lyses red cells inside vessels (dark urine, hemosiderin in urine), triggers clots in unusual veins (hepatic, mesenteric, cerebral), which are a leading cause of death, and can cause low counts (it overlaps with aplastic anemia). Flow cytometry confirms it. C5 inhibitors (eculizumab, ravulizumab) stop the hemolysis but greatly raise the risk of meningococcal infection, so vaccinate first. Stem cell transplant is the only cure.",
      takeaway: "Hemolysis + clots in unusual veins + low counts, with cells lacking CD55 and CD59 = PNH (acquired PIGA mutation). Eculizumab blocks C5; vaccinate against meningococcus."
    },
    {
      id: "q29",
      topic: "Bleeding & platelets",
      source: "Curriculum",
      stem: [
        "A 5-year-old girl has new pinpoint red spots on her legs and bruises on her shins. Three weeks ago she had a cold. She is otherwise well, with no enlarged liver, spleen, or lymph nodes.",
        "Platelet count is 9,000/mm³. Hemoglobin, WBC, and the white cell differential are normal. The smear shows few platelets, some of them large, and normal red and white cells. PT and PTT are normal."
      ],
      question: "Which of the following best explains her low platelet count?",
      choices: [
        { text: "Leukemic blasts crowding out the bone marrow", why: "Leukemia usually lowers other cell lines and causes enlarged organs or bone pain. Her other counts and smear are normal." },
        { text: "Deficiency of ADAMTS13", why: "This causes TTP, with hemolytic anemia and schistocytes. Her red cells are normal." },
        { text: "Antibodies against platelet glycoproteins, with removal by splenic macrophages", why: "Correct. This is immune thrombocytopenia (ITP). IgG antibodies, often against GPIIb/IIIa, coat platelets, and the spleen clears them. In children it often follows a viral illness." },
        { text: "Consumption of platelets and clotting factors in DIC", why: "DIC occurs in very sick patients and prolongs the PT and PTT. She is well and her coagulation tests are normal." },
        { text: "Absent platelet GPIb, preventing adhesion (Bernard-Soulier syndrome)", why: "Bernard-Soulier syndrome causes large platelets and bleeding from infancy. A sudden drop after a viral illness points to an acquired cause." }
      ],
      answer: "C",
      explanation: "Immune thrombocytopenia is a diagnosis of exclusion: isolated thrombocytopenia with otherwise normal counts and smear. Large, young platelets show the marrow is making them quickly. In children, it often follows a viral infection and usually resolves within weeks to months. Watchful waiting is fine when bleeding is limited to the skin; IVIG or steroids are used for significant bleeding. In adults ITP is more often chronic, can be linked to autoimmune disease, HIV, or hepatitis C, and may need steroids, IVIG, thrombopoietin receptor agonists, rituximab, or splenectomy.",
      takeaway: "Isolated low platelets with large platelets after a viral illness in a well child = ITP (antibodies against GPIIb/IIIa, removed by the spleen). Most children recover without treatment."
    },
    {
      id: "q30",
      topic: "Anemias & hemoglobin",
      source: "Curriculum",
      stem: [
        "A 34-year-old woman with systemic lupus erythematosus has 2 weeks of fatigue and yellow eyes. Her spleen is mildly enlarged. Hemoglobin is 7.6 g/dL, reticulocytes 9%, indirect bilirubin and LDH elevated, and haptoglobin low.",
        "The smear shows spherocytes and large bluish young red cells (polychromasia). The platelet count is normal."
      ],
      question: "Which of the following test results is most likely?",
      choices: [
        { text: "Negative direct antiglobulin test, with increased osmotic fragility", why: "This fits hereditary spherocytosis, an inherited membrane defect that usually shows up in childhood with a family history." },
        { text: "Direct antiglobulin test positive for complement only, with red cells clumping at room temperature", why: "This is cold agglutinin disease (IgM), seen with Mycoplasma, EBV, or lymphomas, with symptoms brought on by cold." },
        { text: "Red cells lacking CD55 and CD59", why: "This indicates paroxysmal nocturnal hemoglobinuria, which causes hemolysis inside vessels, often with clots and low counts." },
        { text: "Direct antiglobulin test positive for IgG", why: "Correct. This is warm autoimmune hemolytic anemia, in which IgG antibodies coat red cells at body temperature and spleen macrophages remove them." },
        { text: "Heinz bodies on a supravital stain", why: "Heinz bodies indicate oxidative damage, as in G6PD deficiency." }
      ],
      answer: "D",
      explanation: "In warm autoimmune hemolytic anemia, IgG binds red cells at body temperature. Splenic macrophages take bites of membrane, turning the cells into spherocytes that the spleen then destroys (extravascular hemolysis). Causes include idiopathic disease, lupus and other autoimmune diseases, CLL, and drugs. The direct antiglobulin (Coombs) test detects the antibody on red cells. First-line treatment is steroids, then rituximab or splenectomy. Spherocytes can come from warm AIHA or hereditary spherocytosis; the direct antiglobulin test tells them apart.",
      takeaway: "Spherocytes + hemolysis + direct antiglobulin test positive for IgG = warm autoimmune hemolytic anemia (lupus, CLL, drugs). A negative test with spherocytes points to hereditary spherocytosis."
    }
  ]
};
