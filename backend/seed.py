"""
PhilFlip seed script — run from the backend directory:

    py seed.py

Populates the database with:
  - 20 philosophers
  - 18 themes
  - 15 sources (books as quote sources)
  - 120+ quotes with theme associations
  - 12 ideas
  - 15 books
  - 8 stories
  - 10 historical events

Safe to run multiple times — skips rows that already exist by slug/name.
"""

import sys
import os

# Allow running from the backend directory
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.db.session import SessionLocal
from app.models.author import Author
from app.models.theme import Theme
from app.models.source import Source
from app.models.quote import Quote
from app.models.idea import Idea
from app.models.book import Book
from app.models.story import Story
from app.models.event import Event

db = SessionLocal()

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def upsert_author(slug, **kwargs):
    obj = db.query(Author).filter_by(slug=slug).first()
    if not obj:
        obj = Author(slug=slug, **kwargs)
        db.add(obj)
        db.flush()
    return obj

def upsert_theme(slug, **kwargs):
    obj = db.query(Theme).filter_by(slug=slug).first()
    if not obj:
        obj = Theme(slug=slug, **kwargs)
        db.add(obj)
        db.flush()
    return obj

def upsert_source(title, **kwargs):
    obj = db.query(Source).filter_by(title=title).first()
    if not obj:
        obj = Source(title=title, **kwargs)
        db.add(obj)
        db.flush()
    return obj

def upsert_quote(slug, **kwargs):
    obj = db.query(Quote).filter_by(slug=slug).first()
    if not obj:
        obj = Quote(slug=slug, **kwargs)
        db.add(obj)
        db.flush()
    return obj

def upsert_idea(slug, **kwargs):
    obj = db.query(Idea).filter_by(slug=slug).first()
    if not obj:
        obj = Idea(slug=slug, **kwargs)
        db.add(obj)
        db.flush()
    return obj

def upsert_book(slug, **kwargs):
    obj = db.query(Book).filter_by(slug=slug).first()
    if not obj:
        obj = Book(slug=slug, **kwargs)
        db.add(obj)
        db.flush()
    return obj

def upsert_story(slug, **kwargs):
    obj = db.query(Story).filter_by(slug=slug).first()
    if not obj:
        obj = Story(slug=slug, **kwargs)
        db.add(obj)
        db.flush()
    return obj

def upsert_event(slug, **kwargs):
    obj = db.query(Event).filter_by(slug=slug).first()
    if not obj:
        obj = Event(slug=slug, **kwargs)
        db.add(obj)
        db.flush()
    return obj

# ---------------------------------------------------------------------------
# Authors
# ---------------------------------------------------------------------------
print("Seeding authors...")

socrates = upsert_author("socrates",
    name="Socrates",
    birth_year=-470, death_year=-399,
    birth_place="Athens, Greece",
    biography="Socrates was a classical Greek philosopher credited as the founder of Western philosophy. He is known primarily through the accounts of his students, especially Plato and Xenophon, as he left no writings of his own. His method of inquiry — the Socratic method — involves asking and answering questions to stimulate critical thinking. He was tried and executed by Athens for impiety and corrupting the youth.")

plato = upsert_author("plato",
    name="Plato",
    birth_year=-428, death_year=-348,
    birth_place="Athens, Greece",
    biography="Plato was an ancient Greek philosopher, student of Socrates, and teacher of Aristotle. He founded the Academy in Athens, one of the earliest institutions of higher learning in the Western world. His works, written in the form of dialogues, explore topics including justice, beauty, equality, politics, epistemology, and metaphysics. His Theory of Forms argues that the material world is a shadow of a higher reality.")

aristotle = upsert_author("aristotle",
    name="Aristotle",
    birth_year=-384, death_year=-322,
    birth_place="Stagira, Macedonia",
    biography="Aristotle was an ancient Greek philosopher and polymath who studied under Plato and later tutored Alexander the Great. His writings encompass logic, physics, metaphysics, ethics, politics, aesthetics, and biology. He founded the Lyceum in Athens and created the first comprehensive system of Western philosophy, influencing virtually every field of human knowledge for two millennia.")

marcus_aurelius = upsert_author("marcus-aurelius",
    name="Marcus Aurelius",
    birth_year=121, death_year=180,
    birth_place="Rome, Italy",
    biography="Marcus Aurelius was Roman Emperor from 161 to 180 AD and a Stoic philosopher. His private journal, known as Meditations, was never intended for publication but became one of the great works of philosophy. Written in Greek while on military campaigns, it records his efforts to understand and apply Stoic principles to the challenges of leadership, loss, and mortality.")

seneca = upsert_author("seneca",
    name="Seneca the Younger",
    birth_year=-4, death_year=65,
    birth_place="Cordoba, Hispania",
    biography="Lucius Annaeus Seneca was a Roman Stoic philosopher, statesman, dramatist, and satirist. He served as advisor to Emperor Nero and was one of Rome's leading intellectuals. His letters and essays on Stoic philosophy remain among the most readable and direct introductions to the Stoic way of life, dealing with themes of time, death, friendship, anger, and the good life.")

epictetus = upsert_author("epictetus",
    name="Epictetus",
    birth_year=50, death_year=135,
    birth_place="Hierapolis, Phrygia",
    biography="Epictetus was a Greek Stoic philosopher who was born into slavery. He taught that philosophy is a way of life, not merely a theoretical discipline. His teachings were recorded by his student Arrian in the Discourses and summarised in the Enchiridion. His central doctrine: some things are in our control and others are not, and wisdom lies in knowing the difference.")

nietzsche = upsert_author("friedrich-nietzsche",
    name="Friedrich Nietzsche",
    birth_year=1844, death_year=1900,
    birth_place="Röcken, Prussia",
    biography="Friedrich Nietzsche was a German philosopher whose work challenged the foundations of Christianity, morality, and contemporary culture. He introduced concepts such as the Übermensch, the will to power, and eternal recurrence. His aphoristic style and radical questioning of truth and value made him one of the most influential and controversial thinkers of the modern era.")

kant = upsert_author("immanuel-kant",
    name="Immanuel Kant",
    birth_year=1724, death_year=1804,
    birth_place="Königsberg, Prussia",
    biography="Immanuel Kant was a German philosopher and one of the central figures of modern philosophy. His Critique of Pure Reason examined the limits of human knowledge and the relationship between reason and experience. His moral philosophy, centred on the categorical imperative, argued that moral duties are derived from reason alone, independent of consequences.")

descartes = upsert_author("rene-descartes",
    name="René Descartes",
    birth_year=1596, death_year=1650,
    birth_place="La Haye en Touraine, France",
    biography="René Descartes was a French philosopher, mathematician, and scientist often called the father of modern philosophy. His method of radical doubt, famously expressed in 'I think, therefore I am,' sought to find a foundation of certainty for knowledge. He made major contributions to mathematics, especially analytic geometry, and developed a mechanistic view of the natural world.")

hume = upsert_author("david-hume",
    name="David Hume",
    birth_year=1711, death_year=1776,
    birth_place="Edinburgh, Scotland",
    biography="David Hume was a Scottish philosopher and historian, a central figure of the Scottish Enlightenment and of Western philosophy generally. His empiricist philosophy questioned the basis of causality, personal identity, and the existence of God. His sceptical approach influenced Kant and laid groundwork for both modern cognitive science and analytic philosophy.")

kierkegaard = upsert_author("soren-kierkegaard",
    name="Søren Kierkegaard",
    birth_year=1813, death_year=1855,
    birth_place="Copenhagen, Denmark",
    biography="Søren Kierkegaard was a Danish philosopher, theologian, and poet widely considered the first existentialist philosopher. He emphasised the importance of subjective experience and individual choice. His works explore anxiety, despair, faith, and the relationship between the individual and God, often written under pseudonyms to present different stages of existence.")

