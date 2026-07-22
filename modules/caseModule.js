/**
 * Clinical Case Simulation Module
 * Multi-step clinical decision scenarios for veterinary students
 * BULAN Study Support System v2.0
 */

class CaseModule {
    constructor() {
        this.cases = this.initializeCases();
        this.currentCase = null;
    }

    /**
     * Initialize 10+ clinical case scenarios
     */
    initializeCases() {
        return [
            {
                id: 1,
                title: {
                    id: 'Sapi dengan Mastitis Akut',
                    en: 'Acute Mastitis in Cattle'
                },
                species: 'Cattle',
                age: '5 years',
                weight: '450 kg',
                description: {
                    id: 'Sapi Holstein milik petani datang dengan keluhan ambing yang bengkak, keras, dan terasa panas. Produksi susu menurun drastis. Susu terlihat normal namun ada gumpalan di beberapa pencerahan.',
                    en: 'A Holstein cow presents with swollen, hard, and hot udder. Milk production has dropped significantly. Milk appears normal but clots are visible in some teats.'
                },
                symptoms: [
                    { id: 'Pembengkakan ambing', en: 'Udder swelling' },
                    { id: 'Demam (39.5°C)', en: 'Fever (39.5°C)' },
                    { id: 'Penurunan nafsu makan', en: 'Decreased appetite' },
                    { id: 'Lethargi ringan', en: 'Mild lethargy' }
                ],
                diagnosticQuiz: {
                    id: 'Apa pemeriksaan diagnostik pertama yang Anda lakukan?',
                    en: 'What is your first diagnostic examination?'
                },
                diagnosticOptions: [
                    { text: { id: 'Kultur susu dan sensitivitas antibiotik', en: 'Milk culture and antibiotic sensitivity' }, score: 100 },
                    { text: { id: 'Pemeriksaan fisik saja', en: 'Physical examination only' }, score: 40 },
                    { text: { id: 'Langsung pemberian antibiotik', en: 'Immediate antibiotic administration' }, score: 20 },
                    { text: { id: 'Tes darah lengkap', en: 'Complete blood test' }, score: 50 }
                ],
                treatmentQuiz: {
                    id: 'Rencana penanganan Anda adalah?',
                    en: 'Your treatment plan is?'
                },
                treatmentOptions: [
                    { text: { id: 'Antibiotik intramammary + sistemik + perawatan ambing penunjang', en: 'Intramammary + systemic antibiotics + supportive udder care' }, score: 100 },
                    { text: { id: 'Hanya antibiotik topikal', en: 'Only topical antibiotics' }, score: 30 },
                    { text: { id: 'Amputasi ambing', en: 'Udder amputation' }, score: 0 },
                    { text: { id: 'Antiinflamasi saja tanpa antibiotik', en: 'Anti-inflammatory only without antibiotics' }, score: 20 }
                ],
                followUpQuiz: {
                    id: 'Apa monitoring jangka panjang yang perlu Anda lakukan?',
                    en: 'What long-term monitoring do you need?'
                },
                followUpOptions: [
                    { text: { id: 'Produksi susu, kultur susu ulang, kesehatan ambing secara berkala', en: 'Milk production, repeat milk culture, periodic udder health assessment' }, score: 100 },
                    { text: { id: 'Hanya lihat produksi susu', en: 'Only monitor milk production' }, score: 40 },
                    { text: { id: 'Tidak perlu follow-up jika demam turun', en: 'No follow-up needed if fever subsides' }, score: 10 },
                    { text: { id: 'Pengobatan hanya sampai demam hilang', en: 'Treatment only until fever resolves' }, score: 25 }
                ],
                keyLearning: {
                    id: 'Mastitis akut adalah emergensi produksi dan kesejahteraan hewan. Diagnosis cepat dengan kultur, terapi empiris diikuti targeted therapy, dan monitoring produksi susu untuk kesuksesan jangka panjang.',
                    en: 'Acute mastitis is a production and animal welfare emergency. Rapid diagnosis with culture, empiric therapy followed by targeted therapy, and monitoring milk production for long-term success.'
                }
            },
            {
                id: 2,
                title: {
                    id: 'Anjing dengan Parvovirus',
                    en: 'Canine Parvovirus Infection'
                },
                species: 'Dog',
                age: '8 weeks',
                weight: '3 kg',
                description: {
                    id: 'Anak anjing Golden Retriever diantar oleh pemilik dengan keluhan muntah berulang dan diare berdarah yang dimulai 3 hari setelah adoption. Anjing letargis, tidak mau makan, dan dehidrasi.',
                    en: 'An 8-week-old Golden Retriever puppy presented with repeated vomiting and bloody diarrhea starting 3 days after adoption. The puppy is lethargic, anorexic, and dehydrated.'
                },
                symptoms: [
                    { id: 'Muntah persisten', en: 'Persistent vomiting' },
                    { id: 'Diare berdarah (hemorrhagic)', en: 'Hemorrhagic diarrhea' },
                    { id: 'Dehidrasi berat', en: 'Severe dehydration' },
                    { id: 'Letargi total', en: 'Complete lethargy' }
                ],
                diagnosticQuiz: {
                    id: 'Pemeriksaan laboratorium apa yang paling membantu untuk diagnosis?',
                    en: 'What laboratory test is most helpful for diagnosis?'
                },
                diagnosticOptions: [
                    { text: { id: 'Tes antigen parvovirus fecal (ELISA)', en: 'Fecal parvovirus antigen test (ELISA)' }, score: 100 },
                    { text: { id: 'Kultur bakteri tinja', en: 'Fecal bacterial culture' }, score: 30 },
                    { text: { id: 'Hitung darah lengkap saja', en: 'Complete blood count only' }, score: 40 },
                    { text: { id: 'Rontgen perut', en: 'Abdominal radiograph' }, score: 35 }
                ],
                treatmentQuiz: {
                    id: 'Prioritas utama pengobatan adalah?',
                    en: 'The primary treatment priority is?'
                },
                treatmentOptions: [
                    { text: { id: 'Terapi cairan IV agresif + antibiotik spektrum luas + antiemetik + nutrisi suportif', en: 'Aggressive IV fluid therapy + broad-spectrum antibiotics + antiemetics + supportive nutrition' }, score: 100 },
                    { text: { id: 'Langsung pemberian obat antiviral saja', en: 'Direct antiviral therapy only' }, score: 20 },
                    { text: { id: 'Makanan soft diet jika mau makan', en: 'Soft diet if willing to eat' }, score: 10 },
                    { text: { id: 'Observasi tanpa intervensi', en: 'Observation without intervention' }, score: 0 }
                ],
                followUpQuiz: {
                    id: 'Vaksinasi berikutnya untuk pencegahan adalah?',
                    en: 'What vaccination schedule for prevention?'
                },
                followUpOptions: [
                    { text: { id: 'Seri vaksin lengkap sesuai protokol setelah pemulihan (usia 16 minggu+)', en: 'Complete vaccine series per protocol after recovery (age 16+ weeks)' }, score: 100 },
                    { text: { id: 'Vaksin segera sekarang meski masih sakit', en: 'Vaccinate immediately even while ill' }, score: 0 },
                    { text: { id: 'Tidak perlu vaksin karena sudah dari penyakit alami', en: 'No vaccine needed due to natural infection' }, score: 20 },
                    { text: { id: 'Vaksin hanya umum yang standar saja', en: 'Only standard vaccines' }, score: 40 }
                ],
                keyLearning: {
                    id: 'Parvovirus adalah virus menular yang menginfeksi epitel GI dengan letal rate tinggi jika tidak diobati. Diagnosis cepat dan terapi suportif intensif sangat penting. Pencegahan melalui vaksinasi dan biosecurity.',
                    en: 'Parvovirus is a contagious virus causing GI epithelial infection with high lethality if untreated. Rapid diagnosis and intensive supportive therapy are crucial. Prevention through vaccination and biosecurity.'
                }
            },
            {
                id: 3,
                title: {
                    id: 'Kuda dengan Kolik Akut',
                    en: 'Acute Colic in Horse'
                },
                species: 'Horse',
                age: '6 years',
                weight: '500 kg',
                description: {
                    id: 'Kuda Quarter Horse datang dengan ketidaknyamanan perut akut, berkeringat, mengguling-guling, dan tersengal-sengal. Pemilik melaporkan makan sambil tergesa-gesa dari pakan baru kemarin.',
                    en: 'A 6-year-old Quarter Horse presents with acute abdominal pain, sweating, rolling, and heavy breathing. Owner reports rapid eating when introduced to new feed yesterday.'
                },
                symptoms: [
                    { id: 'Nyeri perut berat', en: 'Severe abdominal pain' },
                    { id: 'Berkeringat profus', en: 'Profuse sweating' },
                    { id: 'Mengguling-guling di tanah', en: 'Rolling on ground' },
                    { id: 'Denyut jantung cepat (60 bpm)', en: 'Elevated heart rate (60 bpm)' }
                ],
                diagnosticQuiz: {
                    id: 'Pemeriksaan diagnostik prioritas untuk kolik adalah?',
                    en: 'What diagnostic takes priority for colic assessment?'
                },
                diagnosticOptions: [
                    { text: { id: 'Pemeriksaan klinis menyeluruh termasuk rektal dan nasogastrik', en: 'Thorough clinical exam including rectal and nasogastric evaluation' }, score: 100 },
                    { text: { id: 'Langsung USG abdomen', en: 'Immediate abdominal ultrasound' }, score: 70 },
                    { text: { id: 'Rontgen saja', en: 'Radiographs only' }, score: 50 },
                    { text: { id: 'Endoskopi GI', en: 'GI endoscopy' }, score: 30 }
                ],
                treatmentQuiz: {
                    id: 'Penatalaksanaan medis awal adalah?',
                    en: 'Initial medical management is?'
                },
                treatmentOptions: [
                    { text: { id: 'Analgesik IV + fluida + prokinetik + monitoring berkelanjutan', en: 'IV analgesia + fluids + prokinetics + continuous monitoring' }, score: 100 },
                    { text: { id: 'Minum fluida oral saja', en: 'Oral fluids only' }, score: 10 },
                    { text: { id: 'Lakukan operasi GI langsung', en: 'Immediate GI surgery' }, score: 20 },
                    { text: { id: 'Istirahat dan monitor saja tanpa pengobatan', en: 'Rest and observation only' }, score: 0 }
                ],
                followUpQuiz: {
                    id: 'Kapan operasi/kolotomi dipertimbangkan?',
                    en: 'When is surgery/enterotomy considered?'
                },
                followUpOptions: [
                    { text: { id: 'Jika tidak ada respons medis dalam 1-2 jam, tanda-tanda peritonitis, atau shock', en: 'If no response to medical therapy within 1-2 hours, peritonitis signs, or shock' }, score: 100 },
                    { text: { id: 'Segera pada kunjungan pertama', en: 'Immediately on first visit' }, score: 10 },
                    { text: { id: 'Tidak pernah diperlukan', en: 'Never needed' }, score: 0 },
                    { text: { id: 'Hanya setelah gejala klinik hilang', en: 'Only after clinical signs resolve' }, score: 15 }
                ],
                keyLearning: {
                    id: 'Kolik kuda adalah emergency yang memerlukan assessment cepat dan management agresif. Diagnosis diferensial penting. Terapi medis intensif diberikan terlebih dulu, operasi jika tidak responsif. Prognosis tergantung tipe dan durasi kolik.',
                    en: 'Equine colic is an emergency requiring rapid assessment and aggressive management. Differential diagnosis is important. Medical therapy attempted first, surgery if no response. Prognosis depends on colic type and duration.'
                }
            },
            {
                id: 4,
                title: {
                    id: 'Kucing dengan Urinary Obstruction',
                    en: 'Feline Urinary Obstruction'
                },
                species: 'Cat',
                age: '4 years',
                weight: '4.5 kg',
                description: {
                    id: 'Kucing domestic shorthair jantan dengan nictating membrane menonjol, mata cemas, dan pemilik melaporkan tidak bisa buang kecil selama 24 jam. Perut tampak sangat tegang. Kucing sangat kesakitan.',
                    en: 'A 4-year-old male domestic shorthair with prominent nictating membranes, anxious eyes, and owner reports inability to urinate for 24 hours. Abdomen is very tense. Cat is in severe pain.'
                },
                symptoms: [
                    { id: 'Tidak buang kecil 24 jam', en: '24-hour anuria' },
                    { id: 'Restenosis perut', en: 'Abdominal tension' },
                    { id: 'Kegelisahan ekstrim', en: 'Extreme restlessness' },
                    { id: 'Kemungkinan uremia (muntah, letargi)', en: 'Possible uremia (vomiting, lethargy)' }
                ],
                diagnosticQuiz: {
                    id: 'Diagnosis cepat untuk potensi obstraksi adalah?',
                    en: 'Rapid diagnosis for possible obstruction?'
                },
                diagnosticOptions: [
                    { text: { id: 'Palpasi kandung kemih + USG + urinalisis', en: 'Bladder palpation + ultrasound + urinalysis' }, score: 100 },
                    { text: { id: 'Tunggu dan lihat apakah kencing sendiri', en: 'Wait and see if urinates spontaneously' }, score: 5 },
                    { text: { id: 'Hanya rontgen perut', en: 'Abdominal radiograph only' }, score: 50 },
                    { text: { id: 'Tes darah saja', en: 'Blood test only' }, score: 30 }
                ],
                treatmentQuiz: {
                    id: 'Tindakan darurat pertama adalah?',
                    en: 'First emergency action is?'
                },
                treatmentOptions: [
                    { text: { id: 'Kateterisasi uretral dengan anestesi + terapi agresif IV', en: 'Urethral catheterization under anesthesia + aggressive IV therapy' }, score: 100 },
                    { text: { id: 'Antibiotik peroral', en: 'Oral antibiotics' }, score: 20 },
                    { text: { id: 'Pijat perut', en: 'Abdominal massage' }, score: 10 },
                    { text: { id: 'Diuretik untuk memaksakan keluarnya urin', en: 'Diuretics to force urination' }, score: 0 }
                ],
                followUpQuiz: {
                    id: 'Pencegahan kambuh termasuk?',
                    en: 'Recurrence prevention includes?'
                },
                followUpOptions: [
                    { text: { id: 'Diet terapeutik khusus + hidrasi cukup + monitoring urin periodik', en: 'Therapeutic diet + adequate hydration + periodic urine monitoring' }, score: 100 },
                    { text: { id: 'Kastras/spay segera', en: 'Immediate spay/neuter' }, score: 40 },
                    { text: { id: 'Tidak ada pencegahan efektif', en: 'No effective prevention' }, score: 0 },
                    { text: { id: 'Hanya antibiotik jangka panjang', en: 'Long-term antibiotics only' }, score: 25 }
                ],
                keyLearning: {
                    id: 'Urinary obstruction kucing adalah emergency medis karena risiko ruptur kandung kemih dan uremia fatal. Kateterisasi cepat dan terapi cairan intensif sangat vital. Diet urologis penting untuk pencegahan jangka panjang.',
                    en: 'Feline urinary obstruction is medical emergency due to risk of bladder rupture and fatal uremia. Rapid catheterization and intensive fluid therapy are vital. Urologic diet is important for long-term prevention.'
                }
            },
            {
                id: 5,
                title: {
                    id: 'Ayam dengan Newcastle Disease',
                    en: 'Newcastle Disease in Chicken'
                },
                species: 'Chicken',
                age: '12 weeks',
                weight: '1.2 kg',
                description: {
                    id: 'Sekelompok ayam broiler di kandang menunjukkan gejala neurologi (tortikollis, ataksia), produksi telur turun drastis pada betina, dan angka kematian 30% dalam 5 hari. Pemilik melaporkan status vaksinasi tidak lengkap.',
                    en: 'A group of broiler chickens show neurological signs (torticollis, ataxia), dramatic drop in egg production in hens, and 30% mortality within 5 days. Owner reports incomplete vaccination status.'
                },
                symptoms: [
                    { id: 'Tanda neurologi (kepala terputar, ataksia)', en: 'Neurological signs (head twist, ataxia)' },
                    { id: 'Penurunan produksi telur mendadak', en: 'Sudden drop in egg production' },
                    { id: 'Kematian cepat', en: 'Rapid mortality' },
                    { id: 'Rales pernapasan pada beberapa burung', en: 'Respiratory rales in some birds' }
                ],
                diagnosticQuiz: {
                    id: 'Konfirmasi diagnosis Newcastle Disease memerlukan?',
                    en: 'Confirming Newcastle Disease requires?'
                },
                diagnosticOptions: [
                    { text: { id: 'Isolasi virus dari kloa swab + serology atau RT-PCR', en: 'Viral isolation from cloacal swab + serology or RT-PCR' }, score: 100 },
                    { text: { id: 'Hanya gejala klinis', en: 'Clinical signs only' }, score: 20 },
                    { text: { id: 'Rontgen dada', en: 'Chest radiograph' }, score: 30 },
                    { text: { id: 'USG abdomen', en: 'Abdominal ultrasound' }, score: 25 }
                ],
                treatmentQuiz: {
                    id: 'Tatalaksana outbreak Newcastle adalah?',
                    en: 'Management of Newcastle outbreak is?'
                },
                treatmentOptions: [
                    { text: { id: 'Biosecurity ketat, vaksinasi sisa populasi, kuarantin, pertimbangan stamp-out jika perlu', en: 'Strict biosecurity, vaccinate remaining population, quarantine, consider culling if necessary' }, score: 100 },
                    { text: { id: 'Antibiotik untuk semua ayam', en: 'Antibiotics for all birds' }, score: 30 },
                    { text: { id: 'Tidak ada yang efektif, tunggu saja', en: 'Nothing effective, just wait' }, score: 5 },
                    { text: { id: 'Imunostimulan saja', en: 'Immunostimulants only' }, score: 40 }
                ],
                followUpQuiz: {
                    id: 'Pencegahan outbreak Newcastle berikutnya adalah?',
                    en: 'Prevention of future Newcastle outbreaks is?'
                },
                followUpOptions: [
                    { text: { id: 'Program vaksinasi lengkap mengikuti protokol, biosecurity, monitoring kesehatan rutin', en: 'Complete vaccination protocol, biosecurity measures, routine health monitoring' }, score: 100 },
                    { text: { id: 'Tidak ada vaksin Newcastle', en: 'No Newcastle vaccine available' }, score: 0 },
                    { text: { id: 'Vaksin hanya untuk burgung impor', en: 'Vaccine only for imported birds' }, score: 15 },
                    { text: { id: 'Vaksin newcastle tidak perlu karena penyakit jarang', en: 'Newcastle not serious so vaccine not needed' }, score: 5 }
                ],
                keyLearning: {
                    id: 'Newcastle Disease adalah penyakit viral ganas pada unggas dengan mortalitas tinggi. Diagnosis lab penting. Tidak ada pengobatan specific, fokus pada managemen outbreak dan vaksinasi preventif yang komprehensif sangat penting.',
                    en: 'Newcastle Disease is a severe viral disease in poultry with high mortality. Lab diagnosis is important. No specific treatment; focus on outbreak management and comprehensive preventive vaccination are crucial.'
                }
            },
            {
                id: 6,
                title: {
                    id: 'Ikan Lele dengan Hemorrhagic Septicemia',
                    en: 'Catfish with Hemorrhagic Septicemia'
                },
                species: 'Catfish',
                age: '6 months',
                weight: '100-150 g',
                description: {
                    id: 'Kolam budidaya lele mengalami kematian massal, 40% populasi mati dalam 3 hari. Tanda klinis: perut merah membengkak, mata menonjol, sirip merah, dan letargi. Pemilik melaporkan air kolam keruh dan suhu naik menjadi 32°C.',
                    en: 'A catfish pond experiences mass mortality, 40% population dies within 3 days. Clinical signs: red swollen abdomen, protruding eyes, red fins, and lethargy. Owner reports turbid water and temperature rose to 32°C.'
                },
                symptoms: [
                    { id: 'Kematian massal', en: 'Mass mortality' },
                    { id: 'Abdomen merah (hemorrhagic)', en: 'Red abdomen (hemorrhagic)' },
                    { id: 'Mata menonjol (exophthalmia)', en: 'Protruding eyes (exophthalmia)' },
                    { id: 'Letargi dan hilang nafsu makan', en: 'Lethargy and anorexia' }
                ],
                diagnosticQuiz: {
                    id: 'Diagnosis untuk penyakit ini adalah?',
                    en: 'Diagnosis for this disease is?'
                },
                diagnosticOptions: [
                    { text: { id: 'Kultur bakteri dari darah/organ + tes sensitivitas antibiotik', en: 'Bacterial culture from blood/organs + antibiotic sensitivity' }, score: 100 },
                    { text: { id: 'Hanya lihat gejala klinis', en: 'Clinical signs only' }, score: 20 },
                    { text: { id: 'Tes air kolam kimia', en: 'Water chemistry test' }, score: 40 },
                    { text: { id: 'Pemeriksaan parasit saja', en: 'Parasite examination only' }, score: 25 }
                ],
                treatmentQuiz: {
                    id: 'Penanganan outbreak Hemorrhagic Septicemia adalah?',
                    en: 'Management of Hemorrhagic Septicemia outbreak is?'
                },
                treatmentOptions: [
                    { text: { id: 'Ganti air kolam 50-70%, kapur/klorin, antibiotik broad-spectrum via pakan, perbaikan kondisi air', en: 'Partial water change (50-70%), lime/chlorine treatment, broad-spectrum antibiotics via feed, improve water quality' }, score: 100 },
                    { text: { id: 'Injeksi antibiotik langsung ke setiap ikan (tidak praktis)', en: 'Direct antibiotic injection to each fish (impractical)' }, score: 30 },
                    { text: { id: 'Ganti air total dan tunggu pemulihan alami', en: 'Complete water change and wait for natural recovery' }, score: 40 },
                    { text: { id: 'Tidak ada yang bisa dilakukan', en: 'Nothing can be done' }, score: 0 }
                ],
                followUpQuiz: {
                    id: 'Pencegahan kambuhnya penyakit termasuk?',
                    en: 'Disease recurrence prevention includes?'
                },
                followUpOptions: [
                    { text: { id: 'Manajemen kualitas air (O2, pH, ammonia), padat tebar tepat, vaksin (jika tersedia), manajemen pakan', en: 'Water quality management (O2, pH, ammonia), proper stocking density, vaccination (if available), feed management' }, score: 100 },
                    { text: { id: 'Antibiotik preventif rutin setiap minggu', en: 'Routine weekly preventive antibiotics' }, score: 15 },
                    { text: { id: 'Tidak perlu tindakan pencegahan khusus', en: 'No special prevention measures needed' }, score: 0 },
                    { text: { id: 'Quarantine semua ikan (tidak praktis)', en: 'Quarantine all fish (impractical)' }, score: 20 }
                ],
                keyLearning: {
                    id: 'Hemorrhagic Septicemia pada ikan adalah penyakit bakteri akut dengan mortalitas tinggi, sering dipicu stress dan kualitas air jelek. Diagnosis lab penting, respons cepat kritis. Pencegahan melalui manajemen lingkungan optimal dan vaksin.',
                    en: 'Hemorrhagic septicemia in fish is acute bacterial disease with high mortality, often triggered by stress and poor water quality. Rapid diagnostic response critical. Prevention through optimal environmental management and vaccination.'
                }
            }
        ];
    }

