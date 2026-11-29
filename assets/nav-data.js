/* ============================================================
   NAV-DATA.JS
   The one file you edit to add a course, a book, or a lesson.
   Restored from the original site content (macrons stripped to
   match house style), organized into Course -> Book -> Topic.
   Books without a written lesson yet still show their topic list
   with descriptions - the book page IS the "coming soon" page.
   ============================================================ */

var NAV = {

  siteTitle: "Liban's Online Notes",
  siteTagline: "Class notes, cheat sheets, and reviews for the Islamic sciences",

  courses: [
    {
      id: "nahw-sarf",
      title: "Arabic Syntax and Morphology",
      shortTitle: "Arabic Sciences",
      path: "/Classes/Nahw/Nahw.html",
      practiceProblems: "/Classes/Nahw/PracticeProblems.html",
      assignmentProblems: "/Classes/Nahw/AssignmentProblems.html",
      intro: "These texts are arranged in the classical progression from foundational to advanced. The first texts build the student's ability to read and parse Arabic at a basic level. The later texts, particularly the Alfiyyah, represent a longer-term project requiring sustained commitment.",
      books: [
        {
          id: "ajrumiyyah",
          title: "Al-Ajrumiyyah",
          path: "/Classes/Nahw/Ajrumiyyah/Ajrumiyyah.html",
          downloadPdf: "/Downloads/Nahw/Ajrumiyyah.pdf",
          courseDocs: "/Classes/Nahw/Ajrumiyyah/Ajrumiyyah.html#course-docs",
          chapters: [
            {
              id: "alkalam",
              title: "Chapter 1: Al-Kalam",
              path: "/Classes/Nahw/Ajrumiyyah/Chapters/AlKalamIntro.html",
              sections: [
                { title: "Kalam", path: "/Classes/Nahw/Ajrumiyyah/Chapters/Kalam.html" },
                { title: "Word Types (Ism, Fi'l, Harf)", path: "/Classes/Nahw/Ajrumiyyah/Chapters/WordTypes.html" },
                { title: "Signs of the Ism", path: "/Classes/Nahw/Ajrumiyyah/Chapters/SignsOfIsm.html" },
                { title: "Signs of the Fi'l", path: "/Classes/Nahw/Ajrumiyyah/Chapters/SignsOfFil.html" },
                { title: "Review of Al-Kalam", path: "/Classes/Nahw/Ajrumiyyah/Chapters/AlKalamReview.html" }
              ]
            },
            {
              id: "alirab",
              title: "Chapter 2: Al-I'rab",
              path: "/Classes/Nahw/Ajrumiyyah/Chapters/AlIrabIntro.html",
              sections: [
                { title: "I'rab: Definition and the Word Categories", path: "/Classes/Nahw/Ajrumiyyah/Chapters/IrabWordCategories.html" },
                { title: "Signs of Rafa", path: "/Classes/Nahw/Ajrumiyyah/Chapters/SignsOfRafa.html" },
                { title: "Signs of Nasb", path: "/Classes/Nahw/Ajrumiyyah/Chapters/SignsOfNasb.html" },
                { title: "Signs of Khafd", path: "/Classes/Nahw/Ajrumiyyah/Chapters/SignsOfKhafd.html" },
                { title: "Signs of Jazm", path: "/Classes/Nahw/Ajrumiyyah/Chapters/SignsOfJazm.html" },
                { title: "Al-Mu'rabat: Declined by Vowels or by Letters", path: "/Classes/Nahw/Ajrumiyyah/Chapters/MurabatVowelsLetters.html" },
                { title: "Review of Al-I'rab", path: "/Classes/Nahw/Ajrumiyyah/Chapters/AlIrabReview.html" }
              ]
            },
            {
              id: "babalafal",
              title: "Chapter 3: Bab al-Af'al (Verbs)",
              path: "/Classes/Nahw/Ajrumiyyah/Chapters/VerbsIntro.html",
              sections: [
                { title: "The Three Verb Types and Their Base Rulings", path: "/Classes/Nahw/Ajrumiyyah/Chapters/VerbTypesAndRulings.html" },
                { title: "The Ten Particles That Cause Nasb", path: "/Classes/Nahw/Ajrumiyyah/Chapters/NawasibOfMudari.html" },
                { title: "The Eighteen Particles That Cause Jazm", path: "/Classes/Nahw/Ajrumiyyah/Chapters/JawazimOfMudari.html" },
                { title: "Review of Bab al-Af'al", path: "/Classes/Nahw/Ajrumiyyah/Chapters/VerbsReview.html" }
              ]
            }
          ]
        },
        {
          id: "qatralnada",
          title: "Qatr al-Nada wa Ball al-Sada",
          path: "/Classes/Nahw/QatrAlNada/QatrAlNada.html",
          stub: true,
          topics: [{ title: "Definitions & Divisions of the Word" }, { title: "I'rab in Detail" }, { title: "The Complete Marfu'at" }, { title: "The Complete Mansubat" }, { title: "Particles & Their Grammatical Effects" }]
        },
        {
          id: "qawaidalirab",
          title: "Qawa'id al-I'rab",
          path: "/Classes/Nahw/QawaidAlirab/QawaidAlirab.html",
          stub: true,
          topics: [{ title: "Principles of I'rab" }, { title: "Particles & Their Parsing" }, { title: "Qur'anic I'rab Exercises" }]
        },
        {
          id: "alfiyyah",
          title: "Alfiyyat Ibn Malik",
          path: "/Classes/Nahw/Alfiyyah/Alfiyyah.html",
          stub: true,
          topics: [{ title: "Lines 1-50 - Kalam & I'rab Foundations" }, { title: "" }]
        },
      ]
    },
    {
      id: "arabic-speaking",
      title: "Arabic",
      shortTitle: "Arabic",
      path: "/Classes/ArabicSpeaking/ArabicSpeaking.html",
      practiceProblems: "/Classes/ArabicSpeaking/PracticeProblems.html",
      assignmentProblems: "/Classes/ArabicSpeaking/AssignmentProblems.html",
      intro: "Communicative Arabic, picked up at the level actually being studied rather than from the beginning. The path runs 104, 105, 201, 202, 213, 214, 221. Each book page holds vocabulary by unit; speaking and writing practice for that vocabulary lives on the Practice Problems and Assignment Problems pages.",
      books: [
        {
          id: "altakallum104",
          title: "104",
          path: "/Classes/ArabicSpeaking/AlTakallum104/AlTakallum104.html",
          topics: [{ title: "Unit 5 - Times and Prices" }, { title: "Unit 6 - Vacation" }]
        },
        {
          id: "altakallum105",
          title: "105",
          path: "/Classes/ArabicSpeaking/AlTakallum105/AlTakallum105.html",
          topics: [{ title: "Unit 7 - Daily Life" }, { title: "Unit 8 - Weather & Clothes" }]
        },
        {
          id: "altakallum201",
          title: "201",
          path: "/Classes/ArabicSpeaking/AlTakallum201/AlTakallum201.html",
          topics: [{ title: "Unit 1 - Travel via Cairo" }, { title: "Unit 2 - Residence" }]
        },
        {
          id: "altakallum202",
          title: "202",
          path: "/Classes/ArabicSpeaking/AlTakallum202/AlTakallum202.html",
          topics: [{ title: "Unit 3 - Health" }, { title: "Unit 4 - Shopping" }]
        },
        {
          id: "altakallum213",
          title: "213",
          path: "/Classes/ArabicSpeaking/AlTakallum213/AlTakallum213.html",
          topics: [{ title: "Unit 5 - Work" }, { title: "Unit 6 - Sightseeing" }]
        },
        {
          id: "altakallum214",
          title: "214",
          path: "/Classes/ArabicSpeaking/AlTakallum214/AlTakallum214.html",
          topics: [{ title: "Unit 7 - Describing People" }, { title: "Unit 8 - Religious Feasts & Occasions" }]
        },
        {
          id: "altakallum221",
          title: "221",
          path: "/Classes/ArabicSpeaking/AlTakallum221/AlTakallum221.html",
          topics: [{ title: "Unit 1 - Very Funny" }, { title: "Unit 2 - Nature" }]
        }
      ]
    },
    {
      id: "fiqh",
      title: "Fiqh",
      shortTitle: "Fiqh",
      path: "/Classes/Fiqh/Fiqh.html",
      practiceProblems: "/Classes/Fiqh/PracticeProblems.html",
      assignmentProblems: "/Classes/Fiqh/AssignmentProblems.html",
      intro: "Shafi'i Madhhab. These texts follow the classical pedagogical ladder of the school, from introductory matn to the substantive legal manuals used in advanced study.",
      books: [
        {
          id: "mukhtasarallatif",
          title: "Mukhtasar al-Latif",
          path: "/Classes/Fiqh/MukhtasarAllatif/MukhtasarAllatif.html",
          downloadPdf: "/Downloads/Fiqh/MukhtasarAllatif.pdf",
          courseDocs: "/Classes/Fiqh/MukhtasarAllatif/MukhtasarAllatif.html#course-docs",
          chapters: [
            {
              id: "muqaddimah",
              title: "Chapter 1: The Introduction",
              path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/MuqaddimahIntro.html",
              sections: [
                { title: "The Book, the Author, and the Science of Fiqh", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/BookAndAuthor.html" },
                { title: "The Author's Opening", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/AuthorsOpening.html" },
                { title: "Knowledge Every Muslim Must Have", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ObligatoryKnowledge.html" }
              ]
            },
            {
              id: "taharah",
              title: "Chapter 2: Taharah",
              path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/TaharahIntro.html",
              sections: [
                { title: "The Definition of Taharah", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/DefinitionOfTaharah.html" },
                { title: "The Obligations of Wudu", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ObligationsOfWudu.html" },
                { title: "The Sunnahs of Wudu", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SunnahsOfWudu.html" },
                { title: "The Nullifiers of Wudu", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/NullifiersOfWudu.html" },
                { title: "What Is Prohibited Without Wudu", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ProhibitedWithoutWudu.html" },
                { title: "The Etiquette of Relieving Oneself", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/EtiquetteOfRelievingOneself.html" },
                { title: "What Makes Ghusl Obligatory", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/CausesOfGhusl.html" },
                { title: "The Obligations and Sunnahs of Ghusl", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ObligationsOfGhusl.html" },
                { title: "The Conditions of Purification", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ConditionsOfPurification.html" },
                { title: "Changed Water and Used Water", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ChangedAndUsedWater.html" },
                { title: "When Water Becomes Impure", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/WhenWaterBecomesImpure.html" },
                { title: "The Impurities", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/TheImpurities.html" },
                { title: "What Can Be Purified and What Cannot", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/PurifyingImpurities.html" },
                { title: "Tayammum and When It Is Allowed", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/Tayammum.html" },
                { title: "The Obligations of Tayammum", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ObligationsOfTayammum.html" },
                { title: "The Conditions of Tayammum", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ConditionsOfTayammum.html" },
                { title: "Menstruation and Postnatal Bleeding", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/MenstruationAndNifas.html" },
                { title: "Review of Bab al-Taharah", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/TaharahReview.html" }
              ]
            },
            {
              id: "salah",
              title: "Chapter 3: Salah",
              path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SalahIntro.html",
              sections: [
                { title: "The Five Prescribed Prayers", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/FivePrayers.html" },
                { title: "The Prayer Times", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/PrayerTimes.html" },
                { title: "Delaying, Determining the Time, and Making Up Prayers", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/DelayingAndMakingUp.html" },
                { title: "The Times When Prayer Is Prohibited", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ProhibitedPrayerTimes.html" },
                { title: "Upon Whom Prayer Is Obligatory", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/WhoMustPray.html" },
                { title: "Teaching Children What They Will Need", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/TeachingChildren.html" },
                { title: "The Conditions of Prayer", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ConditionsOfPrayer.html" },
                { title: "The Obligations of Prayer", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ObligationsOfPrayer.html" },
                { title: "The Sunnahs of Prayer", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SunnahsOfPrayer.html" },
                { title: "What Invalidates the Prayer", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/InvalidatorsOfPrayer.html" },
                { title: "The Prostration of Forgetfulness", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SujudAlSahw.html" },
                { title: "The Prostration of Recitation", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SujudAlTilawah.html" },
                { title: "Whom One May Not Follow", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/WhomNotToFollow.html" },
                { title: "The Conditions of Following an Imam", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ConditionsOfCongregation.html" },
                { title: "Shortening the Prayer While Traveling", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ShorteningPrayer.html" },
                { title: "Combining Prayers While Traveling", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/CombiningPrayers.html" },
                { title: "Upon Whom Jumu'ah Is Obligatory, and the Excuses", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/WhoMustAttendJumuah.html" },
                { title: "The Conditions of Jumu'ah", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ConditionsOfJumuah.html" },
                { title: "The Two Sermons", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ConditionsOfKhutbahs.html" },
                { title: "Preparing the Deceased", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/PreparingTheDeceased.html" },
                { title: "The Funeral Prayer", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/FuneralPrayer.html" },
                { title: "Burial and Mourning", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/BurialAndMourning.html" }
              ]
            },
            {
              id: "zakah",
              title: "Chapter 4: Zakah",
              path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ZakahIntro.html",
              sections: [
                { title: "The Obligation of Zakah", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ObligationOfZakah.html" },
                { title: "Zakah on Livestock", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ZakahOnLivestock.html" },
                { title: "Zakah on Crops and Fruits", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ZakahOnCrops.html" },
                { title: "Zakah on Gold and Silver", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ZakahOnGoldAndSilver.html" },
                { title: "Zakah on Mined Gold and Silver, and Buried Treasure", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ZakahOnMineralsAndRikaz.html" },
                { title: "Zakah on Trade Goods", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ZakahOnTrade.html" },
                { title: "Zakat al-Fitr", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ZakatAlFitr.html" },
                { title: "Review of Bab al-Zakah", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ZakahReview.html" }
              ]
            },
            {
              id: "sawm",
              title: "Chapter 5: Sawm",
              path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SawmIntro.html",
              sections: [
                { title: "Establishing the Start of Ramadan", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/EstablishingRamadan.html" },
                { title: "The Intention of Fasting", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/IntentionInFasting.html" },
                { title: "What Breaks the Fast", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/InvalidatorsOfFasting.html" },
                { title: "Further Conditions, and Days Fasting Is Prohibited", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ValidityAndProhibitedDays.html" },
                { title: "Who Must Fast, and Who May Break the Fast", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ObligationAndConcessions.html" },
                { title: "Making Up Fasts, and the Fidya", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/MakeUpAndFidya.html" },
                { title: "I'tikaf", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/Itikaf.html" },
                { title: "Review of Bab al-Siyam", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SawmReview.html" }
              ]
            },
            {
              id: "hajj",
              title: "Chapter 6: Hajj",
              path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/HajjIntro.html",
              sections: [
                { title: "The Obligation of Hajj and Umrah", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ObligationOfHajj.html" },
                { title: "The Integrals of Hajj", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/IntegralsOfHajj.html" },
                { title: "The Obligations of Hajj", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ObligationsOfHajj.html" },
                { title: "Umrah, and the Conditions of Tawaf", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/UmrahAndTawaf.html" },
                { title: "The Sa'y, and Exiting Ihram", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SayAndTahallul.html" },
                { title: "The Prohibitions of Ihram", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ProhibitionsOfIhram.html" },
                { title: "Intercourse, Hunting, and the Two Sanctuaries", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/IntercourseAndHunting.html" },
                { title: "Review of Hajj and Umrah", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/HajjReview.html" }
              ]
            },
            {
              id: "sale",
              title: "Chapter 7: Sale",
              path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SaleIntro.html",
              sections: [
                { title: "Learning Before Dealing, and the Formula of Sale", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SaleFormula.html" },
                { title: "The Two Contracting Parties", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ContractingParties.html" },
                { title: "The Item Sold", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ItemSold.html" },
                { title: "Riba in Sales", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/RibaSales.html" },
                { title: "The Options to Rescind", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/Options.html" },
                { title: "Prohibited Dealings in the Market", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/ProhibitedSales.html" },
                { title: "Review of Bab al-Buyu'", path: "/Classes/Fiqh/MukhtasarAllatif/Chapters/SaleReview.html" }
              ]
            }
          ]
        },
        {
          id: "matnabishuja",
          title: "Matn Abi Shuja' (Al-Ghayah wal-Taqrib)",
          path: "/Classes/Fiqh/MatnAbiShuja/MatnAbiShuja.html",
          stub: true,
          topics: [{ title: "Taharah" }, { title: "Salah" }, { title: "Zakah, Fasting, Hajj" }, { title: "Transactions (Buyu')" }, { title: "Inheritance (Fara'id)" }]
        },
        {
          id: "fiqhalmanhaji",
          title: "Fiqh al-Manhaji",
          path: "/Classes/Fiqh/FiqhAlmanhaji/FiqhAlmanhaji.html",
          stub: true,
          topics: [{ title: "Taharah" }, { title: "Salah" }, { title: "Zakah" }, { title: "Sawm, Hajj, Transactions, Family Law" }]
        },
      ]
    },
    {
      id: "usul-fiqh",
      title: "Usul al-Fiqh",
      shortTitle: "Usul al-Fiqh",
      path: "/Classes/UsulFiqh/UsulFiqh.html",
      practiceProblems: "/Classes/UsulFiqh/PracticeProblems.html",
      assignmentProblems: "/Classes/UsulFiqh/AssignmentProblems.html",
      intro: "The science of legal theory and the sources of Islamic law and the principles by which rulings are derived from them. These texts progress from the foundational primer of Imam al-Juwayni to the encyclopedic Jam' al-Jawami'.",
      books: [
        {
          id: "waraqat",
          title: "Al-Waraqat",
          path: "/Classes/UsulFiqh/Waraqat/Waraqat.html",
          downloadPdf: "/Downloads/UsulFiqh/Waraqat.pdf",
          chapters: [
            {
              id: "almuqaddima",
              title: "Chapter 1: Al-Muqaddima",
              path: "/Classes/UsulFiqh/Waraqat/Chapters/AlMuqaddimaIntro.html",
              sections: [
                { title: "Foundational Terms", path: "/Classes/UsulFiqh/Waraqat/Chapters/FoundationalTerms.html" },
                { title: "The Seven Ahkam", path: "/Classes/UsulFiqh/Waraqat/Chapters/TheSevenAhkam.html" },
                { title: "Knowledge and Ignorance", path: "/Classes/UsulFiqh/Waraqat/Chapters/KnowledgeAndIgnorance.html" },
                { title: "Usul al-Fiqh and Its Chapters", path: "/Classes/UsulFiqh/Waraqat/Chapters/UsulAlFiqhChapters.html" }
              ]
            },
            {
              id: "aqsamalkalam",
              title: "Chapter 2: Aqsam al-Kalam",
              path: "/Classes/UsulFiqh/Waraqat/Chapters/AqsamAlKalamIntro.html",
              sections: [
                { title: "The Structure of Speech", path: "/Classes/UsulFiqh/Waraqat/Chapters/StructureOfSpeech.html" },
                { title: "Haqiqa and Majaz", path: "/Classes/UsulFiqh/Waraqat/Chapters/HaqiqaAndMajaz.html" }
              ]
            },
            {
              id: "alamrwalnahy",
              title: "Chapter 3: Al-Amr wa'l-Nahy",
              path: "/Classes/UsulFiqh/Waraqat/Chapters/AlAmrWalNahyIntro.html",
              sections: [
                { title: "Al-Amr (Command)", path: "/Classes/UsulFiqh/Waraqat/Chapters/AlAmr.html" },
                { title: "Who Is Addressed by Command, and Al-Nahy", path: "/Classes/UsulFiqh/Waraqat/Chapters/AhlAltaklifAndNahy.html" }
              ]
            }
          ]
        },
        {
          id: "qurratalaynbisharhwaraqat",
          title: "Qurrat al-Ayn bi-Sharh Waraqat Imam al-Haramayn",
          path: "/Classes/UsulFiqh/QurratAlaynBisharhWaraqat/QurratAlaynBisharhWaraqat.html",
          stub: true,
          topics: []
        },
        {
          id: "alluma",
          title: "Al-Luma'",
          path: "/Classes/UsulFiqh/Alluma/Alluma.html",
          stub: true,
          topics: [{ title: "Sources of Law in Detail" }, { title: "Qiyas - Analogical Reasoning" }, { title: "Disagreement (Ikhtilaf) & Its Rules" }]
        },
        {
          id: "jamaljawami",
          title: "Jam' al-Jawami'",
          path: "/Classes/UsulFiqh/JamAljawami/JamAljawami.html",
          stub: true,
          topics: []
        },
      ]
    },
    {
      id: "aqidah",
      title: "Ash'ari Aqidah",
      shortTitle: "Aqeedah",
      path: "/Classes/Aqidah/Aqidah.html",
      practiceProblems: "/Classes/Aqidah/PracticeProblems.html",
      assignmentProblems: "/Classes/Aqidah/AssignmentProblems.html",
      intro: "The texts listed here follow the Ash'ari school, the position held historically by the overwhelming majority of Sunni scholars, including most of the major hadith scholars, jurists, and theologians cited across all four madhahib. In recent years some have dismissed Ash'arism, or other sound schools of aqeedah, as innovation or worse, generally without engaging seriously with the actual arguments those schools make or the weight of scholarship behind them. I hope these notes show something of the depth and internal coherence of the Ash'ari school on its own terms, rather than the caricature it is sometimes reduced to.",
      books: [
        {
          id: "sharhalaqbawi",
          title: "Sharh al-Aqbawi (Aqidah Tawhidiyyah)",
          path: "/Classes/Aqidah/SharhAlaqbawi/SharhAlaqbawi.html",
          downloadPdf: "/Downloads/Aqidah/SharhAlaqbawi.pdf",
          courseDocs: "/Classes/Aqidah/SharhAlaqbawi/SharhAlaqbawi.html#course-docs",
          chapters: [
            {
              id: "foundations",
              title: "Chapter 1: Foundations",
              path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/FoundationsIntro.html",
              sections: [
                { title: "The Khutbah, the Basmala, and the Mukallaf", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/IntroBasmalaMukallaf.html" },
                { title: "Why Twenty Attributes?", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/TwentyAttributes.html" }
              ]
            },
            {
              id: "negatingattributes",
              title: "Chapter 2: The Negating Attributes",
              path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/NegatingAttributesIntro.html",
              sections: [
                { title: "Existence, Pre-Eternity, and Everlastingness", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/WujudQidamBaqa.html" },
                { title: "Unlike Creation, Dependent on Nothing", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/MukhalafahQiyam.html" },
                { title: "Divine Oneness in Essence, Attributes, and Acts", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/Wahdaniyyah.html" },
                { title: "Review of Chapters 1 and 2", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/AttributesReview.html" }
              ]
            },
            {
              id: "rationaltheology",
              title: "Chapter 3: Rational Theology",
              path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/RationalTheologyIntro.html",
              sections: [
                { title: "The Three Rational Laws and the Proof of Life", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/RationalProofs.html" }
              ]
            },
            {
              id: "attributesofmeaning",
              title: "Chapter 4: The Attributes of Meaning",
              path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/AttributesOfMeaningIntro.html",
              sections: [
                { title: "Life, Knowledge, Will, and Power", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/HayahIlmIradahQudrah.html" },
                { title: "Hearing, Sight, and Speech", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/SamBasarKalam.html" }
              ]
            },
            {
              id: "certainty",
              title: "Chapter 5: Certainty and Objections",
              path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/CertaintyIntro.html",
              sections: [
                { title: "Certainty, the Ahad Hadith, and Common Misconceptions", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/CertaintyAndMisconceptions.html" },
                { title: "Review of Chapters 3 to 5", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/ProofsReview.html" }
              ]
            },
            {
              id: "prophets",
              title: "Chapter 6: The Prophets and the Unseen",
              path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/ProphetsIntro.html",
              sections: [
                { title: "Isma, Tabligh, and What the Sam'iyyat Are", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/ProphetsAndSamiyyat.html" },
                { title: "The Last Day: the Reckoning, the Grave, the Sirat, and the Mizan", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/Samiyyat.html" },
                { title: "The Throne, the Footstool, and the Revealed Books", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/ThroneFootstoolBooks.html" },
                { title: "The Messengers, Their Communities, and the Israiliyyat", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/MessengersIsrailiyyat.html" },
                { title: "The Pond, the Pleasures of the Garden, and the Awliya", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/HawdGardenAwliya.html" },
                { title: "The Isra and the Mi'raj, the Barzakh, and the Martyrs", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/IsraBarzakh.html" },
                { title: "Intercession, the Signs of the Hour, Repentance, and the Decree", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/ShafaahSignsDecree.html" },
                { title: "Review of Chapter 6", path: "/Classes/Aqidah/SharhAlaqbawi/Chapters/ProphetsReview.html" }
              ]
            }
          ]
        },
        {
          id: "muqaddimah",
          title: "Al-Muqaddimah (Imam al-Sanusi)",
          path: "/Classes/Aqidah/MuqaddimahSanusi/Muqaddimah.html",
          downloadPdf: "/Downloads/Aqidah/MuqaddimahSanusi.pdf",
          chapters: [
            {
              id: "muqaddimah3",
              title: "Al-Muqaddimah al-Thalithah (Third)",
              path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah3.html",
              sections: [
                { title: "Mukhayyar, Musayyar, the Six Types of Shirk, and Related Discussions", path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah3.html" }
              ]
            },
            {
              id: "muqaddimah4",
              title: "Al-Muqaddimah al-Rabi'ah (Fourth)",
              path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah4.html",
              sections: [
                { title: "Usul al-Kufr wa'l-Bida': The Seven Roots", path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah4.html" }
              ]
            },
            {
              id: "muqaddimah5",
              title: "Al-Muqaddimah al-Khamisah (Fifth)",
              path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah5.html",
              sections: [
                { title: "Categories of Existence, and the Debate on the Divine Attributes", path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah5.html" }
              ]
            },
            {
              id: "muqaddimah6",
              title: "Al-Muqaddimah al-Sadisah (Sixth)",
              path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah6.html",
              sections: [
                { title: "Al-Mumkinat wal-Mutaqabilat, and the Nature of the Soul", path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah6.html" }
              ]
            },
            {
              id: "muqaddimah7",
              title: "Al-Muqaddimah al-Sabi'ah (Seventh)",
              path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah7.html",
              sections: [
                { title: "Sifat al-Ma'ani: The Seven Eternal Attributes of Meaning", path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah7.html" }
              ]
            },
            {
              id: "muqaddimah8",
              title: "Al-Muqaddimah al-Thaminah (Eighth)",
              path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah8.html",
              sections: [
                { title: "Khabar, Insha, Sidq, Amanah, and the Foundations of Accepting Reports", path: "/Classes/Aqidah/MuqaddimahSanusi/Chapters/Muqaddimah8.html" }
              ]
            }
          ]
        },
        {
          id: "aqidaalsharnubiyyah",
          title: "Aqida al-Sharnubiyyah",
          path: "/Classes/Aqidah/AqidaAlsharnubiyyah/AqidaAlsharnubiyyah.html",
          stub: true,
          topics: []
        },
        {
          id: "alkharidahalbahiyyah",
          title: "Al-Kharidah al-Bahiyyah",
          path: "/Classes/Aqidah/AlkharidahAlbahiyyah/AlkharidahAlbahiyyah.html",
          stub: true,
          topics: [{ title: "Lines 1-20 - Necessary Attributes of Allah" }, { title: "Lines 21-45 - Attributes of Meaning & Meaningful States" }, { title: "Lines 46-66 - The Prophets & Conclusion" }]
        },
        {
          id: "ummalbarahin",
          title: "Umm al-Barahin (Al-Aqidah al-Sanusiyyah)",
          path: "/Classes/Aqidah/UmmAlbarahin/UmmAlbarahin.html",
          stub: true,
          topics: [{ title: "Introduction - Obligation of Knowledge" }, { title: "Wajib, Mustahil, Ja'iz for Allah" }, { title: "Wajib, Mustahil, Ja'iz for the Prophets" }, { title: "The Rational Proofs (Dala'il Aqliyyah)" }]
        },
        {
          id: "aljawharataltawhid",
          title: "Al-Jawharat al-Tawhid",
          path: "/Classes/Aqidah/AljawharatAltawhid/AljawharatAltawhid.html",
          stub: true,
          topics: [{ title: "Necessary Attributes - Extended Treatment" }, { title: "Prophethood (Nubuwwat)" }, { title: "Eschatology (Sam'iyyat)" }]
        },
      ]
    },
    {
      id: "hadith",
      title: "Hadith",
      shortTitle: "Hadith",
      path: "/Classes/Hadith/Hadith.html",
      practiceProblems: "/Classes/Hadith/PracticeProblems.html",
      assignmentProblems: "/Classes/Hadith/AssignmentProblems.html",
      intro: "This section covers both hadith texts for memorization and the science of hadith criticism (mustalah al-hadith). Memorization targets are noted where applicable.",
      books: [
        {
          id: "alarbainalnawawiyyah",
          title: "Al-Arba'in al-Nawawiyyah",
          path: "/Classes/Hadith/AlarbainAlnawawiyyah/AlarbainAlnawawiyyah.html",
          downloadPdf: "/Downloads/Hadith/AlarbainAlnawawiyyah.pdf",
          chapters: [
            {
              id: "introduction",
              title: "Introduction",
              path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/IntroductionToArbain.html",
              sections: [
                { title: "Introduction to Al-Arba'in al-Nawawiyyah", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/IntroductionToArbain.html" }
              ]
            },
            {
              id: "intentions",
              title: "Hadith 1-5 - Intentions & Foundations",
              path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith1Intentions.html",
              sections: [
                { title: "Hadith 1: Actions Are Judged by Intentions", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith1Intentions.html" },
                { title: "Hadith 2: The Hadith of Jibril", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith2Jibril.html" },
                { title: "Hadith 3: Islam Is Built on Five", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith3IslamFive.html" },
                { title: "Hadith 4: The Stages of Creation", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith4Creation.html" },
                { title: "Hadith 5: Innovations in the Religion", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith5Bidah.html" },
                 
              ]
            },
            {
              id: "halalharam",
              title: "Hadith 6-15 - Halal, Haram & Doubt",
              path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith6HalalHaram.html",
              sections: [
                { title: "Hadith 6: The Halal Is Clear and the Haram Is Clear", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith6HalalHaram.html" },
                { title: "Hadith 7: The Religion Is Sincere Counsel", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith7Nasiha.html" },
                { title: "Hadith 8: Commanded to Fight Until They Testify", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith8FightThePeople.html" },
                { title: "Hadith 9: Avoid What I Forbid, Do What You Can", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith9AvoidProhibitions.html" },
                { title: "Hadith 10: Allah Is Tayyib", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith10Tayyib.html" },
                { title: "Hadith 11: Leave What Causes You Doubt", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith11LeaveDoubt.html" },
                { title: "Hadith 12: Leaving What Does Not Concern You", path: "/Classes/Hadith/AlarbainAlnawawiyyah/Chapters/Hadith12WhatConcernsYou.html" }
              ]
            },
            { id: "rightsconduct", title: "Hadith 16-28 - Rights & Conduct", path: "/Classes/Hadith/AlarbainAlnawawiyyah/AlarbainAlnawawiyyah.html", sections: [] },
            { id: "faithzuhd", title: "Hadith 29-42 - Faith, Zuhd & Conclusion", path: "/Classes/Hadith/AlarbainAlnawawiyyah/AlarbainAlnawawiyyah.html", sections: [] }
          ]
        },
        {
          id: "nuzhatalnazar",
          title: "Nuzhat al-Nazar",
          path: "/Classes/Hadith/NuzhatAlnazar/NuzhatAlnazar.html",
          downloadPdf: "/Downloads/Hadith/NuzhatAlnazar.pdf",
          courseDocs: "/Classes/Hadith/NuzhatAlnazar/NuzhatAlnazar.html#course-docs",
          chapters: [
            {
              id: "foundations",
              title: "Chapter 1: Foundations of the Science",
              path: "/Classes/Hadith/NuzhatAlnazar/Chapters/FoundationsIntro.html",
              sections: [
                { title: "The Historical Development of Mustalah al-Hadith", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/HistoryOfMustalah.html" },
                { title: "Scholarly Integrity, Ijazah, and the Chain of Transmission", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/IjazahAndTransmission.html" },
                { title: "Khabar, Hadith, Athar, and Sunnah", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/KhabarHadithAtharSunnah.html" },
                { title: "Islamic Epistemology: Naqli and Aqli Knowledge", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/IslamicEpistemology.html" },
                { title: "Review of Chapter 1", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/FoundationsReview.html" }
              ]
            },
            {
              id: "mutawatirahad",
              title: "Chapter 2: The Khabar by Number of Routes",
              path: "/Classes/Hadith/NuzhatAlnazar/Chapters/KhabarRoutesIntro.html",
              sections: [
                { title: "Categories of Knowledge and Mutawatir", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/CategoriesOfKnowledge.html" },
                { title: "Mutawatir, Mashhur, Aziz, and Gharib", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/MutawatirAndAhad.html" },
                { title: "Real Examples of Mutawatir, and Its Two Forms", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/MutawatirExamplesAndTypes.html" },
                { title: "Mashhur, Mustafid, and Aziz in Practice", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/MashhurMustafidAziz.html" },
                { title: "Ghareeb Hadith", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/GhareebHadith.html" },
                { title: "Ahad and the Question of Certainty", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/AhadCertainty.html" },
                { title: "Gharaba, Fard, and the Difference from Gharib", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/GharabaTypes.html" },
                { title: "Review of Chapter 2", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/RoutesReview.html" }
              ]
            },
            {
              id: "qualityclassification",
              title: "Chapter 3: The Accepted Hadith (al-Maqbul)",
              path: "/Classes/Hadith/NuzhatAlnazar/Chapters/MaqbulIntro.html",
              sections: [
                { title: "Sahih li-Dhatihi and the Divisions of Accepted Hadith", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/SahihDefinition.html" },
                { title: "The Conditions of Sahih li-Dhatihi Explained", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/ConditionsOfSahih.html" },
                { title: "Asahh al-Asanid: The Golden Chains and the Ranks of Sahih li-Dhatihi", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/AsahAlAsanid.html" },
                { title: "Sahih al-Bukhari and Sahih Muslim: Comparison and the Ranks of Sahih", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/SahihaynComparison.html" },
                { title: "The Four Grades Revisited: Intrinsic and External Strength", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/FourGradesRevisited.html" },
                { title: "When the Outranked Outranks: Relative Strength and Hadith in Fiqh", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/RelativeStrengthAndFiqh.html" },
                { title: "Hasan li-Dhatihi, and Sahih li-Ghayrihi Through Many Routes", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/HasanLiDhatihi.html" },
                { title: "Hasan Sahih and al-Tirmidhi's Definition of Hasan", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/HasanSahih.html" },
                { title: "Ziyadat al-Thiqah: Additions by a Reliable Narrator", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/ZiyadatAlThiqah.html" },
                { title: "Mahfuz and Shadh, Ma'ruf and Munkar", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/MahfuzShadh.html" },
                { title: "Review of Chapter 3", path: "/Classes/Hadith/NuzhatAlnazar/Chapters/MaqbulReview.html" }
              ]
            }
          ],
          topics: [{ title: "Chapter 4: Acting on the Maqbul" }, { title: "Chapter 5: The Mardud by Omission in the Chain" }, { title: "Chapter 6: The Mardud by Criticism of the Narrator" }, { title: "Chapter 7: The Isnad and Its Ascription" }, { title: "Chapter 8: Knowing the Narrators" }]
        },
        {
          id: "alshamailalmuhammadiyyah",
          title: "Al-Shama'il al-Muhammadiyyah",
          path: "/Classes/Hadith/AlshamailAlmuhammadiyyah/AlshamailAlmuhammadiyyah.html",
          stub: true,
          topics: [{ title: "Chapter 1-5 - Physical Description (Khalq)" }, { title: "Chapter 6-15 - Food, Drink & Household" }, { title: "Chapter 16-30 - Worship & Prayer" }, { title: "Chapter 31-56 - Character & Final Illness" }]
        },
        {
          id: "almuwatta",
          title: "Al-Muwatta'",
          path: "/Classes/Hadith/Almuwatta/Almuwatta.html",
          stub: true,
          topics: [{ title: "Kitab al-Taharah" }, { title: "Kitab al-Salah" }, { title: "Kitab al-Zakah & al-Sawm" }, { title: "Kitab al-Hajj" }, { title: "Kitab al-Buyu' onward" }]
        },
        {
          id: "albayquniyyah",
          title: "Al-Bayquniyyah",
          path: "/Classes/Hadith/Albayquniyyah/Albayquniyyah.html",
          stub: true,
          topics: [{ title: "Lines 1-10 - Sahih, Hasan, Da'if" }, { title: "Lines 11-20 - Mawquf, Maqtu', Musnad, Muttasil" }, { title: "Lines 21-34 - Shadhdh, Munkar, Mawdu' & More" }]
        },
        {
          id: "musnadabidawudaltayalisi",
          title: "Musnad Abi Dawud al-Tayalisi",
          path: "/Classes/Hadith/MusnadAbiDawudAltayalisi/MusnadAbiDawudAltayalisi.html",
          stub: true,
          topics: []
        },
        {
          id: "iktisarulumalhadith",
          title: "Iktisar Ulum al-Hadith",
          path: "/Classes/Hadith/IktisarUlumAlhadith/IktisarUlumAlhadith.html",
          stub: true,
          topics: []
        },
        {
          id: "altaqribwaltaysir",
          title: "Al-Taqrib wal-Taysir",
          path: "/Classes/Hadith/AltaqribWaltaysir/AltaqribWaltaysir.html",
          stub: true,
          topics: []
        },
      ]
    },
    {
      id: "quran-sciences",
      title: "Ulum al-Qur'an",
      shortTitle: "Quran Sciences",
      path: "/Classes/Quran/Quran.html",
      practiceProblems: "/Classes/Quran/PracticeProblems.html",
      assignmentProblems: "/Classes/Quran/AssignmentProblems.html",
      intro: "The sciences of Tajwid and Qira'at are foundational to everything else. These sciences cannot be learned from notes alone. A licensed teacher with an unbroken chain is a condition, not a recommendation. Notes here serve as a reference alongside instruction, not a replacement for it.",
      books: [
        {
          id: "tuhfatalatfal",
          title: "Tuhfat al-Atfal",
          path: "/Classes/Quran/TuhfatAlatfal/TuhfatAlatfal.html",
          downloadPdf: "/Downloads/Quran/TuhfatAlatfal.pdf",
          chapters: [
            {
              id: "muqaddimah",
              title: "Chapter 1: Introduction",
              path: "/Classes/Quran/TuhfatAlatfal/Chapters/IntroIntro.html",
              sections: [
                { title: "The Opening of the Poem", path: "/Classes/Quran/TuhfatAlatfal/Chapters/Muqaddimah.html" }
              ]
            },
            {
              id: "noonsakinah",
              title: "Chapter 2: Rules of the Noon Sakinah and Tanween",
              path: "/Classes/Quran/TuhfatAlatfal/Chapters/NoonSakinahIntro.html",
              sections: [
                { title: "Idhhar Halqi (Clear Pronunciation)", path: "/Classes/Quran/TuhfatAlatfal/Chapters/IdhharHalqi.html" },
                { title: "Idgham (Assimilation)", path: "/Classes/Quran/TuhfatAlatfal/Chapters/Idgham.html" },
                { title: "Iqlab (Conversion)", path: "/Classes/Quran/TuhfatAlatfal/Chapters/Iqlab.html" },
                { title: "Ikhfa' (Concealment)", path: "/Classes/Quran/TuhfatAlatfal/Chapters/Ikhfa.html" }
              ]
            },
            {
              id: "meemsakinah",
              title: "Chapter 3: Rules of the Meem Sakinah",
              path: "/Classes/Quran/TuhfatAlatfal/Chapters/MeemSakinahIntro.html",
              sections: [
                { title: "Ikhfa' Shafawi and Idgham Shafawi", path: "/Classes/Quran/TuhfatAlatfal/Chapters/IkhfaIdghamShafawi.html" },
                { title: "Izhar Shafawi", path: "/Classes/Quran/TuhfatAlatfal/Chapters/IzharShafawi.html" }
              ]
            },
            {
              id: "lamrules",
              title: "Chapter 4: The Lam of Al and the Lam of the Verb",
              path: "/Classes/Quran/TuhfatAlatfal/Chapters/LamRulesIntro.html",
              sections: [
                { title: "Lam Qamariyyah", path: "/Classes/Quran/TuhfatAlatfal/Chapters/LamQamariyyah.html" },
                { title: "Lam Shamsiyyah", path: "/Classes/Quran/TuhfatAlatfal/Chapters/LamShamsiyyah.html" },
                { title: "The Lam of the Verb", path: "/Classes/Quran/TuhfatAlatfal/Chapters/LamOfTheVerb.html" }
              ]
            },
            {
              id: "letterrelationships",
              title: "Chapter 5: Mithlayn, Mutajanisayn, and Mutaqaribayn",
              path: "/Classes/Quran/TuhfatAlatfal/Chapters/LetterRelationshipsIntro.html",
              sections: [
                { title: "The Three Letter Relationships", path: "/Classes/Quran/TuhfatAlatfal/Chapters/ThreeLetterRelationships.html" },
                { title: "Saghir and Kabir", path: "/Classes/Quran/TuhfatAlatfal/Chapters/SaghirKabir.html" }
              ]
            },
            {
              id: "maddtypes",
              title: "Chapter 6: The Types of Madd",
              path: "/Classes/Quran/TuhfatAlatfal/Chapters/MaddTypesIntro.html",
              sections: [
                { title: "Madd Asli (Tabi'i)", path: "/Classes/Quran/TuhfatAlatfal/Chapters/MaddAsli.html" },
                { title: "The Letters of Madd and Madd al-Leen", path: "/Classes/Quran/TuhfatAlatfal/Chapters/MaddAlLeen.html" }
              ]
            },
            {
              id: "maddrulings",
              title: "Chapter 7: The Rulings of the Madd",
              path: "/Classes/Quran/TuhfatAlatfal/Chapters/MaddRulingsIntro.html",
              sections: [
                { title: "Madd Wajib and Madd Jaiz", path: "/Classes/Quran/TuhfatAlatfal/Chapters/MaddWajibJaiz.html" },
                { title: "Madd Lazim", path: "/Classes/Quran/TuhfatAlatfal/Chapters/MaddLazimRuling.html" }
              ]
            },
            {
              id: "maddlazimtypes",
              title: "Chapter 8: The Types of Madd Lazim",
              path: "/Classes/Quran/TuhfatAlatfal/Chapters/MaddLazimTypesIntro.html",
              sections: [
                { title: "Kilmi and Harfi, Mukhaffaf and Muthaqqal", path: "/Classes/Quran/TuhfatAlatfal/Chapters/KilmiHarfi.html" },
                { title: "The Huruf Muqatta'at at the Openings of Surahs", path: "/Classes/Quran/TuhfatAlatfal/Chapters/HurufMuqattaat.html" }
              ]
            },
            {
              id: "conclusion",
              title: "Chapter 9: Conclusion of the Poem",
              path: "/Classes/Quran/TuhfatAlatfal/Chapters/ConclusionIntro.html",
              sections: [
                { title: "Closing Verses and the Abjad Calculation", path: "/Classes/Quran/TuhfatAlatfal/Chapters/ClosingVerses.html" }
              ]
            }
          ]
        },
        {
          id: "matnaljazariyyah",
          title: "Matn al-Jazariyyah",
          path: "/Classes/Quran/MatnAljazariyyah/MatnAljazariyyah.html",
          stub: true,
          topics: [{ title: "Lines 1-20 - Makharij al-Huruf" }, { title: "Lines 21-50 - Sifat al-Huruf" }, { title: "Lines 51-80 - Rules of Nun, Mim & Madd" }, { title: "Lines 81-107 - Waqf, Ibtida' & Conclusion" }]
        },
        {
          id: "hirzalamani",
          title: "Hirz al-Amani (Al-Shatibiyyah)",
          path: "/Classes/Quran/HirzAlamani/HirzAlamani.html",
          stub: true,
          topics: [{ title: "Fasl al-Usul - Foundational Principles" }, { title: "The Seven Imams & Their Rawis" }, { title: "Chapters by Topic (Surah-by-Surah Variations)" }]
        },
      ]
    },
  ],

  extras: [
    { title: "How to Study the Islamic Sciences", path: "/Extras/HowToStudy/HowToStudy.html" },
    { title: "Clarifying Positions on Ash'ariyyah", path: "/Extras/ClarifyingPositions.html" },
    { title: "Essays", path: "/Extras/Essays.html" },
    { title: "Reading Recommendations", path: "/Extras/ReadingRecs.html" },
    { title: "Ijazat", path: "/Classes/Ijazat/Ijazat.html" },
   {  title: "Daily Motivation from Irshad al-'Ibad", path: "/Extras/DailyMotivation.html" }
  ]
};

function navGetCourse(id) {
  for (var i = 0; i < NAV.courses.length; i++) {
    if (NAV.courses[i].id === id) return NAV.courses[i];
  }
  return null;
}
function navGetBook(courseId, bookId) {
  var course = navGetCourse(courseId);
  if (!course) return null;
  for (var i = 0; i < course.books.length; i++) {
    if (course.books[i].id === bookId) return course.books[i];
  }
  return null;
}

/* Look up a chapter object within a book by id */
function navGetChapter(courseId, bookId, chapterId) {
  var book = navGetBook(courseId, bookId);
  if (!book || !book.chapters) return null;
  for (var i = 0; i < book.chapters.length; i++) {
    if (book.chapters[i].id === chapterId) return book.chapters[i];
  }
  return null;
}
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = '//gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://libans-notes.goatcounter.com/count');
  document.head.appendChild(s);
})();
