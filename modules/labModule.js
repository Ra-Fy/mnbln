/**
 * Lab Simulation Module
 * Laboratory analysis simulations for hematology, parasitology, microbiology
 * BULAN Study Support System v2.0
 */

class LabModule {
    constructor() {
        this.labs = {
            hematology: this.getHematologyData(),
            parasitology: this.getParasitologyData(),
            microbiology: this.getMicrobiologyData()
        };
    }

    /**
     * Get hematology lab data
     */
    getHematologyData() {
        return {
            title: {
                id: 'Tes Hematologi Lengkap',
                en: 'Complete Blood Count (CBC)'
            },
            parameters: [
                {
                    name: 'RBC (Red Blood Cells)',
                    value: '5.2',
                    unit: 'million/μL',
                    normal: '5.0-8.0',
                    interpretation: {
                        id: 'Normal - Tidak ada anemia',
                        en: 'Normal - No anemia'
                    }
                },
                {
                    name: 'Hemoglobin (Hb)',
                    value: '10.5',
                    unit: 'g/dL',
                    normal: '10-15',
                    interpretation: {
                        id: 'Normal - Kapasitas oksigen adequate',
                        en: 'Normal - Adequate oxygen capacity'
                    }
                },
                {
                    name: 'WBC (White Blood Cells)',
                    value: '8500',
                    unit: '/μL',
                    normal: '5500-16500',
                    interpretation: {
                        id: 'Normal - Imunitas baik',
                        en: 'Normal - Good immunity'
                    }
                },
                {
                    name: 'Hematocrit (PCV)',
                    value: '32',
                    unit: '%',
                    normal: '30-40',
                    interpretation: {
                        id: 'Normal - Volume sel darah merah normal',
                        en: 'Normal - Red cell volume is normal'
                    }
                },
                {
                    name: 'Platelets',
                    value: '280000',
                    unit: '/μL',
                    normal: '150000-400000',
                    interpretation: {
                        id: 'Normal - Hemostasis adequat',
                        en: 'Normal - Adequate hemostasis'
                    }
                }
            ],
            questions: [
                {
                    id: 'Apa interpretasi hasil CBC ini?',
                    en: 'What is the interpretation of this CBC result?'
                },
                {
                    id: 'Apakah ada tanda anemia?',
                    en: 'Is there any sign of anemia?'
                }
            ]
        };
    }

    /**
     * Get parasitology lab data
     */
    getParasitologyData() {
        return {
            title: {
                id: 'Tes Parasitologi Fecal',
                en: 'Fecal Parasitology Test'
            },
            findings: [
                {
                    name: {
                        id: 'Telur Ascaris (cacing gelang)',
                        en: 'Ascaris eggs (roundworm)'
                    },
                    found: true,
                    count: '50 per gram',
                    significance: {
                        id: 'Moderate infection - Dapat menyebabkan malabsorpsi',
                        en: 'Moderate infection - Can cause malabsorption'
                    }
                },
                {
                    name: {
                        id: 'Oocyst Coccidi',
                        en: 'Coccidia oocysts'
                    },
                    found: false,
                    count: null,
                    significance: {
                        id: 'Tidak ditemukan - normal',
                        en: 'Not found - normal'
                    }
                },
                {
                    name: {
                        id: 'Telur Hookworm',
                        en: 'Hookworm eggs'
                    },
                    found: false,
                    count: null,
                    significance: {
                        id: 'Tidak ditemukan - normal',
                        en: 'Not found - normal'
                    }
                }
            ],
            questions: [
                {
                    id: 'Parasit apa yang ditemukan?',
                    en: 'What parasite was found?'
                },
                {
                    id: 'Apa pengobatan yang tepat?',
                    en: 'What is appropriate treatment?'
                }
            ]
        };
    }

    /**
     * Get microbiology lab data
     */
    getMicrobiologyData() {
        return {
            title: {
                id: 'Kultur Bakteri & Uji Sensitivitas',
                en: 'Bacterial Culture & Sensitivity Test'
            },
            specimen: {
                id: 'Sampel dari luka kulit terbuka',
                en: 'Sample from open skin wound'
            },
            isolate: {
                name: 'Staphylococcus aureus',
                characteristics: {
                    id: 'Gram-positif, katalase positif, koagulose positif',
                    en: 'Gram-positive, catalase positive, coagulase positive'
                }
            },
            sensitivity: [
                {
                    antibiotic: 'Penicillin',
                    result: 'Resistant',
                    zone: '0 mm'
                },
                {
                    antibiotic: 'Methicillin',
                    result: 'Resistant',
                    zone: '0 mm'
                },
                {
                    antibiotic: 'Cephalothin',
                    result: 'Sensitive',
                    zone: '28 mm'
                },
                {
                    antibiotic: 'Tetracycline',
                    result: 'Sensitive',
                    zone: '24 mm'
                },
                {
                    antibiotic: 'Vancomycin',
                    result: 'Sensitive',
                    zone: '32 mm'
                }
            ],
            interpretation: {
                id: 'MRSA terdeteksi - Pilih antibiotik berdasarkan sensitivitas (Cephalothin, Tetracycline, atau Vancomycin)',
                en: 'MRSA detected - Select antibiotics based on sensitivity (Cephalothin, Tetracycline, or Vancomycin)'
            },
            questions: [
                {
                    id: 'Apa organisme yang diisolasi?',
                    en: 'What organism was isolated?'
                },
                {
                    id: 'Antibiotik mana yang paling cocok?',
                    en: 'Which antibiotic is most suitable?'
                }
            ]
        };
    }

    /**
     * Get lab by type
     */
    getLab(type) {
        return this.labs[type] || null;
    }

    /**
     * Get all lab types
     */
    getLabTypes() {
        return Object.keys(this.labs);
    }

    /**
     * Answer lab question
     */
    answerLabQuestion(labType, questionIndex, answer) {
        const lab = this.getLab(labType);
        if (!lab || !lab.questions || !lab.questions[questionIndex]) return null;

        return {
            question: lab.questions[questionIndex],
            answer: answer,
            timestamp: new Date().toISOString()
        };
    }
}

// Initialize lab module
const labModule = new LabModule();
