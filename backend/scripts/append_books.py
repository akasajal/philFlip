import json
import os

books_path = os.path.join(os.path.dirname(__file__), "..", "data", "books.json")
with open(books_path, "r", encoding="utf-8") as f:
    books = json.load(f)

existing = {b["slug"] for b in books}

more_books = [
    {"slug": "crito-plato", "title": "Crito", "published_year": -399, "summary": "Plato's dialogue on civic duty, social contract, and the rule of law, in which Socrates refuses to escape prison."},
    {"slug": "menexenus-plato", "title": "Meno", "published_year": -385, "summary": "Plato's dialogue on whether virtue can be taught, containing the doctrine of recollection (Anamnesis) and the geometry slave-boy demonstration."},
    {"slug": "gorgias-plato", "title": "Gorgias", "published_year": -380, "summary": "Plato's inquiry into rhetoric, justice, and the philosophical life versus political tyranny and demagoguery."},
    {"slug": "theaetetus-plato", "title": "Theaetetus", "published_year": -369, "summary": "Plato's major epistemological dialogue examining three definitions of knowledge, concluding that knowledge is justified true belief (with caveats)."},
    {"slug": "categories-aristotle", "title": "Categories", "published_year": -350, "summary": "Aristotle's foundational work of logic and ontology, analyzing the ten ways beings can be predicated (substance, quantity, quality, relation, etc.)."},
    {"slug": "de-anima-aristotle", "title": "De Anima (On the Soul)", "published_year": -350, "summary": "Aristotle's philosophical psychology, defining the soul as the form (entelechy) of an organic body capable of life, thought, and sensation."},
    {"slug": "prior-analytics-aristotle", "title": "Prior Analytics", "published_year": -350, "summary": "Aristotle's invention of formal deductive syllogistic logic, the foundation of logical theory for over two millennia."},
    {"slug": "on-the-shortness-of-life-seneca", "title": "On the Shortness of Life (De Brevitate Vitae)", "published_year": 49, "summary": "Seneca's moral essay arguing that life is long enough if well spent, criticizing people who squander existence on frivolous distractions."},
    {"slug": "on-anger-seneca", "title": "On Anger (De Ira)", "published_year": 52, "summary": "Seneca's psychological treatise examining the destructive, irrational nature of anger and presenting Stoic remedies for emotional mastery."},
    {"slug": "discourses-epictetus", "title": "Discourses of Epictetus", "published_year": 108, "summary": "Four surviving books of lectures recorded by Arrian, containing Epictetus's oral teachings on freedom, providence, and moral training."},
    {"slug": "hymn-to-zeus-cleanthes", "title": "Hymn to Zeus", "published_year": -250, "summary": "Cleanthes's sublime Stoic poem praising the divine cosmic Reason and universal law that harmonizes the universe."},
    {"slug": "critique-of-practical-reason-kant", "title": "Critique of Practical Reason", "published_year": 1788, "summary": "Kant's second Critique, examining moral freedom, the autonomy of the will, and practical postulates of God and immortality."},
    {"slug": "prolegomena-to-any-future-metaphysics-kant", "title": "Prolegomena to Any Future Metaphysics", "published_year": 1783, "summary": "Kant's concise summary of his critical philosophy, clarifying synthetic a priori judgments and the Copernican revolution in philosophy."},
    {"slug": "perpetual-peace-kant", "title": "Perpetual Peace: A Philosophical Sketch", "published_year": 1795, "summary": "Kant's visionary political proposal for a federation of free constitutional republics to abolish international warfare."},
    {"slug": "the-birth-of-tragedy-nietzsche", "title": "The Birth of Tragedy", "published_year": 1872, "summary": "Nietzsche's debut work exploring Greek drama through the twin artistic drives of the Apollonian (order, illusion) and Dionysian (chaos, primal ecstasy)."},
    {"slug": "human-all-too-human-nietzsche", "title": "Human, All Too Human", "published_year": 1878, "summary": "Nietzsche's 'book for free spirits', abandoning metaphysical romanticism for sharp psychological and cultural aphorisms."},
    {"slug": "the-gay-science-nietzsche", "title": "The Gay Science (Die fröhliche Wissenschaft)", "published_year": 1882, "summary": "Nietzsche's celebration of philosophical lightness, life affirmation, Amor Fati, the first proclamation of the Death of God, and the Eternal Return."},
    {"slug": "twilight-of-the-idols-nietzsche", "title": "Twilight of the Idols", "published_year": 1889, "summary": "Nietzsche's 'philosophizing with a hammer', delivering lightning critiques of Socrates, Plato, morality, and modern decadence."},
    {"slug": "the-antichrist-nietzsche", "title": "The Antichrist", "published_year": 1895, "summary": "Nietzsche's fierce polemic against Christian slave morality, ressentiment, and the historical distortion of Jesus's life by Paul."},
    {"slug": "ecce-homo-nietzsche", "title": "Ecce Homo", "published_year": 1908, "summary": "Nietzsche's audacious intellectual autobiography reflecting on his works, destiny, and the overcoming of resentment through Amor Fati."},
    {"slug": "naming-and-necessity-kripke", "title": "Naming and Necessity", "published_year": 1980, "summary": "Saul Kripke's revolutionary lectures on modal logic, rigid designators, and necessary a posteriori truths, reshaping analytic metaphysics."},
    {"slug": "word-and-object-quine", "title": "Word and Object", "published_year": 1960, "summary": "Quine's classic text on language, naturalism, the indeterminacy of translation, and the inscrutability of reference (Gavagai!)."},
    {"slug": "reasons-and-persons-parfit", "title": "Reasons and Persons", "published_year": 1984, "summary": "Derek Parfit's masterpiece on normative ethics, rationality, and Reductionist theories of personal identity over time."},
    {"slug": "the-rebel-camus", "title": "The Rebel", "published_year": 1951, "summary": "Albert Camus's philosophical treatise analyzing historical revolution, nihilism, and how metaphysical rebellion can devolve into totalitarian murder."}
]

for b in more_books:
    if b["slug"] not in existing:
        books.append(b)
        existing.add(b["slug"])

with open(books_path, "w", encoding="utf-8") as f:
    json.dump(books, f, indent=2, ensure_ascii=False)

print(f"Total Books now in books.json: {len(books)}!")