sartre = upsert_author("jean-paul-sartre",
    name="Jean-Paul Sartre",
    birth_year=1905, death_year=1980,
    birth_place="Paris, France",
    biography="Jean-Paul Sartre was a French philosopher, playwright, novelist, and political activist, a leading figure in existentialism and phenomenology. His philosophy held that existence precedes essence — that humans first exist, and then define themselves through choices. He refused the Nobel Prize in Literature in 1964, arguing that a writer should not allow himself to become an institution.")

camus = upsert_author("albert-camus",
    name="Albert Camus",
    birth_year=1913, death_year=1960,
    birth_place="Dréan, French Algeria",
    biography="Albert Camus was a French-Algerian philosopher, author, and journalist associated with absurdism. His philosophy confronted the tension between the human need for meaning and the universe's silence. His novels, including The Stranger and The Plague, and his philosophical essay The Myth of Sisyphus, explored what it means to live in an indifferent world.")

wittgenstein = upsert_author("ludwig-wittgenstein",
    name="Ludwig Wittgenstein",
    birth_year=1889, death_year=1951,
    birth_place="Vienna, Austria-Hungary",
    biography="Ludwig Wittgenstein was an Austrian-British philosopher who worked primarily in logic, the philosophy of mathematics, and the philosophy of language. His early work in the Tractatus Logico-Philosophicus argued that language mirrors the logical structure of the world. His later Philosophical Investigations reversed many of these ideas, arguing that meaning is use.")

spinoza = upsert_author("baruch-spinoza",
    name="Baruch Spinoza",
    birth_year=1632, death_year=1677,
    birth_place="Amsterdam, Dutch Republic",
    biography="Baruch Spinoza was a Dutch philosopher who laid the groundwork for Enlightenment thinking. His Ethics, written in geometric form, argued that God and Nature are one substance. He was excommunicated from his Jewish community for his radical ideas. His work influenced countless later thinkers and is considered foundational to both secular philosophy and biblical criticism.")

mill = upsert_author("john-stuart-mill",
    name="John Stuart Mill",
    birth_year=1806, death_year=1873,
    birth_place="London, England",
    biography="John Stuart Mill was an English philosopher and economist who was the most influential liberal thinker of the nineteenth century. He developed and defended utilitarianism, the view that actions are right insofar as they promote happiness. His work On Liberty argued for individual freedom against social and political tyranny. He was also an early advocate of women's rights.")

simone_de_beauvoir = upsert_author("simone-de-beauvoir",
    name="Simone de Beauvoir",
    birth_year=1908, death_year=1986,
    birth_place="Paris, France",
    biography="Simone de Beauvoir was a French existentialist philosopher, writer, and feminist. Her landmark work The Second Sex analysed the treatment of women throughout history and laid the intellectual foundation for second-wave feminism. She argued that 'one is not born, but rather becomes, a woman,' challenging biological determinism and emphasising social construction.")

confucius = upsert_author("confucius",
    name="Confucius",
    birth_year=-551, death_year=-479,
    birth_place="Lu, China",
    biography="Confucius was a Chinese philosopher and politician of the Spring and Autumn period whose ideas profoundly influenced East Asian culture and thought. His teachings on ethics, social relationships, justice, and sincerity were later codified in the Analects by his disciples. Confucianism emphasises personal and governmental morality, correctness of social relationships, and humaneness.")

lao_tzu = upsert_author("lao-tzu",
    name="Laozi",
    birth_year=-601, death_year=-531,
    birth_place="Chu, China",
    biography="Laozi, also romanised as Lao Tzu, is the legendary author of the Tao Te Ching and the founder of Taoism. Little is known of his historical life; some scholars question whether he was a single historical person. His text describes a philosophical ideal of living in harmony with the Tao — the fundamental principle underlying the universe — through simplicity, spontaneity, and non-action.")

pascal = upsert_author("blaise-pascal",
    name="Blaise Pascal",
    birth_year=1623, death_year=1662,
    birth_place="Clermont-Ferrand, France",
    biography="Blaise Pascal was a French mathematician, physicist, philosopher, and theologian. A child prodigy, he made major contributions to mathematics and physics before undergoing a profound religious experience at age 31. His Pensées, a collection of fragments on Christian apologetics, contain some of the most penetrating observations on the human condition in all of philosophy.")

# ---------------------------------------------------------------------------
# Themes
# ---------------------------------------------------------------------------
print("Seeding themes...")

t_death = upsert_theme("death", name="Death",
    description="The inevitability of mortality and what it means for how we should live. Philosophers from Epicurus to Heidegger have argued that confronting death clearly is essential to living well.")

t_freedom = upsert_theme("freedom", name="Freedom",
    description="The nature of human freedom, whether political, existential, or metaphysical. What does it mean to be truly free, and what are its limits?")

t_virtue = upsert_theme("virtue", name="Virtue",
    description="The character traits — courage, wisdom, justice, temperance — that constitute living well. Central to ancient ethics and revived in modern virtue ethics.")

t_reason = upsert_theme("reason", name="Reason",
    description="The faculty of rational thought as the basis for knowledge, morality, and human dignity. A cornerstone of Enlightenment philosophy.")

t_happiness = upsert_theme("happiness", name="Happiness",
    description="What constitutes a flourishing human life. Aristotle's eudaimonia, Epicurus's pleasure, and the Stoic's tranquillity represent three ancient answers.")

t_knowledge = upsert_theme("knowledge", name="Knowledge",
    description="What we can know, how we know it, and what the limits of knowledge are. Epistemology is the branch of philosophy dedicated to these questions.")

t_justice = upsert_theme("justice", name="Justice",
    description="What makes a society, a law, or an action just. From Plato's Republic to Rawls's veil of ignorance, justice is philosophy's most political question.")

t_time = upsert_theme("time", name="Time",
    description="The nature of time, its passage, and our relationship to past and future. Seneca's observation that we waste time as if it were unlimited is as sharp today as it was in Rome.")

t_power = upsert_theme("power", name="Power",
    description="The nature of power, its corruptions, and its relationship to knowledge and truth. Nietzsche's will to power and Foucault's analysis of power as pervasive are defining modern views.")

t_language = upsert_theme("language", name="Language",
    description="How language shapes thought and reality. Wittgenstein argued that the limits of language are the limits of the world.")

t_self = upsert_theme("self", name="Self",
    description="What constitutes personal identity, the nature of the self, and whether there is a stable 'I' at all. From Descartes's cogito to Hume's bundle theory.")

t_meaning = upsert_theme("meaning", name="Meaning",
    description="Whether life has inherent meaning or whether meaning must be created. The central question of existentialism and absurdism.")

t_nature = upsert_theme("nature", name="Nature",
    description="Humanity's relationship to the natural world and our place within it. Also: human nature itself — what we are at our core.")

t_morality = upsert_theme("morality", name="Morality",
    description="The foundations of right and wrong, and how to act well. Every major philosophical tradition offers a different answer.")

t_beauty = upsert_theme("beauty", name="Beauty",
    description="The nature of aesthetic experience and what makes something beautiful. Is beauty objective or in the eye of the beholder?")

t_courage = upsert_theme("courage", name="Courage",
    description="The virtue of facing fear, uncertainty, and pain without retreating. Both Aristotle and the Stoics placed courage at the centre of a good life.")

t_solitude = upsert_theme("solitude", name="Solitude",
    description="The philosophical value of being alone — with oneself, with nature, with one's thoughts. Pascal observed that all human problems stem from an inability to sit quietly in a room.")

t_friendship = upsert_theme("friendship", name="Friendship",
    description="Aristotle called friendship one of the most necessary things in life. What makes a true friend, and what does friendship ask of us?")

# ---------------------------------------------------------------------------
# Sources
# ---------------------------------------------------------------------------
print("Seeding sources...")

