export interface AuthorLineage {
  school: string;
  schoolSlug?: string;
  influencedBy: { name: string; slug: string }[];
  influenced: { name: string; slug: string }[];
  coreTheses: string[];
}

export const CANONICAL_LINEAGES: Record<string, AuthorLineage> = {
  socrates: {
    school: "Classical Greek Philosophy",
    schoolSlug: "classical-greek",
    influencedBy: [
      { name: "Archelaus", slug: "archelaus" },
      { name: "Anaxagoras", slug: "anaxagoras" },
    ],
    influenced: [
      { name: "Plato", slug: "plato" },
      { name: "Xenophon", slug: "xenophon" },
      { name: "Antisthenes", slug: "antisthenes" },
      { name: "Aristippus", slug: "aristippus" },
    ],
    coreTheses: ["Socratic Method (Elenchus)", "The Unexamined Life", "Virtue is Knowledge", "Intellectual Humility"],
  },
  plato: {
    school: "Platonism",
    schoolSlug: "platonism",
    influencedBy: [
      { name: "Socrates", slug: "socrates" },
      { name: "Heraclitus", slug: "heraclitus" },
      { name: "Parmenides", slug: "parmenides" },
      { name: "Pythagoras", slug: "pythagoras" },
    ],
    influenced: [
      { name: "Aristotle", slug: "aristotle" },
      { name: "Plotinus", slug: "plotinus" },
      { name: "Augustine", slug: "saint-augustine" },
    ],
    coreTheses: ["Theory of Forms", "Allegory of the Cave", "The Philosopher King", "Tripartite Soul"],
  },
  aristotle: {
    school: "Peripatetic / Aristotelianism",
    schoolSlug: "aristotelianism",
    influencedBy: [
      { name: "Plato", slug: "plato" },
      { name: "Socrates", slug: "socrates" },
    ],
    influenced: [
      { name: "Theophrastus", slug: "theophrastus" },
      { name: "Thomas Aquinas", slug: "thomas-aquinas" },
      { name: "Ibn Rushd (Averroes)", slug: "averroes" },
      { name: "Ibn Sina (Avicenna)", slug: "avicenna" },
    ],
    coreTheses: ["Hylomorphism", "The Four Causes", "Nicomachean Golden Mean", "Teleology", "Syllogistic Logic"],
  },
  seneca: {
    school: "Imperial Stoicism",
    schoolSlug: "stoicism",
    influencedBy: [
      { name: "Zeno of Citium", slug: "zeno-of-citium" },
      { name: "Chrysippus", slug: "chrysippus" },
      { name: "Attalus", slug: "attalus" },
    ],
    influenced: [
      { name: "Marcus Aurelius", slug: "marcus-aurelius" },
      { name: "Michel de Montaigne", slug: "michel-de-montaigne" },
      { name: "Baruch Spinoza", slug: "baruch-spinoza" },
    ],
    coreTheses: ["Tranquility of Mind", "On the Shortness of Life", "Dichotomy of Control", "Preparation for Adversity"],
  },
  epictetus: {
    school: "Imperial Stoicism",
    schoolSlug: "stoicism",
    influencedBy: [
      { name: "Musonius Rufus", slug: "musonius-rufus" },
      { name: "Chrysippus", slug: "chrysippus" },
    ],
    influenced: [
      { name: "Marcus Aurelius", slug: "marcus-aurelius" },
      { name: "James Stockdale", slug: "james-stockdale" },
    ],
    coreTheses: ["Internal vs External Goods", "Prohairesis (Moral Will)", "The Enchiridion (Handbook)", "Amor Fati"],
  },
  "marcus-aurelius": {
    school: "Imperial Stoicism",
    schoolSlug: "stoicism",
    influencedBy: [
      { name: "Epictetus", slug: "epictetus" },
      { name: "Rusticus", slug: "rusticus" },
    ],
    influenced: [
      { name: "Neo-Stoicism", slug: "stoicism" },
      { name: "Modern Rational Emotive Therapy", slug: "psychology" },
    ],
    coreTheses: ["The Inner Citadel", "Cosmopolitanism", "Impermanence of Glory", "Duty to the Commonwealth"],
  },
  "friedrich-nietzsche": {
    school: "Existentialism / Vitalism",
    schoolSlug: "existentialism",
    influencedBy: [
      { name: "Arthur Schopenhauer", slug: "arthur-schopenhauer" },
      { name: "Heraclitus", slug: "heraclitus" },
      { name: "Baruch Spinoza", slug: "baruch-spinoza" },
    ],
    influenced: [
      { name: "Albert Camus", slug: "albert-camus" },
      { name: "Jean-Paul Sartre", slug: "jean-paul-sartre" },
      { name: "Martin Heidegger", slug: "martin-heidegger" },
      { name: "Michel Foucault", slug: "michel-foucault" },
    ],
    coreTheses: ["Will to Power", "Übermensch", "Eternal Recurrence", "Master-Slave Morality", "Amor Fati"],
  },
  "immanuel-kant": {
    school: "German Idealism / Critical Philosophy",
    schoolSlug: "german-idealism",
    influencedBy: [
      { name: "David Hume", slug: "david-hume" },
      { name: "Jean-Jacques Rousseau", slug: "jean-jacques-rousseau" },
      { name: "Gottfried Wilhelm Leibniz", slug: "leibniz" },
    ],
    influenced: [
      { name: "GWF Hegel", slug: "gwf-hegel" },
      { name: "Arthur Schopenhauer", slug: "arthur-schopenhauer" },
      { name: "John Rawls", slug: "john-rawls" },
    ],
    coreTheses: ["Categorical Imperative", "Transcendental Idealism", "Synthetic A Priori", "Phenomena vs Noumena"],
  },
  "gwf-hegel": {
    school: "German Idealism",
    schoolSlug: "german-idealism",
    influencedBy: [
      { name: "Immanuel Kant", slug: "immanuel-kant" },
      { name: "Spinoza", slug: "baruch-spinoza" },
      { name: "Heraclitus", slug: "heraclitus" },
    ],
    influenced: [
      { name: "Karl Marx", slug: "karl-marx" },
      { name: "Søren Kierkegaard", slug: "soren-kierkegaard" },
      { name: "Slavoj Žižek", slug: "slavoj-zizek" },
    ],
    coreTheses: ["Dialectical Method (Thesis-Antithesis-Synthesis)", "Master-Slave Dialectic", "Geist (World Spirit)", "Historicist Reason"],
  },
  "arthur-schopenhauer": {
    school: "German Pessimism / Voluntarism",
    schoolSlug: "pessimism",
    influencedBy: [
      { name: "Immanuel Kant", slug: "immanuel-kant" },
      { name: "The Upanishads", slug: "upanishads" },
      { name: "Plato", slug: "plato" },
    ],
    influenced: [
      { name: "Friedrich Nietzsche", slug: "friedrich-nietzsche" },
      { name: "Ludwig Wittgenstein", slug: "ludwig-wittgenstein" },
      { name: "Sigmund Freud", slug: "sigmund-freud" },
    ],
    coreTheses: ["The World as Will and Representation", "Metaphysical Pessimism", "Aesthetic Contemplation as Release"],
  },
  "jean-paul-sartre": {
    school: "French Existentialism",
    schoolSlug: "existentialism",
    influencedBy: [
      { name: "Martin Heidegger", slug: "martin-heidegger" },
      { name: "Edmund Husserl", slug: "edmund-husserl" },
      { name: "Karl Marx", slug: "karl-marx" },
    ],
    influenced: [
      { name: "Simone de Beauvoir", slug: "simone-de-beauvoir" },
      { name: "Frantz Fanon", slug: "frantz-fanon" },
    ],
    coreTheses: ["Existence Precedes Essence", "Condemned to Be Free", "Bad Faith (Mauvaise Foi)", "Being-for-Itself vs In-Itself"],
  },
  "albert-camus": {
    school: "Absurdism",
    schoolSlug: "absurdism",
    influencedBy: [
      { name: "Friedrich Nietzsche", slug: "friedrich-nietzsche" },
      { name: "Søren Kierkegaard", slug: "soren-kierkegaard" },
    ],
    influenced: [
      { name: "Modern Absurdist Literature", slug: "literature" },
      { name: "Post-War Humanism", slug: "humanism" },
    ],
    coreTheses: ["The Absurd Condition", "The Myth of Sisyphus", "Metaphysical Revolt", "Invincible Summer"],
  },
  "simone-de-beauvoir": {
    school: "Existential Feminism",
    schoolSlug: "existentialism",
    influencedBy: [
      { name: "GWF Hegel", slug: "gwf-hegel" },
      { name: "Jean-Paul Sartre", slug: "jean-paul-sartre" },
      { name: "Karl Marx", slug: "karl-marx" },
    ],
    influenced: [
      { name: "Judith Butler", slug: "judith-butler" },
      { name: "Second-Wave Feminism", slug: "feminism" },
    ],
    coreTheses: ["The Second Sex", "Ethics of Ambiguity", "The Other in Gender Construction"],
  },
  "david-hume": {
    school: "Scottish Enlightenment / Empiricism",
    schoolSlug: "empiricism",
    influencedBy: [
      { name: "John Locke", slug: "john-locke" },
      { name: "George Berkeley", slug: "george-berkeley" },
    ],
    influenced: [
      { name: "Immanuel Kant", slug: "immanuel-kant" },
      { name: "Adam Smith", slug: "adam-smith" },
      { name: "Logical Positivism", slug: "analytic-philosophy" },
    ],
    coreTheses: ["Problem of Induction", "Bundle Theory of the Self", "Is-Ought Problem", "Mitigated Skepticism"],
  },
  "baruch-spinoza": {
    school: "Early Modern Rationalism / Monism",
    schoolSlug: "rationalism",
    influencedBy: [
      { name: "René Descartes", slug: "rene-descartes" },
      { name: "Maimonides", slug: "maimonides" },
      { name: "Stoicism", slug: "stoicism" },
    ],
    influenced: [
      { name: "Gottfried Leibniz", slug: "leibniz" },
      { name: "GWF Hegel", slug: "gwf-hegel" },
      { name: "Albert Einstein", slug: "albert-einstein" },
    ],
    coreTheses: ["Substance Monism (Deus sive Natura)", "Geometric Method of Ethics", "Conatus (Drive to Persist)", "Intellectual Love of God"],
  },
  "rene-descartes": {
    school: "Continental Rationalism",
    schoolSlug: "rationalism",
    influencedBy: [
      { name: "Augustine", slug: "saint-augustine" },
      { name: "Scholasticism", slug: "scholasticism" },
    ],
    influenced: [
      { name: "Baruch Spinoza", slug: "baruch-spinoza" },
      { name: "Gottfried Leibniz", slug: "leibniz" },
      { name: "John Locke", slug: "john-locke" },
    ],
    coreTheses: ["Cogito, Ergo Sum", "Methodological Doubt", "Mind-Body Dualism", "Cartesian Foundationalism"],
  },
  "ludwig-wittgenstein": {
    school: "Analytic Philosophy / Philosophy of Language",
    schoolSlug: "analytic-philosophy",
    influencedBy: [
      { name: "Gottlob Frege", slug: "gottlob-frege" },
      { name: "Bertrand Russell", slug: "bertrand-russell" },
      { name: "Arthur Schopenhauer", slug: "arthur-schopenhauer" },
    ],
    influenced: [
      { name: "Vienna Circle", slug: "logical-positivism" },
      { name: "Gilbert Ryle", slug: "gilbert-ryle" },
      { name: "Ordinary Language Philosophy", slug: "language-philosophy" },
    ],
    coreTheses: ["Picture Theory of Language", "Language Games (Sprachspiele)", "Forms of Life", "Limits of Language are Limits of My World"],
  },
  laozi: {
    school: "Classical Daoism",
    schoolSlug: "daoism",
    influencedBy: [
      { name: "Ancient Chinese Shamanic cosmology", slug: "early-chinese" },
    ],
    influenced: [
      { name: "Zhuangzi", slug: "zhuangzi" },
      { name: "Chan Buddhism", slug: "chan-buddhism" },
      { name: "Neo-Daoism", slug: "daoism" },
    ],
    coreTheses: ["Wu Wei (Effortless Action)", "The Unnamable Dao", "Softness Overcomes Hardness", "Return to the Uncarved Block (Pu)"],
  },
  zhuangzi: {
    school: "Classical Daoism",
    schoolSlug: "daoism",
    influencedBy: [
      { name: "Laozi", slug: "laozi" },
    ],
    influenced: [
      { name: "Zen / Chan Buddhism", slug: "zen" },
      { name: "Chinese Poetic Tradition", slug: "chinese-philosophy" },
    ],
    coreTheses: ["The Butterfly Dream (Epistemic Relativism)", "Transformation of Things", "Uselessness as the Greatest Utility", "Carefree Wandering (Xiaoyaoyou)"],
  },
  confucius: {
    school: "Confucianism (Ruism)",
    schoolSlug: "confucianism",
    influencedBy: [
      { name: "Duke of Zhou", slug: "duke-of-zhou" },
      { name: "Classic of Poetry", slug: "shijing" },
    ],
    influenced: [
      { name: "Mencius", slug: "mencius" },
      { name: "Xunzi", slug: "xunzi" },
      { name: "Zhu Xi", slug: "zhu-xi" },
    ],
    coreTheses: ["Ren (Benevolence / Human-Heartedness)", "Li (Ritual Propriety)", "Xiao (Filial Piety)", "The Junzi (Exemplary Person)"],
  },
  mencius: {
    school: "Confucianism",
    schoolSlug: "confucianism",
    influencedBy: [
      { name: "Confucius", slug: "confucius" },
      { name: "Zisi", slug: "zisi" },
    ],
    influenced: [
      { name: "Neo-Confucianism", slug: "neo-confucianism" },
      { name: "Wang Yangming", slug: "wang-yangming" },
    ],
    coreTheses: ["Original Goodness of Human Nature (Xingshan)", "Four Sprouts of Virtue", "Right of Revolution (Mandate of Heaven)"],
  },
};

export function getAuthorLineage(slug: string): AuthorLineage | null {
  return CANONICAL_LINEAGES[slug] ?? null;
}
