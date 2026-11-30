// Символы: [основная форма, строчная форма или пустая строка, текст для озвучки].
// Для китайских чисел четвёртый элемент — значение от 0 до 10, пятый — пиньинь, если он указан.
// Для русских букв голосу передаётся название буквы словами («бэ», «эль»),
// иначе синтезатор может прочитать одиночную согласную как звук.
const ALPHABETS = {
  ru: {
    id: 'ru',
    title: 'Русский',
    lang: 'ru-RU',
    letters: [
      ['А', 'а', 'а'], ['Б', 'б', 'бэ'], ['В', 'в', 'вэ'], ['Г', 'г', 'гэ'],
      ['Д', 'д', 'дэ'], ['Е', 'е', 'е'], ['Ё', 'ё', 'ё'], ['Ж', 'ж', 'жэ'],
      ['З', 'з', 'зэ'], ['И', 'и', 'и'], ['Й', 'й', 'и краткое'], ['К', 'к', 'ка'],
      ['Л', 'л', 'эль'], ['М', 'м', 'эм'], ['Н', 'н', 'эн'], ['О', 'о', 'о'],
      ['П', 'п', 'пэ'], ['Р', 'р', 'эр'], ['С', 'с', 'эс'], ['Т', 'т', 'тэ'],
      ['У', 'у', 'у'], ['Ф', 'ф', 'эф'], ['Х', 'х', 'ха'], ['Ц', 'ц', 'цэ'],
      ['Ч', 'ч', 'чэ'], ['Ш', 'ш', 'ша'], ['Щ', 'щ', 'ща'], ['Ъ', 'ъ', 'твёрдый знак'],
      ['Ы', 'ы', 'ы'], ['Ь', 'ь', 'мягкий знак'], ['Э', 'э', 'э'], ['Ю', 'ю', 'ю'],
      ['Я', 'я', 'я'],
    ],
  },
  en: {
    id: 'en',
    title: 'Английский',
    lang: 'en-GB',
    // Голосу браузера передаётся английское название буквы словом: одиночную букву синтезатор
    // читает как «capital D», а русский голос — как русскую букву («а», «бэ»).
    letters: [
      ['A', 'ey'], ['B', 'bee'], ['C', 'see'], ['D', 'dee'], ['E', 'ee'], ['F', 'eff'],
      ['G', 'gee'], ['H', 'aitch'], ['I', 'eye'], ['J', 'jay'], ['K', 'kay'], ['L', 'ell'],
      ['M', 'em'], ['N', 'en'], ['O', 'oh'], ['P', 'pee'], ['Q', 'cue'], ['R', 'ar'],
      ['S', 'ess'], ['T', 'tee'], ['U', 'you'], ['V', 'vee'], ['W', 'double you'], ['X', 'ex'],
      ['Y', 'why'], ['Z', 'zed'],
    ].map(([upper, name]) => [upper, upper.toLowerCase(), name]),
  },
  zh: {
    id: 'zh',
    title: 'Китайские числа',
    lang: 'zh-CN',
    letters: [
      ['零', 'líng'], ['一', 'yī'], ['二', 'èr'], ['三', 'sān'], ['四', 'sì'],
      ['五', 'wǔ'], ['六', 'liù'], ['七', 'qī'], ['八', 'bā'], ['九', 'jiǔ'], ['十'],
    ].map(([number, pinyin], value) => [number, '', number, value, pinyin]),
  },
};

// Шрифты для экрана проверки и тренировки; первый в списке — по умолчанию.
// size подобран так, чтобы строчная буква занимала рабочую строку прописи (50 единиц SVG).
// upperFamily/upperSize — отдельный шрифт для заглавных (печатные заглавные при прописных строчных);
// upperSize подобран так, чтобы заглавная доходила до верхней линии прописи.
// Обычный печатный шрифт из системы; высота строчных у Arial — 0,52 размера, то есть 50 единиц при 96.
const PLAIN_FONT = "Arial, 'Helvetica Neue', Helvetica, sans-serif";

const CURSIVE_FONTS = {
  ru: [
    { id: 'arial', title: 'Обычный шрифт (Arial)', family: PLAIN_FONT, size: 96 },
    {
      id: 'print-caps',
      title: 'Печатные заглавные + пропись',
      family: "'Propis Marck'",
      upperFamily: "'Propis Print'",
      size: 135,
      upperSize: 134,
    },
    { id: 'marck-all', title: 'Всё прописью (Marck Script)', family: "'Propis Marck'", size: 135 },
    { id: 'bad', title: 'Bad Script (почерк)', family: "'Propis Bad'", size: 98 },
  ],
  en: [
    { id: 'arial', title: 'Обычный шрифт (Arial)', family: PLAIN_FONT, size: 96 },
    {
      id: 'print-caps',
      title: 'Печатные заглавные + пропись',
      family: "'Propis Trad'",
      upperFamily: "'Propis GBS'",
      size: 96,
    },
    { id: 'trad-all', title: 'Всё прописью (Playwrite US Trad)', family: "'Propis Trad'", size: 96 },
    { id: 'gbs', title: 'Всё полупечатное (Playwrite GB S)', family: "'Propis GBS'", size: 96 },
  ],
  zh: [
    { family: "'PingFang SC', 'Microsoft YaHei', 'Noto Sans CJK SC', sans-serif", size: 130 },
  ],
};

function findLetter(alphabetId, upper) {
  return ALPHABETS[alphabetId].letters.find((l) => l[0] === upper);
}

function numberLabel(value, pinyin) {
  return pinyin ? `${value}\u00a0(${pinyin})` : String(value);
}

// Файл с записью буквы или числа.
function letterAudioFile(alphabetId, upper) {
  if (alphabetId === 'en') return `audio/en/${upper.toLowerCase()}.mp3`;
  const index = ALPHABETS[alphabetId].letters.findIndex((l) => l[0] === upper);
  return `audio/${alphabetId}/${String(index).padStart(2, '0')}.mp3`;
}
