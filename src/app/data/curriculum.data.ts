import { Curriculum } from '../models/lesson.model';

export const CURRICULUM_DATA: Curriculum = {
  title: 'Portuguese Learning Plan: Day 1 to Fluency',
  volumes: [
    {
      id: 'vol-1',
      number: 1,
      title: 'Foundations',
      lessons: [
        {
          id: 'lesson1',
          number: 1,
          title: 'The Phonetic Alphabet & Nasal Sounds',
          theory: 'Portuguese uses the same 26 letters as English, but vowels often carry accents (´, ^, ~) that change their sound. There are nasal vowels, written with ~ (e.g. ã, õ), or before <em>m</em> or <em>n</em>. For example, <em>bom</em> ("good") has a nasal <em>o</em> sound. Every vowel and consonant has a consistent pronunciation, so learning the alphabet is key.',
          resources: [
            { title: 'Preply: Portuguese Alphabet & Pronunciation', url: 'https://preply.com/en/blog/portuguese-alphabet-guide/', type: 'article' },
            { title: 'YouTube: Portuguese Alphabet Sounds', url: 'https://www.youtube.com/watch?v=_x3zQb2NaE4', type: 'video' }
          ],
          homework: 'Listen to the YouTube alphabet video and repeat the Portuguese vowels and nasal sounds. Write out the Portuguese alphabet and try pronouncing each letter out loud.'
        },
        {
          id: 'lesson2',
          number: 2,
          title: 'Greetings & Basic Phrases',
          theory: 'Basic greetings include <em>Olá</em> (Hello) or <em>Oi</em> (Hi), and farewells like <em>Tchau</em> (Bye) or <em>Adeus</em>. Use <em>Bom dia</em> (Good morning), <em>Boa tarde</em> (Good afternoon), <em>Boa noite</em> (Good evening/night) depending on the time of day. Polite phrases are <em>Por favor</em> (please) and <em>Obrigado</em> (thank you) for a man, or <em>Obrigada</em> for a woman. To ask "How are you?" say <em>Como você está?</em> or the informal <em>Tudo bem?</em>.',
          resources: [
            { title: 'PracticePortuguese: Greetings by Time of Day', url: 'https://www.practiceportuguese.com/learning-notes/portuguese-greetings-throughout-the-day/', type: 'article' },
            { title: 'Pimsleur Blog: Basic Portuguese Greetings', url: 'https://www.pimsleur.com/blog/portuguese-greetings-slang', type: 'article' }
          ],
          homework: 'Practice a short dialogue: greet a partner with <em>Olá</em> or <em>Bom dia</em>, ask <em>Como você está?</em>, and respond with <em>Tudo bem</em> or <em>Estou bem</em>. Include <em>por favor</em> and <em>obrigado/obrigada</em>.'
        },
        {
          id: 'lesson3',
          number: 3,
          title: 'Nouns, Gender & Definite Articles',
          theory: 'Portuguese nouns are gendered (masculine or feminine). Nouns ending in <em>-o</em> are usually masculine, and those ending in <em>-a</em> are usually feminine. For example, <em>o carro</em> (the car, masculine) vs. <em>a casa</em> (the house, feminine). Every noun\'s article or adjective must match its gender and number. The definite article "the" is <em>o</em> (masc. sing.), <em>a</em> (fem. sing.), <em>os</em> (masc. pl.), <em>as</em> (fem. pl.). For example, <em>o livro</em> (the book, masc.), <em>a flor</em> (the flower, fem.).',
          resources: [
            { title: 'PracticePortuguese: Gender of Portuguese Words', url: 'https://www.practiceportuguese.com/learning-notes/the-gender-of-portuguese-words/', type: 'article' },
            { title: 'Preply: Definite & Indefinite Articles', url: 'https://preply.com/en/blog/portuguese-articles-guide/', type: 'article' }
          ],
          homework: 'List 5 Portuguese nouns (e.g. <em>amigo, cadeira, livro, mesa, sapato</em>) and write the correct definite article (<em>o/a</em>) for each. Then change each to plural with <em>os/as</em>.'
        },
        {
          id: 'lesson4',
          number: 4,
          title: 'Plurals & Indefinite Articles',
          theory: 'To make a noun plural, most Portuguese words add <em>-s</em> if they end in a vowel (e.g. <em>casa</em> → <em>casas</em>), and <em>-es</em> if they end in a consonant like <em>-r, -n, -z</em>. Words ending in <em>-l</em> often change to <em>-is</em>, and in <em>-m</em> to <em>-ns</em>. The indefinite articles "a/an" are <em>um</em> (masc.), <em>uma</em> (fem.) in singular, and <em>uns</em> (masc. pl.), <em>umas</em> (fem. pl.). For example, <em>um livro</em> (a book), <em>umas flores</em> (some flowers).',
          resources: [
            { title: 'PracticePortuguese: Forming Plurals', url: 'https://www.practiceportuguese.com/learning-notes/plurals-in-portuguese/', type: 'article' },
            { title: 'Preply: Definite & Indefinite Articles', url: 'https://preply.com/en/blog/portuguese-articles-guide/', type: 'article' }
          ],
          homework: 'Take any noun from Lesson 3 and pluralize it correctly. Then write sentences using <em>uns/umas</em> with plural nouns (e.g. <em>Eu vi uns gatos.</em> "I saw some cats.").'
        },
        {
          id: 'lesson5',
          number: 5,
          title: 'Pronouns & the Verbs "Ser" and "Estar"',
          theory: 'Subject pronouns are <em>eu</em> (I), <em>tu</em> (you informal), <em>você</em> (you formal), <em>ele/ela</em> (he/she), <em>nós</em> (we), <em>eles/elas</em> (they). "Ser" and "estar" both mean "to be" but are used differently. <em>Ser</em> is for permanent or essential traits (eu sou alto, I am tall), and <em>estar</em> for temporary states (estou cansado, I am tired). Conjugations (present tense):<br>• Ser: eu sou, tu és, ele/ela é, nós somos, eles são.<br>• Estar: eu estou, tu estás, ele/ela está, nós estamos, eles estão.',
          resources: [
            { title: 'PracticePortuguese: Verbs & Pronouns', url: 'https://www.practiceportuguese.com/learning-notes/introduction-to-portuguese-verbs/', type: 'article' },
            { title: 'Brazilian Gringo: Ser vs. Estar', url: 'https://braziliangringo.com/ser-estar-portuguese-conjugations-differences/', type: 'article' }
          ],
          homework: 'Conjugate <em>ser</em> and <em>estar</em> fully for "eu", "tu", "ele", "nós", and "eles". Write two sentences: one using <em>ser</em> ("Eu sou...") and one using <em>estar</em> ("Eu estou...").'
        }
      ]
    },
    {
      id: 'vol-2',
      number: 2,
      title: 'Building Grammar',
      lessons: [
        {
          id: 'lesson6',
          number: 6,
          title: 'Regular –AR Verbs (Present)',
          theory: 'Regular –AR verbs follow a pattern in the present tense. Drop the <em>-ar</em> and add endings: <em>-o, -as, -a, -amos, -am</em>. For example, <em>falar</em> (to speak) becomes <em>eu falo</em> (I speak), <em>tu falas</em>, <em>ele fala</em>, <em>nós falamos</em>, <em>eles falam</em>. Notice "nós falamos" is identical to Portuguese preterite (context shows tense). Regular –ER/–IR verbs use different endings (-o, -es, etc.).',
          resources: [
            { title: 'PracticePortuguese: Regular –AR Verbs', url: 'https://www.practiceportuguese.com/learning-notes/regular-ar-verbs/', type: 'article' },
            { title: 'YouTube: Conjugating –AR Verbs', url: 'https://www.youtube.com/watch?v=igAIVlfWpMg', type: 'video' }
          ],
          homework: 'Take the verb <em>comprar</em> (to buy). Conjugate it in present tense (eu <em>compro</em>, tu <em>compras</em>, etc.). Write a sentence: "Nós compramos pão." (We buy bread).'
        },
        {
          id: 'lesson7',
          number: 7,
          title: 'Adjectives & Agreement',
          theory: 'Portuguese adjectives change to match the noun\'s gender and number. A masculine noun usually takes a masculine adjective (ending in <em>-o</em>), and a feminine noun a feminine form (ending in <em>-a</em>). For example: <em>o carro é caro</em> (the car is expensive, masc.), <em>a casa é cara</em> (the house is expensive, fem.), <em>os carros são caros</em>. Plurals take <em>-s</em> or <em>-es</em> (just like nouns). Many adjectives have only one form (e.g. <em>grande</em> for masc./fem.).',
          resources: [
            { title: 'PracticePortuguese: Adjectives in Portuguese', url: 'https://www.practiceportuguese.com/learning-notes/adjectives-in-portuguese/', type: 'article' },
            { title: 'YouTube: Portuguese Adjective Agreement', url: 'https://www.youtube.com/watch?v=02SdT2QM35Q', type: 'video' }
          ],
          homework: 'List 5 adjectives (e.g. <em>bonito, grande, pequeno, feliz, ruim</em>). Write one masculine noun and one feminine noun (with article) for each, making the adjective agree (e.g. "o gato bonito, a casa bonita").'
        },
        {
          id: 'lesson8',
          number: 8,
          title: 'Forming Questions',
          theory: 'Learn common question words: <em>Quem</em> (who), <em>O que/Que</em> (what), <em>Quando</em> (when), <em>Onde</em> (where), <em>Como</em> (how), <em>Por que</em> (why), <em>Quanto/quanta</em> (how much/many), <em>Qual</em> (which). For example, "Quem é você?" means "Who are you?", and "Quando é a festa?" means "When is the party?". Notice "Que horas são?" literally means "What hours are there?" to ask the time. To form yes/no questions, intonation is enough (e.g. "Você fala inglês?").',
          resources: [
            { title: 'StreetSmartBrazil: Portuguese Question Words', url: 'https://streetsmartbrazil.com/question-words-who-when-how-portuguese-lesson/', type: 'article' },
            { title: 'PortugueseWithEli: Question Words Explained', url: 'https://portuguesewitheli.com/brazilian-portuguese-grammar/portuguese-question-words-explained/', type: 'article' }
          ],
          homework: 'Write 3 questions in Portuguese using different question words. For example, "O que você quer?" (What do you want?), "Onde você mora?" (Where do you live?), "Por que você estuda português?" (Why do you study Portuguese?).'
        },
        {
          id: 'lesson9',
          number: 9,
          title: 'Basic Prepositions',
          theory: 'Common prepositions include <em>de</em> (of/from), <em>em</em> (in/on/at), <em>a</em> (to/at), <em>para</em> (for/to), <em>com</em> (with), <em>por</em> (by/through), and <em>sem</em> (without). For example, <em>Sou do Brasil</em> means "I am from Brazil" (using <em>de</em>) and <em>Estou em casa</em> means "I am at home" (using <em>em</em>). Prepositions often contract with articles (e.g. <em>de + o = do</em>, <em>em + a = na</em>, <em>a + o = ao</em>). Be careful: English "in/at" can translate to <em>em</em> or <em>a</em> depending on context.',
          resources: [
            { title: 'Preply: Portuguese Prepositions Guide', url: 'https://preply.com/en/blog/portuguese-prepositions-guide/', type: 'article' },
            { title: 'PracticePortuguese: Prepositions & Contractions', url: 'https://www.practiceportuguese.com/learning-notes/prepositions-in-portuguese/', type: 'article' }
          ],
          homework: 'Translate and practice: "I live in Portugal" (Eu moro <em>em</em> Portugal) and "I am going to the school" (Eu vou <em>à</em> escola). Use prepositions <em>de, em, a</em> correctly in simple sentences you create.'
        },
        {
          id: 'lesson10',
          number: 10,
          title: 'Numbers & Time',
          theory: 'Count from 0–10: 0 <em>zero</em>, 1 <em>um/uma</em>, 2 <em>dois/duas</em>, 3 <em>três</em>, 4 <em>quatro</em>, 5 <em>cinco</em>, 6 <em>seis</em>, 7 <em>sete</em>, 8 <em>oito</em>, 9 <em>nove</em>, 10 <em>dez</em>. Notice <em>um/uma, dois/duas</em> vary by noun gender. To tell time, ask "Que horas são?" (literally "What hours are there?"). The answer is "São [hora] horas" (It is [hour] o\'clock). For example, "São duas horas" is 2:00. Use 24-hour clock formally or "horas" informally. Days of week: Segunda-feira (Mon), Terça-feira, Quarta, Quinta, Sexta, Sábado, Domingo.',
          resources: [
            { title: 'FluentIn3Months: Portuguese Numbers 1–10', url: 'https://www.fluentin3months.com/numbers-in-portuguese/', type: 'article' },
            { title: 'PracticePortuguese: Telling Time', url: 'https://www.practiceportuguese.com/learning-notes/hours-and-telling-time/', type: 'article' }
          ],
          homework: 'Practice saying numbers by telling your age and phone number. Ask and answer: "Que horas são?" and answer with the current time in Portuguese. Also practice days: write the days of the week in order in Portuguese.'
        }
      ]
    },
    {
      id: 'vol-3',
      number: 3,
      title: 'Past Tenses & Mood',
      lessons: [
        {
          id: 'lesson11',
          number: 11,
          title: 'Past Tense (Pretérito Perfeito)',
          theory: 'The pretérito perfeito expresses a completed action in the past (e.g. "Eu falei com ela ontem" – I spoke with her yesterday). Regular –AR verbs drop <em>-ar</em> and add <em>-ei, -aste, -ou, -amos, -aram</em>. For example: <em>falar</em> becomes <em>eu falei</em>, <em>tu falaste</em>, <em>ele falou</em>, <em>nós falamos</em>, <em>eles falaram</em>. (Notice <em>nós falamos</em> looks like present tense; context distinguishes them.) Use this tense for actions finished at a specific time (e.g. "Ontem eu estudei" – Yesterday I studied).',
          resources: [
            { title: 'Preply: Portuguese Verb Tenses', url: 'https://preply.com/en/blog/portuguese-verb-tenses-complete-guide/', type: 'article' },
            { title: 'Migaku: Past Tenses (Perfeito vs Imperfeito)', url: 'https://migaku.com/blog/language-fun/portuguese-past-tense-preterito-imperfeito', type: 'article' }
          ],
          homework: 'Conjugate <em>comer</em> in pretérito perfeito (eu <em>comi</em>, tu <em>comeste</em>, etc.). Write a sentence about yesterday: "Ontem eu <em>falei</em> com meu amigo."'
        },
        {
          id: 'lesson12',
          number: 12,
          title: 'Imperfect Tense (Pretérito Imperfeito)',
          theory: 'The pretérito imperfeito describes ongoing or habitual past actions (e.g. "Quando era criança, eu falava muito" – When I was a child, I used to talk a lot). Regular –AR verbs add <em>-ava, -avas, -ava, -ávamos, -avam</em>. For example: <em>falar</em> → <em>eu falava</em>, <em>tu falavas</em>, <em>ele falava</em>, <em>nós falávamos</em>, <em>eles falavam</em>. Use imperfeito for descriptions, habits, or continuous past actions ("Eu sempre bebia café de manhã").',
          resources: [
            { title: 'Migaku: Pretérito Imperfeito Guide', url: 'https://migaku.com/blog/language-fun/portuguese-past-tense-preterito-imperfeito', type: 'article' },
            { title: 'PracticePortuguese: Imperfeito vs Perfeito', url: 'https://www.practiceportuguese.com/learning-notes/basic-portuguese-grammar/', type: 'article' }
          ],
          homework: 'Conjugate <em>falar</em> and <em>comer</em> in imperfeito (eu falava, tu comias, etc.). Write one sentence with imperfeito (e.g. "Quando eu era jovem, jogava futebol.").'
        },
        {
          id: 'lesson13',
          number: 13,
          title: 'Future Tense (Futuro do Presente)',
          theory: 'The simple future tense expresses actions that will happen. Conjugate by adding <em>-ei, -ás, -á, -emos, -ão</em> to the infinitive. For example, <em>falar</em> becomes <em>eu falarei</em> (I will speak), <em>tu falarás</em>, <em>ele falará</em>, <em>nós falaremos</em>, <em>eles falarão</em>. In everyday speech, Portuguese often uses the verb <em>ir</em> + infinitive for future: e.g. "Eu vou falar amanhã" (I\'m going to speak tomorrow). Use future tense for events with clear intentions or promises (e.g. "Amanhã estudarei para o teste.").',
          resources: [
            { title: 'Preply: Portuguese Future Tense', url: 'https://preply.com/en/blog/portuguese-verb-tenses-complete-guide/', type: 'article' },
            { title: 'PracticePortuguese: Future Forms', url: 'https://www.practiceportuguese.com/learning-notes/basic-portuguese-grammar/', type: 'article' }
          ],
          homework: 'Conjugate <em>estudar</em> in the future (eu <em>estudarei</em>, nós <em>estudaremos</em>, etc.). Write a plan: "No próximo fim de semana, eu <em>vou visitar</em> meus avós."'
        },
        {
          id: 'lesson14',
          number: 14,
          title: 'Conditional Mood (Futuro do Pretérito)',
          theory: 'The conditional (futuro do pretérito) expresses hypothetical actions or polite requests ("would"). Form by adding <em>-ia, -ias, -ia, -íamos, -iam</em> to the infinitive. Example for <em>comer</em>: <em>eu comeria</em>, <em>tu comerias</em>, <em>ele comeria</em>, <em>nós comeríamos</em>, <em>eles comeriam</em>. It\'s used in "if" clauses and polite speech: e.g. "Eu falaria com ela se tivesse tempo" ("I would speak with her if I had time").',
          resources: [
            { title: 'PracticePortuguese: Conditional Mood', url: 'https://www.practiceportuguese.com/learning-notes/the-conditional-in-portuguese/', type: 'article' },
            { title: 'StoryLearning: Portuguese Conditional', url: 'https://storylearning.com/learn/portuguese/portuguese-tips/portuguese-conditional-tense', type: 'article' }
          ],
          homework: 'Conjugate <em>ir</em> (to go) in the conditional: "eu <em>iria</em>". Write a hypothetical sentence: "Se eu ganhasse na loteria, eu <em>compraria</em> uma casa." (If I won the lottery, I would buy a house.)'
        },
        {
          id: 'lesson15',
          number: 15,
          title: 'Subjunctive Mood (Introduction)',
          theory: 'The subjunctive expresses doubts, wishes, or non-real situations. In present subjunctive, start from the "eu" form of present and swap endings: <em>-ar</em> verbs take <em>e,e,e,emos,em</em>, <em>-er/-ir</em> take <em>a,a,a,amos,am</em>. For example, <em>falar (que eu fale)</em>, <em>comer (que eu coma)</em>. Common triggers: <em>que</em> after verbs of wishing (<em>Espero que você esteja bem</em> – "I hope that you are well"). Focus is to recognize when subjunctive is needed.',
          resources: [
            { title: 'Preply: Portuguese Subjunctive Overview', url: 'https://preply.com/en/blog/portuguese-verb-tenses-complete-guide/', type: 'article' },
            { title: 'PracticePortuguese: Subjunctive Info', url: 'https://www.practiceportuguese.com/learning-notes/basic-portuguese-grammar/', type: 'article' }
          ],
          homework: 'Write one sentence expressing a wish or doubt, using <em>que</em>. E.g. "Espero que ele venha amanhã." (I hope he comes tomorrow.) Research the correct subjunctive form of the verb online and write it in your sentence.'
        }
      ]
    },
    {
      id: 'vol-4',
      number: 4,
      title: 'Advanced Use & Practice',
      lessons: [
        {
          id: 'lesson16',
          number: 16,
          title: 'Subjunctive Continued (Imperfect & Future)',
          theory: 'In Portuguese there is also the past (imperfect) subjunctive (e.g. "se eu falasse" – if I spoke) and future subjunctive (e.g. "quando você chegar" – when you arrive). These are used in conditional and time clauses. Imperfect subjunctive often uses <em>-asse</em> / <em>-esse</em> endings (e.g. <em>falasse, comesse</em>) and future subjunctive is formed from 3rd person plural preterite (e.g. <em>eles falaram</em> → <em>quando eles falarem</em>).',
          resources: [
            { title: 'Preply: Past & Future Subjunctive', url: 'https://preply.com/en/blog/portuguese-verb-tenses-complete-guide/', type: 'article' },
            { title: 'Migaku: Subjunctive Practice Tips', url: 'https://migaku.com/blog/language-fun/portuguese-past-tense-preterito-imperfeito', type: 'article' }
          ],
          homework: 'Compose a conditional sentence using past subjunctive: e.g. "Se eu <em>fosse</em> rico, viajaria mais." (If I were rich, I would travel more.)'
        },
        {
          id: 'lesson17',
          number: 17,
          title: 'Imperative (Commands)',
          theory: 'The imperative is the command form. Affirmative commands have these endings for regular verbs:<br>• For <em>tu</em> (informal you): drop <em>-s</em> from present <em>-es/-as</em> ending. (e.g. <em>você come → come</em>, <em>você fala → fala</em>).<br>• For <em>você</em> (formal you): use <em>-e</em> for -ar verbs (ex: <em>falar → fale</em>) or <em>-a</em> for -er/-ir verbs (ex: <em>comer → coma</em>).<br>• For <em>nós</em> (let\'s): use <em>-emos</em> for -ar, <em>-amos</em> for -er/-ir. (e.g. <em>vamos falar</em> or <em>fale­mos</em>).<br>• For <em>vocês</em> (plural you): use <em>-em</em> for -ar, <em>-am</em> for -er/-ir verbs. (e.g. <em>falem, comam</em>). Negative commands use "não" before the present subjunctive form (<em>não fale!</em>).',
          resources: [
            { title: 'PracticePortuguese: The Imperative', url: 'https://www.practiceportuguese.com/learning-notes/the-imperative/', type: 'article' },
            { title: 'PortugueseWithEli: Commands & Examples', url: 'https://portuguesewitheli.com/brazilian-portuguese-grammar/imperative-portuguese/', type: 'article' }
          ],
          homework: 'Turn these sentences into commands: "(tu) comer a sopa" → "<em>Come a sopa!</em>" and "(você) falar mais devagar" → "<em>Fale mais devagar!</em>" Practice saying both positive and negative forms (e.g. "Não fale alto!").'
        },
        {
          id: 'lesson18',
          number: 18,
          title: 'Conditional & Hypotheticals',
          theory: 'We reinforce conditional for polite/hypothetical speech. Use conditional to make polite requests (e.g. "<em>Gostaria</em> de ajuda?" – "Would you like help?"). Combined with "se" it forms conditional clauses: "Se eu <em>tivesse</em> tempo, <em>faria</em>…" (If I had time, I would do…). Note that conditional is often used with past subjunctive after "se". There is also the future-of-the-past compound (conditional perfect), using <em>teria</em> + past participle to say "would have".',
          resources: [
            { title: 'PracticePortuguese: The Conditional', url: 'https://www.practiceportuguese.com/learning-notes/the-conditional-in-portuguese/', type: 'article' },
            { title: 'StoryLearning: Portuguese Conditional', url: 'https://storylearning.com/learn/portuguese/portuguese-tips/portuguese-conditional-tense', type: 'article' }
          ],
          homework: 'Write a polite question using conditional: e.g. "<em>Você poderia repetir, por favor?</em>" (Could you repeat, please?). Also write one "if" sentence with conditional: "Se eu <em>trabalhasse</em> mais, teria dinheiro." (If I worked more, I would have money.)'
        },
        {
          id: 'lesson19',
          number: 19,
          title: 'Conjunctions & Complex Sentences',
          theory: 'Join ideas using conjunctions and subordinate clauses. Common connectors: <em>e</em> (and), <em>mas</em> (but), <em>porque</em> (because), <em>que</em> (that), <em>se</em> (if), <em>quando</em> (when), <em>enquanto</em> (while), <em>embora</em> (although). For example: "Eu estudo porque gosto" (I study because I like it), and "Quando você chegar, ligue para mim" (When you arrive, call me). Use <em>que</em> to introduce relative clauses ("O livro que eu li" – the book that I read).',
          resources: [
            { title: 'PortugueseWithEli: Conditional Clauses', url: 'https://portuguesewitheli.com/brazilian-portuguese-grammar/portuguese-conditionals', type: 'article' },
            { title: 'PracticePortuguese: Sentence Structure', url: 'https://www.practiceportuguese.com/learning-notes/basic-portuguese-grammar/', type: 'article' }
          ],
          homework: 'Combine two simple sentences into one complex sentence using a conjunction. For example: "Eu estudo. Eu quero aprender." → "Eu estudo porque quero aprender." Practice at least 3 different connectors.'
        },
        {
          id: 'lesson20',
          number: 20,
          title: 'Review & Conversation Practice',
          theory: 'Consolidate your knowledge by practicing conversation. Common phrases: <em>Por favor, com licença, desculpe, está bem</em>. Review any trouble spots (pronunciation, agreements, tense uses). Engage with Portuguese media or a language partner to reinforce skills.',
          resources: [
            { title: 'Duolingo: Portuguese Course (free)', url: 'https://www.duolingo.com/course/pt/en/Learn-Portuguese', type: 'course' },
            { title: 'YouTube: Portuguese Content (Porta dos Fundos)', url: 'https://www.youtube.com/user/PortaDosFundos', type: 'video' }
          ],
          homework: 'Write a short self-introduction paragraph (name, age, hobbies, where you live) using as many grammatical points learned as possible. Or practice a dialogue with a partner, incorporating greetings, past/present talk, and questions.'
        }
      ]
    }
  ]
};