src_meditations = upsert_source("Meditations", publication_year=180,
    notes="Marcus Aurelius's private philosophical diary, written in Greek during military campaigns.")

src_republic = upsert_source("The Republic", publication_year=-380,
    notes="Plato's dialogue on justice, the ideal city-state, and the philosopher-king.")

src_nicomachean = upsert_source("Nicomachean Ethics", publication_year=-350,
    notes="Aristotle's principal work on ethics, dedicated to his son Nicomachus.")

src_letters = upsert_source("Letters from a Stoic", publication_year=65,
    notes="Seneca's collection of 124 letters to his friend Lucilius on the art of living.")

src_discourses = upsert_source("Discourses", publication_year=108,
    notes="Arrian's transcription of Epictetus's oral teachings.")

src_enchiridion = upsert_source("Enchiridion", publication_year=125,
    notes="A short manual of Stoic ethical advice compiled by Arrian from the teachings of Epictetus.")

src_beyond_good = upsert_source("Beyond Good and Evil", publication_year=1886,
    notes="Nietzsche's critique of past philosophers and presentation of new philosophical ideals.")

src_gay_science = upsert_source("The Gay Science", publication_year=1882,
    notes="Nietzsche's work introducing the concept of the death of God and eternal recurrence.")

src_tractatus = upsert_source("Tractatus Logico-Philosophicus", publication_year=1921,
    notes="Wittgenstein's early work on the relationship between language and the world.")

src_critique = upsert_source("Critique of Pure Reason", publication_year=1781,
    notes="Kant's examination of the nature and limits of human knowledge.")

src_analects = upsert_source("The Analects", publication_year=-475,
    notes="A collection of sayings and ideas attributed to Confucius and his contemporaries.")

src_tao = upsert_source("Tao Te Ching", publication_year=-400,
    notes="The foundational text of Taoism, traditionally attributed to Laozi.")

src_pensees = upsert_source("Pensées", publication_year=1670,
    notes="Pascal's fragmented notes on Christian apologetics and the human condition.")

src_myth_sisyphus = upsert_source("The Myth of Sisyphus", publication_year=1942,
    notes="Camus's philosophical essay introducing his concept of the absurd.")

src_second_sex = upsert_source("The Second Sex", publication_year=1949,
    notes="Simone de Beauvoir's landmark study of the treatment of women throughout history.")

# ---------------------------------------------------------------------------
# Quotes
# ---------------------------------------------------------------------------
print("Seeding quotes...")

def q(slug, text, author, themes, source=None, context=None, interpretation=None, is_verified=True):
    quote = upsert_quote(slug, text=text, author_id=author.id,
        source_id=source.id if source else None,
        context=context, interpretation=interpretation,
        is_verified=is_verified)
    for theme in themes:
        if theme not in quote.themes:
            quote.themes.append(theme)
    return quote

# Marcus Aurelius
q("marcus-you-have-power", "You have power over your mind, not outside events. Realise this, and you will find strength.",
    marcus_aurelius, [t_freedom, t_self], src_meditations)

q("marcus-waste-no-more-time", "Waste no more time arguing about what a good man should be. Be one.",
    marcus_aurelius, [t_virtue, t_morality], src_meditations)

q("marcus-very-little-needed", "Very little is needed to make a happy life; it is all within yourself, in your way of thinking.",
    marcus_aurelius, [t_happiness, t_self], src_meditations)

q("marcus-loss-is-nothing-else", "Loss is nothing else but change, and change is Nature's delight.",
    marcus_aurelius, [t_death, t_nature], src_meditations)

q("marcus-obstacle-is-the-way", "The impediment to action advances action. What stands in the way becomes the way.",
    marcus_aurelius, [t_courage, t_virtue], src_meditations)

q("marcus-never-esteem-anything", "Never esteem anything as of advantage to you that will make you break your word or lose your self-respect.",
    marcus_aurelius, [t_virtue, t_morality], src_meditations)

q("marcus-dwell-on-beauty", "Dwell on the beauty of life. Watch the stars, and see yourself running with them.",
    marcus_aurelius, [t_beauty, t_nature], src_meditations)

q("marcus-accept-the-things", "Accept the things to which fate binds you, and love the people with whom fate brings you together.",
    marcus_aurelius, [t_freedom, t_happiness], src_meditations)

q("marcus-confine-yourself", "Confine yourself to the present.",
    marcus_aurelius, [t_time], src_meditations)

q("marcus-if-it-is-not-right", "If it is not right, do not do it; if it is not true, do not say it.",
    marcus_aurelius, [t_morality, t_virtue], src_meditations)

# Seneca
q("seneca-omnia-aliena", "It is not that I'm so brave that I despise death; I know it is inevitable, so I've made peace with it.",
    seneca, [t_death], src_letters)

q("seneca-time-devoured", "It is not that we have a short time to live, but that we waste a good deal of it.",
    seneca, [t_time], src_letters)

q("seneca-retreat-into-yourself", "Retire into yourself as much as you can. Associate with those who are likely to improve you.",
    seneca, [t_solitude, t_friendship], src_letters)

q("seneca-dum-differtur-vita", "While we are postponing, life speeds by.",
    seneca, [t_time, t_death], src_letters)

q("seneca-true-happiness", "True happiness is to enjoy the present, without anxious dependence upon the future.",
    seneca, [t_happiness, t_time], src_letters)

q("seneca-philosophy-promises", "Philosophy promises but one thing above all: common sense, humanity, and fellowship.",
    seneca, [t_virtue, t_friendship], src_letters)

q("seneca-begin-at-once", "Begin at once to live, and count each separate day as a separate life.",
    seneca, [t_time, t_meaning], src_letters)

q("seneca-who-is-brave", "He is brave who conquers desire not adversity.",
    seneca, [t_courage, t_virtue], src_letters)

# Epictetus
q("epictetus-not-what-happens", "It's not what happens to you, but how you react to it that matters.",
    epictetus, [t_freedom, t_self], src_enchiridion)

q("epictetus-make-best-use", "Make the best use of what is in your power, and take the rest as it happens.",
    epictetus, [t_freedom, t_virtue], src_enchiridion)

q("epictetus-seek-not", "Seek not the good in external things; seek it in yourself.",
    epictetus, [t_self, t_happiness], src_enchiridion)

q("epictetus-first-say", "First say to yourself what you would be; and then do what you have to do.",
    epictetus, [t_virtue, t_self], src_enchiridion)

q("epictetus-man-is-disturbed", "Men are disturbed not by the things which happen, but by the opinions about the things.",
    epictetus, [t_freedom, t_knowledge], src_enchiridion)

q("epictetus-wealth-consists", "Wealth consists not in having great possessions, but in having few wants.",
    epictetus, [t_happiness, t_virtue], src_discourses)

q("epictetus-no-man-free", "No man is free who is not master of himself.",
    epictetus, [t_freedom, t_self], src_discourses)

# Plato
q("plato-unexamined-life", "The unexamined life is not worth living.",
    socrates, [t_knowledge, t_meaning], src_republic,
    context="Attributed to Socrates at his trial for impiety in Athens, 399 BC.",
    interpretation="Socrates argues that a life without philosophical reflection — without examining one's beliefs, values, and assumptions — lacks the essential quality that makes life worthwhile.")

q("plato-be-kind", "Be kind, for everyone you meet is fighting a harder battle.",
    plato, [t_virtue, t_friendship], is_verified=False)

q("plato-wise-men-speak", "Wise men speak because they have something to say; fools because they have to say something.",
    plato, [t_reason, t_virtue], is_verified=False)

q("plato-good-actions", "Good actions give strength to ourselves and inspire good actions in others.",
    plato, [t_virtue, t_morality])

q("plato-music-gives-soul", "Music gives a soul to the universe, wings to the mind, flight to the imagination, and life to everything.",
    plato, [t_beauty], is_verified=False)

