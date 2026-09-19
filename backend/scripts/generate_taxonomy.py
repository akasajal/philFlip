import json
import os

data_dir = os.path.join(os.path.dirname(__file__), "..", "data")
os.makedirs(data_dir, exist_ok=True)

schools = [
    # --- Ancient Greek & Roman ---
    {"slug": "milesian-school", "name": "Milesian School", "description": "Early Pre-Socratic material monists who sought the arche (first principle) of the cosmos (Thales, Anaximander, Anaximenes)."},
    {"slug": "pythagoreanism", "name": "Pythagoreanism", "description": "Metaphysical school positing that number, mathematical proportion, and musical harmony govern reality and the transmigration of souls."},
    {"slug": "heracliteanism", "name": "Heracliteanism", "description": "Philosophy of constant flux, strife, and the unity of opposites governed by the cosmic Logos ('Everything flows')."},
    {"slug": "eleatic-school", "name": "Eleatic School", "description": "Pre-Socratic school asserting the strict unity, unchanging nature, and eternal existence of Being, rejecting sensory illusion (Parmenides, Zeno)."},
    {"slug": "atomism", "name": "Atomism", "description": "Materialist doctrine that reality consists of indivisible particles (atoms) moving through the void (Democritus, Leucippus, later Epicurus)."},
    {"slug": "sophism", "name": "Sophism", "description": "Intellectual movement emphasizing rhetoric, epistemic relativism, and the distinction between physis (nature) and nomos (convention) (Protagoras, Gorgias)."},
    {"slug": "platonism", "name": "Platonism", "description": "Philosophy of ideal Forms, the immortal soul, dialectic inquiry, and the Good as the ultimate transcendent reality."},
    {"slug": "aristotelianism", "name": "Aristotelianism (Peripatetic)", "description": "Empirical teleological philosophy emphasizing hylomorphism (matter and form), four causes, virtue ethics, and categorical logic."},
    {"slug": "cynicism", "name": "Cynicism", "description": "Ascetic philosophy advocating a life lived purely in accord with nature, rejecting social conventions, wealth, and artificial desires (Diogenes, Antisthenes)."},
    {"slug": "cyrenaicism", "name": "Cyrenaicism", "description": "Sensualist hedonism founded by Aristippus of Cyrene, holding that immediate physical pleasure is the supreme good."},
    {"slug": "epicureanism", "name": "Epicureanism", "description": "Materialist philosophy seeking ataraxia (tranquility of mind) and aponia (absence of bodily pain) through rational pleasure, friendship, and freedom from superstition."},
    {"slug": "stoicism", "name": "Stoicism", "description": "Hellenistic philosophy holding that virtue is the sole good, living in accordance with Nature and Reason, and cultivating tranquility through emotional mastery."},
    {"slug": "pyrrhonism", "name": "Pyrrhonism (Skepticism)", "description": "Radical skepticism practicing epoche (suspension of judgment) on all non-evident matters to achieve mental peace (ataraxia) (Pyrrho, Sextus Empiricus)."},
    {"slug": "academic-skepticism", "name": "Academic Skepticism", "description": "Middle and New Platonic Academy tradition arguing that definitive knowledge of truth is unattainable, relying instead on probability (Arcesilaus, Carneades)."},
    {"slug": "neoplatonism", "name": "Neoplatonism", "description": "Mystical metaphysical system describing the emanation of all reality from the transcendent 'One', through the Intellect (Nous) and World-Soul (Plotinus, Proclus)."},

    # --- Eastern Traditions ---
    {"slug": "advaita-vedanta", "name": "Advaita Vedanta", "description": "Non-dualist Indian philosophy holding that the individual soul (Atman) and ultimate cosmic reality (Brahman) are identical, with the empirical world being Maya (Shankara)."},
    {"slug": "samkhya", "name": "Samkhya", "description": "Dualist Indian system positing two ultimate, uncreated realities: Purusha (pure consciousness) and Prakriti (matter/nature) (Kapila)."},
    {"slug": "yoga-philosophy", "name": "Yoga Philosophy", "description": "Systematized spiritual psychology based on Patanjali's Yoga Sutras, outlining the eightfold path (Ashtanga) to quiet mental fluctuations and attain liberation (Kaivalya)."},
    {"slug": "nyaya", "name": "Nyaya", "description": "School of Indian epistemology and logic establishing valid sources of knowledge (pramanas): perception, inference, comparison, and testimony."},
    {"slug": "vaisheshika", "name": "Vaisheshika", "description": "Indian metaphysical atomism asserting that all physical reality decomposes into distinct categories (padarthas) and eternal atoms (Kanada)."},
    {"slug": "mimamsa", "name": "Mimamsa", "description": "Orthodox Indian school focusing on the exegesis of Vedic ritual injunctions, dharma, and the intrinsic validity of cognition."},
    {"slug": "theravada-buddhism", "name": "Theravada Buddhism", "description": "Early Buddhist tradition centered on the Four Noble Truths, the Eightfold Path, dependent origination (Pratityasamutpada), non-self (Anatta), and Nirvana."},
    {"slug": "madhyamaka", "name": "Madhyamaka (Middle Way)", "description": "Mahayana Buddhist school founded by Nagarjuna asserting Sunyata (emptiness): all phenomena lack inherent existence and exist purely through dependent co-arising."},
    {"slug": "yogachara", "name": "Yogachara (Mind-Only)", "description": "Mahayana Buddhist tradition holding that external objects do not exist independently of cognition (Vijnanavada) (Vasubandhu, Asanga)."},
    {"slug": "zen-buddhism", "name": "Zen Buddhism (Chan)", "description": "Buddhist tradition emphasizing direct intuitive insight (satori), zazen meditation, and paradoxical koans over doctrinal textual study."},
    {"slug": "jainism", "name": "Jain Philosophy", "description": "Ancient Indian tradition emphasizing Ahimsa (strict non-violence), Anekantavada (multi-sidedness of truth), and Aparigraha (non-attachment) (Mahavira)."},
    {"slug": "carvaka", "name": "Carvaka (Lokayata)", "description": "Ancient Indian philosophical materialism and empiricism rejecting the supernatural, karma, afterlives, and relying solely on sensory perception."},
    {"slug": "confucianism", "name": "Confucianism (Ruism)", "description": "Ethical and social philosophy emphasizing Ren (benevolence), Li (ritual propriety), filial piety, and moral governance through cultivation of the Junzi."},
    {"slug": "neo-confucianism", "name": "Neo-Confucianism", "description": "Revival synthesizing Confucian ethics with metaphysical principles of Li (rational order) and Qi (material vital force) (Zhu Xi, Wang Yangming)."},
    {"slug": "daoism", "name": "Daoism (Taoism)", "description": "Philosophy of living in harmony with the Dao (the natural Way of the cosmos), practicing Wu Wei (effortless action) and embracing simplicity (Laozi, Zhuangzi)."},
    {"slug": "mohisim", "name": "Mohism", "description": "Ancient Chinese consequentialist philosophy advocating Jian'ai (impartial, universal care) and utilitarian social harmony (Mozi)."},
    {"slug": "legalism", "name": "Legalism (Fajia)", "description": "Pragmatic political philosophy emphasizing clear written law (Fa), statecraft (Shu), and sovereign power (Shi) (Han Feizi, Shang Yang)."},

    # --- Medieval, Islamic & Jewish ---
    {"slug": "christian-scholasticism", "name": "Christian Scholasticism", "description": "Medieval method of learning reconciling Christian theological revelation with classical Greek philosophy, especially Aristotle (Aquinas, Anselm, Abelard)."},
    {"slug": "thomism", "name": "Thomism", "description": "Philosophical and theological system of Thomas Aquinas integrating Aristotelian metaphysics with Christian doctrine, defending the harmony of faith and reason."},
    {"slug": "nominalism", "name": "Nominalism", "description": "Metaphysical doctrine denying the objective reality of universal essences, maintaining they are merely names (nomina) applied to particulars (William of Ockham)."},
    {"slug": "falsafa", "name": "Islamic Falsafa", "description": "Classical Islamic philosophy drawing deeply from Plato, Aristotle, and Neoplatonism while addressing Islamic monotheism (Avicenna, Al-Farabi, Averroes)."},
    {"slug": "illuminationism", "name": "Illuminationism (Ishraqi)", "description": "Islamic philosophical school founded by Suhrawardi viewing reality as graded degrees of Light emanating from the supreme Light of Lights."},
    {"slug": "jewish-rationalism", "name": "Jewish Rationalism", "description": "Medieval philosophical synthesis harmonizing biblical theology with Aristotelian science and metaphysics, spearheaded by Maimonides."},

    # --- Early Modern & Enlightenment ---
    {"slug": "renaissance-humanism", "name": "Renaissance Humanism", "description": "Intellectual movement celebrating classical antiquity, human dignity, secular moral philosophy, and critical philology (Erasmus, Montaigne, More)."},
    {"slug": "political-realism", "name": "Political Realism", "description": "Approach to politics grounded in power, state preservation, and real human behavior rather than moral or religious ideals (Machiavelli, Hobbes)."},
    {"slug": "rationalism", "name": "Continental Rationalism", "description": "Epistemological doctrine that intellect and innate reason, rather than sensory experience, are the fundamental source of knowledge (Descartes, Spinoza, Leibniz)."},
    {"slug": "empiricism", "name": "British Empiricism", "description": "Epistemological tradition holding that all concepts and knowledge originate in sensory experience and observation (Locke, Berkeley, Hume)."},
    {"slug": "social-contract-theory", "name": "Social Contract Theory", "description": "Political theory positing that legitimate political authority derives from an explicit or tacit agreement among individuals to leave the state of nature (Hobbes, Locke, Rousseau)."},
    {"slug": "enlightenment-philosophy", "name": "Enlightenment Philosophy", "description": "18th-century movement advocating reason, scientific inquiry, individual liberty, secularism, and democratic human rights (Voltaire, Diderot, Montesquieu, Wollstonecraft)."},
    {"slug": "transcendental-idealism", "name": "Transcendental Idealism (Kantianism)", "description": "Immanuel Kant's critical philosophy showing that human experience of things (phenomena) is conditioned by the mind's a priori categories of sensibility and understanding."},

    # --- 19th Century ---
    {"slug": "german-idealism", "name": "German Idealism", "description": "Post-Kantian movement asserting that reality is fundamentally mental, rational, or spiritual, culminated in Hegel's Absolute Spirit (Fichte, Schelling, Hegel)."},
    {"slug": "philosophical-pessimism", "name": "Philosophical Pessimism", "description": "Metaphysical view that the world is driven by an aimless, blind striving Will, resulting in inevitable suffering, best overcome through aesthetic contemplation and asceticism (Schopenhauer)."},
    {"slug": "utilitarianism", "name": "Utilitarianism", "description": "Normative ethical theory holding that the morally right action is the one that produces the greatest happiness or utility for the greatest number (Bentham, Mill)."},
    {"slug": "dialectical-materialism", "name": "Dialectical Materialism", "description": "Materialist philosophy developed by Marx and Engels asserting that human history and social consciousness are driven by dialectical economic forces and class struggle."},
    {"slug": "american-transcendentalism", "name": "Transcendentalism", "description": "19th-century American movement emphasizing personal spiritual intuition, self-reliance, nature's divine presence, and nonconformity (Emerson, Thoreau)."},
    {"slug": "pragmatism", "name": "Pragmatism", "description": "American tradition holding that the meaning and truth of an idea consist in its practical consequences, utility, and experimental verification (Peirce, James, Dewey)."},
    {"slug": "proto-existentialism", "name": "Proto-Existentialism", "description": "19th-century critiques of systematic rationalism stressing radical subjective choice, dread, faith, and the will to power (Kierkegaard, Nietzsche)."},

    # --- 20th Century & Contemporary ---
    {"slug": "phenomenology", "name": "Phenomenology", "description": "Philosophical method investigating conscious experience from the first-person perspective as it appears, free of unexamined assumptions (Husserl, Merleau-Ponty)."},
    {"slug": "existentialism", "name": "Existentialism", "description": "Philosophy asserting that 'existence precedes essence'—humans are radically free, responsible for creating their own meaning in an otherwise absurd universe (Sartre, Camus, Beauvoir)."},
    {"slug": "logical-positivism", "name": "Logical Positivism", "description": "Vienna Circle philosophy holding that only statements verifiable through empirical observation or tautological logic are cognitively meaningful (Carnap, Schlick, early Ayer)."},
    {"slug": "analytic-philosophy", "name": "Analytic Philosophy", "description": "Tradition emphasizing rigorous conceptual analysis, formal mathematical logic, and the clarification of natural language (Frege, Russell, Moore, Wittgenstein, Quine)."},
    {"slug": "ordinary-language-philosophy", "name": "Ordinary Language Philosophy", "description": "Oxford movement resolving philosophical problems by examining the nuanced everyday uses of words rather than artificial formal languages (Wittgenstein, Austin, Ryle)."},
    {"slug": "critical-theory", "name": "Critical Theory (Frankfurt School)", "description": "Interdisciplinary philosophy diagnosing modern society, consumer capitalism, technological instrumental reason, and cultural hegemony (Adorno, Horkheimer, Habermas)."},
    {"slug": "hermeneutics", "name": "Hermeneutics", "description": "Philosophy of interpretation, understanding, and historical context, arguing that human beings are fundamentally interpreting creatures (Gadamer, Ricoeur)."},
    {"slug": "post-structuralism", "name": "Post-Structuralism & Deconstruction", "description": "Critique of stable binary oppositions, master narratives, and objective linguistic meanings, examining how power shapes truth (Foucault, Derrida, Deleuze)."},
    {"slug": "virtue-ethics", "name": "Contemporary Virtue Ethics", "description": "Revival of ancient character-based ethics over deontological rules and utilitarian calculations (Anscombe, Foot, MacIntyre)."},
    {"slug": "philosophy-of-science", "name": "Philosophy of Science", "description": "Investigation into the foundations, methods, demarcation, and ontological implications of scientific theories (Popper, Kuhn, Lakatos)."}
]

