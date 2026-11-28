/* English Adventure — learning content */
window.EA_DATA = (() => {
  const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2'];

  const MODULES = [
    { id: 'alphabet', title: 'Английский алфавит', emoji: '🔤', desc: 'Буквы, звуки и первые слова' },
    { id: 'vocabulary', title: 'Слова и словарный запас', emoji: '📚', desc: 'Тематические слова с упражнениями' },
    { id: 'grammar', title: 'Грамматика', emoji: '🧩', desc: 'Правила и практика на примерах' },
    { id: 'pronunciation', title: 'Произношение', emoji: '🗣️', desc: 'Слушай, повторяй, различай звуки' },
    { id: 'listening', title: 'Аудирование', emoji: '🎧', desc: 'Короткие тексты на слух' },
    { id: 'sentences', title: 'Составление предложений', emoji: '✍️', desc: 'Собирай фразы по правилам' },
    { id: 'dialogues', title: 'Диалоги', emoji: '💬', desc: 'Разговоры из реальной жизни' },
    { id: 'daily', title: 'Ежедневные задания', emoji: '📅', desc: 'Небольшая практика каждый день' },
    { id: 'review', title: 'Повторение', emoji: '🔁', desc: 'Закрепляй изученное' },
    { id: 'tests', title: 'Итоговые тесты', emoji: '🏆', desc: 'Проверь уровень целиком' }
  ];

  const ALPHABET = [
    { letter: 'A', name: 'ay', tip: 'Как русская «эй»', examples: [['apple', 'яблоко'], ['ant', 'муравей'], ['airplane', 'самолёт']] },
    { letter: 'B', name: 'bee', tip: 'Как «би»', examples: [['book', 'книга'], ['ball', 'мяч'], ['bus', 'автобус']] },
    { letter: 'C', name: 'see', tip: 'Как «си»', examples: [['cat', 'кот'], ['car', 'машина'], ['cup', 'чашка']] },
    { letter: 'D', name: 'dee', tip: 'Как «ди»', examples: [['dog', 'собака'], ['door', 'дверь'], ['day', 'день']] },
    { letter: 'E', name: 'ee', tip: 'Как «и»', examples: [['egg', 'яйцо'], ['elephant', 'слон'], ['ear', 'ухо']] },
    { letter: 'F', name: 'eff', tip: 'Как «эф»', examples: [['fish', 'рыба'], ['family', 'семья'], ['five', 'пять']] },
    { letter: 'G', name: 'jee', tip: 'Как «джи»', examples: [['girl', 'девочка'], ['green', 'зелёный'], ['game', 'игра']] },
    { letter: 'H', name: 'aitch', tip: 'Как «эйч»', examples: [['house', 'дом'], ['hand', 'рука'], ['hello', 'привет']] },
    { letter: 'I', name: 'eye', tip: 'Как «ай»', examples: [['ice', 'лёд'], ['insect', 'насекомое'], ['island', 'остров']] },
    { letter: 'J', name: 'jay', tip: 'Как «джей»', examples: [['juice', 'сок'], ['jump', 'прыгать'], ['jacket', 'куртка']] },
    { letter: 'K', name: 'kay', tip: 'Как «кей»', examples: [['key', 'ключ'], ['king', 'король'], ['kite', 'воздушный змей']] },
    { letter: 'L', name: 'ell', tip: 'Как «эл»', examples: [['lion', 'лев'], ['lamp', 'лампа'], ['love', 'любовь']] },
    { letter: 'M', name: 'em', tip: 'Как «эм»', examples: [['milk', 'молоко'], ['moon', 'луна'], ['mother', 'мама']] },
    { letter: 'N', name: 'en', tip: 'Как «эн»', examples: [['nose', 'нос'], ['night', 'ночь'], ['name', 'имя']] },
    { letter: 'O', name: 'oh', tip: 'Как «оу»', examples: [['orange', 'апельсин'], ['open', 'открывать'], ['octopus', 'осьминог']] },
    { letter: 'P', name: 'pee', tip: 'Как «пи»', examples: [['pen', 'ручка'], ['pizza', 'пицца'], ['park', 'парк']] },
    { letter: 'Q', name: 'cue', tip: 'Как «кью»', examples: [['queen', 'королева'], ['question', 'вопрос'], ['quiet', 'тихий']] },
    { letter: 'R', name: 'ar', tip: 'Как «ар»', examples: [['red', 'красный'], ['rabbit', 'кролик'], ['rain', 'дождь']] },
    { letter: 'S', name: 'ess', tip: 'Как «эс»', examples: [['sun', 'солнце'], ['school', 'школа'], ['sister', 'сестра']] },
    { letter: 'T', name: 'tee', tip: 'Как «ти»', examples: [['table', 'стол'], ['tree', 'дерево'], ['tea', 'чай']] },
    { letter: 'U', name: 'you', tip: 'Как «ю»', examples: [['umbrella', 'зонт'], ['up', 'вверх'], ['under', 'под']] },
    { letter: 'V', name: 'vee', tip: 'Как «ви»', examples: [['violin', 'скрипка'], ['van', 'фургон'], ['very', 'очень']] },
    { letter: 'W', name: 'double-u', tip: 'Как «дабл-ю»', examples: [['water', 'вода'], ['window', 'окно'], ['white', 'белый']] },
    { letter: 'X', name: 'ex', tip: 'Как «экс»', examples: [['box', 'коробка'], ['fox', 'лиса'], ['six', 'шесть']] },
    { letter: 'Y', name: 'why', tip: 'Как «уай»', examples: [['yellow', 'жёлтый'], ['yes', 'да'], ['yogurt', 'йогурт']] },
    { letter: 'Z', name: 'zee / zed', tip: 'Как «зи» (US) или «зед» (UK)', examples: [['zoo', 'зоопарк'], ['zebra', 'зебра'], ['zero', 'ноль']] }
  ];

  const VOCAB = {
    A0: [
      { topic: 'Приветствия', words: [
        ['hello', 'привет'], ['hi', 'хай'], ['bye', 'пока'], ['please', 'пожалуйста'],
        ['thank you', 'спасибо'], ['yes', 'да'], ['no', 'нет'], ['sorry', 'извини']
      ]},
      { topic: 'Семья', words: [
        ['mother', 'мама'], ['father', 'папа'], ['sister', 'сестра'], ['brother', 'брат'],
        ['family', 'семья'], ['baby', 'малыш'], ['friend', 'друг'], ['name', 'имя']
      ]},
      { topic: 'Цвета', words: [
        ['red', 'красный'], ['blue', 'синий'], ['green', 'зелёный'], ['yellow', 'жёлтый'],
        ['black', 'чёрный'], ['white', 'белый'], ['orange', 'оранжевый'], ['pink', 'розовый']
      ]},
      { topic: 'Числа 1–10', words: [
        ['one', 'один'], ['two', 'два'], ['three', 'три'], ['four', 'четыре'],
        ['five', 'пять'], ['six', 'шесть'], ['seven', 'семь'], ['eight', 'восемь'],
        ['nine', 'девять'], ['ten', 'десять']
      ]}
    ],
    A1: [
      { topic: 'Еда', words: [
        ['apple', 'яблоко'], ['bread', 'хлеб'], ['milk', 'молоко'], ['water', 'вода'],
        ['tea', 'чай'], ['coffee', 'кофе'], ['egg', 'яйцо'], ['cheese', 'сыр'],
        ['meat', 'мясо'], ['rice', 'рис']
      ]},
      { topic: 'Дом', words: [
        ['house', 'дом'], ['room', 'комната'], ['kitchen', 'кухня'], ['door', 'дверь'],
        ['window', 'окно'], ['table', 'стол'], ['chair', 'стул'], ['bed', 'кровать']
      ]},
      { topic: 'Школа и работа', words: [
        ['school', 'школа'], ['book', 'книга'], ['pen', 'ручка'], ['teacher', 'учитель'],
        ['student', 'ученик'], ['work', 'работа'], ['office', 'офис'], ['computer', 'компьютер']
      ]},
      { topic: 'Дни недели', words: [
        ['Monday', 'понедельник'], ['Tuesday', 'вторник'], ['Wednesday', 'среда'],
        ['Thursday', 'четверг'], ['Friday', 'пятница'], ['Saturday', 'суббота'], ['Sunday', 'воскресенье']
      ]}
    ],
    A2: [
      { topic: 'Путешествия', words: [
        ['ticket', 'билет'], ['airport', 'аэропорт'], ['train', 'поезд'], ['hotel', 'отель'],
        ['map', 'карта'], ['passport', 'паспорт'], ['luggage', 'багаж'], ['station', 'станция']
      ]},
      { topic: 'Погода', words: [
        ['sunny', 'солнечно'], ['rainy', 'дождливо'], ['cloudy', 'облачно'], ['windy', 'ветрено'],
        ['snow', 'снег'], ['hot', 'жарко'], ['cold', 'холодно'], ['weather', 'погода']
      ]},
      { topic: 'Чувства', words: [
        ['happy', 'счастливый'], ['sad', 'грустный'], ['tired', 'усталый'], ['hungry', 'голодный'],
        ['thirsty', 'испытывающий жажду'], ['angry', 'сердитый'], ['bored', 'скучающий'], ['excited', 'взволнованный']
      ]}
    ],
    B1: [
      { topic: 'Работа и карьера', words: [
        ['deadline', 'срок'], ['meeting', 'встреча'], ['salary', 'зарплата'], ['experience', 'опыт'],
        ['skill', 'навык'], ['interview', 'собеседование'], ['colleague', 'коллега'], ['project', 'проект']
      ]},
      { topic: 'Город', words: [
        ['traffic', 'движение'], ['neighbourhood', 'район'], ['pedestrian', 'пешеход'],
        ['crossing', 'переход'], ['subway', 'метро'], ['rent', 'аренда'],
        ['crowded', 'людный'], ['convenient', 'удобный']
      ]}
    ],
    B2: [
      { topic: 'Абстрактные понятия', words: [
        ['opportunity', 'возможность'], ['responsibility', 'ответственность'], ['achievement', 'достижение'],
        ['challenge', 'вызов'], ['perspective', 'точка зрения'], ['compromise', 'компромисс'],
        ['awareness', 'осведомлённость'], ['efficiency', 'эффективность']
      ]}
    ]
  };

  const GRAMMAR = {
    A0: [
      {
        id: 'to-be',
        title: 'Глагол to be (am / is / are)',
        theory: 'Глагол <strong>to be</strong> значит «быть / являться». Формы: <em>I am</em>, <em>he/she/it is</em>, <em>you/we/they are</em>.',
        examples: ['I am a student.', 'She is happy.', 'They are friends.'],
        exercises: [
          { type: 'choice', prompt: 'Выбери правильный вариант: I ___ a teacher.', options: ['am', 'is', 'are'], answer: 'am' },
          { type: 'choice', prompt: 'She ___ my sister.', options: ['am', 'is', 'are'], answer: 'is' },
          { type: 'choice', prompt: 'We ___ at home.', options: ['am', 'is', 'are'], answer: 'are' },
          { type: 'choice', prompt: 'It ___ a cat.', options: ['am', 'is', 'are'], answer: 'is' }
        ]
      },
      {
        id: 'articles',
        title: 'Артикли a / an',
        theory: '<strong>a</strong> — перед согласным звуком (<em>a book</em>). <strong>an</strong> — перед гласным звуком (<em>an apple</em>).',
        examples: ['a dog', 'a car', 'an egg', 'an umbrella'],
        exercises: [
          { type: 'choice', prompt: '___ apple', options: ['a', 'an'], answer: 'an' },
          { type: 'choice', prompt: '___ book', options: ['a', 'an'], answer: 'a' },
          { type: 'choice', prompt: '___ orange', options: ['a', 'an'], answer: 'an' },
          { type: 'choice', prompt: '___ house', options: ['a', 'an'], answer: 'a' }
        ]
      },
      {
        id: 'pronouns',
        title: 'Личные местоимения',
        theory: 'I, you, he, she, it, we, they — базовые подлежащие в предложении.',
        examples: ['I like milk.', 'He is tall.', 'They play football.'],
        exercises: [
          { type: 'choice', prompt: '___ is my mother. (она)', options: ['He', 'She', 'They'], answer: 'She' },
          { type: 'choice', prompt: '___ are my friends.', options: ['He', 'It', 'They'], answer: 'They' },
          { type: 'choice', prompt: '___ am happy.', options: ['I', 'You', 'We'], answer: 'I' }
        ]
      }
    ],
    A1: [
      {
        id: 'present-simple',
        title: 'Present Simple',
        theory: 'Настоящее простое: привычки и факты. У he/she/it к глаголу добавляется <strong>-s/-es</strong>: <em>she works</em>.',
        examples: ['I live in Moscow.', 'She works in a school.', 'They play tennis.'],
        exercises: [
          { type: 'choice', prompt: 'He ___ English every day.', options: ['study', 'studies', 'studying'], answer: 'studies' },
          { type: 'choice', prompt: 'I ___ coffee in the morning.', options: ['drink', 'drinks', 'drinking'], answer: 'drink' },
          { type: 'choice', prompt: 'Do you ___ football?', options: ['plays', 'play', 'playing'], answer: 'play' }
        ]
      },
      {
        id: 'there-is',
        title: 'There is / There are',
        theory: '<em>There is</em> — для одного предмета. <em>There are</em> — для нескольких.',
        examples: ['There is a book on the table.', 'There are two chairs.'],
        exercises: [
          { type: 'choice', prompt: '___ a cat in the room.', options: ['There is', 'There are'], answer: 'There is' },
          { type: 'choice', prompt: '___ three apples.', options: ['There is', 'There are'], answer: 'There are' }
        ]
      },
      {
        id: 'possessives',
        title: 'Притяжательные местоимения',
        theory: 'my, your, his, her, its, our, their — «чей?»',
        examples: ['This is my bag.', 'Where is your phone?', 'Their house is big.'],
        exercises: [
          { type: 'choice', prompt: 'This is ___ book. (моя)', options: ['my', 'your', 'their'], answer: 'my' },
          { type: 'choice', prompt: 'She loves ___ dog.', options: ['his', 'her', 'our'], answer: 'her' }
        ]
      }
    ],
    A2: [
      {
        id: 'past-simple',
        title: 'Past Simple',
        theory: 'Прошедшее простое: правильные глаголы + <strong>-ed</strong> (<em>worked</em>). Неправильные — особые формы (<em>went, saw, had</em>).',
        examples: ['I visited my grandma yesterday.', 'She went to school.', 'We watched a film.'],
        exercises: [
          { type: 'choice', prompt: 'Yesterday I ___ to the park.', options: ['go', 'went', 'goes'], answer: 'went' },
          { type: 'choice', prompt: 'She ___ a new book last week.', options: ['buy', 'buys', 'bought'], answer: 'bought' },
          { type: 'choice', prompt: 'Did you ___ the movie?', options: ['watch', 'watched', 'watching'], answer: 'watch' }
        ]
      },
      {
        id: 'countable',
        title: 'Исчисляемые и неисчисляемые',
        theory: 'Исчисляемые: <em>an apple, two apples</em>. Неисчисляемые: <em>milk, water, rice</em> (без a/an во множественном).',
        examples: ['I have three apples.', 'I need some milk.', 'There is a lot of rice.'],
        exercises: [
          { type: 'choice', prompt: 'I would like ___ water.', options: ['a', 'an', 'some'], answer: 'some' },
          { type: 'choice', prompt: 'There are ___ chairs here.', options: ['much', 'many', 'a little'], answer: 'many' }
        ]
      }
    ],
    B1: [
      {
        id: 'present-perfect',
        title: 'Present Perfect',
        theory: 'have/has + V3: опыт и результат к настоящему. <em>I have visited London.</em>',
        examples: ['I have finished my homework.', 'She has lived here for 5 years.'],
        exercises: [
          { type: 'choice', prompt: 'I ___ never been to Spain.', options: ['have', 'has', 'had'], answer: 'have' },
          { type: 'choice', prompt: 'She ___ already left.', options: ['have', 'has', 'is'], answer: 'has' }
        ]
      },
      {
        id: 'first-conditional',
        title: 'First Conditional',
        theory: 'If + Present Simple, will + V1 — реальное будущее условие.',
        examples: ['If it rains, I will stay home.', 'If you study, you will pass.'],
        exercises: [
          { type: 'choice', prompt: 'If I ___ free, I will call you.', options: ['am', 'will be', 'was'], answer: 'am' },
          { type: 'choice', prompt: 'If she studies, she ___ the exam.', options: ['pass', 'will pass', 'passed'], answer: 'will pass' }
        ]
      }
    ],
    B2: [
      {
        id: 'passive',
        title: 'Passive Voice',
        theory: 'be + V3: действие важнее исполнителя. <em>The letter was sent yesterday.</em>',
        examples: ['English is spoken here.', 'The cake was made by my mom.'],
        exercises: [
          { type: 'choice', prompt: 'This book ___ in 1999.', options: ['wrote', 'was written', 'is writing'], answer: 'was written' },
          { type: 'choice', prompt: 'The windows ___ every week.', options: ['clean', 'are cleaned', 'cleaned'], answer: 'are cleaned' }
        ]
      }
    ]
  };

  const PRONUNCIATION = {
    A0: [
      { title: 'Базовые гласные', tip: 'Слушай и выбирай слово, которое услышал.', items: [
        { word: 'cat', ipa: '/kæt/', distractors: ['cut', 'cot'] },
        { word: 'bed', ipa: '/bed/', distractors: ['bad', 'bid'] },
        { word: 'sit', ipa: '/sɪt/', distractors: ['set', 'sat'] },
        { word: 'dog', ipa: '/dɒg/', distractors: ['dig', 'dug'] }
      ]},
      { title: 'Согласные th / w / v', tip: 'Русскоязычным важно различать w и v, а также th.', items: [
        { word: 'think', ipa: '/θɪŋk/', distractors: ['sink', 'pink'] },
        { word: 'this', ipa: '/ðɪs/', distractors: ['dis', 'these'] },
        { word: 'very', ipa: '/ˈveri/', distractors: ['wary', 'berry'] },
        { word: 'water', ipa: '/ˈwɔːtə/', distractors: ['voter', 'waiter'] }
      ]}
    ],
    A1: [
      { title: 'Минимальные пары', tip: 'Одна буква — другой смысл.', items: [
        { word: 'ship', ipa: '/ʃɪp/', distractors: ['sheep', 'shop'] },
        { word: 'sheep', ipa: '/ʃiːp/', distractors: ['ship', 'cheap'] },
        { word: 'leave', ipa: '/liːv/', distractors: ['live', 'leaf'] },
        { word: 'live', ipa: '/lɪv/', distractors: ['leave', 'love'] }
      ]}
    ],
    A2: [
      { title: 'Ударение в словах', tip: 'Ударение меняет ритм слова.', items: [
        { word: 'hotel', ipa: '/həʊˈtel/', distractors: ['hostel', 'hot'] },
        { word: 'computer', ipa: '/kəmˈpjuːtə/', distractors: ['complete', 'compete'] },
        { word: 'banana', ipa: '/bəˈnɑːnə/', distractors: ['banner', 'banter'] }
      ]}
    ],
    B1: [
      { title: 'Связность речи', tip: 'Слова часто «склеиваются»: want to → wanna (разговорно).', items: [
        { word: 'going to', ipa: '/ˈɡəʊɪŋ tə/', distractors: ['gone to', 'got to'] },
        { word: 'want to', ipa: '/ˈwɒnt tə/', distractors: ['wanted', 'won too'] }
      ]}
    ],
    B2: [
      { title: 'Сложные сочетания', tip: 'Тренируй точность на многосложных словах.', items: [
        { word: 'responsibility', ipa: '/rɪˌspɒnsəˈbɪləti/', distractors: ['responsive', 'possibility'] },
        { word: 'comfortable', ipa: '/ˈkʌmftəbl/', distractors: ['comparable', 'comptable'] }
      ]}
    ]
  };

  const LISTENING = {
    A0: [
      {
        id: 'hello-anna',
        title: 'Знакомство с Анной',
        text: 'Hello! My name is Anna. I am seven. I like cats. I have a red bag.',
        questions: [
          { q: 'Как зовут девочку?', options: ['Anna', 'Amy', 'Alice'], answer: 'Anna' },
          { q: 'Сколько ей лет?', options: ['5', '7', '10'], answer: '7' },
          { q: 'Что ей нравится?', options: ['Dogs', 'Cats', 'Birds'], answer: 'Cats' }
        ]
      },
      {
        id: 'my-family',
        title: 'Моя семья',
        text: 'This is my family. My mother is kind. My father is tall. I have one sister.',
        questions: [
          { q: 'Отец какой?', options: ['Tall', 'Short', 'Young'], answer: 'Tall' },
          { q: 'Сколько сестёр?', options: ['One', 'Two', 'None'], answer: 'One' }
        ]
      }
    ],
    A1: [
      {
        id: 'morning',
        title: 'Утро Тома',
        text: 'Tom gets up at seven. He eats bread and drinks milk. Then he goes to school by bus.',
        questions: [
          { q: 'Во сколько встаёт Том?', options: ['At 6', 'At 7', 'At 8'], answer: 'At 7' },
          { q: 'Что он пьёт?', options: ['Tea', 'Juice', 'Milk'], answer: 'Milk' },
          { q: 'Как он едет в школу?', options: ['By bus', 'By car', 'On foot'], answer: 'By bus' }
        ]
      },
      {
        id: 'at-cafe',
        title: 'В кафе',
        text: 'Sara is in a cafe. She wants a sandwich and tea. The tea is hot. She says thank you.',
        questions: [
          { q: 'Где Сара?', options: ['At home', 'In a cafe', 'At school'], answer: 'In a cafe' },
          { q: 'Что она хочет?', options: ['Pizza', 'A sandwich and tea', 'Only water'], answer: 'A sandwich and tea' }
        ]
      }
    ],
    A2: [
      {
        id: 'weekend',
        title: 'Выходные',
        text: 'Last Saturday I visited my grandparents. We cooked dinner together and watched a funny film. It was a great day.',
        questions: [
          { q: 'Когда это было?', options: ['Last Saturday', 'Yesterday', 'On Monday'], answer: 'Last Saturday' },
          { q: 'Что они смотрели?', options: ['News', 'A funny film', 'A football match'], answer: 'A funny film' }
        ]
      }
    ],
    B1: [
      {
        id: 'job-interview',
        title: 'Собеседование',
        text: 'I have worked as a designer for three years. I enjoy teamwork and solving problems. I am looking for a new challenge.',
        questions: [
          { q: 'Сколько лет опыта?', options: ['1', '3', '5'], answer: '3' },
          { q: 'Что человеку нравится?', options: ['Working alone', 'Teamwork', 'Traveling only'], answer: 'Teamwork' }
        ]
      }
    ],
    B2: [
      {
        id: 'opinion',
        title: 'Мнение о городе',
        text: 'Although the city is crowded, public transport is efficient. Many people commute daily, so planning your route carefully saves time.',
        questions: [
          { q: 'Какой транспорт?', options: ['Inefficient', 'Efficient', 'Unavailable'], answer: 'Efficient' },
          { q: 'Что помогает экономить время?', options: ['Sleeping late', 'Planning the route', 'Avoiding maps'], answer: 'Planning the route' }
        ]
      }
    ]
  };

  const SENTENCES = {
    A0: [
      { en: 'I am a student', ru: 'Я ученик / студент' },
      { en: 'This is a cat', ru: 'Это кот' },
      { en: 'I like milk', ru: 'Я люблю молоко' },
      { en: 'She is my sister', ru: 'Она моя сестра' },
      { en: 'It is a red ball', ru: 'Это красный мяч' },
      { en: 'We are friends', ru: 'Мы друзья' }
    ],
    A1: [
      { en: 'I live in a big house', ru: 'Я живу в большом доме' },
      { en: 'She works every day', ru: 'Она работает каждый день' },
      { en: 'There is a book on the table', ru: 'На столе лежит книга' },
      { en: 'Do you like pizza', ru: 'Тебе нравится пицца?' },
      { en: 'My father drinks tea', ru: 'Мой папа пьёт чай' },
      { en: 'They play football at school', ru: 'Они играют в футбол в школе' }
    ],
    A2: [
      { en: 'I went to the park yesterday', ru: 'Вчера я ходил в парк' },
      { en: 'She bought a new dress', ru: 'Она купила новое платье' },
      { en: 'We watched a film last night', ru: 'Вчера вечером мы смотрели фильм' },
      { en: 'There were many people at the station', ru: 'На станции было много людей' }
    ],
    B1: [
      { en: 'I have never visited London', ru: 'Я никогда не был в Лондоне' },
      { en: 'If it rains I will stay home', ru: 'Если будет дождь, я останусь дома' },
      { en: 'She has worked here for two years', ru: 'Она работает здесь два года' }
    ],
    B2: [
      { en: 'The letter was sent yesterday', ru: 'Письмо было отправлено вчера' },
      { en: 'Although he was tired he finished the project', ru: 'Хотя он устал, он закончил проект' }
    ]
  };

  const DIALOGUES = {
    A0: [
      {
        id: 'hello',
        title: 'Приветствие',
        lines: [
          { who: 'A', text: 'Hello!' },
          { who: 'B', text: 'Hi! What is your name?' },
          { who: 'A', text: 'My name is Mia. And you?' },
          { who: 'B', text: 'I am Leo. Nice to meet you!' }
        ],
        tasks: [
          { type: 'choice', prompt: 'Что говорит B после Hello?', options: ['Hi! What is your name?', 'Bye!', 'I am hungry.'], answer: 'Hi! What is your name?' },
          { type: 'choice', prompt: 'Как зовут второго человека?', options: ['Mia', 'Leo', 'Tom'], answer: 'Leo' }
        ]
      },
      {
        id: 'thanks',
        title: 'Спасибо и пожалуйста',
        lines: [
          { who: 'A', text: 'Can I have an apple, please?' },
          { who: 'B', text: 'Yes. Here you are.' },
          { who: 'A', text: 'Thank you!' },
          { who: 'B', text: 'You are welcome.' }
        ],
        tasks: [
          { type: 'choice', prompt: 'Как вежливо попросить яблоко?', options: ['Give apple!', 'Can I have an apple, please?', 'I take apple.'], answer: 'Can I have an apple, please?' },
          { type: 'choice', prompt: 'Ответ на Thank you:', options: ['Sorry', 'You are welcome', 'Goodbye'], answer: 'You are welcome' }
        ]
      }
    ],
    A1: [
      {
        id: 'cafe',
        title: 'В кафе',
        lines: [
          { who: 'Waiter', text: 'Hello! What would you like?' },
          { who: 'You', text: 'I would like a sandwich and tea, please.' },
          { who: 'Waiter', text: 'Anything else?' },
          { who: 'You', text: 'No, thank you.' }
        ],
        tasks: [
          { type: 'choice', prompt: 'Как заказать еду?', options: ['I would like a sandwich and tea, please.', 'Give food.', 'I am sandwich.'], answer: 'I would like a sandwich and tea, please.' },
          { type: 'order', prompt: 'Собери ответ официанта: Anything else?', answer: 'Anything else?' }
        ]
      },
      {
        id: 'directions',
        title: 'Где школа?',
        lines: [
          { who: 'A', text: 'Excuse me, where is the school?' },
          { who: 'B', text: 'Go straight and turn left.' },
          { who: 'A', text: 'Thank you very much!' },
          { who: 'B', text: 'No problem.' }
        ],
        tasks: [
          { type: 'choice', prompt: 'Как вежливо привлечь внимание?', options: ['Hey you!', 'Excuse me', 'Listen!'], answer: 'Excuse me' },
          { type: 'choice', prompt: 'Куда повернуть?', options: ['Right', 'Left', 'Back'], answer: 'Left' }
        ]
      }
    ],
    A2: [
      {
        id: 'hotel',
        title: 'В отеле',
        lines: [
          { who: 'Guest', text: 'Good evening. I have a reservation.' },
          { who: 'Clerk', text: 'What is your name, please?' },
          { who: 'Guest', text: 'Anna Petrova.' },
          { who: 'Clerk', text: 'Your room is 214. Enjoy your stay!' }
        ],
        tasks: [
          { type: 'choice', prompt: 'Что говорит гость в начале?', options: ['I have a reservation.', 'I want food.', 'Where is school?'], answer: 'I have a reservation.' },
          { type: 'choice', prompt: 'Номер комнаты?', options: ['212', '214', '240'], answer: '214' }
        ]
      }
    ],
    B1: [
      {
        id: 'meeting',
        title: 'Рабочая встреча',
        lines: [
          { who: 'Manager', text: 'Shall we start the meeting?' },
          { who: 'You', text: 'Yes. I prepared the report.' },
          { who: 'Manager', text: 'Great. Could you share the main points?' },
          { who: 'You', text: 'Sure. First, sales increased by 12%.' }
        ],
        tasks: [
          { type: 'choice', prompt: 'Как предложить начать встречу?', options: ['Shall we start the meeting?', 'Start now!', 'We meeting?'], answer: 'Shall we start the meeting?' },
          { type: 'choice', prompt: 'На сколько выросли продажи?', options: ['2%', '12%', '20%'], answer: '12%' }
        ]
      }
    ],
    B2: [
      {
        id: 'debate',
        title: 'Обсуждение идеи',
        lines: [
          { who: 'A', text: 'I see your point, but I am not entirely convinced.' },
          { who: 'B', text: 'What concerns you the most?' },
          { who: 'A', text: 'The timeline seems too ambitious.' },
          { who: 'B', text: 'We could adjust the milestones then.' }
        ],
        tasks: [
          { type: 'choice', prompt: 'Что беспокоит A?', options: ['The budget', 'The timeline', 'The team'], answer: 'The timeline' },
          { type: 'choice', prompt: 'Предложение B:', options: ['Cancel the project', 'Adjust the milestones', 'Ignore concerns'], answer: 'Adjust the milestones' }
        ]
      }
    ]
  };

  const DAILY_POOL = {
    A0: [
      { id: 'a0-v1', kind: 'vocabulary', title: 'Выучи 4 цвета', detail: 'red, blue, green, yellow' },
      { id: 'a0-a1', kind: 'alphabet', title: 'Повтори буквы A–G', detail: 'Назови каждую букву вслух' },
      { id: 'a0-g1', kind: 'grammar', title: '3 предложения с am/is/are', detail: 'Напиши или скажи вслух' },
      { id: 'a0-l1', kind: 'listening', title: 'Прослушай «Знакомство с Анной»', detail: 'Ответь на 2 вопроса' },
      { id: 'a0-s1', kind: 'sentences', title: 'Собери фразу I like milk', detail: 'Модуль «Составление предложений»' }
    ],
    A1: [
      { id: 'a1-v1', kind: 'vocabulary', title: 'Тема «Еда» — 5 слов', detail: 'apple, bread, milk, water, tea' },
      { id: 'a1-g1', kind: 'grammar', title: 'Present Simple: he/she + -s', detail: 'Составь 3 предложения' },
      { id: 'a1-d1', kind: 'dialogues', title: 'Диалог «В кафе»', detail: 'Пройди задания диалога' },
      { id: 'a1-p1', kind: 'pronunciation', title: 'Минимальные пары ship/sheep', detail: 'Слушай и выбирай' },
      { id: 'a1-r1', kind: 'review', title: 'Повтори слова про дом', detail: 'house, room, door, window' }
    ],
    A2: [
      { id: 'a2-v1', kind: 'vocabulary', title: 'Слова про путешествия', detail: 'ticket, hotel, train, map' },
      { id: 'a2-g1', kind: 'grammar', title: 'Past Simple: 5 глаголов', detail: 'went, bought, watched, visited, had' },
      { id: 'a2-l1', kind: 'listening', title: 'Аудирование «Выходные»', detail: 'Ответь на вопросы' },
      { id: 'a2-s1', kind: 'sentences', title: 'Собери предложение в Past Simple', detail: 'Модуль предложений A2' }
    ],
    B1: [
      { id: 'b1-g1', kind: 'grammar', title: 'Present Perfect: have/has', detail: '2 предложения о своём опыте' },
      { id: 'b1-d1', kind: 'dialogues', title: 'Рабочая встреча', detail: 'Пройди диалог B1' },
      { id: 'b1-v1', kind: 'vocabulary', title: 'Лексика работы', detail: 'meeting, deadline, colleague' }
    ],
    B2: [
      { id: 'b2-g1', kind: 'grammar', title: 'Passive Voice практика', detail: '2 предложения в пассиве' },
      { id: 'b2-l1', kind: 'listening', title: 'Аудирование B2', detail: 'Мнение о городе' },
      { id: 'b2-t1', kind: 'tests', title: 'Мини-проверка уровня', detail: 'Пройди 5 вопросов теста' }
    ]
  };

  const TESTS = {
    A0: [
      { q: 'Как правильно? I ___ happy.', options: ['am', 'is', 'are'], answer: 'am' },
      { q: 'Перевод слова cat', options: ['кот', 'собака', 'птица'], answer: 'кот' },
      { q: 'Выбери артикль: ___ apple', options: ['a', 'an'], answer: 'an' },
      { q: 'Какой цвет blue?', options: ['синий', 'красный', 'зелёный'], answer: 'синий' },
      { q: 'Собери смысл: Hello!', options: ['Привет!', 'Пока!', 'Спасибо!'], answer: 'Привет!' },
      { q: 'They ___ friends.', options: ['am', 'is', 'are'], answer: 'are' },
      { q: 'Число five — это', options: ['4', '5', '6'], answer: '5' },
      { q: 'She ___ my mother.', options: ['am', 'is', 'are'], answer: 'is' }
    ],
    A1: [
      { q: 'He ___ to school every day.', options: ['go', 'goes', 'going'], answer: 'goes' },
      { q: 'There ___ a book on the table.', options: ['is', 'are', 'be'], answer: 'is' },
      { q: 'Перевод: kitchen', options: ['кухня', 'ванная', 'спальня'], answer: 'кухня' },
      { q: 'This is ___ bag. (моя)', options: ['my', 'her', 'their'], answer: 'my' },
      { q: 'Do you ___ tea?', options: ['like', 'likes', 'liking'], answer: 'like' },
      { q: 'День недели после Monday?', options: ['Tuesday', 'Sunday', 'Friday'], answer: 'Tuesday' },
      { q: 'I would like a sandwich, ___.', options: ['please', 'sorry', 'hello'], answer: 'please' },
      { q: 'There ___ two chairs.', options: ['is', 'are', 'am'], answer: 'are' }
    ],
    A2: [
      { q: 'Yesterday we ___ a film.', options: ['watch', 'watched', 'watching'], answer: 'watched' },
      { q: 'I ___ to the park last Sunday.', options: ['go', 'went', 'gone'], answer: 'went' },
      { q: 'Перевод: luggage', options: ['багаж', 'билет', 'карта'], answer: 'багаж' },
      { q: 'I need ___ milk.', options: ['a', 'an', 'some'], answer: 'some' },
      { q: 'She ___ a dress yesterday.', options: ['buy', 'buys', 'bought'], answer: 'bought' },
      { q: 'It is rainy. Значит погода...', options: ['дождливая', 'солнечная', 'жаркая'], answer: 'дождливая' }
    ],
    B1: [
      { q: 'I ___ never been abroad.', options: ['have', 'has', 'had'], answer: 'have' },
      { q: 'If it rains, we ___ at home.', options: ['stay', 'will stay', 'stayed'], answer: 'will stay' },
      { q: 'Перевод: deadline', options: ['срок', 'зарплата', 'офис'], answer: 'срок' },
      { q: 'She ___ already finished.', options: ['have', 'has', 'is'], answer: 'has' },
      { q: 'A person you work with is a ___.', options: ['colleague', 'passenger', 'neighbour'], answer: 'colleague' }
    ],
    B2: [
      { q: 'The email ___ yesterday.', options: ['sent', 'was sent', 'is sending'], answer: 'was sent' },
      { q: 'Перевод: opportunity', options: ['возможность', 'проблема', 'ошибка'], answer: 'возможность' },
      { q: 'Although he was tired, he ___ working.', options: ['kept', 'keep', 'keeps'], answer: 'kept' },
      { q: 'English ___ all over the world.', options: ['speaks', 'is spoken', 'spoke'], answer: 'is spoken' }
    ]
  };

  const TIPS = {
    alphabet: 'Слушай название буквы и слово-пример. Потом проверь себя в упражнении.',
    vocabulary: 'Сначала просмотри список, затем пройди квиз EN→RU и RU→EN.',
    grammar: 'Прочитай правило и примеры — и сразу закрепи упражнениями.',
    pronunciation: 'Нажми «Слушать» и выбери услышанное слово.',
    listening: 'Можно прослушать дважды. Потом отвечай на вопросы без подсказки текста.',
    sentences: 'Нажимай слова в правильном порядке.',
    dialogues: 'Сначала прочитай диалог, затем ответь на вопросы.',
    daily: 'Отмечай задания дня — так появляется привычка.',
    review: 'Сюда попадают ошибки и недавние темы.',
    tests: 'Итоговый набор вопросов по уровню. 70%+ — хороший результат.'
  };

  return { LEVELS, MODULES, ALPHABET, VOCAB, GRAMMAR, PRONUNCIATION, LISTENING, SENTENCES, DIALOGUES, DAILY_POOL, TESTS, TIPS };
})();