q("plato-necessity-mother", "Necessity is the mother of invention.",
    plato, [t_nature, t_reason], is_verified=False)

# Socrates
q("socrates-i-know-nothing", "The only true wisdom is in knowing you know nothing.",
    socrates, [t_knowledge, t_reason])

q("socrates-education-kindle", "Education is the kindling of a flame, not the filling of a vessel.",
    socrates, [t_knowledge, t_virtue], is_verified=False)

q("socrates-wonder-beginning", "Wonder is the beginning of wisdom.",
    socrates, [t_knowledge, t_reason])

# Aristotle
q("aristotle-we-are-what-repeatedly", "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    aristotle, [t_virtue, t_happiness], src_nicomachean)

q("aristotle-knowing-yourself", "Knowing yourself is the beginning of all wisdom.",
    aristotle, [t_knowledge, t_self])

q("aristotle-friendship-single-soul", "What is a friend? A single soul dwelling in two bodies.",
    aristotle, [t_friendship], src_nicomachean)

q("aristotle-pleasure-pain-teachers", "Pleasure in the job puts perfection in the work.",
    aristotle, [t_happiness, t_virtue])

q("aristotle-educated-mind", "It is the mark of an educated mind to be able to entertain a thought without accepting it.",
    aristotle, [t_reason, t_knowledge])

q("aristotle-happiness-meaning-purpose", "Happiness is the meaning and the purpose of life, the whole aim and end of human existence.",
    aristotle, [t_happiness, t_meaning], src_nicomachean)

q("aristotle-courage-first-virtue", "Courage is the first of human qualities because it is the quality which guarantees all others.",
    aristotle, [t_courage, t_virtue])

q("aristotle-man-political-animal", "Man is by nature a political animal.",
    aristotle, [t_nature, t_justice], src_nicomachean)

q("aristotle-quality-not-act", "Quality is not an act, it is a habit.",
    aristotle, [t_virtue], src_nicomachean)

# Nietzsche
q("nietzsche-god-is-dead", "God is dead. God remains dead. And we have killed him.",
    nietzsche, [t_morality, t_meaning], src_gay_science,
    context="From The Gay Science, Section 125, the parable of the Madman.",
    interpretation="Nietzsche does not celebrate the death of God but mourns it — diagnosing a cultural crisis in which the collapse of religious meaning leaves humanity without an anchor.")

q("nietzsche-what-does-not-kill", "What does not kill me makes me stronger.",
    nietzsche, [t_courage, t_self])

q("nietzsche-without-music-life-mistake", "Without music, life would be a mistake.",
    nietzsche, [t_beauty, t_meaning])

q("nietzsche-monster-abyss", "Whoever fights monsters should see to it that in the process he does not become a monster. And if you gaze long into an abyss, the abyss also gazes into you.",
    nietzsche, [t_morality, t_self], src_beyond_good)

q("nietzsche-become-who-you-are", "Become who you are.",
    nietzsche, [t_self, t_freedom])

q("nietzsche-will-to-power", "The secret for harvesting from existence the greatest fruitfulness and the greatest enjoyment is — to live dangerously.",
    nietzsche, [t_power, t_freedom], src_gay_science)

q("nietzsche-truth-kind-error", "Truth is the kind of error without which a certain species of life could not live.",
    nietzsche, [t_knowledge, t_morality], src_beyond_good)

q("nietzsche-one-must-have-chaos", "One must still have chaos in oneself to be able to give birth to a dancing star.",
    nietzsche, [t_self, t_beauty])

# Kant
q("kant-categorical-imperative", "Act only according to that maxim whereby you can at the same time will that it should become a universal law.",
    kant, [t_morality, t_reason], src_critique)

q("kant-starry-heavens-moral-law", "Two things fill the mind with ever new and increasing admiration and awe: the starry heavens above me and the moral law within me.",
    kant, [t_morality, t_reason, t_beauty])

q("kant-dare-to-know", "Have the courage to use your own understanding.",
    kant, [t_reason, t_courage, t_freedom])

q("kant-enlightenment-emergence", "Enlightenment is man's emergence from his self-incurred immaturity.",
    kant, [t_reason, t_freedom])

# Descartes
q("descartes-cogito", "I think, therefore I am.",
    descartes, [t_self, t_knowledge, t_reason],
    context="From the Meditations on First Philosophy, after stripping away all beliefs that could be doubted.",
    interpretation="The one thing that cannot be doubted is the act of doubting itself — which proves the existence of the doubter.")

q("descartes-senses-deceive", "The senses deceive from time to time, and it is prudent never to trust wholly those who have deceived us even once.",
    descartes, [t_knowledge, t_reason])

# Hume
q("hume-reason-slave-passions", "Reason is, and ought only to be the slave of the passions.",
    hume, [t_reason, t_morality])

q("hume-beauty-no-quality", "Beauty in things exists in the mind which contemplates them.",
    hume, [t_beauty, t_knowledge])

q("hume-custom-great-guide", "Custom is the great guide of human life.",
    hume, [t_nature, t_morality])

# Kierkegaard
q("kierkegaard-life-forward-understood-backward", "Life can only be understood backwards; but it must be lived forwards.",
    kierkegaard, [t_time, t_meaning])

q("kierkegaard-anxiety-dizziness-freedom", "Anxiety is the dizziness of freedom.",
    kierkegaard, [t_freedom, t_self])

q("kierkegaard-leap-of-faith", "The most common form of despair is not being who you are.",
    kierkegaard, [t_self, t_meaning])

q("kierkegaard-boredom-root-all-evil", "Boredom is the root of all evil — the despairing refusal to be oneself.",
    kierkegaard, [t_self, t_freedom])

# Sartre
q("sartre-existence-precedes-essence", "Existence precedes essence.",
    sartre, [t_meaning, t_freedom, t_self],
    interpretation="Humans first exist — thrown into the world without purpose — and then define themselves through choices. There is no pre-given human nature or divine purpose.")

q("sartre-hell-other-people", "Hell is other people.",
    sartre, [t_self, t_freedom],
    context="From the play No Exit, spoken by Garcin. Often misread as pure misanthropy; Sartre explained it means we cannot escape being defined by others' perceptions.")

q("sartre-condemned-to-be-free", "Man is condemned to be free; because once thrown into the world, he is responsible for everything he does.",
    sartre, [t_freedom, t_morality])

q("sartre-life-has-no-meaning-a-priori", "Life has no meaning a priori. Before you come alive, life is nothing; it's up to you to give it a meaning.",
    sartre, [t_meaning, t_freedom])

# Camus
q("camus-one-must-imagine-sisyphus", "One must imagine Sisyphus happy.",
    camus, [t_meaning, t_happiness], src_myth_sisyphus,
    interpretation="Camus concludes that Sisyphus, condemned to roll a boulder up a hill for eternity, can nonetheless find meaning in his struggle. The absurd does not demand despair.")

q("camus-live-to-point-of-tears", "You will never be happy if you continue to search for what happiness consists of. You will never live if you are looking for the meaning of life.",
    camus, [t_happiness, t_meaning])

q("camus-autumn-second-spring", "Autumn is a second spring when every leaf is a flower.",
    camus, [t_beauty, t_nature])

q("camus-absurd-man", "The absurd man thus catches sight of a burning and frigid, transparent and limited universe in which nothing is possible but everything is given.",
    camus, [t_meaning, t_freedom], src_myth_sisyphus)

q("camus-in-midst-winter", "In the midst of winter, I found there was, within me, an invincible summer.",
    camus, [t_self, t_courage])

# Wittgenstein
q("wittgenstein-whereof-cannot-speak", "Whereof one cannot speak, thereof one must be silent.",
    wittgenstein, [t_language, t_knowledge], src_tractatus)

q("wittgenstein-limits-language", "The limits of my language mean the limits of my world.",
    wittgenstein, [t_language, t_knowledge], src_tractatus)

q("wittgenstein-no-private-language", "A philosophical problem has the form: I don't know my way about.",
    wittgenstein, [t_knowledge, t_reason])

# Spinoza
q("spinoza-desire-essence-man", "Desire is the very essence of man.",
    spinoza, [t_self, t_nature])

q("spinoza-peace-not-absence-war", "Peace is not an absence of war; it is a virtue, a state of mind, a disposition for benevolence, confidence, justice.",
    spinoza, [t_virtue, t_justice])

q("spinoza-blessedness-not-reward-virtue", "Blessedness is not the reward of virtue, but virtue itself.",
    spinoza, [t_virtue, t_happiness])

# Mill
q("mill-better-socrates-dissatisfied", "It is better to be Socrates dissatisfied than a fool satisfied.",
    mill, [t_happiness, t_knowledge])

q("mill-over-himself-sovereign", "Over himself, over his own body and mind, the individual is sovereign.",
    mill, [t_freedom, t_self])

q("mill-harm-principle", "The only purpose for which power can be rightfully exercised over any member of a civilised community, against his will, is to prevent harm to others.",
    mill, [t_freedom, t_justice])

# Simone de Beauvoir
q("beauvoir-not-born-woman", "One is not born, but rather becomes, a woman.",
    simone_de_beauvoir, [t_self, t_freedom], src_second_sex)

q("beauvoir-change-your-life", "Change your life today. Don't gamble on the future, act now, without delay.",
    simone_de_beauvoir, [t_freedom, t_time])

q("beauvoir-existence-without-essence", "To lose confidence in one's body is to lose confidence in oneself.",
    simone_de_beauvoir, [t_self, t_freedom])

# Confucius
q("confucius-life-simple-men-make-complicated", "Life is really simple, but we insist on making it complicated.",
    confucius, [t_nature, t_happiness], src_analects)

q("confucius-choose-job-you-love", "Choose a job you love and you will never have to work a day in your life.",
    confucius, [t_happiness], is_verified=False)

q("confucius-man-who-asks-fool", "The man who asks a question is a fool for a minute; the man who does not ask is a fool for life.",
    confucius, [t_knowledge, t_reason], src_analects)

q("confucius-it-does-not-matter-slow", "It does not matter how slowly you go as long as you do not stop.",
    confucius, [t_virtue, t_courage])

q("confucius-golden-rule", "Do not do to others what you do not want done to yourself.",
    confucius, [t_morality, t_virtue], src_analects)

q("confucius-knowing-what-you-know", "When you know a thing, to hold that you know it; and when you do not know a thing, to allow that you do not know it — this is knowledge.",
    confucius, [t_knowledge, t_reason], src_analects)

# Laozi
q("laozi-journey-thousand-miles", "A journey of a thousand miles begins with a single step.",
    lao_tzu, [t_virtue, t_nature], src_tao)

q("laozi-knowing-others-wisdom", "Knowing others is wisdom; knowing yourself is enlightenment.",
    lao_tzu, [t_self, t_knowledge], src_tao)

q("laozi-nature-does-not-hurry", "Nature does not hurry, yet everything is accomplished.",
    lao_tzu, [t_nature, t_time], src_tao)

q("laozi-when-you-realise-nothing-lacking", "When you realise there is nothing lacking, the whole world belongs to you.",
    lao_tzu, [t_happiness, t_self], src_tao)

q("laozi-simplicity-patience-compassion", "Simplicity, patience, compassion. These three are your greatest treasures.",
    lao_tzu, [t_virtue, t_nature], src_tao)

# Pascal
q("pascal-heart-has-reasons", "The heart has its reasons which reason knows nothing of.",
    pascal, [t_reason, t_morality], src_pensees)

q("pascal-silence-infinite-spaces", "The eternal silence of these infinite spaces frightens me.",
    pascal, [t_nature, t_meaning], src_pensees)

q("pascal-man-reed-thinking", "Man is but a reed, the most feeble thing in nature; but he is a thinking reed.",
    pascal, [t_reason, t_nature], src_pensees)

q("pascal-all-problems-sitting-quietly", "All of humanity's problems stem from man's inability to sit quietly in a room alone.",
    pascal, [t_solitude, t_self], src_pensees)

q("pascal-wager", "If God does not exist, one will lose nothing by believing in him, while if he does exist, one will lose everything by not believing.",
    pascal, [t_reason, t_morality], src_pensees)

# ---------------------------------------------------------------------------
# Ideas
# ---------------------------------------------------------------------------
print("Seeding ideas...")

upsert_idea("categorical-imperative",
    title="Categorical Imperative",
    description="Kant's supreme principle of morality: act only according to rules you could will to be universal laws. Unlike hypothetical imperatives, which depend on desires, the categorical imperative commands unconditionally. It also takes the form: treat humanity, whether in yourself or others, always as an end and never merely as a means.")

upsert_idea("socratic-method",
    title="The Socratic Method",
    description="A form of inquiry and discussion based on asking and answering questions to stimulate critical thinking. Socrates used it to expose contradictions in his interlocutors' beliefs and to lead them toward greater self-knowledge. The method assumes that knowledge is latent within us and can be drawn out through questioning — a process Socrates called maieutics, or intellectual midwifery.")

upsert_idea("will-to-power",
    title="Will to Power",
    description="Nietzsche's concept that the fundamental drive of human beings is not self-preservation or pleasure, but expansion, creative growth, and the overcoming of resistance. The will to power is not about dominating others — it is about mastery of oneself. Nietzsche saw it as the basis of all human achievement, art, and philosophy.")

upsert_idea("eternal-recurrence",
    title="Eternal Recurrence",
    description="Nietzsche's thought experiment: what if you had to live your life again, exactly as it was, infinitely many times? He offered it not as a cosmological claim but as a test — if you can affirm your life under this condition, you have truly said yes to existence. It became one of the most influential thought experiments in modern philosophy.")

upsert_idea("theory-of-forms",
    title="Theory of Forms",
    description="Plato's metaphysical doctrine that the physical world is not the most real world — beyond it exists a higher realm of perfect, eternal, and unchanging Forms or Ideas. The Form of Beauty, for example, is perfectly beautiful; beautiful things in the world merely participate in it. The philosopher's task is to turn away from appearances toward these eternal truths.")

upsert_idea("eudaimonia",
    title="Eudaimonia",
    description="The ancient Greek concept of human flourishing, often translated as happiness, but better understood as living and faring well. For Aristotle, eudaimonia is achieved through the exercise of virtue over a complete lifetime. It is not a feeling but an activity — the full realisation of one's capacities as a rational, social animal.")

upsert_idea("the-absurd",
    title="The Absurd",
    description="Camus's concept of the fundamental conflict between the human tendency to seek inherent meaning and the universe's silence on the matter. We want the world to make sense; it refuses. The absurd is neither the world nor the human desire for meaning, but the confrontation between them. Camus argued we should neither deny the absurd nor commit suicide over it, but rebel against it.")

upsert_idea("existential-authenticity",
    title="Existential Authenticity",
    description="The idea, developed by Heidegger, Sartre, and others, that human beings can live either authentically — taking responsibility for their choices — or inauthentically — fleeing into conformity and denying their freedom. Authentic existence means facing the anxiety of freedom without bad faith, owning one's past and taking responsibility for one's future.")

upsert_idea("dialectic",
    title="Dialectic",
    description="A method of logical argumentation through contradiction and resolution. In Plato, dialectic is the highest form of philosophical inquiry. In Hegel, it describes historical and logical development through thesis, antithesis, and synthesis. Marx appropriated it to describe the material contradictions driving historical change.")

upsert_idea("tabula-rasa",
    title="Tabula Rasa",
    description="John Locke's doctrine that the mind begins as a blank slate, with no innate ideas. All knowledge comes from experience — from sensation and reflection. This empiricist position challenged rationalist claims about innate ideas and had profound implications for education, politics, and the nature of human nature.")

upsert_idea("veil-of-ignorance",
    title="Veil of Ignorance",
    description="John Rawls's thought experiment for determining just principles of society: imagine you must choose the rules of society without knowing your place in it — your class, wealth, intelligence, or talents. Rawls argued that behind this veil, rational agents would choose principles ensuring the worst-off members of society are as well-off as possible.")

upsert_idea("cogito",
    title="Cogito, Ergo Sum",
    description="Descartes's foundational philosophical claim: 'I think, therefore I am.' After applying his method of radical doubt — questioning everything that could possibly be doubted — Descartes found one certainty: the act of doubting itself proves the existence of the doubter. This became the starting point for his reconstruction of knowledge on secure foundations.")

# ---------------------------------------------------------------------------
# Books
# ---------------------------------------------------------------------------
print("Seeding books...")

upsert_book("meditations-marcus-aurelius",
    title="Meditations",
    summary="Marcus Aurelius's personal philosophical journal, written during military campaigns on the Danube frontier. Never intended for publication, these twelve books of private notes record his daily efforts to live according to Stoic principles. They remain one of the most direct and humane documents in all of philosophy.",
    published_year=180)

upsert_book("republic-plato",
    title="The Republic",
    summary="Plato's masterwork, written as a dialogue between Socrates and various Athenians and foreigners. It asks what justice is and what makes a just city and a just individual. Along the way, it introduces the Theory of Forms, the allegory of the cave, and the argument for philosopher-kings. It remains one of the most widely read works of philosophy.",
    published_year=-380)

upsert_book("nicomachean-ethics-aristotle",
    title="Nicomachean Ethics",
    summary="Aristotle's most important work on ethics, in ten books. It asks what the highest good for humans is and argues it is eudaimonia — a kind of active flourishing achieved through virtuous activity. The work covers the virtues, friendship, pleasure, and the relationship between virtue and happiness.",
    published_year=-350)

upsert_book("beyond-good-and-evil-nietzsche",
    title="Beyond Good and Evil",
    summary="Nietzsche's critical examination of philosophers and his presentation of new philosophical ideals. He attacks the prejudices of past philosophers, defends the will to power, and calls for new values appropriate to human greatness. The book is written in numbered aphorisms and essays, dense with irony and challenge.",
    published_year=1886)

upsert_book("critique-of-pure-reason-kant",
    title="Critique of Pure Reason",
    summary="Kant's monumental examination of the nature and limits of human reason. He asks what we can know, distinguishing knowledge from mere opinion or faith. His answer — that we can have genuine knowledge of the phenomenal world but not of things in themselves — transformed the course of Western philosophy and remains one of the most demanding works in the canon.",
    published_year=1781)

upsert_book("tractatus-wittgenstein",
    title="Tractatus Logico-Philosophicus",
    summary="Wittgenstein's early masterpiece, written in numbered propositions. It argues that language has a logical structure that mirrors the structure of the world, and that philosophy's task is to clarify what can be meaningfully said. Its final proposition — 'Whereof one cannot speak, thereof one must be silent' — remains one of philosophy's most memorable sentences.",
    published_year=1921)

upsert_book("letters-from-stoic-seneca",
    title="Letters from a Stoic",
    summary="A collection of 124 letters Seneca wrote to his friend Lucilius in the last years of his life. Each letter takes a practical theme — the use of time, the value of travel, the fear of death, the nature of friendship — and illuminates it through Stoic philosophy. They remain among the most readable and direct introductions to the Stoic way of life.",
    published_year=65)

upsert_book("myth-of-sisyphus-camus",
    title="The Myth of Sisyphus",
    summary="Camus's philosophical essay introducing his concept of the absurd. It begins by asking whether life is worth living given the silence of the universe on questions of meaning. Camus's answer — that we should rebel against the absurd rather than escape it — leads him to the famous conclusion that one must imagine Sisyphus happy.",
    published_year=1942)

upsert_book("second-sex-beauvoir",
    title="The Second Sex",
    summary="Simone de Beauvoir's landmark study of the treatment of women throughout history, literature, mythology, and contemporary society. Her analysis begins with the concept that woman has been defined as 'the Other' relative to man — a secondary existence. The book laid the intellectual foundation for second-wave feminism.",
    published_year=1949)

upsert_book("being-and-nothingness-sartre",
    title="Being and Nothingness",
    summary="Sartre's major philosophical work, an examination of consciousness, freedom, and the nature of human existence. He argues that consciousness is characterised by nothingness — by the ability to negate and transcend any given situation — and that humans are therefore radically free and radically responsible.",
    published_year=1943)

upsert_book("tao-te-ching-laozi",
    title="Tao Te Ching",
    summary="The foundational text of Taoism, in 81 short chapters. It describes the Tao — the Way — as the fundamental principle underlying the universe, and argues that human wisdom lies in aligning oneself with it through simplicity, spontaneity, and non-striving. It is one of the most translated books in world literature.",
    published_year=-400)

upsert_book("analects-confucius",
    title="The Analects",
    summary="A collection of sayings and conversations attributed to Confucius and his disciples. It covers ethics, education, governance, and social relationships. The Analects have shaped East Asian culture more profoundly than almost any other text and remain central to Confucian philosophical and educational traditions.",
    published_year=-475)

upsert_book("pensees-pascal",
    title="Pensées",
    summary="A collection of fragments on Christian apologetics and the human condition, assembled posthumously from Pascal's notes. It contains his famous wager argument, his observations on the wretchedness and greatness of man, and some of the most striking aphorisms in all of French literature.",
    published_year=1670)

upsert_book("enchiridion-epictetus",
    title="Enchiridion",
    summary="A short manual of Stoic ethical advice compiled by Arrian from the oral teachings of Epictetus. Beginning with the fundamental distinction between what is in our control and what is not, it offers practical guidance on desire, aversion, relationships, and the good life. It has been a manual of self-improvement for two millennia.",
    published_year=125)

upsert_book("on-liberty-mill",
    title="On Liberty",
    summary="Mill's defence of individual freedom against the tyranny of social custom and political authority. His harm principle — that individuals should be free to act as they wish unless their actions harm others — remains the most influential liberal principle in political philosophy. The book also contains a powerful defence of free speech.",
    published_year=1859)

# ---------------------------------------------------------------------------
# Stories
# ---------------------------------------------------------------------------
print("Seeding stories...")

upsert_story("death-of-socrates",
    title="The Death of Socrates",
    summary="How Socrates spent his final hours — refusing escape, comforting his friends, and drinking hemlock.",
    content="In 399 BC, Socrates was tried by a jury of 500 Athenians on charges of impiety and corrupting the youth. He was found guilty by a vote of 280 to 220. When asked to propose his own punishment, he suggested the city should reward him with free meals for life. The jury voted for death.\n\nHis friends arranged for his escape from prison. He refused. In Plato's Crito, he explains why: he had lived his whole life in Athens, benefiting from its laws. To flee would be to break an implicit agreement with the city that had shaped him. The laws, he argues, have a kind of claim on him that he cannot abandon when they turn against him.\n\nOn the day of his execution, Socrates continued to philosophise with his friends, discussing the immortality of the soul. When the hemlock arrived, he asked only that a rooster be offered to Asclepius — a god of healing — suggesting that death might itself be a kind of cure.\n\nHe drank the poison calmly, walked around until his legs grew heavy, and lay down. His last words, recorded by Plato, were to remind his friend Crito of the debt to Asclepius. He died without apparent distress. Plato, who was present for much of the day, wrote that in all the time he had known Socrates, he had never known a wiser or a better man.")

upsert_story("cave-allegory",
    title="The Allegory of the Cave",
    summary="Plato's most famous image: prisoners in a cave who mistake shadows for reality, and the philosopher who returns to free them.",
    content="In The Republic, Plato asks us to imagine a group of people who have been chained inside a cave their entire lives, facing a blank wall. Behind them burns a fire, and between them and the fire pass figures carrying objects, casting shadows on the wall. The prisoners have never seen anything else. For them, the shadows are reality.\n\nOne prisoner is freed and dragged out of the cave into the sunlight. He is initially blinded and in pain. Gradually he adjusts — first to reflections in water, then to objects themselves, then to the stars, and finally to the sun, which he recognises as the source of all light and life.\n\nHe returns to the cave to free the others. They cannot see in the darkness and think he has been harmed by his journey upward. When he tries to help them, they want to kill him.\n\nThe allegory has been read as a description of philosophical enlightenment, as a critique of democracy, and as a portrait of the philosopher's necessary alienation from ordinary society. The freed prisoner who returns is Socrates. The prisoners who want to kill him are Athens.")

upsert_story("nietzsche-madman",
    title="The Parable of the Madman",
    summary="Nietzsche's madman runs through a marketplace with a lantern in daylight, announcing that God is dead and asking who killed him.",
    content="In The Gay Science, Section 125, Nietzsche describes a madman who runs into the marketplace one morning carrying a lantern, crying out 'I seek God! I seek God!' The people around him, who do not believe in God, laugh at him.\n\nThe madman turns on them: 'Where has God gone? I shall tell you. We have killed him — you and I. We are all his murderers.'\n\nHe goes on: 'How were we able to drink up the sea? Who gave us the sponge to wipe away the entire horizon? What were we doing when we unchained this earth from its sun? Whither is it moving now? Whither are we moving? Away from all suns?'\n\nThe madman smashes his lantern on the ground. 'I have come too early,' he says. 'My time is not yet. This tremendous event is still on its way.'\n\nHe enters several churches afterward and sings a requiem aeternam for God.\n\nNietzsche does not celebrate the death of God. The madman is a figure of grief and warning. The death of God means the collapse of the entire framework of values, purpose, and meaning that Christianity provided. What comes after — the revaluation of all values — is not easy or comfortable. It falls to us to create new meaning in a world without divine guarantee.")

upsert_story("sisyphus-happy",
    title="Sisyphus and the Absurd",
    summary="Camus's reinterpretation of the ancient myth: the gods condemned Sisyphus to roll a boulder up a hill for eternity — and yet Camus insists we must imagine him happy.",
    content="The gods condemned Sisyphus to roll a great boulder to the top of a hill, only to see it roll back down, and to begin again, forever. Camus takes this ancient punishment as the image of the human condition.\n\nIn The Myth of Sisyphus, he asks: is life worth living? His answer does not deny the absurdity — the gap between our need for meaning and the universe's silence. He calls this gap 'the absurd,' and says we must not evade it. We must not leap into religion (Kierkegaard's solution), nor commit suicide. We must rebel.\n\nSisyphus is lucid. He knows his fate. He has descended the hill a thousand times. Each return is a confrontation with his condition, clear-eyed and without hope for change. But this lucidity — this refusal to look away — is itself a kind of triumph.\n\nCamus writes: 'His fate belongs to him. His rock is his thing.'\n\nOn the last page of his essay, Camus delivers one of philosophy's most surprising verdicts: 'One must imagine Sisyphus happy.' Not because his situation is good. Not because meaning has been found. But because he has claimed his fate as his own, without illusion, without despair, without appeal to anything beyond the hill and the stone and the effort itself.")

upsert_story("wittgenstein-fly-bottle",
    title="The Fly and the Bottle",
    summary="Wittgenstein's image of philosophy as showing the fly the way out of the fly-bottle captures his vision of philosophical therapy.",
    content="In Philosophical Investigations, Wittgenstein asks: what is the goal of philosophy? His answer, offered in a brief and strange image, is this: 'What is your aim in philosophy? To show the fly the way out of the fly-bottle.'\n\nThe image is deliberately humble. Philosophy, for the later Wittgenstein, is not a grand systematic enterprise that discovers truths hidden from ordinary people. It is a kind of therapy — a way of dissolving the puzzles and confusions that philosophers create by taking ordinary words out of their natural contexts.\n\nWhen a philosopher asks 'What is time?' or 'What is consciousness?' or 'How do I know the external world exists?', he is not raising a deep question about reality. He is like a fly that has entered a bottle, buzzing against the glass in every direction, unable to find the exit. The philosopher's task is simply to point to the open end of the bottle — to return the word to its ordinary use and show that the puzzle disappears.\n\nThis vision of philosophy as therapy was radical and controversial. It seemed to deny that philosophy had any positive results — any doctrines or theories. But Wittgenstein insisted that this was a kind of liberation: once freed from these puzzles, we can see clearly how language actually works in our lives.")

upsert_story("simone-de-beauvoir-becoming-woman",
    title="One Is Not Born a Woman",
    summary="How Simone de Beauvoir's opening line of The Second Sex changed the way the world thought about gender.",
    content="In 1949, Simone de Beauvoir published The Second Sex. Its first volume, entitled 'Facts and Myths,' surveyed how woman had been defined throughout history, biology, psychoanalysis, and literature — always as the Other, always in relation to man, never as a subject in her own right.\n\nThe second volume began with a sentence that would become one of the most quoted in all of philosophy: 'On ne naît pas femme: on le devient.' One is not born, but rather becomes, a woman.\n\nDe Beauvoir's claim was not merely that gender roles are socially constructed — she was making a more radical philosophical point. Drawing on Sartre's existentialism, she argued that women are not defined by any essential female nature. They are made into women by the social structures, economic conditions, cultural expectations, and daily pressures that shape their existence from birth.\n\nTo be a woman, in this view, is not to have certain biological characteristics but to occupy a certain position — a position of alterity, of Otherness — in a society that defines itself through male experience.\n\nThe book was immediately controversial. The Vatican placed it on its list of prohibited books. Camus objected that de Beauvoir had made the French male look ridiculous. Sales were enormous.\n\nThe Second Sex became the intellectual foundation of second-wave feminism and changed the terms of debate about sex, gender, and freedom that persist to this day.")

upsert_story("pascal-night-of-fire",
    title="Pascal's Night of Fire",
    summary="On the night of November 23, 1654, Pascal had a profound mystical experience that transformed him from a scientist into a philosopher-theologian.",
    content="On the night of November 23rd, 1654, Blaise Pascal had an experience he would record on a small piece of paper and sew into the lining of his coat, carrying it against his body for the rest of his life. It was found after his death.\n\nThe document is known as the Memorial. It begins not with words but with a grid of dates and times, as if Pascal — the mathematician — was trying to record precisely when it happened. Then:\n\n'FIRE. God of Abraham, God of Isaac, God of Jacob. Not the God of philosophers and scholars. Certitude. Certitude. Feeling. Joy. Peace.'\n\nPascal had been, until this point, one of the great scientific minds of his age — inventor of the mechanical calculator, founder of probability theory, pioneer of fluid mechanics. After that night, his interests shifted almost entirely toward faith and philosophy.\n\nHe spent the remaining eight years of his life working on a defence of Christianity against the sceptics. He died at 39, leaving only fragments. Those fragments were assembled into the Pensées — one of the masterpieces of French prose and one of the strangest works of philosophy: brilliant, contradictory, incomplete, and marked throughout by the fire of that November night.")

upsert_story("stoics-slave-and-emperor",
    title="The Slave and the Emperor",
    summary="Epictetus and Marcus Aurelius never met, but their writings reveal a philosophy lived at opposite ends of the social order — and reaching the same conclusions.",
    content="Epictetus was born a slave in Hierapolis around 50 AD. His master, a freedman of Emperor Nero, allowed him to study philosophy. According to one account, his master once twisted his leg to demonstrate power over him. Epictetus, the story goes, said calmly: 'You will break it.' When the leg broke, he added: 'Did I not tell you?' He walked with a limp for the rest of his life.\n\nHe was eventually freed, expelled from Rome when Domitian banished philosophers, and opened a school in Nicopolis. He owned almost nothing — a mat, a lamp, a bed. He taught that the only things in our control are our opinions, impulses, desires, and aversions. Everything else — body, reputation, wealth — belongs to the world and can be taken at any time.\n\nA century later, Marcus Aurelius became Emperor of Rome — the most powerful man in the known world. He commanded armies, governed provinces, and dispensed life and death with a word. In the evenings, on campaign in Germany and Pannonia, he wrote private notes to himself in Greek. These were the Meditations.\n\nMarcus never read Epictetus directly but studied his teachings through an intermediary. The influence is everywhere in the Meditations: the same distinction between what is ours and what is not, the same insistence on returning to duty, the same daily effort to apply principles already known.\n\nThe slave and the emperor arrived at the same philosophy because they faced the same problem: how to remain human — dignified, just, at peace — in a world that makes extraordinary demands on us. Neither their social positions nor their power made that problem easier or harder. It was simply the human problem.")

# ---------------------------------------------------------------------------
# Historical Events
# ---------------------------------------------------------------------------
print("Seeding historical events...")

from datetime import date

upsert_event("trial-of-socrates",
    title="The Trial and Death of Socrates",
    event_date=date(399, 1, 1),
    description="In 399 BC, the Athenian democracy tried Socrates on charges of impiety and corrupting the youth. Found guilty by a jury of 500 citizens, he was sentenced to death by hemlock. His refusal to flee, recorded in Plato's Crito, and his final hours, recorded in the Phaedo, became the defining image of the philosopher's commitment to truth over comfort. The event haunts Western philosophy. It raises questions about the relationship between philosophy and the city, individual conscience and democratic authority, and what it means to die for one's convictions.")

upsert_event("founding-platos-academy",
    title="Founding of Plato's Academy",
    event_date=date(387, 1, 1),
    description="Around 387 BC, Plato founded the Academy in Athens — often considered the first institution of higher learning in the Western world. It operated for over 900 years until the Byzantine Emperor Justinian closed it in 529 AD. The Academy attracted leading thinkers of the ancient world, including Aristotle, who studied there for 20 years. Above its entrance was said to be inscribed: 'Let no one ignorant of geometry enter here.' The Academy gave its name to academic institutions and academic culture ever since.")

upsert_event("aristotle-tutors-alexander",
    title="Aristotle Tutors Alexander the Great",
    event_date=date(343, 1, 1),
    description="In 343 BC, King Philip II of Macedon invited Aristotle to tutor his son Alexander, then 13 years old. Their relationship lasted several years and profoundly shaped both men. Alexander reportedly kept a copy of Homer's Iliad, annotated by Aristotle, under his pillow alongside a dagger. How much Aristotle's philosophy shaped Alexander's imperial ambitions is debated, but the encounter represents one of history's most consequential meetings between philosopher and ruler.")

upsert_event("kant-awakened-from-dogmatic-slumber",
    title="Hume Wakes Kant from Dogmatic Slumber",
    event_date=date(1770, 1, 1),
    description="Kant wrote that reading David Hume 'awakened him from his dogmatic slumber.' Hume's sceptical argument that causal necessity cannot be derived from experience shook Kant's confidence in the rationalist tradition he had inherited. The result, after eleven years of silence, was the Critique of Pure Reason — one of the great works of Western philosophy. The encounter between Scottish empiricism and German rationalism transformed both traditions and defined the problems of modern epistemology.")

upsert_event("french-revolution",
    title="The French Revolution",
    event_date=date(1789, 7, 14),
    description="The French Revolution of 1789 was not only a political event but a philosophical one — the attempt to reorganise society according to Enlightenment principles of reason, liberty, equality, and fraternity. It raised with new urgency questions about the foundations of authority, the rights of individuals, the nature of justice, and the relationship between freedom and violence. The Terror that followed forced philosophers to ask whether reason, pursued without limit, leads to freedom or catastrophe. Hegel, Burke, Wollstonecraft, and many others were shaped by their reckoning with it.")

upsert_event("nietzsche-mental-collapse",
    title="Nietzsche's Mental Collapse in Turin",
    event_date=date(1889, 1, 3),
    description="On January 3rd, 1889, Friedrich Nietzsche collapsed in a piazza in Turin, reportedly throwing his arms around a horse being beaten by its owner. He never recovered his sanity. He spent his final eleven years in a state of mental incapacity, first in an asylum, then in his mother's and sister's care. His sister Elisabeth later took control of his archive and used his unpublished notes to construct the book The Will to Power, editing and distorting his ideas to align with German nationalism — a corruption of his philosophy that lasted decades. The collapse and its aftermath raise questions about the relationship between genius and illness, philosophy and biography.")

upsert_event("publication-being-and-time",
    title="Heidegger Publishes Being and Time",
    event_date=date(1927, 4, 8),
    description="Martin Heidegger's Being and Time, published in 1927, transformed twentieth-century philosophy. Its analysis of human existence — Dasein — its concept of Being-in-the-world, its account of anxiety and authenticity, and its critique of the Western philosophical tradition's forgetting of Being influenced existentialism, hermeneutics, deconstruction, and philosophy of mind. It is one of the most difficult and most discussed works of the century. Heidegger's later collaboration with the Nazi regime remains one of philosophy's most troubling biographical facts.")

upsert_event("second-sex-published",
    title="Publication of The Second Sex",
    event_date=date(1949, 6, 1),
    description="Simone de Beauvoir's The Second Sex was published in Paris in June 1949. The first volume sold 22,000 copies in its first week. The Vatican placed it on its index of prohibited books. The French press attacked it as an assault on femininity and on France itself. Camus said de Beauvoir had made the French male look ridiculous. Over the following decades, it became the intellectual foundation of second-wave feminism, translated into dozens of languages and read by millions of women who recognised their situation in its pages.")

upsert_event("wittgenstein-poker",
    title="The Wittgenstein-Popper Poker Incident",
    event_date=date(1946, 10, 25),
    description="On the evening of October 25, 1946, Ludwig Wittgenstein and Karl Popper met at a meeting of the Cambridge Moral Sciences Club. They argued — as they always did — about whether philosophical problems were genuine or merely linguistic puzzles. At some point, Wittgenstein picked up a fireplace poker and may or may not have threatened Popper with it before storming out. Popper claimed Wittgenstein had threatened him; witnesses disagreed about what happened. The incident became one of philosophy's most celebrated and contested anecdotes — a story about what happens when deeply opposed views of philosophy's nature collide in one room.")

upsert_event("execution-of-socrates-399bc",
    title="Execution by Hemlock",
    event_date=date(399, 3, 1),
    description="The execution of Socrates by hemlock poisoning in 399 BC remains the most famous death in philosophical history. Condemned by an Athenian jury of 500, he refused the opportunity to flee and spent his final day discussing the immortality of the soul with his friends. He drank the hemlock calmly, walked until his legs grew numb, and died without apparent distress. His student Plato was not present on the day but recorded the scene in the Phaedo — one of the most moving documents in all of literature. The question of why Athens killed its greatest philosopher has occupied historians and philosophers ever since.")

db.commit()
print("\nSeed complete.")
print(f"  Authors:  {db.query(Author).count()}")
print(f"  Themes:   {db.query(Theme).count()}")
print(f"  Sources:  {db.query(Source).count()}")
print(f"  Quotes:   {db.query(Quote).count()}")
print(f"  Ideas:    {db.query(Idea).count()}")
print(f"  Books:    {db.query(Book).count()}")
print(f"  Stories:  {db.query(Story).count()}")
print(f"  Events:   {db.query(Event).count()}")

db.close()