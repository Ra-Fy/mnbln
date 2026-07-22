/**
 * Animal Module
 * Comprehensive veterinary animals database with bilingual content
 * BULAN Study Support System v2.0
 */

class AnimalModule {
    constructor() {
        this.animals = this.initializeAnimals();
    }

    /**
     * Initialize 20+ veterinary animals with detailed information
     */
    initializeAnimals() {
        return [
            {
                id: 1,
                idName: 'Sapi',
                enName: 'Cattle',
                scientificName: 'Bos taurus',
                category: 'Ruminant',
                anatomy: {
                    id: 'Sapi memiliki empat bilik lambung (rumen, retikulum, omasum, abomasum). Sistem pencernaan dirancang untuk mencerna rumput dan hijauan.',
                    en: 'Cattle have four stomach compartments (rumen, reticulum, omasum, abomasum). Their digestive system is designed to digest grass and forage.'
                },
                commonDiseases: {
                    id: 'Mastitis, Ketosis, Foot and mouth disease, Tuberculosis',
                    en: 'Mastitis, Ketosis, Foot and mouth disease, Tuberculosis'
                },
                funFact: {
                    id: 'Sapi dapat mengeluarkan hingga 120 kg pupuk per hari',
                    en: 'Cattle can produce up to 120 kg of manure per day'
                }
            },
            {
                id: 2,
                idName: 'Kambing',
                enName: 'Goat',
                scientificName: 'Capra aegagrus hircus',
                category: 'Ruminant',
                anatomy: {
                    id: 'Kambing memiliki mata dengan pupil melebar secara horizontal untuk penglihatan panoramik. Mereka adalah pemanjat yang gesit dengan telapak kaki khusus.',
                    en: 'Goats have horizontally dilated pupils for panoramic vision. They are agile climbers with specialized hooves.'
                },
                commonDiseases: {
                    id: 'Pneumonia, Penyakit kaki dan mulut, Scabies, Coccidiosis',
                    en: 'Pneumonia, Foot and mouth disease, Scabies, Coccidiosis'
                },
                funFact: {
                    id: 'Kambing memiliki pendengaran yang luar biasa, dapat mendengar frekuensi hingga 27 kHz',
                    en: 'Goats have extraordinary hearing, able to hear frequencies up to 27 kHz'
                }
            },
            {
                id: 3,
                idName: 'Domba',
                enName: 'Sheep',
                scientificName: 'Ovis aries',
                category: 'Ruminant',
                anatomy: {
                    id: 'Domba memiliki bulu wol yang tebal sebagai isolator termal. Ekor mereka dapat bervariasi dalam bentuk dan ukuran tergantung breed.',
                    en: 'Sheep have thick wool fleece as thermal insulation. Their tails can vary in shape and size depending on breed.'
                },
                commonDiseases: {
                    id: 'Mastitis, Parasitisme internal, Foot rot, Ketonemia',
                    en: 'Mastitis, Internal parasitism, Foot rot, Ketonemia'
                },
                funFact: {
                    id: 'Domba memiliki memori yang sangat baik dan dapat mengingat wajah lebih dari 50 individu',
                    en: 'Sheep have excellent memory and can remember more than 50 individual faces'
                }
            },
            {
                id: 4,
                idName: 'Kuda',
                enName: 'Horse',
                scientificName: 'Equus ferus caballus',
                category: 'Equidae',
                anatomy: {
                    id: 'Kuda memiliki satu bilik lambung (monogastrik). Mereka memiliki penglihatan 350 derajat dan mata yang besar untuk deteksi predator.',
                    en: 'Horses have a single stomach chamber (monogastric). They have 350-degree vision and large eyes for predator detection.'
                },
                commonDiseases: {
                    id: 'Kolik, Laminitis, Arthritis, Influenza equine',
                    en: 'Colic, Laminitis, Arthritis, Equine influenza'
                },
                funFact: {
                    id: 'Kuda tidak bisa bernapas melalui mulut mereka, hanya melalui hidung',
                    en: 'Horses cannot breathe through their mouths, only through their noses'
                }
            },
            {
                id: 5,
                idName: 'Anjing',
                enName: 'Dog',
                scientificName: 'Canis familiaris',
                category: 'Carnivore',
                anatomy: {
                    id: 'Anjing memiliki sistem penciuman yang sangat berkembang dengan 300 juta reseptor penciuman. Gigi mereka dirancang untuk menggigit dan mencohok.',
                    en: 'Dogs have highly developed sense of smell with 300 million olfactory receptors. Their teeth are designed for biting and tearing.'
                },
                commonDiseases: {
                    id: 'Parvovirus, Distemper, Rabies, Hip dysplasia',
                    en: 'Parvovirus, Distemper, Rabies, Hip dysplasia'
                },
                funFact: {
                    id: 'Anjing memiliki rata-rata 16 otot untuk menggerakkan telinga mereka',
                    en: 'Dogs have an average of 16 muscles to move their ears'
                }
            },
            {
                id: 6,
                idName: 'Kucing',
                enName: 'Cat',
                scientificName: 'Felis catus',
                category: 'Carnivore',
                anatomy: {
                    id: 'Kucing adalah karnivora obligat dengan gigi predator yang tajam. Mereka memiliki refleks yang cepat dan keseimbangan yang sempurna.',
                    en: 'Cats are obligate carnivores with sharp predatory teeth. They have quick reflexes and perfect balance.'
                },
                commonDiseases: {
                    id: 'Feline panleukopenia, Feline leukemia, Urolithiasis, Gingivitis',
                    en: 'Feline panleukopenia, Feline leukemia, Urolithiasis, Gingivitis'
                },
                funFact: {
                    id: 'Kucing memiliki 32 otot di setiap telinga untuk kontrol yang presisi',
                    en: 'Cats have 32 muscles in each ear for precise control'
                }
            },
            {
                id: 7,
                idName: 'Kelinci',
                enName: 'Rabbit',
                scientificName: 'Oryctolagus cuniculus',
                category: 'Rodent',
                anatomy: {
                    id: 'Kelinci memiliki gigi yang terus tumbuh sepanjang hidup. Mereka memiliki mata besar dengan penglihatan 360 derajat hampir sempurna.',
                    en: 'Rabbits have continuously growing teeth throughout their life. They have large eyes with near-perfect 360-degree vision.'
                },
                commonDiseases: {
                    id: 'Stasis gastrointestinal, Myxomatosis, Penyakit saluran pernapasan, Abses',
                    en: 'Gastrointestinal stasis, Myxomatosis, Respiratory diseases, Abscesses'
                },
                funFact: {
                    id: 'Kelinci dapat melihat di belakang mereka tanpa menoleh kepala mereka',
                    en: 'Rabbits can see behind them without turning their heads'
                }
            },
            {
                id: 8,
                idName: 'Ayam',
                enName: 'Chicken',
                scientificName: 'Gallus gallus domesticus',
                category: 'Avian',
                anatomy: {
                    id: 'Ayam memiliki tulang yang berongga untuk mengurangi berat badan. Sistem pencernaan mereka dioptimalkan untuk benih dan biji-bijian.',
                    en: 'Chickens have hollow bones to reduce weight. Their digestive system is optimized for seeds and grains.'
                },
                commonDiseases: {
                    id: 'Newcastle disease, Avian influenza, Coccidiosis, Marek disease',
                    en: 'Newcastle disease, Avian influenza, Coccidiosis, Marek disease'
                },
                funFact: {
                    id: 'Ayam dapat mengingat dan membedakan lebih dari 100 wajah yang berbeda',
                    en: 'Chickens can remember and distinguish more than 100 different faces'
                }
            },
            {
                id: 9,
                idName: 'Bebek',
                enName: 'Duck',
                scientificName: 'Anas platyrhynchos domesticus',
                category: 'Avian',
                anatomy: {
                    id: 'Bebek memiliki kaki berselaput untuk berenang. Bulu mereka tahan air berkat lapisan minyak dari kelenjar preen mereka.',
                    en: 'Ducks have webbed feet for swimming. Their feathers are water-resistant thanks to oil from their preen gland.'
                },
                commonDiseases: {
                    id: 'Avian botulism, Duck virus hepatitis, Aspergillosis, Parasitisme eksternal',
                    en: 'Avian botulism, Duck virus hepatitis, Aspergillosis, External parasitism'
                },
                funFact: {
                    id: 'Bebek memiliki tiga kelopak mata, termasuk satu yang transparan untuk penglihatan bawah air',
                    en: 'Ducks have three eyelids, including one that is transparent for underwater vision'
                }
            },
            {
                id: 10,
                idName: 'Babi',
                enName: 'Pig',
                scientificName: 'Sus scrofa domesticus',
                category: 'Artiodactyl',
                anatomy: {
                    id: 'Babi memiliki hidung yang kuat dengan tulang rawan fleksibel untuk menggali. Mereka memiliki sistem penciuman yang sangat baik.',
                    en: 'Pigs have strong snouts with flexible cartilage for rooting. They have an excellent sense of smell.'
                },
                commonDiseases: {
                    id: 'African swine fever, Swine influenza, Erysipelas, Rhinitis atrophic',
                    en: 'African swine fever, Swine influenza, Erysipelas, Atrophic rhinitis'
                },
                funFact: {
                    id: 'Babi adalah hewan yang sangat cerdas dan dapat belajar nama mereka sendiri',
                    en: 'Pigs are very intelligent animals and can learn their own names'
                }
            },
            {
                id: 11,
                idName: 'Ikan',
                enName: 'Fish',
                scientificName: 'Various (Pisces)',
                category: 'Aquatic',
                anatomy: {
                    id: 'Ikan bernapas melalui insang yang mengekstrak oksigen dari air. Kandung kemih renang mereka mengatur buoyancy.',
                    en: 'Fish breathe through gills that extract oxygen from water. Their swim bladder regulates buoyancy.'
                },
                commonDiseases: {
                    id: 'Ich (Ichthyophthirius), Fin rot, Septicemia, Parasitisme',
                    en: 'Ich (Ichthyophthirius), Fin rot, Septicemia, Parasitism'
                },
                funFact: {
                    id: 'Beberapa ikan dapat menghasilkan listrik untuk navigasi dan komunikasi',
                    en: 'Some fish can generate electricity for navigation and communication'
                }
            },
            {
                id: 12,
                idName: 'Ikan Koi',
                enName: 'Koi',
                scientificName: 'Cyprinus carpio koi',
                category: 'Aquatic',
                anatomy: {
                    id: 'Koi adalah varian dekoratif ikan mas dengan sistem lateral line yang sensitif untuk mendeteksi getaran. Mereka memiliki kemampuan adaptasi osmotik yang baik.',
                    en: 'Koi are decorative variants of common carp with a sensitive lateral line system to detect vibrations. They have good osmoregulatory ability.'
                },
                commonDiseases: {
                    id: 'Koi herpes virus, Spring viremia, Parasitisme eksternal, Bakteri busuk sirip',
                    en: 'Koi herpes virus, Spring viremia, External parasitism, Bacterial fin rot'
                },
                funFact: {
                    id: 'Koi dapat hidup lebih dari 25-35 tahun dan mencapai ukuran hingga 90 cm',
                    en: 'Koi can live more than 25-35 years and reach sizes up to 90 cm'
                }
            },
            {
                id: 13,
                idName: 'Ikan Lele',
                enName: 'Catfish',
                scientificName: 'Clarias batrachus',
                category: 'Aquatic',
                anatomy: {
                    id: 'Lele memiliki organ labyrinth tambahan yang memungkinkan mereka bernapas di udara. Mereka memiliki barbel sensorik di sekitar mulut.',
                    en: 'Catfish have an additional labyrinth organ that allows them to breathe in air. They have sensory barbels around their mouth.'
                },
                commonDiseases: {
                    id: 'Bacterial hemorrhagic septicemia, Parasitisme, Infeksi jamur, Cacar lele',
                    en: 'Bacterial hemorrhagic septicemia, Parasitism, Fungal infections, Catfish pox'
                },
                funFact: {
                    id: 'Lele dapat hidup di habitat yang sangat rendah oksigen berkat organ labirint mereka',
                    en: 'Catfish can survive in very low oxygen habitats thanks to their labyrinth organ'
                }
            },
            {
                id: 14,
                idName: 'Hamster',
                enName: 'Hamster',
                scientificName: 'Phodopus/Mesocricetus',
                category: 'Rodent',
                anatomy: {
                    id: 'Hamster memiliki kantong pipi khusus untuk menyimpan makanan. Mereka memiliki mata yang besar relatif terhadap ukuran kepala.',
                    en: 'Hamsters have special cheek pouches for storing food. They have large eyes relative to head size.'
                },
                commonDiseases: {
                    id: 'Lumpy skin disease, Stasis gastrointestinal, Tumorigenesis, Parasitisme eksternal',
                    en: 'Lumpy skin disease, Gastrointestinal stasis, Tumorigenesis, External parasitism'
                },
                funFact: {
                    id: 'Hamster dapat bernyanyi dengan frekuensi ultrasonik yang tidak dapat didengar manusia',
                    en: 'Hamsters can sing at ultrasonic frequencies that humans cannot hear'
                }
            },
            {
                id: 15,
                idName: 'Burung',
                enName: 'Bird',
                scientificName: 'Various (Aves)',
                category: 'Avian',
                anatomy: {
                    id: 'Burung memiliki tulang berongga, sistem peredaran darah yang efisien, dan otot dada yang kuat untuk terbang.',
                    en: 'Birds have hollow bones, an efficient circulatory system, and strong chest muscles for flight.'
                },
                commonDiseases: {
                    id: 'Ornithosis, Psittacosis, Aspergillosis, Poliomyelitis avian',
                    en: 'Ornithosis, Psittacosis, Aspergillosis, Avian poliomyelitis'
                },
                funFact: {
                    id: 'Beberapa burung dapat mengingat ribuan lagu yang berbeda',
                    en: 'Some birds can remember thousands of different songs'
                }
            },
            {
                id: 16,
                idName: 'Reptil',
                enName: 'Reptile',
                scientificName: 'Various (Reptilia)',
                category: 'Reptile',
                anatomy: {
                    id: 'Reptil adalah hewan berdarah dingin dengan kulit bersisik. Mereka memiliki metabolisme yang lambat dan sistem peredaran darah tiga ruang atau empat ruang.',
                    en: 'Reptiles are cold-blooded animals with scaly skin. They have slow metabolism and three or four-chambered circulatory systems.'
                },
                commonDiseases: {
                    id: 'Respiratory infections, Metabolic bone disease, Parasitisme, Stomatitis',
                    en: 'Respiratory infections, Metabolic bone disease, Parasitism, Stomatitis'
                },
                funFact: {
                    id: 'Beberapa reptil dapat mengganti ekor mereka jika putus (autotomi)',
                    en: 'Some reptiles can replace their tails if severed (autotomy)'
                }
            },
            {
                id: 17,
                idName: 'Iguana',
                enName: 'Iguana',
                scientificName: 'Iguana iguana',
                category: 'Reptile',
                anatomy: {
                    id: 'Iguana memiliki insang paru-paru sebagai bagian dari sistem pernapasan mereka. Mereka memiliki penglihatan yang sangat baik terutama untuk gerakan.',
                    en: 'Iguanas have lungs with a pleopneumatic system. They have excellent vision, especially for movement detection.'
                },
                commonDiseases: {
                    id: 'Metabolic bone disease, Respiratory infections, Parasitisme, Impaction',
                    en: 'Metabolic bone disease, Respiratory infections, Parasitism, Impaction'
                },
                funFact: {
                    id: 'Iguana memiliki gigi yang sangat tajam dan dapat tumbuh kembali sepanjang hidup mereka',
                    en: 'Iguanas have very sharp teeth and can regenerate them throughout their lives'
                }
            },
            {
                id: 18,
                idName: 'Kerbau',
                enName: 'Buffalo',
                scientificName: 'Bubalus bubalus',
                category: 'Ruminant',
                anatomy: {
                    id: 'Kerbau memiliki tanduk yang melengkung dan tubuh yang besar dan kuat. Mereka memiliki empat bilik lambung seperti sapi.',
                    en: 'Buffaloes have curved horns and large, powerful bodies. They have four stomach compartments like cattle.'
                },
                commonDiseases: {
                    id: 'Brucellosis, Tuberculosis, Anthrax, Foot and mouth disease',
                    en: 'Brucellosis, Tuberculosis, Anthrax, Foot and mouth disease'
                },
                funFact: {
                    id: 'Kerbau adalah perenang yang sangat mahir dan dapat menyelam hingga kedalaman 5 meter',
                    en: 'Buffaloes are excellent swimmers and can dive up to 5 meters deep'
                }
            },
            {
                id: 19,
                idName: 'Kalkun',
                enName: 'Turkey',
                scientificName: 'Meleagris gallopavo',
                category: 'Avian',
                anatomy: {
                    id: 'Kalkun memiliki kantong udara di leher mereka yang dapat membengkak. Mereka memiliki visi warna yang luar biasa baik.',
                    en: 'Turkeys have air sacs in their throat that can inflate. They have exceptionally good color vision.'
                },
                commonDiseases: {
                    id: 'Blackhead disease, Aspergillosis, Newcastle disease, Coccidiosis',
                    en: 'Blackhead disease, Aspergillosis, Newcastle disease, Coccidiosis'
                },
                funFact: {
                    id: 'Jambul kalkun berubah warna berdasarkan emosi mereka, dari merah menjadi biru',
                    en: 'Turkey wattles change color based on their emotions, from red to blue'
                }
            },
            {
                id: 20,
                idName: 'Merpati',
                enName: 'Pigeon',
                scientificName: 'Columba livia',
                category: 'Avian',
                anatomy: {
                    id: 'Merpati memiliki magnetoreceptor yang memungkinkan mereka merasakan medan magnet bumi. Mereka adalah penavigasi yang luar biasa.',
                    en: 'Pigeons have magnetoreceptors that allow them to sense Earth\'s magnetic field. They are extraordinary navigators.'
                },
                commonDiseases: {
                    id: 'Paratyphoid, Trichomoniasis, Paramyxovirus, Newcastle disease',
                    en: 'Paratyphoid, Trichomoniasis, Paramyxovirus, Newcastle disease'
                },
                funFact: {
                    id: 'Merpati dapat melihat cahaya ultraviolet dan memiliki memori visual yang sangat baik',
                    en: 'Pigeons can see ultraviolet light and have excellent visual memory'
                }
            }
        ];
    }

