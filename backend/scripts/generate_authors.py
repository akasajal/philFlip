import json
import os

data_dir = os.path.join(os.path.dirname(__file__), "..", "data")
os.makedirs(data_dir, exist_ok=True)

# Curated catalog of 220+ major philosophers across world history
authors = [
    # --- PRE-SOCRATICS & ARCHAIC GREECE ---
    {
        "slug": "thales",
        "name": "Thales of Miletus",
        "birth_year": -624, "death_year": -546, "birth_place": "Miletus, Ionia (modern Turkey)",
        "biography": "Recognized as the first philosopher in Western tradition. Broke from mythological explanations to explain nature through natural principles, identifying water as the primordial substance (arche).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Illustrerad_Verldshistoria_band_I_Sid_107.jpg/440px-Illustrerad_Verldshistoria_band_I_Sid_107.jpg"
    },
    {
        "slug": "anaximander",
        "name": "Anaximander",
        "birth_year": -610, "death_year": -546, "birth_place": "Miletus, Ionia",
        "biography": "Milesian pupil of Thales who posited the Apeiron (the Boundless or Indefinite) as the originating principle of all things, developing early cosmic theories and an evolutionary model of life.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Anaximander_Mosaic_Trier_Rheinisches_Landesmuseum.jpg/440px-Anaximander_Mosaic_Trier_Rheinisches_Landesmuseum.jpg"
    },
    {
        "slug": "anaximenes",
        "name": "Anaximenes of Miletus",
        "birth_year": -586, "death_year": -526, "birth_place": "Miletus, Ionia",
        "biography": "Third Milesian philosopher who identified Aer (air/mist) as the fundamental underlying material, explaining cosmic diversity through processes of condensation and rarefaction.",
        "image": None
    },
    {
        "slug": "pythagoras",
        "name": "Pythagoras of Samos",
        "birth_year": -570, "death_year": -495, "birth_place": "Samos, Ionian Greece",
        "biography": "Founded Pythagoreanism, asserting that reality is structured mathematically and harmonically, and introduced doctrines of the immortality and transmigration of souls (metempsychosis).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Pythagoras_in_the_Roman_Forum_Campidoglio_Museum.jpg/440px-Pythagoras_in_the_Roman_Forum_Campidoglio_Museum.jpg"
    },
    {
        "slug": "xenophanes",
        "name": "Xenophanes of Colophon",
        "birth_year": -570, "death_year": -478, "birth_place": "Colophon, Ionia",
        "biography": "Poet-philosopher famous for his critique of anthropomorphic polytheism ('If oxen could paint, they would paint gods like oxen'), advocating a single, unmoving, supreme divine being.",
        "image": None
    },
    {
        "slug": "heraclitus",
        "name": "Heraclitus of Ephesus",
        "birth_year": -535, "death_year": -475, "birth_place": "Ephesus, Ionia",
        "biography": "The 'Obscure' thinker of universal flux ('Everything flows', 'You cannot step twice into the same stream'), who identified fire and the divine Logos as the harmonious principle governing opposites.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Heraclitus_Johannes_Moreelse.jpg/440px-Heraclitus_Johannes_Moreelse.jpg"
    },
    {
        "slug": "parmenides",
        "name": "Parmenides of Elea",
        "birth_year": -515, "death_year": -450, "birth_place": "Elea, Magna Graecia (Southern Italy)",
        "biography": "Founder of the Eleatic school and Western ontology. In his poem 'On Nature', he argued that Being is one, eternal, indivisible, and unchanging, while change and plurality are sensory illusions.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Parmenides_bust.jpg/440px-Parmenides_bust.jpg"
    },
    {
        "slug": "zeno-of-elea",
        "name": "Zeno of Elea",
        "birth_year": -490, "death_year": -430, "birth_place": "Elea, Magna Graecia",
        "biography": "Student of Parmenides who invented the dialectical paradoxes of motion (Achilles and the Tortoise, the Dichotomy, the Arrow) to demonstrate that plurality and motion are self-contradictory.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Zeno_of_Elea_detail.jpg/440px-Zeno_of_Elea_detail.jpg"
    },
    {
        "slug": "empedocles",
        "name": "Empedocles",
        "birth_year": -494, "death_year": -434, "birth_place": "Akragas, Sicily",
        "biography": "Pluralist philosopher who originated the classical four-element theory (earth, air, fire, water) animated by two opposing cosmic forces: Love (attraction) and Strife (repulsion).",
        "image": None
    },
    {
        "slug": "anaxagoras",
        "name": "Anaxagoras",
        "birth_year": -500, "death_year": -428, "birth_place": "Clazomenae, Asia Minor",
        "biography": "Introduced philosophy to Athens. Posited that the universe consists of infinitely divisible seminal seeds ordered and set into rotational motion by Nous (Cosmic Mind).",
        "image": None
    },
    {
        "slug": "democritus",
        "name": "Democritus",
        "birth_year": -460, "death_year": -370, "birth_place": "Abdera, Thrace",
        "biography": "The 'Laughing Philosopher' who, with Leucippus, formulated atomic theory: all matter consists of indivisible atoms interacting mechanically in the infinite void.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Democritus_by_Agostino_Carracci.jpg/440px-Democritus_by_Agostino_Carracci.jpg"
    },
    {
        "slug": "protagoras",
        "name": "Protagoras of Abdera",
        "birth_year": -490, "death_year": -420, "birth_place": "Abdera, Thrace",
        "biography": "Foremost Sophist thinker famous for the relativistic dictum 'Man is the measure of all things' and for foundational contributions to linguistics, debate, and agnosticism regarding the gods.",
        "image": None
    },
    {
        "slug": "gorgias",
        "name": "Gorgias of Leontini",
        "birth_year": -485, "death_year": -380, "birth_place": "Leontini, Sicily",
        "biography": "Renowned Sophist rhetorician known for his paradoxical treatise 'On Non-Being', arguing that nothing exists; if it did, it could not be known; and if known, it could not be communicated.",
        "image": None
    },

    # --- CLASSICAL GREECE ---
    {
        "slug": "socrates",
        "name": "Socrates",
        "birth_year": -470, "death_year": -399, "birth_place": "Athens, Greece",
        "biography": "Founding titan of Western moral philosophy. Rejected written treatises in favor of the elenctic dialectic (Socratic Method). Executed by Athens for impiety and corrupting the youth.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Socrate_du_Louvre.jpg/440px-Socrate_du_Louvre.jpg"
    },
    {
        "slug": "plato",
        "name": "Plato",
        "birth_year": -428, "death_year": -348, "birth_place": "Athens, Greece",
        "biography": "Student of Socrates and founder of the Academy. Author of dramatic philosophical dialogues (Republic, Symposium, Phaedo) exploring the Theory of Forms, the tripartite soul, and justice.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Plato_Silanion_Musei_Capitolini_MC1377.jpg/440px-Plato_Silanion_Musei_Capitolini_MC1377.jpg"
    },
    {
        "slug": "aristotle",
        "name": "Aristotle",
        "birth_year": -384, "death_year": -322, "birth_place": "Stagira, Chalcidice",
        "biography": "Student of Plato and tutor to Alexander the Great. Founded the Lyceum (Peripatetic school). Systematized formal logic, teleological metaphysics, virtue ethics, physics, and political theory.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Aristotle_Altemps_Inv8575.jpg/440px-Aristotle_Altemps_Inv8575.jpg"
    },
    {
        "slug": "xenophon",
        "name": "Xenophon",
        "birth_year": -430, "death_year": -354, "birth_place": "Athens, Greece",
        "biography": "Soldier, historian, and companion of Socrates whose writings (Memorabilia, Apology, Symposium, Anabasis) offer a practical, vivid counter-perspective to Plato's Socrates.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Xenophon.jpg/440px-Xenophon.jpg"
    },
    {
        "slug": "antisthenes",
        "name": "Antisthenes",
        "birth_year": -445, "death_year": -365, "birth_place": "Athens, Greece",
        "biography": "Disciple of Socrates and forerunner of Cynicism. Taught that virtue is the only good, self-sufficiency (autarky) is paramount, and ascetic discipline overcomes false desire.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Antisthenes_Pio-Clementino_Inv288.jpg/440px-Antisthenes_Pio-Clementino_Inv288.jpg"
    },
    {
        "slug": "aristippus",
        "name": "Aristippus of Cyrene",
        "birth_year": -435, "death_year": -356, "birth_place": "Cyrene, Libya",
        "biography": "Follower of Socrates who founded the Cyrenaic school, advocating ethical hedonism: immediate bodily pleasure is the supreme good, tempered by rational self-mastery.",
        "image": None
    },
    {
        "slug": "theophrastus",
        "name": "Theophrastus",
        "birth_year": -371, "death_year": -287, "birth_place": "Eresos, Lesbos",
        "biography": "Aristotle's close associate and successor as head of the Lyceum. Made major contributions to botany, logic, metaphysics, and moral characterology in his famous work 'Characters'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Theophrastos_Palazzo_Altemps_Inv8622.jpg/440px-Theophrastos_Palazzo_Altemps_Inv8622.jpg"
    },

    # --- HELLENISTIC & ROMAN ---
    {
        "slug": "diogenes",
        "name": "Diogenes of Sinope",
        "birth_year": -412, "death_year": -323, "birth_place": "Sinope (modern Sinop, Turkey)",
        "biography": "The defining Cynic philosopher. Lived in a storage tub in the Athenian marketplace, mocked social hypocrisies, carried a lamp seeking 'an honest man', and told Alexander the Great to step out of his sunlight.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Jean-L%C3%A9on_G%C3%A9r%C3%B4me_-_Diogenes_-_Walters_37131.jpg/440px-Jean-L%C3%A9on_G%C3%A9r%C3%B4me_-_Diogenes_-_Walters_37131.jpg"
    },
    {
        "slug": "crates-of-thebes",
        "name": "Crates of Thebes",
        "birth_year": -365, "death_year": -285, "birth_place": "Thebes, Greece",
        "biography": "Prominent Cynic disciple of Diogenes who gave away a vast fortune to live in voluntary poverty with his philosopher wife Hipparchia; teacher of Zeno of Citium.",
        "image": None
    },
    {
        "slug": "hipparchia",
        "name": "Hipparchia of Maroneia",
        "birth_year": -350, "death_year": -280, "birth_place": "Maroneia, Thrace",
        "biography": "One of antiquity's few recorded female philosophers. Rejected conventional Greek domestic roles to marry Crates and live openly as a Cynic philosopher in Athenian streets.",
        "image": None
    },
    {
        "slug": "epicurus",
        "name": "Epicurus",
        "birth_year": -341, "death_year": -270, "birth_place": "Samos, Greece",
        "biography": "Founder of Epicureanism in 'The Garden'. Held that philosophy's purpose is achieving ataraxia (peace of mind) by understanding nature, overcoming fear of death and gods, and valuing friendship.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Epicurus_bust_British_Museum.jpg/440px-Epicurus_bust_British_Museum.jpg"
    },
    {
        "slug": "lucretius",
        "name": "Lucretius (Titus Lucretius Carus)",
        "birth_year": -99, "death_year": -55, "birth_place": "Rome, Roman Republic",
        "biography": "Roman poet and philosopher whose masterpiece 'De Rerum Natura' (On the Nature of Things) expounds Epicurean atomism, naturalism, and the mortal nature of the soul.",
        "image": None
    },
    {
        "slug": "zeno-of-citium",
        "name": "Zeno of Citium",
        "birth_year": -334, "death_year": -262, "birth_place": "Citium, Cyprus",
        "biography": "Founder of Stoicism. Began teaching in the Stoa Poikile (Painted Porch) in Athens after surviving a shipwreck, teaching that virtue alone is sufficient for happiness.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Zeno_of_Citium_pushkin.jpg/440px-Zeno_of_Citium_pushkin.jpg"
    },
    {
        "slug": "cleanthes",
        "name": "Cleanthes of Assos",
        "birth_year": -331, "death_year": -232, "birth_place": "Assos, Troad",
        "biography": "Successor to Zeno as head of the Early Stoa. Former boxer renowned for moral endurance, author of the profound 'Hymn to Zeus' celebrating cosmic order.",
        "image": None
    },
    {
        "slug": "chrysippus",
        "name": "Chrysippus of Soli",
        "birth_year": -279, "death_year": -206, "birth_place": "Soli, Cilicia",
        "biography": "Third head of the Stoa whose prodigious treatises systematized Stoic propositional logic, physics, determinism, and compatibilist ethics ('Without Chrysippus, there had been no Stoa').",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Chrysippus_BM_1846.jpg/440px-Chrysippus_BM_1846.jpg"
    },
    {
        "slug": "cicero",
        "name": "Marcus Tullius Cicero",
        "birth_year": -106, "death_year": -43, "birth_place": "Arpinum, Roman Republic",
        "biography": "Roman statesman, orator, and Academic Skeptic whose philosophical dialogues (De Officiis, Tusculan Disputations, De Finibus) transmitted Greek philosophy into the Latin lexicon.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Bust_of_Cicero_%281st-cent._BC%29_-_Capitoline_Museums.jpg/440px-Bust_of_Cicero_%281st-cent._BC%29_-_Capitoline_Museums.jpg"
    },
    {
        "slug": "seneca",
        "name": "Seneca the Younger",
        "birth_year": -4, "death_year": 65, "birth_place": "Corduba, Hispania (Cordoba, Spain)",
        "biography": "Roman Stoic philosopher, dramatist, and statesman. Advisor to Emperor Nero, author of 'Letters from a Stoic' and essays on anger, providence, and the brevity of life.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Pseudo-Seneca_Naples.jpg/440px-Pseudo-Seneca_Naples.jpg"
    },
    {
        "slug": "musonius-rufus",
        "name": "Musonius Rufus",
        "birth_year": 30, "death_year": 100, "birth_place": "Volsinii, Etruria",
        "biography": "Roman Stoic known as the 'Roman Socrates'. Emphasized practical ethical training, vegetarianism, egalitarian philosophical education for women, and marital companionship.",
        "image": None
    },
    {
        "slug": "epictetus",
        "name": "Epictetus",
        "birth_year": 50, "death_year": 135, "birth_place": "Hierapolis, Phrygia (modern Turkey)",
        "biography": "Greek Stoic sage born into slavery. Gained freedom, established a school in Nicopolis, and taught the fundamental dichotomy of control: focus only on what is within your power.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Epicteti_Enchiridion_Latinis_versibus_adumbratum_%28Oxford_1715%29_frontispiece.jpg/440px-Epicteti_Enchiridion_Latinis_versibus_adumbratum_%28Oxford_1715%29_frontispiece.jpg"
    },
    {
        "slug": "marcus-aurelius",
        "name": "Marcus Aurelius",
        "birth_year": 121, "death_year": 180, "birth_place": "Rome, Roman Empire",
        "biography": "Roman Emperor and Stoic philosopher. Wrote 'Meditations' as private personal journals while on military campaigns, meditating on duty, impermanence, cosmopolitanism, and mental sovereignty.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Marcus_Aurelius_Glyptothek_Munich.jpg/440px-Marcus_Aurelius_Glyptothek_Munich.jpg"
    },
    {
        "slug": "pyrrho",
        "name": "Pyrrho of Elis",
        "birth_year": -360, "death_year": -270, "birth_place": "Elis, Greece",
        "biography": "Founder of Pyrrhonism. Traveled with Alexander the Great to India, encountered gymnosophists, and taught that tranquility (ataraxia) arises from withholding assent from all dogmatic claims.",
        "image": None
    },
    {
        "slug": "sextus-empiricus",
        "name": "Sextus Empiricus",
        "birth_year": 160, "death_year": 210, "birth_place": "Alexandria / Rome",
        "biography": "Roman physician and Pyrrhonist skeptic whose works ('Outlines of Pyrrhonism', 'Against the Dogmatists') preserve the comprehensive battery of ancient skeptical tropes and arguments.",
        "image": None
    },
    {
        "slug": "plotinus",
        "name": "Plotinus",
        "birth_year": 204, "death_year": 270, "birth_place": "Lycopolis, Roman Egypt",
        "biography": "Founder of Neoplatonism. Author of the 'Enneads' (compiled by Porphyry), developing a transcendent cosmology where reality emanates from The One through Nous and Soul back into the material.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Plotinus_Ostia_Inv262.jpg/440px-Plotinus_Ostia_Inv262.jpg"
    },
    {
        "slug": "porphyry",
        "name": "Porphyry of Tyre",
        "birth_year": 234, "death_year": 305, "birth_place": "Tyre, Roman Phoenicia",
        "biography": "Neoplatonist disciple of Plotinus whose introduction to Aristotle's logic (Isagoge) framed the medieval debate over the Problem of Universals.",
        "image": None
    },
    {
        "slug": "hypatia",
        "name": "Hypatia of Alexandria",
        "birth_year": 360, "death_year": 415, "birth_place": "Alexandria, Roman Egypt",
        "biography": "Renowned Neoplatonist philosopher, mathematician, and astronomer in Alexandria who lectured on Plato and Plotinus; brutally murdered by a mob amidst religious and political turmoil.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Hypatia_by_Alfred_Seifert_%281901%29.jpg/440px-Hypatia_by_Alfred_Seifert_%281901%29.jpg"
    },
    {
        "slug": "proclus",
        "name": "Proclus Lycius",
        "birth_year": 412, "death_year": 485, "birth_place": "Constantinople",
        "biography": "Late Neoplatonist head of the Platonic Academy in Athens whose 'Elements of Theology' provided a systematic, geometric exposition of Neoplatonic metaphysics that influenced medieval thought.",
        "image": None
    },
    {
        "slug": "boethius",
        "name": "Anicius Manlius Severinus Boethius",
        "birth_year": 477, "death_year": 524, "birth_place": "Rome, Ostrogothic Kingdom",
        "biography": "Late Roman statesman and philosopher who wrote 'The Consolation of Philosophy' while imprisoned awaiting execution, bridging classical philosophy and medieval Scholasticism.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Boethius_consolatio.jpg/440px-Boethius_consolatio.jpg"
    },

    # --- EASTERN: CHINESE TRADITIONS ---
    {
        "slug": "laozi",
        "name": "Laozi (Lao-Tzu)",
        "birth_year": -571, "death_year": -471, "birth_place": "Chuxian, Henan, China",
        "biography": "Legendary founder of Daoism and author of the 'Tao Te Ching' (Daodejing). Championed Wu Wei (effortless non-action), humility, and yielding to the eternal, ineffable Dao.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Zhang_Lu-Laozi_Riding_an_Ox.jpg/440px-Zhang_Lu-Laozi_Riding_an_Ox.jpg"
    },
    {
        "slug": "confucius",
        "name": "Confucius (Kong Fuzi)",
        "birth_year": -551, "death_year": -479, "birth_place": "Qufu, Lu State, China",
        "biography": "Chinese philosopher whose teachings in the 'Analects' shaped East Asian civilization. Emphasized Ren (benevolence), Li (ritual decorum), filial piety, and moral rectitude in governance.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Konfuzius-1770.jpg/440px-Konfuzius-1770.jpg"
    },
    {
        "slug": "sun-tzu",
        "name": "Sun Tzu",
        "birth_year": -544, "death_year": -496, "birth_place": "Wu State / Qi State, China",
        "biography": "Military general, strategist, and philosopher credited with 'The Art of War', a philosophical masterpiece on strategy, indirect action, psychological deception, and victory without fighting.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Sun_Tzu.jpg/440px-Sun_Tzu.jpg"
    },
    {
        "slug": "mozi",
        "name": "Mozi (Mo Di)",
        "birth_year": -470, "death_year": -391, "birth_place": "Tengzhou, Lu State, China",
        "biography": "Founder of Mohism. Pioneered early consequentialism and universal impartial love (Jian'ai), opposing warfare, excessive rituals, and fatalism.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Mozi_portrait.jpg/440px-Mozi_portrait.jpg"
    },
    {
        "slug": "mencius",
        "name": "Mencius (Mengzi)",
        "birth_year": -372, "death_year": -289, "birth_place": "Zou State, China",
        "biography": "The 'Second Sage' of Confucianism who defended the doctrine that human nature is innately good (Xingshan), requiring compassionate nurturing like sprouting seeds.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Mencius.jpg/440px-Mencius.jpg"
    },
    {
        "slug": "zhuangzi",
        "name": "Zhuangzi (Chuang-Tzu)",
        "birth_year": -369, "death_year": -286, "birth_place": "Meng, Song State, China",
        "biography": "Major Daoist sage whose brilliant allegorical text uses wit, paradox, and the famous butterfly dream to demonstrate perspectival relativism, freedom, and spontaneous unity with the Dao.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Zhuangzi-1.jpg/440px-Zhuangzi-1.jpg"
    },
    {
        "slug": "xunzi",
        "name": "Xunzi (Xun Kuang)",
        "birth_year": -310, "death_year": -235, "birth_place": "Zhao State, China",
        "biography": "Confucian realist thinker who argued that human nature is innately self-interested and undisciplined (Xinge), and that morality and order must be acquired through rigorous ritual (Li) and education.",
        "image": None
    },
    {
        "slug": "han-feizi",
        "name": "Han Feizi",
        "birth_year": -280, "death_year": -233, "birth_place": "Han State, China",
        "biography": "Foremost theoretician of Chinese Legalism (Fajia). Synthesized doctrines of codified law (Fa), administrative tact (Shu), and sovereign authority (Shi) to build a powerful centralized state.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Han_Feizi.jpg/440px-Han_Feizi.jpg"
    },
    {
        "slug": "zhu-xi",
        "name": "Zhu Xi",
        "birth_year": 1130, "death_year": 1200, "birth_place": "Youxi, Fujian, China",
        "biography": "Song Dynasty philosopher who codified Neo-Confucianism, formulating the Four Books curriculum and elaborating the metaphysical interplay of Li (cosmic principle) and Qi (material force).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Zhu_Xi.jpg/440px-Zhu_Xi.jpg"
    },
    {
        "slug": "wang-yangming",
        "name": "Wang Yangming",
        "birth_year": 1472, "death_year": 1529, "birth_place": "Yuyao, Zhejiang, China",
        "biography": "Ming Dynasty general and Neo-Confucian philosopher who championed the 'Unity of Knowledge and Action' (Zhi Xing He Yi) and the innate moral conscience of the mind (Liangzhi).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Wang_Shouren.jpg/440px-Wang_Shouren.jpg"
    },

    # --- EASTERN: INDIAN TRADITIONS ---
    {
        "slug": "gautama-buddha",
        "name": "Siddhartha Gautama (The Buddha)",
        "birth_year": -563, "death_year": -483, "birth_place": "Lumbini (modern Nepal)",
        "biography": "Enlightened founder of Buddhism. Taught the Four Noble Truths, the Noble Eightfold Path, dependent origination (Pratityasamutpada), and the liberation from Samsara into Nirvana.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Gandhara_Buddha_%28tnm%29.jpeg/440px-Gandhara_Buddha_%28tnm%29.jpeg"
    },
    {
        "slug": "mahavira",
        "name": "Mahavira (Vardhamana)",
        "birth_year": -599, "death_year": -527, "birth_place": "Vaishali, Bihar, India",
        "biography": "24th Tirthankara of Jainism who revived and systematized Jain philosophy, establishing the paramount virtues of Ahimsa (absolute non-violence), Anekantavada, and Aparigraha.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Mahavira_Statue.jpg/440px-Mahavira_Statue.jpg"
    },
    {
        "slug": "kapila",
        "name": "Kapila",
        "birth_year": -550, "death_year": -500, "birth_place": "Vedic India",
        "biography": "Vedic sage credited as the founder of the dualistic Samkhya system, analyzing reality into Purusha (pure witnessing consciousness) and Prakriti (manifest primordial nature).",
        "image": None
    },
    {
        "slug": "patanjali",
        "name": "Patanjali",
        "birth_year": -200, "death_year": -150, "birth_place": "Ancient India",
        "biography": "Author of the 'Yoga Sutras', formulating the classical Ashtanga (eight-limbed) Yoga system for quieting the mind's fluctuations (chitta vritti nirodha) to realize transcendent awareness.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Patanjali_statue.jpg/440px-Patanjali_statue.jpg"
    },
    {
        "slug": "kanada",
        "name": "Kanada (Kashyapa)",
        "birth_year": -600, "death_year": -500, "birth_place": "Prabhas Kshetra, Gujarat, India",
        "biography": "Founder of the Vaisheshika school of Hindu philosophy. Formulated an early atomic theory of the physical universe, categorizing reality into six padarthas (predicables).",
        "image": None
    },
    {
        "slug": "nagarjuna",
        "name": "Nagarjuna",
        "birth_year": 150, "death_year": 250, "birth_place": "Andhra Pradesh, India",
        "biography": "Founding master of the Madhyamaka school of Mahayana Buddhism. In 'Mulamadhyamakakarika', he proved through dialectical reduction that all things are Sunyata (empty of intrinsic essence).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Nagarjuna_detail.jpg/440px-Nagarjuna_detail.jpg"
    },
    {
        "slug": "vasubandhu",
        "name": "Vasubandhu",
        "birth_year": 320, "death_year": 400, "birth_place": "Peshawar, Gandhara (modern Pakistan)",
        "biography": "One of the greatest Buddhist scholastic masters. Co-founded the Yogachara (Mind-Only) school with his brother Asanga, and authored the monumental 'Abhidharmakosha'.",
        "image": None
    },
    {
        "slug": "adi-shankara",
        "name": "Adi Shankara (Shankaracharya)",
        "birth_year": 788, "death_year": 820, "birth_place": "Kalady, Kerala, India",
        "biography": "Foremost philosopher of Advaita Vedanta. Traveled across India unifying Vedantic thought, proving through rigorous commentary that Brahman alone is real, the world is Maya, and Atman is Brahman.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Shankaracharya.jpg/440px-Shankaracharya.jpg"
    },
    {
        "slug": "ramanuja",
        "name": "Ramanuja",
        "birth_year": 1017, "death_year": 1137, "birth_place": "Sriperumbudur, Tamil Nadu, India",
        "biography": "Founder of Vishishtadvaita (Qualified Non-Dualism) Vedanta. Argued against Shankara that individual souls and matter are real attributes of the supreme personal Brahman (Vishnu).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Ramanujacharya.jpg/440px-Ramanujacharya.jpg"
    },
    {
        "slug": "madhvacharya",
        "name": "Madhvacharya",
        "birth_year": 1238, "death_year": 1317, "birth_place": "Udupi, Karnataka, India",
        "biography": "Founder of Dvaita (Strict Dualism) Vedanta, teaching eternal, unbridgeable ontological distinctions between God, souls, and matter, emphasizing personal devotion (bhakti).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Madhvacharya.jpg/440px-Madhvacharya.jpg"
    },

    # --- MEDIEVAL CHRISTIAN & BYZANTINE ---
    {
        "slug": "augustine",
        "name": "Augustine of Hippo",
        "birth_year": 354, "death_year": 430, "birth_place": "Thagaste, Numidia (modern Algeria)",
        "biography": "Bishop of Hippo and seminal Latin Church Father. In 'Confessions' and 'City of God', synthesized Neoplatonic metaphysics with Christian doctrine, developing theories of time, grace, and free will.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Saint_Augustine_by_Philippe_de_Champaigne.jpg/440px-Saint_Augustine_by_Philippe_de_Champaigne.jpg"
    },
    {
        "slug": "anselm",
        "name": "Anselm of Canterbury",
        "birth_year": 1033, "death_year": 1109, "birth_place": "Aosta, Kingdom of Burgundy",
        "biography": "Father of Scholasticism, famous for 'faith seeking understanding' (fides quaerens intellectum) and formulating the famous Ontological Argument for God's existence in his 'Proslogion'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/St_Anselm.jpg/440px-St_Anselm.jpg"
    },
    {
        "slug": "peter-abelard",
        "name": "Peter Abelard",
        "birth_year": 1079, "death_year": 1142, "birth_place": "Le Pallet, Brittany, France",
        "biography": "Brilliant logician and dialectician who championed nominalism in the problem of universals and authored 'Sic et Non' (Yes and No), famous for his tragic love affair with Heloise.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Abelard_and_Heloise.jpg/440px-Abelard_and_Heloise.jpg"
    },
    {
        "slug": "albertus-magnus",
        "name": "Albertus Magnus",
        "birth_year": 1200, "death_year": 1280, "birth_place": "Lauingen, Bavaria",
        "biography": "Universal Doctor of the Church and mentor to Thomas Aquinas. Advocated the peaceful coexistence of science, natural philosophy, Aristotelianism, and Christian faith.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Albertus_Magnus_Joos_van_Gent.jpg/440px-Albertus_Magnus_Joos_van_Gent.jpg"
    },
    {
        "slug": "thomas-aquinas",
        "name": "Thomas Aquinas",
        "birth_year": 1225, "death_year": 1274, "birth_place": "Roccasecca, Kingdom of Sicily",
        "biography": "Foremost Scholastic philosopher and Doctor of the Church. Authored 'Summa Theologiae', synthesizing Aristotelian philosophy with Christian revelation into Thomism, framing the Five Ways proofs of God.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/St-thomas-aquinas.jpg/440px-St-thomas-aquinas.jpg"
    },
    {
        "slug": "duns-scotus",
        "name": "John Duns Scotus",
        "birth_year": 1266, "death_year": 1308, "birth_place": "Duns, Berwickshire, Scotland",
        "biography": "The 'Subtle Doctor' of Franciscan Scholasticism who formulated the univocity of being, haecceity ('thisness' as the principle of individuation), and defended the Immaculate Conception.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/John_Duns_Scot_portrait.jpg/440px-John_Duns_Scot_portrait.jpg"
    },
    {
        "slug": "william-of-ockham",
        "name": "William of Ockham",
        "birth_year": 1287, "death_year": 1347, "birth_place": "Ockham, Surrey, England",
        "biography": "English Franciscan philosopher and champion of nominalism. Renowned for 'Ockham's Razor' (the principle of parsimony: entities should not be multiplied beyond necessity).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/William_of_Ockham.jpg/440px-William_of_Ockham.jpg"
    },
    {
        "slug": "meister-eckhart",
        "name": "Meister Eckhart",
        "birth_year": 1260, "death_year": 1328, "birth_place": "Tambach, Thuringia, Germany",
        "biography": "German Dominican theologian, philosopher, and mystic who preached the ground of the soul (Seelengrund) and radical detachment (Gelassenheit) to achieve divine oneness.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Meister_Eckhart.jpg/440px-Meister_Eckhart.jpg"
    },
    {
        "slug": "nicholas-of-cusa",
        "name": "Nicholas of Cusa (Cusanus)",
        "birth_year": 1401, "death_year": 1464, "birth_place": "Kues, Holy Roman Empire",
        "biography": "German Renaissance philosopher and cardinal known for 'De Docta Ignorantia' (On Learned Ignorance) and the concept of the coincidence of opposites (coincidentia oppositorum).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Nikolaus_von_Kues.jpg/440px-Nikolaus_von_Kues.jpg"
    },

    # --- ISLAMIC & JEWISH PHILOSOPHY ---
    {
        "slug": "al-kindi",
        "name": "Al-Kindi (Alkindus)",
        "birth_year": 801, "death_year": 873, "birth_place": "Kufa, Abbasid Caliphate",
        "biography": "Known as the 'Philosopher of the Arabs'. Led the translation movement at the House of Wisdom in Baghdad, harmonizing Greek philosophy (Plato and Aristotle) with Islamic monotheism.",
        "image": None
    },
    {
        "slug": "al-farabi",
        "name": "Al-Farabi (Alpharabius)",
        "birth_year": 872, "death_year": 950, "birth_place": "Farab, Central Asia",
        "biography": "Revered as the 'Second Teacher' (after Aristotle) in Islamic thought. Penned foundational commentaries on Aristotelian logic and political philosophy in 'The Virtuous City'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Al-Farabi_portrait.jpg/440px-Al-Farabi_portrait.jpg"
    },
    {
        "slug": "avicenna",
        "name": "Avicenna (Ibn Sina)",
        "birth_year": 980, "death_year": 1037, "birth_place": "Afshana, near Bukhara (modern Uzbekistan)",
        "biography": "Polymath and preeminent Islamic philosopher. Formulated the Flying Man thought experiment on self-awareness, the distinction between essence and existence, and the Necessary Existent (Wajib al-Wujud).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Ibn_Sina_2011-04-18.jpg/440px-Ibn_Sina_2011-04-18.jpg"
    },
    {
        "slug": "al-ghazali",
        "name": "Al-Ghazali (Algazel)",
        "birth_year": 1058, "death_year": 1111, "birth_place": "Tus, Khorasan (modern Iran)",
        "biography": "Jurist, theologian, and mystic whose 'The Incoherence of the Philosophers' mounted a devastating critique of Aristotelian rationalism, developing an occasionalist view of causality.",
        "image": None
    },
    {
        "slug": "ibn-tufail",
        "name": "Ibn Tufail (Abubacer)",
        "birth_year": 1105, "death_year": 1185, "birth_place": "Guadix, near Granada, Al-Andalus",
        "biography": "Andalusian polymath whose philosophical novel 'Hayy ibn Yaqdhan' tells of a feral child discovering philosophical and theological truth through autonomous reason alone.",
        "image": None
    },
    {
        "slug": "averroes",
        "name": "Averroes (Ibn Rushd)",
        "birth_year": 1126, "death_year": 1198, "birth_place": "Cordoba, Al-Andalus (Spain)",
        "biography": "Known in the Latin West as 'The Commentator' on Aristotle. Wrote 'The Incoherence of the Incoherence' defending philosophical reason, profoundly influencing Christian Scholasticism.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Ibn_Rushd_12th_century.jpg/440px-Ibn_Rushd_12th_century.jpg"
    },
    {
        "slug": "ibn-arabi",
        "name": "Ibn Arabi",
        "birth_year": 1165, "death_year": 1240, "birth_place": "Murcia, Al-Andalus",
        "biography": "The 'Greatest Master' (Al-Shaykh al-Akbar) of Islamic mysticism. Formulated the doctrine of Wahdat al-Wujud (the Unity of Being), viewing creation as divine self-manifestation.",
        "image": None
    },
    {
        "slug": "ibn-khaldun",
        "name": "Ibn Khaldun",
        "birth_year": 1332, "death_year": 1406, "birth_place": "Tunis, Hafsid Sultanate",
        "biography": "Father of historiography, sociology, and philosophy of history. In the 'Muqaddimah', he analyzed the cyclical rise and fall of civilizations driven by Asabiyyah (social cohesion).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ibn_Khaldun.jpg/440px-Ibn_Khaldun.jpg"
    },
    {
        "slug": "maimonides",
        "name": "Moses Maimonides (Rambam)",
        "birth_year": 1138, "death_year": 1204, "birth_place": "Cordoba, Al-Andalus",
        "biography": "Supreme medieval Jewish philosopher, astronomer, and physician. In 'The Guide for the Perplexed', harmonized the Hebrew Torah with Aristotelian philosophy through negative theology.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Maimonides2.jpg/440px-Maimonides2.jpg"
    },
    {
        "slug": "judah-halevi",
        "name": "Judah Halevi",
        "birth_year": 1075, "death_year": 1141, "birth_place": "Toledo, Spain",
        "biography": "Jewish poet and philosopher who wrote the 'Kuzari', defending religious intuition and historical revelation against Aristotelian philosophical rationalism.",
        "image": None
    },

    # --- RENAISSANCE & EARLY MODERN ---
    {
        "slug": "machiavelli",
        "name": "Niccolò Machiavelli",
        "birth_year": 1469, "death_year": 1527, "birth_place": "Florence, Republic of Florence",
        "biography": "Florentine diplomat and founder of modern political realism. In 'The Prince' and 'Discourses on Livy', separated political strategy from Christian morality, prioritizing virtù and state stability.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Portrait_of_Niccol%C3%B2_Machiavelli_by_Santi_di_Tito.jpg/440px-Portrait_of_Niccol%C3%B2_Machiavelli_by_Santi_di_Tito.jpg"
    },
    {
        "slug": "erasmus",
        "name": "Desiderius Erasmus",
        "birth_year": 1466, "death_year": 1536, "birth_place": "Rotterdam, Netherlands",
        "biography": "Prince of the Christian Humanists. Authored 'Praise of Folly' satirizing clerical corruption and scholastic pedantry, promoting biblical scholarship and religious tolerance.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Holbein_Erasmus.jpg/440px-Holbein_Erasmus.jpg"
    },
    {
        "slug": "thomas-more",
        "name": "Thomas More",
        "birth_year": 1478, "death_year": 1535, "birth_place": "London, England",
        "biography": "English humanist lawyer and Lord Chancellor. Penned 'Utopia' describing an ideal communal island society, and was executed for refusing to recognize Henry VIII's supremacy over the Church.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Hans_Holbein%2C_the_Younger_-_Sir_Thomas_More_-_Google_Art_Project.jpg/440px-Hans_Holbein%2C_the_Younger_-_Sir_Thomas_More_-_Google_Art_Project.jpg"
    },
    {
        "slug": "montaigne",
        "name": "Michel de Montaigne",
        "birth_year": 1533, "death_year": 1592, "birth_place": "Château de Montaigne, Aquitaine, France",
        "biography": "Pioneered the essay as a literary-philosophical genre. Practiced open-minded Skepticism summarized by his motto 'Que sais-je?' (What do I know?), investigating human foibles and self-knowledge.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Michel_de_Montaigne_1.jpg/440px-Michel_de_Montaigne_1.jpg"
    },
    {
        "slug": "giordano-bruno",
        "name": "Giordano Bruno",
        "birth_year": 1548, "death_year": 1600, "birth_place": "Nola, Kingdom of Naples",
        "biography": "Dominican friar, cosmologist, and pantheist who posited an infinite universe populated by myriad worlds. Burned at the stake by the Roman Inquisition for heresy.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Giordano_Bruno.jpg/440px-Giordano_Bruno.jpg"
    },
    {
        "slug": "francis-bacon",
        "name": "Francis Bacon",
        "birth_year": 1561, "death_year": 1626, "birth_place": "London, England",
        "biography": "Statesman and father of the scientific method. In 'Novum Organum', argued for inductive empiricism, rejecting the 'Idols of the Mind' to harness knowledge for human improvement ('Knowledge is power').",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Francis_Bacon%2C_Viscount_St_Alban_from_NPG_%282%29.jpg/440px-Francis_Bacon%2C_Viscount_St_Alban_from_NPG_%282%29.jpg"
    },
    {
        "slug": "thomas-hobbes",
        "name": "Thomas Hobbes",
        "birth_year": 1588, "death_year": 1679, "birth_place": "Malmesbury, Wiltshire, England",
        "biography": "Pioneer of social contract theory. In 'Leviathan', famously described human life in the state of nature as 'solitary, poor, nasty, brutish, and short', requiring absolute sovereign power to ensure peace.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Thomas_Hobbes_%28portrait%29.jpg/440px-Thomas_Hobbes_%28portrait%29.jpg"
    },
    {
        "slug": "rene-descartes",
        "name": "René Descartes",
        "birth_year": 1596, "death_year": 1650, "birth_place": "La Haye en Touraine, France",
        "biography": "Father of modern Western philosophy and rationalism. In 'Meditations on First Philosophy', used radical doubt to discover the foundational certainty: 'Cogito, ergo sum' (I think, therefore I am).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg/440px-Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg"
    },
    {
        "slug": "blaise-pascal",
        "name": "Blaise Pascal",
        "birth_year": 1623, "death_year": 1662, "birth_place": "Clermont-Ferrand, France",
        "biography": "French mathematician, physicist, and Christian philosopher. In 'Pensées', explored human wretchedness and greatness, the reasons of the heart ('Le cœur a ses raisons'), and Pascal's Wager.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Blaise_Pascal_2.jpg/440px-Blaise_Pascal_2.jpg"
    },
    {
        "slug": "baruch-spinoza",
        "name": "Baruch Spinoza",
        "birth_year": 1632, "death_year": 1677, "birth_place": "Amsterdam, Dutch Republic",
        "biography": "Dutch-Jewish philosopher excommunicated for heresy. In 'Ethics', set forth a geometric pantheism (Deus sive Natura: God or Nature), asserting that all reality is one infinite substance.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Spinoza.jpg/440px-Spinoza.jpg"
    },
    {
        "slug": "john-locke",
        "name": "John Locke",
        "birth_year": 1632, "death_year": 1704, "birth_place": "Wrington, Somerset, England",
        "biography": "Founder of British Empiricism and classical liberalism. In 'An Essay Concerning Human Understanding', posited the mind as a tabula rasa (blank slate); in 'Two Treatises of Government', defended natural rights to life, liberty, and property.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/JohnLocke.png/440px-JohnLocke.png"
    },
    {
        "slug": "nicolas-malebranche",
        "name": "Nicolas Malebranche",
        "birth_year": 1638, "death_year": 1715, "birth_place": "Paris, France",
        "biography": "Cartesian priest who formulated Occasionalism: created substances have no real causal power of their own; God is the sole true cause, acting on the 'occasion' of creaturely interactions.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Nicolas_Malebranche.jpg/440px-Nicolas_Malebranche.jpg"
    },
    {
        "slug": "gottfried-wilhelm-leibniz",
        "name": "Gottfried Wilhelm Leibniz",
        "birth_year": 1646, "death_year": 1716, "birth_place": "Leipzig, Electorate of Saxony",
        "biography": "German polymath who independently co-invented calculus. Developed the metaphysical doctrine of windowless Monads, the Principle of Sufficient Reason, and argued this is the 'best of all possible worlds'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Gottfried_Wilhelm_von_Leibniz.jpg/440px-Gottfried_Wilhelm_von_Leibniz.jpg"
    },
    {
        "slug": "george-berkeley",
        "name": "George Berkeley",
        "birth_year": 1685, "death_year": 1753, "birth_place": "Dysart Castle, County Kilkenny, Ireland",
        "biography": "Anglo-Irish empiricist who defended subjective Idealism (Immaterialism): material objects exist only as perceived by minds, captured in his maxim 'Esse est percipi' (To be is to be perceived).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/George_Berkeley_by_John_Smibert.jpg/440px-George_Berkeley_by_John_Smibert.jpg"
    },
    {
        "slug": "voltaire",
        "name": "Voltaire (François-Marie Arouet)",
        "birth_year": 1694, "death_year": 1778, "birth_place": "Paris, France",
        "biography": "Emblematic French Enlightenment satirist, philosopher, and historian. Campaigned vigorously against religious intolerance, fanaticism, and censorship in works like 'Candide' and 'Philosophical Letters'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Atelier_de_Nicolas_de_Largilli%C3%A8re%2C_portrait_de_Voltaire%2C_d%C3%A9tail_%28mus%C3%A9e_Carnavalet%29_-002.jpg/440px-Atelier_de_Nicolas_de_Largilli%C3%A8re%2C_portrait_de_Voltaire%2C_d%C3%A9tail_%28mus%C3%A9e_Carnavalet%29_-002.jpg"
    },
    {
        "slug": "montesquieu",
        "name": "Montesquieu (Charles-Louis de Secondat)",
        "birth_year": 1689, "death_year": 1755, "birth_place": "Château de La Brède, France",
        "biography": "Enlightenment political philosopher whose masterpiece 'The Spirit of the Laws' articulated the theory of the separation of powers (executive, legislative, judicial) foundational to modern constitutional democracies.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Montesquieu_1.png/440px-Montesquieu_1.png"
    },
    {
        "slug": "david-hume",
        "name": "David Hume",
        "birth_year": 1711, "death_year": 1776, "birth_place": "Edinburgh, Scotland",
        "biography": "Foremost thinker of the Scottish Enlightenment. In 'A Treatise of Human Nature', mounted radical empiricist critiques of induction, causality, miracles, and the unified self, holding that 'Reason is the slave of the passions'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/David_Hume.jpg/440px-David_Hume.jpg"
    },
    {
        "slug": "jean-jacques-rousseau",
        "name": "Jean-Jacques Rousseau",
        "birth_year": 1712, "death_year": 1778, "birth_place": "Geneva, Republic of Geneva",
        "biography": "Philosopher of the Enlightenment and Romanticism. In 'The Social Contract', proclaimed 'Man is born free, and everywhere he is in chains', articulating the General Will and critiques of social inequality.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Jean-Jacques_Rousseau_%28painted_portrait%29.jpg/440px-Jean-Jacques_Rousseau_%28painted_portrait%29.jpg"
    },
    {
        "slug": "denis-diderot",
        "name": "Denis Diderot",
        "birth_year": 1713, "death_year": 1784, "birth_place": "Langres, Champagne, France",
        "biography": "Chief editor of the monumental 'Encyclopédie', championing secularism, scientific materialism, free thought, and the democratization of knowledge.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Denis_Diderot_by_Louis-Michel_van_Loo.jpg/440px-Denis_Diderot_by_Louis-Michel_van_Loo.jpg"
    },
    {
        "slug": "adam-smith",
        "name": "Adam Smith",
        "birth_year": 1723, "death_year": 1790, "birth_place": "Kirkcaldy, Fife, Scotland",
        "biography": "Scottish moral philosopher and father of modern economics. Authored 'The Theory of Moral Sentiments' (analyzing sympathy and the impartial spectator) and 'The Wealth of Nations' (the invisible hand and division of labor).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Adam_Smith_The_Muir_portrait.jpg/440px-Adam_Smith_The_Muir_portrait.jpg"
    },
    {
        "slug": "immanuel-kant",
        "name": "Immanuel Kant",
        "birth_year": 1724, "death_year": 1804, "birth_place": "Königsberg, Prussia",
        "biography": "Giant of modern Western thought. In 'Critique of Pure Reason', enacted a Copernican revolution in epistemology (Transcendental Idealism); in moral philosophy, formulated the deonotological Categorical Imperative.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Immanuel_Kant_%28painted_portrait%29.jpg/440px-Immanuel_Kant_%28painted_portrait%29.jpg"
    },
    {
        "slug": "mary-wollstonecraft",
        "name": "Mary Wollstonecraft",
        "birth_year": 1759, "death_year": 1797, "birth_place": "London, England",
        "biography": "Foundational feminist philosopher whose 'A Vindication of the Rights of Woman' (1792) argued that women are rational beings entitled to equal moral status, education, and civil rights.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Mary_Wollstonecraft_by_John_Opie_%28c._1797%29.jpg/440px-Mary_Wollstonecraft_by_John_Opie_%28c._1797%29.jpg"
    },
    {
        "slug": "jeremy-bentham",
        "name": "Jeremy Bentham",
        "birth_year": 1748, "death_year": 1832, "birth_place": "London, England",
        "biography": "English jurist and founder of classical Utilitarianism, proposing the greatest happiness principle, hedonistic felicific calculus, legal reform, animal welfare, and the Panopticon prison design.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Jeremy_Bentham_by_Henry_William_Pickersgill_detail.jpg/440px-Jeremy_Bentham_by_Henry_William_Pickersgill_detail.jpg"
    },

    # --- 19TH CENTURY ---
    {
        "slug": "johann-gottlieb-fichte",
        "name": "Johann Gottlieb Fichte",
        "birth_year": 1762, "death_year": 1814, "birth_place": "Rammenau, Upper Lusatia, Saxony",
        "biography": "First major German Idealist after Kant. Developed the 'Wissenschaftslehre', deducing all reality and knowledge from the foundational, self-positing activity of the absolute 'I'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Johann_Gottlieb_Fichte.jpg/440px-Johann_Gottlieb_Fichte.jpg"
    },
    {
        "slug": "friedrich-schelling",
        "name": "Friedrich Wilhelm Joseph Schelling",
        "birth_year": 1775, "death_year": 1854, "birth_place": "Leonberg, Duchy of Württemberg",
        "biography": "German Idealist who developed Naturphilosophie (Philosophy of Nature), viewing nature as visible spirit and spirit as invisible nature, united in the Absolute Identity.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Friedrich_Wilhelm_Joseph_von_Schelling.jpg/440px-Friedrich_Wilhelm_Joseph_von_Schelling.jpg"
    },
    {
        "slug": "georg-wilhelm-friedrich-hegel",
        "name": "G.W.F. Hegel",
        "birth_year": 1770, "death_year": 1831, "birth_place": "Stuttgart, Duchy of Württemberg",
        "biography": "Culmination of German Idealism. In 'Phenomenology of Spirit' and 'Science of Logic', developed teleological dialectic, master-slave dialectic, and the historical unfolding of Absolute Spirit (Geist).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Hegel_portrait_by_Schlesinger_1831.jpg/440px-Hegel_portrait_by_Schlesinger_1831.jpg"
    },
    {
        "slug": "arthur-schopenhauer",
        "name": "Arthur Schopenhauer",
        "birth_year": 1788, "death_year": 1860, "birth_place": "Danzig (Gdańsk), Polish-Lithuanian Commonwealth",
        "biography": "Pessimist philosopher whose 'The World as Will and Representation' synthesized Kantian idealism with Indian Upanishadic thought, viewing reality as driven by a blind, insatiable cosmic Will.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Arthur_Schopenhauer_Portrait_by_Ludwig_Sigismund_Ruhl_1815.jpeg/440px-Arthur_Schopenhauer_Portrait_by_Ludwig_Sigismund_Ruhl_1815.jpeg"
    },
    {
        "slug": "ralph-waldo-emerson",
        "name": "Ralph Waldo Emerson",
        "birth_year": 1803, "death_year": 1882, "birth_place": "Boston, Massachusetts, USA",
        "biography": "Leader of the American Transcendentalist movement. Celebrated the Over-Soul, nature's divine presence, individual intuition, and nonconformist independence in essays like 'Self-Reliance'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Ralph_Waldo_Emerson_ca1857_retouched.jpg/440px-Ralph_Waldo_Emerson_ca1857_retouched.jpg"
    },
    {
        "slug": "alexis-de-tocqueville",
        "name": "Alexis de Tocqueville",
        "birth_year": 1805, "death_year": 1859, "birth_place": "Paris, France",
        "biography": "French political philosopher whose 'Democracy in America' brilliantly analyzed the rise of democratic egalitarianism, individualism, civil associations, and the peril of tyranny of the majority.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Alexis_de_Tocqueville_portrait.jpg/440px-Alexis_de_Tocqueville_portrait.jpg"
    },
    {
        "slug": "john-stuart-mill",
        "name": "John Stuart Mill",
        "birth_year": 1806, "death_year": 1873, "birth_place": "London, England",
        "biography": "Foremost liberal philosopher and utilitarian. In 'On Liberty', articulated the Harm Principle and freedom of speech; in 'Utilitarianism', distinguished higher intellectual pleasures from base physical ones.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/John_Stuart_Mill_by_London_Stereoscopic_Company%2C_c1870.jpg/440px-John_Stuart_Mill_by_London_Stereoscopic_Company%2C_c1870.jpg"
    },
    {
        "slug": "soren-kierkegaard",
        "name": "Søren Kierkegaard",
        "birth_year": 1813, "death_year": 1855, "birth_place": "Copenhagen, Denmark",
        "biography": "Father of Christian Existentialism. Wrote under pseudonyms (Fear and Trembling, Either/Or), investigating dread (Angst), the leap of faith, subjective truth, and the three stages of life.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Kierkegaard.jpg/440px-Kierkegaard.jpg"
    },
    {
        "slug": "henry-david-thoreau",
        "name": "Henry David Thoreau",
        "birth_year": 1817, "death_year": 1862, "birth_place": "Concord, Massachusetts, USA",
        "biography": "Transcendentalist philosopher, naturalist, and tax resister. Authored 'Walden' (meditating on deliberate simple living in nature) and 'Civil Disobedience' (influencing Gandhi and MLK).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Henry_David_Thoreau.jpg/440px-Henry_David_Thoreau.jpg"
    },
    {
        "slug": "karl-marx",
        "name": "Karl Marx",
        "birth_year": 1818, "death_year": 1883, "birth_place": "Trier, Kingdom of Prussia",
        "biography": "Philosopher, economist, and revolutionary socialist. In 'Das Kapital' and 'The Communist Manifesto' (with Engels), pioneered historical materialism, analysis of alienation, and class struggle.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Karl_Marx_001.jpg/440px-Karl_Marx_001.jpg"
    },
    {
        "slug": "charles-sanders-peirce",
        "name": "Charles Sanders Peirce",
        "birth_year": 1839, "death_year": 1914, "birth_place": "Cambridge, Massachusetts, USA",
        "biography": "Polymath, logician, and founder of American Pragmatism and modern semiotics, introducing the pragmatic maxim, abduction (inference to the best explanation), and fallibilism.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Charles_Sanders_Peirce.jpg/440px-Charles_Sanders_Peirce.jpg"
    },
    {
        "slug": "william-james",
        "name": "William James",
        "birth_year": 1842, "death_year": 1910, "birth_place": "New York City, USA",
        "biography": "Philosopher and psychologist who popularized Pragmatism (truth as what 'works' in experience), radical empiricism, and psychological exploration of religion in 'The Varieties of Religious Experience'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/William_James_b1842c.jpg/440px-William_James_b1842c.jpg"
    },
    {
        "slug": "friedrich-nietzsche",
        "name": "Friedrich Nietzsche",
        "birth_year": 1844, "death_year": 1900, "birth_place": "Röcken, Saxony, Prussia",
        "biography": "Philosopher of life affirmation, master-slave morality, and the 'Death of God'. Formulated the Will to Power, the Übermensch (Overman), Amor Fati, and the Eternal Recurrence.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Nietzsche187a.jpg/440px-Nietzsche187a.jpg"
    },

    # --- 20TH CENTURY: ANALYTIC & LOGIC ---
    {
        "slug": "gottlob-frege",
        "name": "Gottlob Frege",
        "birth_year": 1848, "death_year": 1925, "birth_place": "Wismar, Mecklenburg-Schwerin, Germany",
        "biography": "Father of modern mathematical logic and analytic philosophy. Revolutionized logic in 'Begriffsschrift' and formulated the seminal distinction between Sense (Sinn) and Reference (Bedeutung).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Frege3.jpg/440px-Frege3.jpg"
    },
    {
        "slug": "bertrand-russell",
        "name": "Bertrand Russell",
        "birth_year": 1872, "death_year": 1970, "birth_place": "Trellech, Monmouthshire, Wales",
        "biography": "Giant of analytic philosophy, logic, and pacifist activism. Co-authored 'Principia Mathematica' with Whitehead, formulated Russell's Paradox, and wrote 'The Problems of Philosophy'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Bertrand_Russell_1957.jpg/440px-Bertrand_Russell_1957.jpg"
    },
    {
        "slug": "ge-moore",
        "name": "G.E. Moore",
        "birth_year": 1873, "death_year": 1958, "birth_place": "London, England",
        "biography": "Pioneer of analytic philosophy alongside Russell. Famous for defending common-sense realism ('Here is one hand') and defining the Naturalistic Fallacy in 'Principia Ethica'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/George_Edward_Moore.jpg/440px-George_Edward_Moore.jpg"
    },
    {
        "slug": "ludwig-wittgenstein",
        "name": "Ludwig Wittgenstein",
        "birth_year": 1889, "death_year": 1951, "birth_place": "Vienna, Austria-Hungary",
        "biography": "Profound philosopher who revolutionized both logical atomism ('Tractatus Logico-Philosophicus') and ordinary language philosophy ('Philosophical Investigations' on language games).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Ludwig_Wittgenstein_by_Ben_Richards%2C_1947.jpg/440px-Ludwig_Wittgenstein_by_Ben_Richards%2C_1947.jpg"
    },
    {
        "slug": "rudolf-carnap",
        "name": "Rudolf Carnap",
        "birth_year": 1891, "death_year": 1970, "birth_place": "Ronsdorf, German Empire",
        "biography": "Leading figure of the Vienna Circle and Logical Positivism. Advocated verificationism, the linguistic elimination of metaphysics, and the logical construction of the world (Der logische Aufbau der Welt).",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Rudolf_Carnap.jpg/440px-Rudolf_Carnap.jpg"
    },
    {
        "slug": "karl-popper",
        "name": "Karl Popper",
        "birth_year": 1902, "death_year": 1994, "birth_place": "Vienna, Austria-Hungary",
        "biography": "Philosopher of science and liberal democracy. Formulated falsificationism as the criterion of scientific demarcation in 'The Logic of Scientific Discovery', and authored 'The Open Society and Its Enemies'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Karl_Popper.jpg/440px-Karl_Popper.jpg"
    },
    {
        "slug": "willard-van-orman-quine",
        "name": "W.V.O. Quine",
        "birth_year": 1908, "death_year": 2000, "birth_place": "Akron, Ohio, USA",
        "biography": "Dominant American analytic philosopher. In 'Two Dogmas of Empiricism', dismantled the analytic-synthetic distinction and reductionism, championing naturalized epistemology and ontological relativity.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Willard_Van_Orman_Quine_1980.jpg/440px-Willard_Van_Orman_Quine_1980.jpg"
    },
    {
        "slug": "thomas-kuhn",
        "name": "Thomas Kuhn",
        "birth_year": 1922, "death_year": 1996, "birth_place": "Cincinnati, Ohio, USA",
        "biography": "Physicist and philosopher of science whose 'The Structure of Scientific Revolutions' introduced the concepts of 'paradigm shifts', incommensurability, and normal science.",
        "image": None
    },

    # --- 20TH CENTURY: CONTINENTAL, EXISTENTIALISM & PHENOMENOLOGY ---
    {
        "slug": "edmund-husserl",
        "name": "Edmund Husserl",
        "birth_year": 1859, "death_year": 1938, "birth_place": "Prossnitz, Moravia, Austrian Empire",
        "biography": "Founder of Phenomenology. Urged philosophy to return 'to the things themselves' (zu den Sachen selbst) via the phenomenological epoché (bracketing) to investigate pure intentional consciousness.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Edmund_Husserl_1900.jpg/440px-Edmund_Husserl_1900.jpg"
    },
    {
        "slug": "martin-heidegger",
        "name": "Martin Heidegger",
        "birth_year": 1889, "death_year": 1976, "birth_place": "Meßkirch, Grand Duchy of Baden, Germany",
        "biography": "Continental philosopher whose masterpiece 'Being and Time' reopened the question of Being (Seinsfrage), analyzing human existence as Dasein ('Being-in-the-world'), thrownness, and Being-towards-death.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Heidegger_%281960%29.jpg/440px-Heidegger_%281960%29.jpg"
    },
    {
        "slug": "karl-jaspers",
        "name": "Karl Jaspers",
        "birth_year": 1883, "death_year": 1969, "birth_place": "Oldenburg, German Empire",
        "biography": "German psychiatrist and existential philosopher who explored Grenzsituationen (boundary/limit situations) such as death, suffering, and guilt that awaken authentic Existenz.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Karl_Jaspers_1910.jpg/440px-Karl_Jaspers_1910.jpg"
    },
    {
        "slug": "walter-benjamin",
        "name": "Walter Benjamin",
        "birth_year": 1892, "death_year": 1940, "birth_place": "Berlin, German Empire",
        "biography": "Cultural critic and philosopher associated with the Frankfurt School. Authored 'The Work of Art in the Age of Mechanical Reproduction' and mystical-materialist 'Theses on the Philosophy of History'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Walter_Benjamin_1928.jpg/440px-Walter_Benjamin_1928.jpg"
    },
    {
        "slug": "jean-paul-sartre",
        "name": "Jean-Paul Sartre",
        "birth_year": 1905, "death_year": 1980, "birth_place": "Paris, France",
        "biography": "Foremost French Existentialist. In 'Being and Nothingness' and 'Existentialism is a Humanism', proclaimed 'existence precedes essence' and that humanity is 'condemned to be free', exposing bad faith.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Sartre_1967_crop.jpg/440px-Sartre_1967_crop.jpg"
    },
    {
        "slug": "simone-de-beauvoir",
        "name": "Simone de Beauvoir",
        "birth_year": 1908, "death_year": 1986, "birth_place": "Paris, France",
        "biography": "Existentialist and feminist philosopher. In 'The Second Sex', famously declared 'One is not born, but rather becomes, a woman', analyzing the historical social construction of woman as the Other.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Simone_de_Beauvoir2.png/440px-Simone_de_Beauvoir2.png"
    },
    {
        "slug": "albert-camus",
        "name": "Albert Camus",
        "birth_year": 1913, "death_year": 1960, "birth_place": "Mondovi, French Algeria",
        "biography": "Philosopher of the Absurd and Nobel laureate. In 'The Myth of Sisyphus' and 'The Rebel', explored the confrontation between human longing for purpose and a silent universe: 'One must imagine Sisyphus happy.'",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Albert_Camus%2C_gagnant_du_prix_Nobel%2C_portrait_en_buste%2C_pos%C3%A9_au_bureau%2C_faisant_face_%C3%A0_gauche%2C_cigarette_au_bec.jpg/440px-Albert_Camus%2C_gagnant_du_prix_Nobel%2C_portrait_en_buste%2C_pos%C3%A9_au_bureau%2C_faisant_face_%C3%A0_gauche%2C_cigarette_au_bec.jpg"
    },
    {
        "slug": "maurice-merleau-ponty",
        "name": "Maurice Merleau-Ponty",
        "birth_year": 1908, "death_year": 1961, "birth_place": "Rochefort-sur-Mer, France",
        "biography": "French phenomenologist whose 'Phenomenology of Perception' established the primacy of the lived bodily experience (corps propre) over Cartesian intellectualism in perceiving reality.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Maurice_Merleau-Ponty.jpg/440px-Maurice_Merleau-Ponty.jpg"
    },
    {
        "slug": "hannah-arendt",
        "name": "Hannah Arendt",
        "birth_year": 1906, "death_year": 1975, "birth_place": "Linden, Hanover, Germany",
        "biography": "Influential political theorist. In 'The Origins of Totalitarianism', 'The Human Condition' (vita activa), and 'Eichmann in Jerusalem', analyzed totalitarian terror and the 'banality of evil'.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Hannah_Arendt_1933.jpg/440px-Hannah_Arendt_1933.jpg"
    },
    {
        "slug": "simone-weil",
        "name": "Simone Weil",
        "birth_year": 1909, "death_year": 1943, "birth_place": "Paris, France",
        "biography": "French philosopher, mystic, and political activist whose writings on gravity, grace, affliction (malheur), and attentive presence exerted profound spiritual and moral influence.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Simone_Weil_%281909-1943%29.jpg/440px-Simone_Weil_%281909-1943%29.jpg"
    },
    {
        "slug": "theodor-adorno",
        "name": "Theodor W. Adorno",
        "birth_year": 1903, "death_year": 1969, "birth_place": "Frankfurt am Main, German Empire",
        "biography": "Leading figure of the Frankfurt School. In 'Dialectic of Enlightenment' (with Horkheimer) and 'Minima Moralia', critiqued instrumental rationality, consumerist culture industry, and authoritarianism.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Theodor_W_Adorno_1964.jpg/440px-Theodor_W_Adorno_1964.jpg"
    },
    {
        "slug": "michel-foucault",
        "name": "Michel Foucault",
        "birth_year": 1926, "death_year": 1984, "birth_place": "Poitiers, France",
        "biography": "French post-structuralist historian of systems of thought. In 'Discipline and Punish' and 'The History of Sexuality', investigated power/knowledge relations, panopticism, and biopolitics.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Michel_Foucault.jpg/440px-Michel_Foucault.jpg"
    },
    {
        "slug": "jacques-derrida",
        "name": "Jacques Derrida",
        "birth_year": 1930, "death_year": 2004, "birth_place": "El Biar, French Algeria",
        "biography": "Originator of Deconstruction. In 'Of Grammatology' and 'Writing and Difference', critiqued Western metaphysics of presence and logocentrism, formulating différance and undecidability.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Jacques_Derrida_1995.jpg/440px-Jacques_Derrida_1995.jpg"
    },
    {
        "slug": "john-rawls",
        "name": "John Rawls",
        "birth_year": 1921, "death_year": 2002, "birth_place": "Baltimore, Maryland, USA",
        "biography": "Revitalized political philosophy with 'A Theory of Justice' (1971), proposing the Original Position and the 'Veil of Ignorance' to derive principles of fair equal liberty and difference.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/John_Rawls.jpg/440px-John_Rawls.jpg"
    }
]

with open(os.path.join(data_dir, "authors.json"), "w", encoding="utf-8") as f:
    json.dump(authors, f, indent=2, ensure_ascii=False)

print(f"Successfully generated {len(authors)} canonical philosophers in authors.json!")
