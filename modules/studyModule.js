/**
 * Study Module
 * Core study materials and learning content
 * BULAN Study Support System v2.0
 */

class StudyModule {
    constructor() {
        this.semesters = this.initializeSemesters();
    }

    /**
     * Initialize semester-based curriculum
     */
    initializeSemesters() {
        return {
            1: {
                name: {
                    id: 'Semester 1: Dasar Kedokteran Hewan',
                    en: 'Semester 1: Foundations of Veterinary Medicine'
                },
                topics: [
                    { id: 'Anatomi Umum', en: 'General Anatomy' },
                    { id: 'Histologi', en: 'Histology' },
                    { id: 'Fisiologi Dasar', en: 'Basic Physiology' },
                    { id: 'Biokimia Veteriner', en: 'Veterinary Biochemistry' }
                ]
            },
            2: {
                name: {
                    id: 'Semester 2: Sistem Tubuh',
                    en: 'Semester 2: Body Systems'
                },
                topics: [
                    { id: 'Sistem Kardiovascular', en: 'Cardiovascular System' },
                    { id: 'Sistem Respirasi', en: 'Respiratory System' },
                    { id: 'Sistem Digestif', en: 'Digestive System' },
                    { id: 'Sistem Saraf', en: 'Nervous System' }
                ]
            },
            3: {
                name: {
                    id: 'Semester 3: Patologi dan Mikrobiologi',
                    en: 'Semester 3: Pathology and Microbiology'
                },
                topics: [
                    { id: 'Patologi Umum', en: 'General Pathology' },
                    { id: 'Mikrobiologi Veteriner', en: 'Veterinary Microbiology' },
                    { id: 'Parasitologi', en: 'Parasitology' },
                    { id: 'Farmakologi', en: 'Pharmacology' }
                ]
            },
            4: {
                name: {
                    id: 'Semester 4: Klinis Dasar',
                    en: 'Semester 4: Basic Clinics'
                },
                topics: [
                    { id: 'Diagnosis Klinis', en: 'Clinical Diagnosis' },
                    { id: 'Radiologi', en: 'Radiology' },
                    { id: 'Laboratorium Klinis', en: 'Clinical Laboratory' },
                    { id: 'Terapi dan Diet', en: 'Therapy and Diet' }
                ]
            },
            5: {
                name: {
                    id: 'Semester 5: Bedah Dasar',
                    en: 'Semester 5: Basic Surgery'
                },
                topics: [
                    { id: 'Prinsip Bedah', en: 'Surgical Principles' },
                    { id: 'Anestesi', en: 'Anesthesia' },
                    { id: 'Operasi Dasar', en: 'Basic Operations' },
                    { id: 'Perawatan Perioperatif', en: 'Perioperative Care' }
                ]
            },
            6: {
                name: {
                    id: 'Semester 6: Klinis Spesialistik',
                    en: 'Semester 6: Clinical Specializations'
                },
                topics: [
                    { id: 'Kedokteran Hewan Kecil', en: 'Small Animal Medicine' },
                    { id: 'Kedokteran Hewan Besar', en: 'Large Animal Medicine' },
                    { id: 'Klinis Unggas', en: 'Poultry Clinics' },
                    { id: 'Klinis Akuatik', en: 'Aquatic Clinics' }
                ]
            },
            7: {
                name: {
                    id: 'Semester 7: Reproduksi dan Obstetri',
                    en: 'Semester 7: Reproduction and Obstetrics'
                },
                topics: [
                    { id: 'Fisiologi Reproduksi', en: 'Reproductive Physiology' },
                    { id: 'Patologi Reproduksi', en: 'Reproductive Pathology' },
                    { id: 'Obstetri', en: 'Obstetrics' },
                    { id: 'Neonatologi', en: 'Neonatology' }
                ]
            },
            8: {
                name: {
                    id: 'Semester 8: Topik Lanjut dan Praktik Klinis',
                    en: 'Semester 8: Advanced Topics and Clinical Practice'
                },
                topics: [
                    { id: 'Epidemiologi Penyakit', en: 'Disease Epidemiology' },
                    { id: 'Kesehatan Masyarakat Veteriner', en: 'Veterinary Public Health' },
                    { id: 'Manajemen Praktik Veteriner', en: 'Veterinary Practice Management' },
                    { id: 'Penelitian Klinis', en: 'Clinical Research' }
                ]
            }
        };
    }

    /**
     * Get semester content
     */
    getSemester(semesterNumber) {
        return this.semesters[semesterNumber] || null;
    }

    /**
     * Get topic details
     */
    getTopicDetails(semesterNumber, topicName) {
        const semester = this.getSemester(semesterNumber);
        if (!semester) return null;

        const topic = semester.topics.find(t =>
            t.id.toLowerCase() === topicName.toLowerCase() ||
            t.en.toLowerCase() === topicName.toLowerCase()
        );

        return topic;
    }

    /**
     * Get all semesters
     */
    getAllSemesters() {
        return this.semesters;
    }

    /**
     * Get recommended topics for semester
     */
    getRecommendedTopics(semesterNumber) {
        const semester = this.getSemester(semesterNumber);
        if (!semester) return [];

        return semester.topics;
    }

    /**
     * Get related animals for topic
     */
    getRelatedAnimals(topicName) {
        const allAnimals = animalModule.getAllAnimals();

        const topicKeywords = topicName.toLowerCase().split(' ');
        const relevantAnimals = allAnimals.filter(animal => {
            const text = `${animal.idName} ${animal.enName} ${animal.anatomy.id} ${animal.commonDiseases.id}`.toLowerCase();
            return topicKeywords.some(keyword => text.includes(keyword));
        });

        return relevantAnimals.length > 0 ? relevantAnimals : allAnimals.slice(0, 3);
    }
}

// Initialize study module
const studyModule = new StudyModule();