    /**
     * Get animal by name (case-insensitive)
     */
    getAnimal(name, lang = 'id') {
        const searchName = name.toLowerCase();
        return this.animals.find(animal => {
            return animal[lang === 'id' ? 'idName' : 'enName'].toLowerCase() === searchName ||
                   animal.scientificName.toLowerCase() === searchName;
        });
    }

    /**
     * Search animals by keyword
     */
    searchAnimals(keyword) {
        const search = keyword.toLowerCase();
        return this.animals.filter(animal => {
            return animal.idName.toLowerCase().includes(search) ||
                   animal.enName.toLowerCase().includes(search) ||
                   animal.scientificName.toLowerCase().includes(search) ||
                   animal.category.toLowerCase().includes(search);
        });
    }

    /**
     * Get all animals
     */
    getAllAnimals() {
        return this.animals;
    }

    /**
     * Get animals by category
     */
    getAnimalsByCategory(category) {
        return this.animals.filter(a => a.category === category);
    }

    /**
     * Get random animal
     */
    getRandomAnimal() {
        return this.animals[Math.floor(Math.random() * this.animals.length)];
    }

    /**
     * Get animal categories
     */
    getCategories() {
        return [...new Set(this.animals.map(a => a.category))];
    }
}

// Initialize global animal module
const animalModule = new AnimalModule();
