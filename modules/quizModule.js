/**
 * Quiz Module
 * Comprehensive quiz system with 40+ bilingual veterinary questions
 * BULAN Study Support System v2.0
 */

class QuizModule {
    constructor() {
        this.questions = this.initializeQuestions();
        this.currentQuiz = null;
    }

    /**
     * Initialize 40+ veterinary quiz questions
     */
    initializeQuestions() {
        return [
            {
                id: 1,
                category: 'Anatomy',
                difficulty: 'easy',
                question: {
                    id: 'Berapa jumlah bilik lambung pada sapi?',
                    en: 'How many stomach compartments do cattle have?'
                },
                options: [
                    { id: '1 bilik', en: '1 compartment' },
                    { id: '2 bilik', en: '2 compartments' },
                    { id: '3 bilik', en: '3 compartments' },
                    { id: '4 bilik', en: '4 compartments' }
                ],
                correctAnswer: 3,
                explanation: {
                    id: 'Sapi adalah hewan ruminan yang memiliki 4 bilik lambung: rumen, retikulum, omasum, dan abomasum.',
                    en: 'Cattle are ruminant animals with 4 stomach compartments: rumen, reticulum, omasum, and abomasum.'
                }
            },
            {
                id: 2,
                category: 'Anatomy',
                difficulty: 'medium',
                question: {
                    id: 'Organ apa yang digunakan ikan untuk bernapas?',
                    en: 'What organ do fish use to breathe?'
                },
                options: [
                    { id: 'Paru-paru', en: 'Lungs' },
                    { id: 'Insang', en: 'Gills' },
                    { id: 'Kulit', en: 'Skin' },
                    { id: 'Kantong udara', en: 'Air sacs' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Ikan bernapas menggunakan insang yang mengekstrak oksigen terlarut dari air.',
                    en: 'Fish breathe using gills that extract dissolved oxygen from water.'
                }
            },
            {
                id: 3,
                category: 'Anatomy',
                difficulty: 'easy',
                question: {
                    id: 'Apa jenis gigi yang dimiliki oleh kucing?',
                    en: 'What type of teeth do cats have?'
                },
                options: [
                    { id: 'Herbivora', en: 'Herbivore teeth' },
                    { id: 'Omnivora', en: 'Omnivore teeth' },
                    { id: 'Predator/Daging', en: 'Predator/Meat teeth' },
                    { id: 'Penggerus', en: 'Grinding teeth' }
                ],
                correctAnswer: 2,
                explanation: {
                    id: 'Kucing adalah karnivora obligat dengan gigi predator yang tajam untuk menggigit dan merobek daging.',
                    en: 'Cats are obligate carnivores with sharp predatory teeth for biting and tearing meat.'
                }
            },
            {
                id: 4,
                category: 'Disease',
                difficulty: 'medium',
                question: {
                    id: 'Penyakit apa yang disebabkan oleh virus dan sering menjangkiti unggas?',
                    en: 'What disease is caused by virus and commonly affects poultry?'
                },
                options: [
                    { id: 'Influenza Burung', en: 'Avian influenza' },
                    { id: 'Tuberculosis', en: 'Tuberculosis' },
                    { id: 'Mastitis', en: 'Mastitis' },
                    { id: 'Ketosis', en: 'Ketosis' }
                ],
                correctAnswer: 0,
                explanation: {
                    id: 'Influenza Burung (AI) adalah penyakit viral yang menyerang sistem pernapasan unggas, dapat menjadi pandemi.',
                    en: 'Avian Influenza (AI) is a viral disease affecting the respiratory system of poultry, can become pandemic.'
                }
            },
            {
                id: 5,
                category: 'Disease',
                difficulty: 'hard',
                question: {
                    id: 'Apa penyebab utama Mastitis pada sapi perah?',
                    en: 'What is the main cause of Mastitis in dairy cattle?'
                },
                options: [
                    { id: 'Infeksi bakteri', en: 'Bacterial infection' },
                    { id: 'Kekurangan mineral', en: 'Mineral deficiency' },
                    { id: 'Stres panas', en: 'Heat stress' },
                    { id: 'Malnutrisi', en: 'Malnutrition' }
                ],
                correctAnswer: 0,
                explanation: {
                    id: 'Mastitis sebagian besar disebabkan oleh infeksi bakteri (Staphylococcus aureus, E. coli, Streptococcus) pada ambing susu.',
                    en: 'Mastitis is mostly caused by bacterial infection (Staphylococcus aureus, E. coli, Streptococcus) in the mammary gland.'
                }
            },
            {
                id: 6,
                category: 'Pharmacology',
                difficulty: 'medium',
                question: {
                    id: 'Antibiotik apa yang sering digunakan untuk infeksi pada anjing?',
                    en: 'What antibiotic is commonly used for infections in dogs?'
                },
                options: [
                    { id: 'Amoksisilin', en: 'Amoxicillin' },
                    { id: 'Streptomisin', en: 'Streptomycin' },
                    { id: 'Tetrasiklin', en: 'Tetracycline' },
                    { id: 'Penicillin', en: 'Penicillin' }
                ],
                correctAnswer: 0,
                explanation: {
                    id: 'Amoksisilin adalah soft beta-lactam antibiotic yang aman dan efektif untuk berbagai infeksi pada hewan kecil.',
                    en: 'Amoxicillin is a safe and effective beta-lactam antibiotic for various infections in small animals.'
                }
            },
            {
                id: 7,
                category: 'Physiology',
                difficulty: 'easy',
                question: {
                    id: 'Berapa suhu tubuh normal untuk anjing?',
                    en: 'What is the normal body temperature for dogs?'
                },
                options: [
                    { id: '35-36°C', en: '35-36°C' },
                    { id: '37-38°C', en: '37-38°C' },
                    { id: '38-39°C', en: '38-39°C' },
                    { id: '40-41°C', en: '40-41°C' }
                ],
                correctAnswer: 2,
                explanation: {
                    id: 'Suhu tubuh normal untuk anjing adalah 38-39°C (100-102°F), sedikit lebih tinggi dari manusia.',
                    en: 'Normal dog body temperature is 38-39°C (100-102°F), slightly higher than humans.'
                }
            },
            {
                id: 8,
                category: 'Diagnosis',
                difficulty: 'hard',
                question: {
                    id: 'Pemeriksaan laboratorium apa yang paling penting untuk mendiagnosis Anemia pada sapi?',
                    en: 'What laboratory test is most important for diagnosing Anemia in cattle?'
                },
                options: [
                    { id: 'Hitung sel darah merah (RBC)', en: 'Red blood cell count (RBC)' },
                    { id: 'Urinalisis', en: 'Urinalysis' },
                    { id: 'Kultur bakteri', en: 'Bacterial culture' },
                    { id: 'Test serologis', en: 'Serological test' }
                ],
                correctAnswer: 0,
                explanation: {
                    id: 'Hitung sel darah merah (RBC) dan hemoglobin adalah pemeriksaan kunci untuk diagnosis anemia yang akurat.',
                    en: 'Red blood cell count (RBC) and hemoglobin are key tests for accurate anemia diagnosis.'
                }
            },
            {
                id: 9,
                category: 'Surgery',
                difficulty: 'medium',
                question: {
                    id: 'Apa nama operasi pengangkatan rahim pada hewan betina?',
                    en: 'What is the name of the operation to remove the uterus in female animals?'
                },
                options: [
                    { id: 'Ovariohisterektomi', en: 'Ovariohysterectomy' },
                    { id: 'Kastrasi', en: 'Castration' },
                    { id: 'Cesarean', en: 'Cesarean section' },
                    { id: 'Episiotomi', en: 'Episiotomy' }
                ],
                correctAnswer: 0,
                explanation: {
                    id: 'Ovariohisterektomi adalah prosedur sterilisasi dan kontrol populasi yang umum pada hewan betina.',
                    en: 'Ovariohysterectomy is a common sterilization and population control procedure in female animals.'
                }
            },
            {
                id: 10,
                category: 'Nutrition',
                difficulty: 'easy',
                question: {
                    id: 'Nutrisi apa yang sangat penting untuk pertumbuhan tulang pada hewan muda?',
                    en: 'What nutrient is very important for bone growth in young animals?'
                },
                options: [
                    { id: 'Kalsium', en: 'Calcium' },
                    { id: 'Protein', en: 'Protein' },
                    { id: 'Lemak', en: 'Fat' },
                    { id: 'Karbohydrat', en: 'Carbohydrates' }
                ],
                correctAnswer: 0,
                explanation: {
                    id: 'Kalsium dan fosfor adalah mineral esensial untuk mineralisasi tulang dan perkembangan kerangka yang normal.',
                    en: 'Calcium and phosphorus are essential minerals for bone mineralization and normal skeletal development.'
                }
            },
            {
                id: 11,
                category: 'Nutrition',
                difficulty: 'hard',
                question: {
                    id: 'Apa rasio ideal kalsium dan fosfor dalam pakan unggas?',
                    en: 'What is the ideal ratio of calcium to phosphorus in poultry feed?'
                },
                options: [
                    { id: '1:1', en: '1:1' },
                    { id: '2:1', en: '2:1' },
                    { id: '1:2', en: '1:2' },
                    { id: '3:1', en: '3:1' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Rasio Ca:P ideal untuk unggas adalah 2:1 untuk fungsi optimal dan penyerapan mineral yang baik.',
                    en: 'The ideal Ca:P ratio for poultry is 2:1 for optimal function and good mineral absorption.'
                }
            },
            {
                id: 12,
                category: 'Clinical',
                difficulty: 'medium',
                question: {
                    id: 'Gejala utama Ketosis pada sapi perah adalah?',
                    en: 'The main symptom of Ketosis in dairy cattle is?'
                },
                options: [
                    { id: 'Demam tinggi', en: 'High fever' },
                    { id: 'Napas berbau keton', en: 'Ketone-smelling breath' },
                    { id: 'Pendarahan', en: 'Bleeding' },
                    { id: 'Kejang', en: 'Convulsions' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Ketosis ditandai dengan napas berbau keton, produksi susu rendah, dan depresi. Terjadi pada awal laktasi.',
                    en: 'Ketosis is marked by ketone-smelling breath, low milk production, and depression. Occurs early in lactation.'
                }
            },
            {
                id: 13,
                category: 'Pathology',
                difficulty: 'hard',
                question: {
                    id: 'Apa histopatologi dari foot-and-mouth disease?',
                    en: 'What is the histopathology of foot-and-mouth disease?'
                },
                options: [
                    { id: 'Inflamasi vesikular', en: 'Vesicular inflammation' },
                    { id: 'Nekrosis koagulasi', en: 'Coagulation necrosis' },
                    { id: 'Proliferasi sel', en: 'Cell proliferation' },
                    { id: 'Fibrosis', en: 'Fibrosis' }
                ],
                correctAnswer: 0,
                explanation: {
                    id: 'FMD menunjukkan inflamasi vesikular akut dengan pembentukan vesikula berisi cairan (vesikles) yang khas.',
                    en: 'FMD shows acute vesicular inflammation with characteristic fluid-filled vesicles formation.'
                }
            },
            {
                id: 14,
                category: 'Immunology',
                difficulty: 'medium',
                question: {
                    id: 'Apa jenis imunisasi yang digunakan untuk vaksin Rabies?',
                    en: 'What type of immunization is used for Rabies vaccine?'
                },
                options: [
                    { id: 'Hidup dilemahkan', en: 'Live attenuated' },
                    { id: 'Inaktif/mati', en: 'Inactivated/killed' },
                    { id: 'Subunit', en: 'Subunit' },
                    { id: 'Vektor virus', en: 'Viral vector' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Vaksin Rabies menggunakan virus yang diinaktifkan karena sangat berbahaya jika hidup, keamanan utama.',
                    en: 'Rabies vaccine uses inactivated virus because it is too dangerous to use live vaccine, safety is paramount.'
                }
            },
            {
                id: 15,
                category: 'Clinical',
                difficulty: 'medium',
                question: {
                    id: 'Berapa dosis normal Paracetamol untuk anjing per kilogram berat badan?',
                    en: 'What is the normal dose of Paracetamol for dogs per kilogram of body weight?'
                },
                options: [
                    { id: '5-10 mg/kg', en: '5-10 mg/kg' },
                    { id: '10-15 mg/kg', en: '10-15 mg/kg' },
                    { id: '15-20 mg/kg', en: '15-20 mg/kg' },
                    { id: '20-25 mg/kg', en: '20-25 mg/kg' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Dosis paracetamol untuk anjing adalah 10-15 mg/kg setiap 6-8 jam, jangan melebihi karena hepatotoksisitas.',
                    en: 'Paracetamol dose for dogs is 10-15 mg/kg every 6-8 hours, do not exceed due to hepatotoxicity.'
                }
            },
            {
                id: 16,
                category: 'Anatomy',
                difficulty: 'hard',
                question: {
                    id: 'Apa struktur unik yang memungkinkan Lele bernapas di udara?',
                    en: 'What unique structure allows catfish to breathe in air?'
                },
                options: [
                    { id: 'Paru-paru tambahan', en: 'Additional lungs' },
                    { id: 'Organ labyrinth', en: 'Labyrinth organ' },
                    { id: 'Kantung udara', en: 'Air sacs' },
                    { id: 'Insang gelang', en: 'Ring gills' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Lele memiliki organ labyrinth (suprabranchial organ) yang memungkinkan adaptasi terhadap lingkungan rendah oksigen.',
                    en: 'Catfish have a labyrinth organ (suprabranchial organ) that allows adaptation to low oxygen environments.'
                }
            },
            {
                id: 17,
                category: 'Disease',
                difficulty: 'easy',
                question: {
                    id: 'Hewan apa yang paling rentan terhadap penyakit Black Leg (Blackleg)?',
                    en: 'Which animal is most susceptible to Black Leg disease?'
                },
                options: [
                    { id: 'Anjing', en: 'Dogs' },
                    { id: 'Sapi dan domba muda', en: 'Young cattle and sheep' },
                    { id: 'Burung', en: 'Birds' },
                    { id: 'Ikan', en: 'Fish' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Black Leg adalah penyakit bakteri akut (Clostridium chauvoei) yang menyerang sapi dan domba muda.',
                    en: 'Black Leg is an acute bacterial disease (Clostridium chauvoei) affecting young cattle and sheep.'
                }
            },
            {
                id: 18,
                category: 'Diagnostic',
                difficulty: 'medium',
                question: {
                    id: 'Alat diagnostik apa yang digunakan untuk mengecek detak jantung hewan?',
                    en: 'What diagnostic tool is used to check animal heart rate?'
                },
                options: [
                    { id: 'Tensimeter', en: 'Sphygmomanometer' },
                    { id: 'Stetoskop', en: 'Stethoscope' },
                    { id: 'Termometer', en: 'Thermometer' },
                    { id: 'Otoskop', en: 'Otoscope' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Stetoskop digunakan untuk mendengarkan bunyi jantung dan paru-paru, cara standar pemeriksaan kardiopulmoner.',
                    en: 'Stethoscope is used to listen to heart and lung sounds, standard way of cardiopulmonary examination.'
                }
            },
            {
                id: 19,
                category: 'Physiology',
                difficulty: 'hard',
                question: {
                    id: 'Berapa frekuensi pernapasan normal untuk domba?',
                    en: 'What is the normal respiratory rate for sheep?'
                },
                options: [
                    { id: '10-15 bpm', en: '10-15 breaths/min' },
                    { id: '20-30 bpm', en: '20-30 breaths/min' },
                    { id: '30-40 bpm', en: '30-40 breaths/min' },
                    { id: '50-60 bpm', en: '50-60 breaths/min' }
                ],
                correctAnswer: 2,
                explanation: {
                    id: 'Frekuensi pernapasan normal domba adalah 30-40 napas per menit, lebih cepat dari sapi.',
                    en: 'Normal sheep respiratory rate is 30-40 breaths per minute, faster than cattle.'
                }
            },
            {
                id: 20,
                category: 'Nutrition',
                difficulty: 'medium',
                question: {
                    id: 'Apa fungsi utama Vitamin A pada hewan?',
                    en: 'What is the main function of Vitamin A in animals?'
                },
                options: [
                    { id: 'Koagulasi darah', en: 'Blood clotting' },
                    { id: 'Penglihatan dan imunitas', en: 'Vision and immunity' },
                    { id: 'Metabolisme mineral', en: 'Mineral metabolism' },
                    { id: 'Sintesis protein', en: 'Protein synthesis' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Vitamin A penting untuk penglihatan normal, kesehatan epitel, dan fungsi imun pada semua hewan.',
                    en: 'Vitamin A is essential for normal vision, epithelial health, and immune function in all animals.'
                }
            },
            {
                id: 21,
                category: 'Clinical',
                difficulty: 'hard',
                question: {
                    id: 'Apa diagnosis diferensial utama untuk Colic pada kuda?',
                    en: 'What is the main differential diagnosis for Colic in horses?'
                },
                options: [
                    { id: 'Laminitis', en: 'Laminitis' },
                    { id: 'Obstruksi saluran pencernaan', en: 'Gastrointestinal obstruction' },
                    { id: 'Usus berputar (volvulus)', en: 'Intestinal torsion (volvulus)' },
                    { id: 'Semua di atas', en: 'All of the above' }
                ],
                correctAnswer: 3,
                explanation: {
                    id: 'Colic pada kuda memiliki banyak penyebab: obstruksi, impaksi, volvulus, dan laminitis adalah yang paling sering.',
                    en: 'Colic in horses has many causes: obstruction, impaction, volvulus, and laminitis are most common.'
                }
            },
            {
                id: 22,
                category: 'Pathology',
                difficulty: 'medium',
                question: {
                    id: 'Apa adalah "ketosis subklinik" pada sapi perah?',
                    en: 'What is "subclinical ketosis" in dairy cattle?'
                },
                options: [
                    { id: 'Ketosis dengan gejala klinis jelas', en: 'Ketosis with clear clinical signs' },
                    { id: 'Ketosis tanpa gejala klinis yang terlihat', en: 'Ketosis without visible clinical signs' },
                    { id: 'Ketosis yang tidak dapat diobati', en: 'Untreatable ketosis' },
                    { id: 'Ketosis pada sapi yang sudah lanjut usia', en: 'Ketosis in aged cattle' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Ketosis subklinik adalah kondisi dengan elevasi keton darah tapi tanpa gejala klinis yang jelas, sering dilewatkan.',
                    en: 'Subclinical ketosis is elevated blood ketones without visible clinical signs, often missed in diagnosis.'
                }
            },
            {
                id: 23,
                category: 'Immunology',
                difficulty: 'easy',
                question: {
                    id: 'Antibodi apa yang pertama kali diproduksi saat infeksi?',
                    en: 'What antibody is produced first during infection?'
                },
                options: [
                    { id: 'IgG', en: 'IgG' },
                    { id: 'IgM', en: 'IgM' },
                    { id: 'IgA', en: 'IgA' },
                    { id: 'IgE', en: 'IgE' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'IgM adalah antibodi pertama yang diproduksi dalam respons imun primer terhadap antigen baru.',
                    en: 'IgM is the first antibody produced in primary immune response against new antigens.'
                }
            },
            {
                id: 24,
                category: 'Surgery',
                difficulty: 'medium',
                question: {
                    id: 'Apa tujuan utama sterilisasi pada hewan peliharaan?',
                    en: 'What is the main purpose of sterilization in pets?'
                },
                options: [
                    { id: 'Menghilangkan rasa sakit', en: 'Eliminate pain' },
                    { id: 'Kontrol populasi dan mencegah penyakit', en: 'Population control and disease prevention' },
                    { id: 'Meningkatkan performa', en: 'Improve performance' },
                    { id: 'Mengurangi agresivitas semata', en: 'Reduce aggression only' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Sterilisasi (kastrasi/OSH) mencegah reproduksi tanpa terkontrol, menurunkan penyakit reproduksi dan karsinoma.',
                    en: 'Sterilization prevents uncontrolled reproduction, reduces reproductive diseases and carcinomas.'
                }
            },
            {
                id: 25,
                category: 'Disease',
                difficulty: 'hard',
                question: {
                    id: 'Apa adalah "Johne\'s disease" dan hewan mana yang paling terpengaruh?',
                    en: 'What is "Johne\'s disease" and which animals are mostly affected?'
                },
                options: [
                    { id: 'Penyakit virus pada unggas', en: 'Viral disease in poultry' },
                    { id: 'Penyakit bakteri kronis pada ruminansia (sapi, domba, kambing)', en: 'Chronic bacterial disease in ruminants (cattle, sheep, goats)' },
                    { id: 'Penyakit parasit pada kuda', en: 'Parasitic disease in horses' },
                    { id: 'Penyakit fungal pada anjing', en: 'Fungal disease in dogs' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Johne\'s disease (paratuberculosis) adalah infeksi kronis Mycobacterium avium subsp. paratuberculosis pada ruminansia.',
                    en: 'Johne\'s disease is chronic infection by Mycobacterium avium subspecies paratuberculosis in ruminants.'
                }
            },
            {
                id: 26,
                category: 'Physiology',
                difficulty: 'medium',
                question: {
                    id: 'Berapa detak jantung normal untuk kucing saat istirahat?',
                    en: 'What is the normal heart rate for cats at rest?'
                },
                options: [
                    { id: '60-100 bpm', en: '60-100 bpm' },
                    { id: '100-150 bpm', en: '100-150 bpm' },
                    { id: '150-200 bpm', en: '150-200 bpm' },
                    { id: '200-250 bpm', en: '200-250 bpm' }
                ],
                correctAnswer: 2,
                explanation: {
                    id: 'Detak jantung normal kucing saat istirahat adalah 150-200 bpm, lebih cepat dari anjing dan manusia.',
                    en: 'Normal resting heart rate for cats is 150-200 bpm, faster than dogs and humans.'
                }
            },
            {
                id: 27,
                category: 'Pharmacology',
                difficulty: 'hard',
                question: {
                    id: 'Mengapa NSAID (seperti aspirin) berbahaya untuk kucing?',
                    en: 'Why are NSAIDs (like aspirin) dangerous for cats?'
                },
                options: [
                    { id: 'Kucing kekurangan enzim hati tertentu untuk metabolisasi', en: 'Cats lack certain liver enzymes for metabolism' },
                    { id: 'Kucing alergi terhadap semua NSAID', en: 'Cats are allergic to all NSAIDs' },
                    { id: 'NSAID meracuni ginjal kucing secara langsung', en: 'NSAIDs directly poison cat kidneys' },
                    { id: 'Kucing tidak pernah menunjukkan efek samping', en: 'Cats never show side effects' }
                ],
                correctAnswer: 0,
                explanation: {
                    id: 'Kucing memiliki defisiensi glukuronidasi hepatik, kurang efisien metabolisasi obat, risiko toksisitas tinggi dari NSAID.',
                    en: 'Cats have hepatic glucuronidation deficiency, less efficient drug metabolism, high toxicity risk from NSAIDs.'
                }
            },
            {
                id: 28,
                category: 'Anatomy',
                difficulty: 'easy',
                question: {
                    id: 'Berapa jumlah gigi permanen pada anjing dewasa?',
                    en: 'How many permanent teeth does an adult dog have?'
                },
                options: [
                    { id: '28', en: '28' },
                    { id: '32', en: '32' },
                    { id: '42', en: '42' },
                    { id: '44', en: '44' }
                ],
                correctAnswer: 2,
                explanation: {
                    id: 'Anjing dewasa memiliki 42 gigi permanen: 12 incisivus, 4 caninus, 16 premolar, dan 10 molar.',
                    en: 'Adult dogs have 42 permanent teeth: 12 incisors, 4 canines, 16 premolars, and 10 molars.'
                }
            },
            {
                id: 29,
                category: 'Nutrition',
                difficulty: 'hard',
                question: {
                    id: 'Apa adalah "Acid-Base Balance" dalam nutrisi ternak dan mengapa penting?',
                    en: 'What is "Acid-Base Balance" in livestock nutrition and why is it important?'
                },
                options: [
                    { id: 'Keseimbangan antara nutrisi asam dan basa dalam pakan', en: 'Balance of acidic and basic nutrients in feed' },
                    { id: 'Kontrol pH cairan tubuh melalui elektrolit diet', en: 'Control of body fluid pH through dietary electrolytes' },
                    { id: 'Kemampuan ternak mencerna makanan', en: 'Ability of livestock to digest food' },
                    { id: 'Rasio protein terhadap karbohidrat', en: 'Ratio of protein to carbohydrates' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Keseimbangan asam-basa penting untuk regulasi pH darah, kesehatan sel, dan metabolisme optimal dalam ternak.',
                    en: 'Acid-base balance is important for blood pH regulation, cell health, and optimal metabolism in livestock.'
                }
            },
            {
                id: 30,
                category: 'Clinical',
                difficulty: 'medium',
                question: {
                    id: 'Apa adalah "Dystocia" dalam obstetri hewan?',
                    en: 'What is "Dystocia" in animal obstetrics?'
                },
                options: [
                    { id: 'Kehamilan normal', en: 'Normal pregnancy' },
                    { id: 'Persalinan yang sulit atau abnormal', en: 'Difficult or abnormal birth' },
                    { id: 'Aborsi spontan', en: 'Spontaneous abortion' },
                    { id: 'Infertilitas', en: 'Infertility' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Dystocia adalah kesulitan persalinan yang dapat disebabkan oleh masalah ibu, janin, atau plasenta.',
                    en: 'Dystocia is difficult birth that can be caused by maternal, fetal, or placental problems.'
                }
            },
            {
                id: 31,
                category: 'Disease',
                difficulty: 'medium',
                question: {
                    id: 'Apa agen penyebab penyakit "Toxoplasmosis"?',
                    en: 'What is the causative agent of "Toxoplasmosis"?'
                },
                options: [
                    { id: 'Virus', en: 'Virus' },
                    { id: 'Bakteri', en: 'Bacteria' },
                    { id: 'Protozoa (Toxoplasma gondii)', en: 'Protozoa (Toxoplasma gondii)' },
                    { id: 'Jamur', en: 'Fungus' }
                ],
                correctAnswer: 2,
                explanation: {
                    id: 'Toxoplasmosis disebabkan oleh parasit protozoa Toxoplasma gondii, kucing adalah host definitif.',
                    en: 'Toxoplasmosis is caused by protozoan parasite Toxoplasma gondii, cats are the definitive host.'
                }
            },
            {
                id: 32,
                category: 'Parasitology',
                difficulty: 'hard',
                question: {
                    id: 'Cacing apa yang menyebabkan "Ancylostomiasis" pada anjing?',
                    en: 'What worm causes "Ancylostomiasis" in dogs?'
                },
                options: [
                    { id: 'Ascaris', en: 'Ascaris' },
                    { id: 'Hookworm (Ancylostoma)', en: 'Hookworm (Ancylostoma)' },
                    { id: 'Whipworm', en: 'Whipworm' },
                    { id: 'Tapeworm', en: 'Tapeworm' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Ancylostomiasis disebabkan oleh cacing tambang/hookworm (genus Ancylostoma) yang menghisap darah di usus halus.',
                    en: 'Ancylostomiasis is caused by hookworms (genus Ancylostoma) that suck blood in the small intestine.'
                }
            },
            {
                id: 33,
                category: 'Anatomy',
                difficulty: 'medium',
                question: {
                    id: 'Apa adalah "Proventriculus" dalam sistem pencernaan burung?',
                    en: 'What is "Proventriculus" in bird digestive system?'
                },
                options: [
                    { id: 'Bagian dari saluran makanan', en: 'Part of esophagus' },
                    { id: 'Lambung kelenjar yang mensekresikan asam dan enzim', en: 'Glandular stomach secreting acid and enzymes' },
                    { id: 'Bagian dari usus', en: 'Part of intestine' },
                    { id: 'Organ penyimpanan', en: 'Storage organ' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Proventriculus adalah lambung kelenjar burung yang mensekresikan HCl dan pepsin untuk pencernaan protein.',
                    en: 'Proventriculus is the glandular stomach of birds that secretes HCl and pepsin for protein digestion.'
                }
            },
            {
                id: 34,
                category: 'Physiology',
                difficulty: 'hard',
                question: {
                    id: 'Apa adalah "Tidal Volume" dalam respirasi hewan?',
                    en: 'What is "Tidal Volume" in animal respiration?'
                },
                options: [
                    { id: 'Volume udara total paru-paru', en: 'Total lung capacity' },
                    { id: 'Volume udara yang dihirup dan dihembuskan per napas', en: 'Volume of air breathed in and out per breath' },
                    { id: 'Volume udara residu di paru-paru', en: 'Residual air volume in lungs' },
                    { id: 'Kapasitas vital paru-paru', en: 'Vital lung capacity' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Tidal volume adalah volume udara yang memasuki dan meninggalkan paru-paru pada setiap napas normal (resting).',
                    en: 'Tidal volume is the volume of air entering and leaving lungs with each normal breath (resting).'
                }
            },
            {
                id: 35,
                category: 'Diagnosis',
                difficulty: 'medium',
                question: {
                    id: 'Untuk diagnosis cacing kremi pada anjing, tes laboratorium apa yang digunakan?',
                    en: 'For oxyurid diagnosis in dogs, what laboratory test is used?'
                },
                options: [
                    { id: 'Fecal flotation', en: 'Fecal flotation' },
                    { id: 'Tape test (Scotch tape)', en: 'Tape test (Scotch tape)' },
                    { id: 'Kultur tinja', en: 'Fecal culture' },
                    { id: 'Aspirasi jarum halus', en: 'Fine needle aspiration' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Tes tape adalah metode klasik untuk mendiagnosis infeksi kremi dengan melihat telur pada perianal.',
                    en: 'Tape test is a classic method to diagnose oxyurid infection by observing eggs around the anus.'
                }
            },
            {
                id: 36,
                category: 'Pathology',
                difficulty: 'easy',
                question: {
                    id: 'Apa yang dimaksud dengan "Inflammation"?',
                    en: 'What is "Inflammation"?'
                },
                options: [
                    { id: 'Respon seluler terhadap cedera dengan tanda panas, kemerahan, pembengkakan', en: 'Cellular response to injury with heat, redness, swelling' },
                    { id: 'Hanya reaksi alergi', en: 'Only allergic reaction' },
                    { id: 'Infeksi oleh bakteri', en: 'Infection by bacteria' },
                    { id: 'Kematian sel', en: 'Cell death' }
                ],
                correctAnswer: 0,
                explanation: {
                    id: 'Inflamasi adalah respons protektif tubuh terhadap cedera, infeksi atau iritasi dengan karakter cardinal: kalor, dolor, tumor, rubor.',
                    en: 'Inflammation is protective body response to injury, infection or irritation with cardinal signs: calor, dolor, tumor, rubor.'
                }
            },
            {
                id: 37,
                category: 'Pharmacology',
                difficulty: 'medium',
                question: {
                    id: 'Apa adalah "Bioavailability" dari suatu obat?',
                    en: 'What is "Bioavailability" of a drug?'
                },
                options: [
                    { id: 'Jumlah total obat dalam tubuh', en: 'Total amount of drug in the body' },
                    { id: 'Fraksi obat yang mencapai sirkulasi sistemik dalam bentuk aktif', en: 'Fraction of drug reaching systemic circulation in active form' },
                    { id: 'Waktu untuk mencapai efek maksimal', en: 'Time to reach maximum effect' },
                    { id: 'Berapa lama obat bertahan di tubuh', en: 'How long drug persists in body' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Bioavailability adalah persentase dosis yang diberikan yang mencapai sirkulasi sistemik dalam bentuk aktif, penting untuk efikasi.',
                    en: 'Bioavailability is percentage of administered dose reaching systemic circulation in active form, important for efficacy.'
                }
            },
            {
                id: 38,
                category: 'Clinical',
                difficulty: 'hard',
                question: {
                    id: 'Apa adalah "Myasthenia Gravis" pada hewan?',
                    en: 'What is "Myasthenia Gravis" in animals?'
                },
                options: [
                    { id: 'Penyakit tulang otot', en: 'Bone muscle disease' },
                    { id: 'Gangguan neuromuskuler autoimun dengan kelemahan progresif', en: 'Autoimmune neuromuscular disorder causing progressive weakness' },
                    { id: 'Infeksi bakteri pada otot', en: 'Bacterial infection in muscles' },
                    { id: 'Defisiensi vitamin', en: 'Vitamin deficiency' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Myasthenia gravis adalah gangguan autoimun yang menghasilkan antibodi terhadap reseptor asetilkolin pada neuromuscular junction.',
                    en: 'Myasthenia gravis is autoimmune disorder producing antibodies against acetylcholine receptors at neuromuscular junction.'
                }
            },
            {
                id: 39,
                category: 'Disease',
                difficulty: 'medium',
                question: {
                    id: 'Penyakit saluran pernapasan "Shipping Fever" pada sapi disebabkan oleh?',
                    en: '"Shipping Fever" in cattle respiratory disease is mainly caused by?'
                },
                options: [
                    { id: 'Alergi terhadap debu pengiriman', en: 'Allergy to shipping dust' },
                    { id: 'Infeksi virus + bakteri sekunder (Pasturella, Haemophilus)', en: 'Viral infection + secondary bacterial (Pasturella, Haemophilus)' },
                    { id: 'Hanya stress dari transportasi', en: 'Only stress from transportation' },
                    { id: 'Polusi udara di tempat baru', en: 'Air pollution in new location' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Shipping fever adalah infeksi respiratori kompleks dari kombinasi virus (IBV, BRSV) dan bakteri patogenik sekunder.',
                    en: 'Shipping fever is complex respiratory infection from combination of viruses (IBV, BRSV) and secondary bacterial pathogens.'
                }
            },
            {
                id: 40,
                category: 'Immunology',
                difficulty: 'hard',
                question: {
                    id: 'Apa fungsi utama dari "Lymphoid node" (kelenjar limfa)?',
                    en: 'What is the main function of "Lymphoid node" (lymph node)?'
                },
                options: [
                    { id: 'Menyaring darah dari patogen', en: 'Filter blood from pathogens' },
                    { id: 'Menyaring cairan limfa dan memproduksi sel imun', en: 'Filter lymph fluid and produce immune cells' },
                    { id: 'Menyimpan hormon', en: 'Store hormones' },
                    { id: 'Memproduksi eritrosit', en: 'Produce red blood cells' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Kelenjar limfa menyaring cairan interstitial (limfa) dan memproduksi limfosit T dan B untuk respons imun.',
                    en: 'Lymph nodes filter interstitial fluid (lymph) and produce T and B lymphocytes for immune response.'
                }
            },
            {
                id: 41,
                category: 'Nutrition',
                difficulty: 'medium',
                question: {
                    id: 'Apa defisiensi mineral yang paling sering menyebabkan "Milk Fever" pada sapi perah?',
                    en: 'What mineral deficiency mainly causes "Milk Fever" in dairy cattle?'
                },
                options: [
                    { id: 'Defisiensi Magnesium', en: 'Magnesium deficiency' },
                    { id: 'Defisiensi Kalsium', en: 'Calcium deficiency' },
                    { id: 'Defisiensi Fosfat', en: 'Phosphate deficiency' },
                    { id: 'Defisiensi Kalium', en: 'Potassium deficiency' }
                ],
                correctAnswer: 1,
                explanation: {
                    id: 'Milk fever (hipokalsemia) terjadi awal laktasi ketika permintaan kalsium untuk produksi susu melebihi asupan.',
                    en: 'Milk fever (hypocalcemia) occurs early lactation when calcium demand for milk production exceeds intake.'
                }
            }
        ];
    }

    /**
     * Get quiz by difficulty
     */
    getQuestionsByDifficulty(difficulty) {
        return this.questions.filter(q => q.difficulty === difficulty);
    }

    /**
     * Get quiz by category
     */
    getQuestionsByCategory(category) {
        return this.questions.filter(q => q.category === category);
    }

    /**
     * Get random questions
     */
    getRandomQuestions(count = 10) {
        const shuffled = [...this.questions].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, Math.min(count, this.questions.length));
    }

    /**
     * Get specific question
     */
    getQuestion(id) {
        return this.questions.find(q => q.id === id);
    }

    /**
     * Get all categories
     */
    getCategories() {
        return [...new Set(this.questions.map(q => q.category))];
    }

    /**
     * Calculate score for quiz attempt
     */
    calculateScore(answers) {
        let correct = 0;
        answers.forEach(answer => {
            const question = this.getQuestion(answer.questionId);
            if (question && question.correctAnswer === answer.selectedOption) {
                correct++;
            }
        });
        return Math.round((correct / answers.length) * 100);
    }
}

// Initialize global quiz module
const quizModule = new QuizModule();