themes = [
    {"slug": "virtue", "name": "Virtue & Character", "description": "The nature of moral excellence, arête, human flourishing (eudaimonia), and ethical character."},
    {"slug": "epistemology", "name": "Epistemology & Truth", "description": "The investigation of knowledge, belief, justification, skepticism, and the criteria of truth."},
    {"slug": "metaphysics", "name": "Metaphysics & Reality", "description": "Fundamental questions concerning Being, ontology, substances, time, space, and ultimate reality."},
    {"slug": "free-will-determinism", "name": "Free Will & Determinism", "description": "The conflict between human agency, moral responsibility, and causal determinism."},
    {"slug": "death-mortality", "name": "Death & Mortality", "description": "Philosophical reflections on the inevitability of death, finitude, grief, and impermanence."},
    {"slug": "freedom-liberty", "name": "Freedom & Liberty", "description": "Negative vs. positive freedom, political autonomy, civil rights, and existential choice."},
    {"slug": "reason-rationality", "name": "Reason & Rationality", "description": "The nature of logic, argumentation, cognitive faculties, and limits of rational inquiry."},
    {"slug": "morality-ethics", "name": "Morality & Duty", "description": "The foundations of right and wrong, deontology, virtue, consequentialism, and meta-ethics."},
    {"slug": "justice-fairness", "name": "Justice & Law", "description": "Distributive, retributive, and social justice; the nature of law, rights, and equality."},
    {"slug": "consciousness-mind", "name": "Consciousness & Mind", "description": "The mind-body problem, qualia, personal identity, mental states, and intentionality."},
    {"slug": "meaning-purpose", "name": "Meaning & Purpose", "description": "The search for meaning in human existence, teleology, nihilism, and the absurd."},
    {"slug": "suffering-adversity", "name": "Suffering & Adversity", "description": "The problem of pain, emotional resilience, tragic wisdom, and the endurance of hardship."},
    {"slug": "nature-cosmos", "name": "Nature & Cosmos", "description": "The natural order, cosmology, environmental philosophy, and humanity's place in nature."},
    {"slug": "language-meaning", "name": "Language & Communication", "description": "The philosophy of language, meaning, reference, semiotics, speech acts, and translation."},
    {"slug": "aesthetics-beauty", "name": "Aesthetics & Beauty", "description": "The philosophy of art, taste, beauty, the sublime, creativity, and aesthetic judgment."},
    {"slug": "political-power", "name": "Political Power & Authority", "description": "Legitimate governance, sovereignty, tyranny, statecraft, hegemony, and civil obedience."},
    {"slug": "time-impermanence", "name": "Time & Impermanence", "description": "The ontology of time, the eternal now, memory, passage, and transience."},
    {"slug": "friendship-love", "name": "Love & Friendship", "description": "Eros, philia, agape; intimacy, communion, human bonds, and ethical devotion."},
    {"slug": "happiness-eudaimonia", "name": "Happiness & Well-being", "description": "Eudaimonia, tranquility (ataraxia), contentment, psychological flourishing, and pleasure."},
    {"slug": "faith-divine", "name": "Faith & The Divine", "description": "Philosophy of religion, proofs of God, divine nature, the problem of evil, and mysticism."},
    {"slug": "doubt-skepticism", "name": "Doubt & Skepticism", "description": "Cartesian doubt, perceptual fallibility, philosophical perplexity (aporia), and critical inquiry."},
    {"slug": "the-absurd", "name": "The Absurd & Rebellion", "description": "The confrontation between human longing for meaning and the silent, indifferent universe."},
    {"slug": "power-domination", "name": "Power & Subjugation", "description": "The will to power, disciplinary power, surveillance, ideological apparatuses, and resistance."},
    {"slug": "alienation-solitude", "name": "Alienation & Solitude", "description": "Social estrangement, productive solitude, existential isolation, and the modern self."},
    {"slug": "desire-pleasure", "name": "Desire & Pleasure", "description": "Hedonism, the cycle of craving, stoic restraint, asceticism, and instinctual drives."},
    {"slug": "self-identity", "name": "The Self & Identity", "description": "Personal identity, non-self (anatta), the social self, ego, and the introspective 'I'."},
    {"slug": "strife-war", "name": "Strife & Conflict", "description": "Warfare, dialectical opposition, struggle as creator, pacifism, and conflict resolution."},
    {"slug": "technology-progress", "name": "Technology & Science", "description": "The mechanization of life, artificial intelligence, scientific paradigms, and ethical frontiers."},
    {"slug": "duty-civic-virtue", "name": "Civic Virtue & Community", "description": "The citizen's responsibility, common good, polis, republicanism, and democratic participation."},
    {"slug": "wisdom-folly", "name": "Wisdom & Self-Knowledge", "description": "The Socratic recognition of ignorance, phronesis (practical wisdom), and intellectual humility."}
]

with open(os.path.join(data_dir, "schools.json"), "w", encoding="utf-8") as f:
    json.dump(schools, f, indent=2, ensure_ascii=False)

with open(os.path.join(data_dir, "themes.json"), "w", encoding="utf-8") as f:
    json.dump(themes, f, indent=2, ensure_ascii=False)

print(f"Successfully generated {len(schools)} schools and {len(themes)} themes!")
