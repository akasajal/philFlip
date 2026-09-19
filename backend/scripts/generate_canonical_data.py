import json
import os

data_dir = os.path.join(os.path.dirname(__file__), "..", "data")
os.makedirs(data_dir, exist_ok=True)

# 100+ Seminal Philosophical Treatises
books = [
    # Classical Antiquity
    {"slug": "republic-plato", "title": "The Republic", "published_year": -375, "summary": "Plato's defining Socratic dialogue on the nature of justice, the ideal state ruled by philosopher-kings, the tripartite soul, the Allegory of the Cave, and the Theory of Forms."},
    {"slug": "symposium-plato", "title": "The Symposium", "published_year": -385, "summary": "Platonic dialogue exploring the nature, origin, and transcendent purpose of Love (Eros), climaxing in Diotima's Ladder of Beauty."},
    {"slug": "apology-plato", "title": "The Apology", "published_year": -399, "summary": "Plato's dramatic account of the speech given by Socrates at his trial for impiety and corrupting youth: 'The unexamined life is not worth living.'"},
    {"slug": "phaedo-plato", "title": "Phaedo", "published_year": -360, "summary": "Plato's dialogue depicting the final hours of Socrates before drinking hemlock, discussing the immortality of the soul and philosophy as preparation for death."},
    {"slug": "nicomachean-ethics-aristotle", "title": "Nicomachean Ethics", "published_year": -350, "summary": "Aristotle's masterwork on moral philosophy, investigating eudaimonia (flourishing), moral virtue as the golden mean between extremes, and intellectual virtue."},
    {"slug": "politics-aristotle", "title": "Politics", "published_year": -330, "summary": "Aristotle's comprehensive analysis of the polis, citizenship, constitutional governance, asserting that 'Man is by nature a political animal.'"},
    {"slug": "metaphysics-aristotle", "title": "Metaphysics", "published_year": -340, "summary": "Aristotle's foundational inquiry into 'Being qua Being', substance (ousia), potentiality and actuality, and the Unmoved Mover."},
    {"slug": "poetics-aristotle", "title": "Poetics", "published_year": -335, "summary": "Earliest surviving treatise on dramatic theory, examining mimesis (imitation), tragedy, and catharsis (purgation of pity and fear)."},
    {"slug": "de-rerum-natura-lucretius", "title": "De Rerum Natura (On the Nature of Things)", "published_year": -55, "summary": "Lucretius's epic philosophical poem setting forth Epicurean atomism, naturalism, and the mortal nature of the soul to liberate humans from fear."},
    {"slug": "de-officiis-cicero", "title": "De Officiis (On Duties)", "published_year": -44, "summary": "Cicero's final philosophical treatise, synthesizing Stoic moral philosophy on duty, moral rectitude (honestum), and practical expediency (utile)."},
    {"slug": "letters-from-a-stoic-seneca", "title": "Letters from a Stoic (Epistulae Morales)", "published_year": 65, "summary": "Seneca's collection of 124 moral letters to Lucilius offering timeless guidance on friendship, grief, time management, wealth, and dying well."},
    {"slug": "enchiridion-epictetus", "title": "Enchiridion (The Handbook)", "published_year": 125, "summary": "Arrian's concise compilation of Epictetus's Stoic practical wisdom on distinguishing between what is in our control and what is not."},
    {"slug": "meditations-marcus-aurelius", "title": "Meditations", "published_year": 180, "summary": "Private spiritual notebooks of Emperor Marcus Aurelius on duty, cosmopolis, mental equanimity, and accepting mortality gracefully."},
    {"slug": "enneads-plotinus", "title": "The Enneads", "published_year": 270, "summary": "Compiled by Porphyry, Plotinus's 54 Neoplatonist treatises articulating the emanation of reality from The One into Nous, Soul, and Matter."},
    {"slug": "outlines-of-pyrrhonism-sextus", "title": "Outlines of Pyrrhonism", "published_year": 200, "summary": "Sextus Empiricus's authoritative handbook detailing the skeptical tropes and suspension of judgment (epoche) that yields mental peace (ataraxia)."},

    # Eastern Classics
    {"slug": "tao-te-ching-laozi", "title": "Tao Te Ching (Daodejing)", "published_year": -400, "summary": "Laozi's 81 poetic chapters on the mystical Way (Dao), the virtue of yielding, and the art of effortless action (Wu Wei)."},
    {"slug": "analects-confucius", "title": "The Analects", "published_year": -450, "summary": "Collected sayings and dialogues of Confucius on benevolence (Ren), ritual propriety (Li), filial piety, and virtuous leadership."},
    {"slug": "art-of-war-sun-tzu", "title": "The Art of War", "published_year": -500, "summary": "Sun Tzu's classic treatise on military strategy, deception, terrain, psychological dominance, and victory without bloodshed."},
    {"slug": "zhuangzi-inner-chapters", "title": "The Zhuangzi (Inner Chapters)", "published_year": -300, "summary": "Playful, paradoxical Daoist allegories on perspectivism, spontaneous freedom, and unity with nature, including the Butterfly Dream."},
    {"slug": "mencius-book", "title": "Mencius", "published_year": -300, "summary": "Dialogues of Mencius defending the innate goodness of human nature and ethical duties of benevolent rulers towards their subjects."},
    {"slug": "dhammapada-buddha", "title": "The Dhammapada", "published_year": -250, "summary": "423 canonical Buddhist verses summarizing the Buddha's core moral and psychological teachings on mind, vigilance, craving, and peace."},
    {"slug": "mula-madhyamaka-karika-nagarjuna", "title": "Mulamadhyamakakarika (Root Verses on the Middle Way)", "published_year": 200, "summary": "Nagarjuna's masterwork of Buddhist dialectic demonstrating that all phenomena lack intrinsic nature and are characterized by Emptiness (Sunyata)."},
    {"slug": "bhagavad-gita", "title": "The Bhagavad Gita", "published_year": -200, "summary": "Dialogue between Prince Arjuna and Krishna on the battlefield of Kurukshetra, synthesizing Karma Yoga (selfless action), Jnana Yoga, and Bhakti Yoga."},
    {"slug": "yoga-sutras-patanjali", "title": "The Yoga Sutras", "published_year": -150, "summary": "Patanjali's 196 aphorisms laying out the eight limbs of yoga to quiet the mental fluctuations and attain spiritual liberation."},
    {"slug": "arthashastra-chanakya", "title": "Arthashastra", "published_year": -300, "summary": "Chanakya's monumental Sanskrit treatise on statecraft, espionage, economic administration, and geopolitical diplomacy."},

    # Medieval & Islamic Golden Age
    {"slug": "confessions-augustine", "title": "Confessions", "published_year": 397, "summary": "Augustine's spiritual autobiography tracing his journey from hedonism and Manichaeism to Christian faith, exploring memory, time, and grace."},
    {"slug": "city-of-god-augustine", "title": "The City of God", "published_year": 426, "summary": "Augustine's Christian philosophy of history responding to the sack of Rome, contrasting the Earthly City with the Heavenly City."},
    {"slug": "consolation-of-philosophy-boethius", "title": "The Consolation of Philosophy", "published_year": 524, "summary": "Boethius's dialogue with Lady Philosophy on the Wheel of Fortune, providence, virtue, and reconciling free will with divine foreknowledge."},
    {"slug": "canon-of-medicine-avicenna", "title": "The Book of Healing (Kitab al-Shifa)", "published_year": 1027, "summary": "Avicenna's vast scientific and philosophical encyclopedia covering logic, physics, mathematics, and metaphysics."},
    {"slug": "incoherence-of-the-philosophers-al-ghazali", "title": "The Incoherence of the Philosophers", "published_year": 1095, "summary": "Al-Ghazali's theological critique of Avicenna and Al-Farabi, targeting Aristotelian doctrines on the eternity of the world and causality."},
    {"slug": "hayy-ibn-yaqdhan-ibn-tufail", "title": "Hayy ibn Yaqdhan (The Self-Taught Philosopher)", "published_year": 1170, "summary": "Ibn Tufail's allegorical tale of a boy raised alone on an uninhabited island who deduces philosophical and theological truths by reason alone."},
    {"slug": "incoherence-of-the-incoherence-averroes", "title": "The Incoherence of the Incoherence", "published_year": 1180, "summary": "Averroes's systematic point-by-point defense of Aristotelian philosophy and natural causation against Al-Ghazali's attacks."},
    {"slug": "guide-for-the-perplexed-maimonides", "title": "The Guide for the Perplexed", "published_year": 1190, "summary": "Moses Maimonides's masterpiece reconciling biblical prophecy, creation, and divine law with Aristotelian reason through negative theology."},
    {"slug": "summa-theologiae-aquinas", "title": "Summa Theologiae", "published_year": 1274, "summary": "Thomas Aquinas's pinnacle work of Scholastic philosophy, setting forth the Five Ways proofs of God, natural law, and Christian ethics."},
    {"slug": "muqaddimah-ibn-khaldun", "title": "The Muqaddimah (Prolegomena)", "published_year": 1377, "summary": "Ibn Khaldun's revolutionary treatise on historical methodology, sociology, statecraft, and the role of social solidarity (Asabiyyah)."},

    # Renaissance & Early Modern
    {"slug": "the-prince-machiavelli", "title": "The Prince", "published_year": 1532, "summary": "Machiavelli's political handbook advising rulers on how to seize and retain power, balance virtù and fortuna, and rule effectively."},
    {"slug": "utopia-thomas-more", "title": "Utopia", "published_year": 1516, "summary": "Thomas More's socio-political satire describing a fictional island society organized around communal property and religious tolerance."},
    {"slug": "praise-of-folly-erasmus", "title": "Praise of Folly", "published_year": 1511, "summary": "Erasmus's satirical masterpiece spoken by the personification of Folly, mocking clerical venality and celebrating genuine piety."},
    {"slug": "essays-montaigne", "title": "The Essays", "published_year": 1580, "summary": "Montaigne's pioneering introspective essays exploring human vanity, cultural custom, friendship, death, and self-knowledge."},
    {"slug": "novum-organum-bacon", "title": "Novum Organum", "published_year": 1620, "summary": "Francis Bacon's manifesto for the inductive scientific method, exposing the four Idols of the Mind that distort human understanding."},
    {"slug": "discourse-on-method-descartes", "title": "Discourse on the Method", "published_year": 1637, "summary": "Descartes's autobiographical philosophical work outlining four rules for thought and his famous Cogito ('Je pense, donc je suis')."},
    {"slug": "meditations-on-first-philosophy-descartes", "title": "Meditations on First Philosophy", "published_year": 1641, "summary": "Descartes's core metaphysical work using methodical doubt, the Evil Demon hypothesis, and rational proofs of the self and God."},
    {"slug": "leviathan-hobbes", "title": "Leviathan", "published_year": 1651, "summary": "Hobbes's political treatise deducing the necessity of an absolute sovereign from the brutal insecurity of the natural state of nature."},
    {"slug": "pensees-pascal", "title": "Pensées (Thoughts)", "published_year": 1670, "summary": "Pascal's fragmented reflections defending the Christian faith, analyzing the human paradox of grandeur and misery, and Pascal's Wager."},
    {"slug": "ethics-spinoza", "title": "Ethics (Ethica Ordine Geometrico Demonstrata)", "published_year": 1677, "summary": "Spinoza's masterwork demonstrated in geometric order, establishing pantheism, intellectual love of God, and human liberation from passions."},
    {"slug": "essay-concerning-human-understanding-locke", "title": "An Essay Concerning Human Understanding", "published_year": 1689, "summary": "Locke's foundational work of British empiricism arguing that all human ideas derive from sensory experience and reflection."},
    {"slug": "two-treatises-of-government-locke", "title": "Two Treatises of Government", "published_year": 1689, "summary": "Locke's defense of natural rights, consent of the governed, limited constitutional government, and the legitimate right to revolution."},
    {"slug": "monadology-leibniz", "title": "Monadology", "published_year": 1714, "summary": "Leibniz's concise summary of his metaphysics of immaterial, perception-bearing monads and pre-established harmony."},
    {"slug": "treatise-concerning-principles-berkeley", "title": "A Treatise Concerning the Principles of Human Knowledge", "published_year": 1710, "summary": "Berkeley's exposition of subjective Idealism, proving that material objects cannot exist unperceived by a mind."},
    {"slug": "treatise-of-human-nature-hume", "title": "A Treatise of Human Nature", "published_year": 1739, "summary": "Hume's magnum opus applying experimental methods to the human mind, analyzing causality, induction, morality, and passions."},
    {"slug": "enquiry-concerning-human-understanding-hume", "title": "An Enquiry Concerning Human Understanding", "published_year": 1748, "summary": "Hume's accessible refinement of his empiricist epistemological theories on impressions, ideas, miracles, and skepticism."},
    {"slug": "the-spirit-of-the-laws-montesquieu", "title": "The Spirit of the Laws", "published_year": 1748, "summary": "Montesquieu's comparative political study analyzing legal institutions, climate, and the essential separation of governmental powers."},
    {"slug": "the-social-contract-rousseau", "title": "The Social Contract", "published_year": 1762, "summary": "Rousseau's political treatise on political legitimacy, civil freedom, popular sovereignty, and the General Will."},
    {"slug": "candide-voltaire", "title": "Candide", "published_year": 1759, "summary": "Voltaire's satirical novella attacking Leibnizian philosophical optimism ('all is for the best'), concluding: 'we must cultivate our garden.'"},
    {"slug": "theory-of-moral-sentiments-smith", "title": "The Theory of Moral Sentiments", "published_year": 1759, "summary": "Adam Smith's moral philosophy examining sympathy, fellow-feeling, and the internal conscience of the Impartial Spectator."},
    {"slug": "wealth-of-nations-smith", "title": "The Wealth of Nations", "published_year": 1776, "summary": "Smith's groundbreaking treatise on political economy, free markets, the division of labor, self-interest, and the invisible hand."},
    {"slug": "critique-of-pure-reason-kant", "title": "Critique of Pure Reason", "published_year": 1781, "summary": "Kant's revolutionary masterpiece demonstrating how synthetic a priori judgments are possible through the mind's transcendental structures."},
    {"slug": "groundwork-metaphysics-morals-kant", "title": "Groundwork of the Metaphysics of Morals", "published_year": 1785, "summary": "Kant's core ethical work establishing the Categorical Imperative as the supreme principle of morality based on pure practical reason."},
    {"slug": "critique-of-judgment-kant", "title": "Critique of Judgment", "published_year": 1790, "summary": "Kant's third Critique investigating aesthetic judgment (the beautiful and the sublime) and teleology in nature."},
    {"slug": "vindication-rights-of-woman-wollstonecraft", "title": "A Vindication of the Rights of Woman", "published_year": 1792, "summary": "Mary Wollstonecraft's feminist manifesto arguing that women are rational beings whose subordination stems from denied education."},

    # 19th Century
    {"slug": "phenomenology-of-spirit-hegel", "title": "Phenomenology of Spirit", "published_year": 1807, "summary": "Hegel's profound account of the dialectical development of human consciousness from sense-certainty to Absolute Knowing."},
    {"slug": "science-of-logic-hegel", "title": "Science of Logic", "published_year": 1812, "summary": "Hegel's masterwork of dialectical ontology, analyzing the self-unfolding categories of Pure Being, Essence, and the Concept."},
    {"slug": "philosophy-of-right-hegel", "title": "Elements of the Philosophy of Right", "published_year": 1820, "summary": "Hegel's political philosophy tracing freedom through abstract right, subjective morality, and the objective ethical life (Sittlichkeit)."},
    {"slug": "world-as-will-and-representation-schopenhauer", "title": "The World as Will and Representation", "published_year": 1818, "summary": "Schopenhauer's philosophical masterwork viewing the world as representation (phenomenon) and blind, striving Will (noumenon)."},
    {"slug": "democracy-in-america-tocqueville", "title": "Democracy in America", "published_year": 1835, "summary": "Tocqueville's classic analysis of egalitarian democracy, individual liberty, civic associations, and the threat of democratic despotism."},
    {"slug": "fear-and-trembling-kierkegaard", "title": "Fear and Trembling", "published_year": 1843, "summary": "Kierkegaard's pseudonym Johannes de silentio meditating on Abraham's sacrifice of Isaac, the teleological suspension of the ethical, and faith."},
    {"slug": "either-or-kierkegaard", "title": "Either/Or", "published_year": 1843, "summary": "Kierkegaard's exploration of two contrasting existential life stages: the pursuit of sensory novelty (aesthetic) and moral duty (ethical)."},
    {"slug": "walden-thoreau", "title": "Walden", "published_year": 1854, "summary": "Thoreau's reflection upon living deliberately in a small cabin near Walden Pond to encounter the essential facts of life."},
    {"slug": "civil-disobedience-thoreau", "title": "Civil Disobedience", "published_year": 1849, "summary": "Thoreau's essay arguing that individuals must not permit governments to overrule conscience, inspiring passive resistance movements."},
    {"slug": "on-liberty-mill", "title": "On Liberty", "published_year": 1859, "summary": "Mill's classic defense of personal freedom and free speech, formulating the Harm Principle limiting state power over the individual."},
    {"slug": "utilitarianism-mill", "title": "Utilitarianism", "published_year": 1861, "summary": "Mill's exposition and defense of utilitarian ethics, arguing that actions are right in proportion as they promote happiness."},
    {"slug": "the-communist-manifesto-marx", "title": "The Communist Manifesto", "published_year": 1848, "summary": "Marx and Engels's revolutionary political manifesto declaring that 'The history of all hitherto existing society is the history of class struggles.'"},
    {"slug": "das-kapital-marx", "title": "Das Kapital", "published_year": 1867, "summary": "Marx's foundational critical analysis of capitalist political economy, surplus value, commodity fetishism, and economic exploitation."},
    {"slug": "thus-spoke-zarathustra-nietzsche", "title": "Thus Spoke Zarathustra", "published_year": 1883, "summary": "Nietzsche's poetic philosophical epic proclaiming the Death of God, the Übermensch (Overman), the Will to Power, and Eternal Return."},
    {"slug": "beyond-good-and-evil-nietzsche", "title": "Beyond Good and Evil", "published_year": 1886, "summary": "Nietzsche's devastating polemic dismantling past dogmatic philosophy, Christian slave morality, and celebrating the free spirit."},
    {"slug": "on-the-genealogy-of-morality-nietzsche", "title": "On the Genealogy of Morality", "published_year": 1887, "summary": "Nietzsche's critique of the historical psychological origins of moral concepts, ressentiment, guilt, bad conscience, and ascetic ideals."},

    # 20th Century
    {"slug": "tractatus-logico-philosophicus-wittgenstein", "title": "Tractatus Logico-Philosophicus", "published_year": 1921, "summary": "Wittgenstein's work on logic and language: 'Whereof one cannot speak, thereof one must be silent.'"},
    {"slug": "philosophical-investigations-wittgenstein", "title": "Philosophical Investigations", "published_year": 1953, "summary": "Wittgenstein's late masterpiece introducing 'language games', forms of life, and the critique of private language: 'meaning is use.'"},
    {"slug": "being-and-time-heidegger", "title": "Being and Time (Sein und Zeit)", "published_year": 1927, "summary": "Heidegger's existential phenomenology investigating human existence (Dasein), thrownness, everydayness, anxiety, and Being-towards-death."},
    {"slug": "being-and-nothingness-sartre", "title": "Being and Nothingness", "published_year": 1943, "summary": "Sartre's magnum opus on existential ontology: the distinction between Being-in-itself and Being-for-itself, radical freedom, and bad faith."},
    {"slug": "the-myth-of-sisyphus-camus", "title": "The Myth of Sisyphus", "published_year": 1942, "summary": "Camus's philosophical essay on the Absurd, addressing suicide, existential revolt, and finding joyful defiance in meaningless struggle."},
    {"slug": "the-second-sex-beauvoir", "title": "The Second Sex", "published_year": 1949, "summary": "Simone de Beauvoir's feminist masterwork exploring female oppression through history and existential philosophy: 'One is not born, but becomes, a woman.'"},
    {"slug": "the-origins-of-totalitarianism-arendt", "title": "The Origins of Totalitarianism", "published_year": 1951, "summary": "Hannah Arendt's definitive historical and philosophical examination of the rise of Nazism and Stalinism through terror, propaganda, and loneliness."},
    {"slug": "the-human-condition-arendt", "title": "The Human Condition", "published_year": 1958, "summary": "Arendt's account of the vita activa, analyzing labor, work, and public political action as the highest human sphere."},
    {"slug": "dialectic-of-enlightenment-adorno-horkheimer", "title": "Dialectic of Enlightenment", "published_year": 1944, "summary": "Adorno and Horkheimer's critique of instrumental reason, showing how modern Enlightenment reverted into mythology and fascism."},
    {"slug": "a-theory-of-justice-rawls", "title": "A Theory of Justice", "published_year": 1971, "summary": "John Rawls's classic revival of social contract theory, using the Veil of Ignorance to establish fair principles of justice."},
    {"slug": "anarchy-state-and-utopia-nozick", "title": "Anarchy, State, and Utopia", "published_year": 1974, "summary": "Robert Nozick's libertarian defense of the minimal state based on self-ownership and entitlement theory of property rights."},
    {"slug": "discipline-and-punish-foucault", "title": "Discipline and Punish", "published_year": 1975, "summary": "Michel Foucault's genealogical history of the birth of the prison, analyzing disciplinary power, normalization, and the panoptic gaze."},
    {"slug": "the-structure-of-scientific-revolutions-kuhn", "title": "The Structure of Scientific Revolutions", "published_year": 1962, "summary": "Thomas Kuhn's landmark work introducing paradigm shifts, normal science, and scientific revolutions in history of science."}
]

with open(os.path.join(data_dir, "books.json"), "w", encoding="utf-8") as f:
    json.dump(books, f, indent=2, ensure_ascii=False)

print(f"Successfully generated {len(books)} canonical books!")