    /**
     * Get case by ID
     */
    getCase(id) {
        return this.cases.find(c => c.id === id);
    }

    /**
     * Get all cases
     */
    getAllCases() {
        return this.cases;
    }

    /**
     * Get random case
     */
    getRandomCase() {
        return this.cases[Math.floor(Math.random() * this.cases.length)];
    }

    /**
     * Get cases by species
     */
    getCasesBySpecies(species) {
        return this.cases.filter(c => c.species === species);
    }

    /**
     * Calculate case score based on decision Quality
     */
    calculateCaseScore(caseId, answers) {
        const caseData = this.getCase(caseId);
        if (!caseData) return 0;

        let score = 0;
        const totalQuestions = 3; // diagnostic, treatment, follow-up

        // Calculate average score from all decision points
        if (answers.diagnostic) {
            const diagOption = caseData.diagnosticOptions[answers.diagnostic];
            score += diagOption.score || 0;
        }
        if (answers.treatment) {
            const treatOption = caseData.treatmentOptions[answers.treatment];
            score += treatOption.score || 0;
        }
        if (answers.followUp) {
            const followOption = caseData.followUpOptions[answers.followUp];
            score += followOption.score || 0;
        }

        return Math.round(score / totalQuestions);
    }
}

// Initialize case module
const caseModule = new CaseModule();
