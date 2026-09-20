/* ==========================================================================
   BELLE FLOWERS — SCRIPT.JS
   ========================================================================== */

/* -------------------- GOOGLE SHEETS INTEGRATION --------------------
   Сюда нужно вставить URL веб-приложения Google Apps Script (см. инструкцию).
   Пока строка пустая — заказы просто не будут отправляться в таблицу,
   сайт при этом продолжит работать как раньше.
------------------------------------------------------------------- */
const SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbyYxPtQeFelaubsm-uORGUtvJwTKMxKO-Wcb4tml93VgBZBOe_8sJ2sBivS5O-6ihalGg/exec';

function sendOrderToSheet(orderData) {
  if (!SHEET_WEBHOOK_URL || SHEET_WEBHOOK_URL.startsWith('ВСТАВЬТЕ')) {
    console.warn('Google Sheets webhook URL не настроен — заказ не отправлен в таблицу.');
    return;
  }

  const payload = {
    date: new Date().toLocaleString('ru-RU'),
    ...orderData
  };

  fetch(SHEET_WEBHOOK_URL, {
    method: 'POST',
    mode: 'no-cors', // Apps Script веб-приложения не отдают CORS-заголовки, поэтому ответ прочитать нельзя, но запрос доходит
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  }).catch(err => console.error('Ошибка отправки заказа в Google Таблицу:', err));
}

/* -------------------- DATA: PRODUCTS -------------------- */
/* Демонстрационные данные. Товары и цены не являются реальным ассортиментом. */
const PRODUCTS = [
  {
    id: 'p1',
    name: { ru: 'Belle Rose', kz: 'Belle Rose' },
    category: 'roses',
    categoryLabel: { ru: 'Розы', kz: 'Розалар' },
    shortDesc: { 
      ru: 'Нежная композиция из роз премиального качества', 
      kz: 'Премиум сапалы розалардан нәзік композиция' 
    },
    desc: { 
      ru: 'Нежная композиция из роз премиального качества. Идеальный выбор для романтического жеста или особенного случая. Букет состоит из 15 роз в мягкой упаковке с зеленью.', 
      kz: 'Премиум сапалы розалардан нәзік композиция. Романтикалық қимыл немесе ерекше оқиға үшін идеалық таңдау. Гүлшоқ жасыл желекпен әдемі оралған 15 розадан тұрады.' 
    },
    price: 15900,
    image: 'https://content2.flowwow-images.com/data/flowers/524x524/01/1735079171_51443601.jpg'
  },
  {
    id: 'p2',
    name: { ru: 'Pink Mood', kz: 'Pink Mood' },
    category: 'author',
    categoryLabel: { ru: 'Авторский букет', kz: 'Авторлық гүлшоқ' },
    shortDesc: { 
      ru: 'Авторский букет в пастельных оттенках', 
      kz: 'Пастель түстердегі авторлық гүлшоқ' 
    },
    desc: { 
      ru: 'Авторский букет в пастельных оттенках розового и белого. Сочетание нежных роз, эустомы и зелени создают неповторимую композицию. Упакован в крафтовую бумагу.', 
      kz: 'Қызыл және ақ пастель түстердегі авторлық гүлшоқ. Нәзік розалар, эустома және жасыл желектің үйлесімі бірегей композиция жасайды. Крафт қағазға оралған.' 
    },
    price: 18500,
    image: 'https://avatars.mds.yandex.net/get-mpic/16125524/2a00000199436f1abf9991f2a4a1dff49c87/orig'
  },
  {
    id: 'p3',
    name: { ru: 'White Cloud', kz: 'White Cloud' },
    category: 'composition',
    categoryLabel: { ru: 'Композиция', kz: 'Композиция' },
    shortDesc: { 
      ru: 'Воздушный букет в светлой гамме', 
      kz: 'Ашық гаммадағы ауалық гүлшоқ' 
    },
    desc: { 
      ru: 'Воздушный букет в светлой гамме: белые хризантемы, розы и эустома. Создает ощущение легкости и свежести. Идеален для свадебных церемоний и торжественных событий.', 
      kz: 'Ашық гаммадағы ауалық гүлшоқ: ақ хризантемалар, розалар және эустома. жеңілдік және жаңалық сезімін береді. Үйлену тойлары мен мерекелік оқиғаларға идеалық.' 
    },
    price: 21900,
    image: 'https://main-cdn.sbermegamarket.ru/big1/hlr-system/-97/239/493/112/218/3/100074894325b0.jpg'
  },
  {
    id: 'p4',
    name: { ru: 'Romantic', kz: 'Romantic' },
    category: 'roses',
    categoryLabel: { ru: 'Розы', kz: 'Розалар' },
    shortDesc: { 
      ru: 'Классический букет красных роз', 
      kz: 'Қызыл розалардың классикалық гүлшоғы' 
    },
    desc: { 
      ru: 'Классический букет красных роз для особенного момента. 11 длинностебельных роз в атласной ленте. Символ страсти и любви. Долгое время сохраняет свежесть.', 
      kz: 'Ерекше сәтке арналған қызыл розалардың классикалық гүлшоғы. Атлас лентамен оралған 11 ұзын сабақты роза. Ықылас пен махаббаттың символы. ұзақ уақыт жаңалығын сақтайды.' 
    },
    price: 16900,
    image: 'https://avatars.mds.yandex.net/get-mpic/12225658/2a000001966329d98dbd3797cac8e64b13ed/orig'
  },
  {
    id: 'p5',
    name: { ru: 'Mono Tulip', kz: 'Mono Tulip' },
    category: 'mono',
    categoryLabel: { ru: 'Монобукет', kz: 'Моногүлшоқ' },
    shortDesc: { 
      ru: 'Монобукет из свежих тюльпанов', 
      kz: 'Жаңа лалагүлдерден моногүлшоқ' 
    },
    desc: { 
      ru: 'Монобукет из свежих тюльпанов одного цвета. Варианты: желтые, розовые, белые или красные. Минималистичный и стильный вариант для весеннего настроения.', 
      kz: 'Бір түсті жаңа лалагүлдерден моногүлшоқ. Нұсқалар: сары, қызыл, ақ немесе қызыл. Көктемгі көңіл-күй үшін минималистік және стильді нұсқа.' 
    },
    price: 12500,
    image: 'https://content2.flowwow-images.com/data/flowers/524x524/38/1772691784_60764438.jpg'
  },
  {
    id: 'p6',
    name: { ru: 'Peony Whisper', kz: 'Peony Whisper' },
    category: 'composition',
    categoryLabel: { ru: 'Композиция', kz: 'Композиция' },
    shortDesc: { 
      ru: 'Пионовидный букет мягких тонов', 
      kz: 'Жұмсақ тондегі пион тәрізді гүлшоқ' 
    },
    desc: { 
      ru: 'Пионовидный букет мягких тонов: пионовидные розы, зелень и декоративные элементы. Роскошная композиция для особенных случаев. Долго сохраняет форму и цвет.', 
      kz: 'Жұмсақ тондегі пион тәрізді гүлшоқ: пион тәрізді розалар, жасыл желек және безендіру элементтері. Ерекше оқиғалар үшін роскошты композиция. Пішіні мен түсін ұзақ сақтайды.' 
    },
    price: 24900,
    image: 'https://content3.flowwow-images.com/data/flowers/524x524/74/1757221467_1850874.jpg'
  },
  {
    id: 'p7',
    name: { ru: 'Blush Bouquet', kz: 'Blush Bouquet' },
    category: 'author',
    categoryLabel: { ru: 'Авторский букет', kz: 'Авторлық гүлшоқ' },
    shortDesc: { 
      ru: 'Букет в приглушённой розовой палитре', 
      kz: 'Бәсең қызыл палитрадағы гүлшоқ' 
    },
    desc: { 
      ru: 'Букет в приглушённой розовой палитре: розовые розы разных оттенков, эустома и зелень. Романтичный и нежный вариант. Упакован в крафтовую бумагу с лентой.', 
      kz: 'Бәсең қызыл палитрадағы гүлшоқ: әртүрлі реңктегі қызыл розалар, эустома және жасыл желек. Романтикалық және нәзік нұсқа. Лентамен крафт қағазға оралған.' 
    },
    price: 19900,
    image: 'https://main-cdn.sbermegamarket.ru/big2/hlr-system/-11/567/958/641/301/211/100064421770b0.jpg'
  },
  {
    id: 'p8',
    name: { ru: 'Sunlit Bloom', kz: 'Sunlit Bloom' },
    category: 'gifts',
    categoryLabel: { ru: 'Подарочный набор', kz: 'Сыйлық жиынтығы' },
    shortDesc: { 
      ru: 'Букет с открыткой и упаковкой в подарок', 
      kz: 'Ашықхат және ораумен сыйлық гүлшоқ' 
    },
    desc: { 
      ru: 'Букет с открыткой и упаковкой в подарок. Сочетание сезонных цветов в яркой упаковке с персонализированной открыткой. Идеальный подарок для любого повода.', 
      kz: 'Ашықхат және ораумен сыйлық гүлшоқ. Жарқын ораумен және жеке ашықхатпен маусымдық гүлдердің үйлесімі. Кез келген мейрамға идеалық сыйлық.' 
    },
    price: 17900,
    image: 'https://cdn.insales-shop.ru/images/products/1/3872/955240224/a6c2573d-92b6-49f3-a20f-4c7b6d6bc445.jpeg'
  },
  {
    id: 'p9',
    name: { ru: 'Spring Garden', kz: 'Spring Garden' },
    category: 'author',
    categoryLabel: { ru: 'Авторский букет', kz: 'Авторлық гүлшоқ' },
    shortDesc: { 
      ru: 'Весенний букет из полевых цветов', 
      kz: 'Алаң гүлдерден көктемгі гүлшоқ' 
    },
    desc: { 
      ru: 'Весенний букет из полевых цветов: ромашки, васильки, маргаритки и зелень. Создает ощущение естественной красоты и свободы. Идеален для летних подарков.', 
      kz: 'Алаң гүлдерден көктемгі гүлшоқ: аққайыңұлақтар, көкшіл гүлдер, маргариткалар және жасыл желек. Табиғи әдемілік пен бостандық сезімін береді. Жазғы сыйлықтарға идеалық.' 
    },
    price: 14500,
    image: 'https://avatars.mds.yandex.net/get-mpic/4012481/2a0000019016176b01b8f61cb78762b958e5/450x600'
  },
  {
    id: 'p10',
    name: { ru: 'Royal Gold', kz: 'Royal Gold' },
    category: 'roses',
    categoryLabel: { ru: 'Розы', kz: 'Розалар' },
    shortDesc: { 
      ru: 'Роскошный букет золотистых роз', 
      kz: 'Алтын түсті розалардың роскошты гүлшоғы' 
    },
    desc: { 
      ru: 'Роскошный букет золотистых роз премиального сорта. 17 роз в золотистой упаковке с декоративными элементами. Символ богатства и роскоши. Идеален для юбилеев и торжественных случаев.', 
      kz: 'Премиум сапаты алтын түсті розалардың роскошты гүлшоғы. Безендіру элементтерімен алтын түсті орауда 17 роза. Байлық пен роскоштың символы. Юбилейлерге және мерекелік оқиғаларға идеалық.' 
    },
    price: 28900,
    image: 'https://main-cdn.sbermegamarket.ru/big1/hlr-system/-11/750/239/174/181/913/100067691883b0.jpg'
  },
  {
    id: 'p11',
    name: { ru: 'Ocean Breeze', kz: 'Ocean Breeze' },
    category: 'composition',
    categoryLabel: { ru: 'Композиция', kz: 'Композиция' },
    shortDesc: { 
      ru: 'Свежая композиция в голубых тонах', 
      kz: 'Көк түстердегі жаңа композиция' 
    },
    desc: { 
      ru: 'Свежая композиция в голубых тонах: голубые розы, эустома и гипсофила. Создает ощущение свежести и спокойствия. Идеален для офисных подарков и официальных случаев.', 
      kz: 'Көк түстердегі жаңа композиция: көк розалар, эустома және гипсофила. Жаңалық пен тыныштық сезімін береді. Кеңсе сыйлықтары мен ресми оқиғаларға идеалық.' 
    },
    price: 19500,
    image: 'https://www.roza4u.ru/image/cache/catalog/Golubaya_gortenziya_s_gipsofiloj_/Golubaya_gortenziya_s_gipsofiloj_1-700x700.jpeg'
  },
  {
    id: 'p12',
    name: { ru: 'Cherry Blossom', kz: 'Cherry Blossom' },
    category: 'mono',
    categoryLabel: { ru: 'Монобукет', kz: 'Моногүлшоқ' },
    shortDesc: { 
      ru: 'Монобукет из нежных розовых роз', 
      kz: 'Нәзік қызыл розалардан моногүлшоқ' 
    },
    desc: { 
      ru: 'Монобукет из нежных розовых роз. 25 роз одного оттенка в минималистичной упаковке. Символ нежности и женственности. Идеален для 8 Марта и дней рождения.', 
      kz: 'Нәзік қызыл розалардан моногүлшоқ. Минималистік орауда 25 бір реңкті роза. Нәзілік пен әйелдік көркемдіктің символы. 8 Наурыз және туған күндерге идеалық.' 
    },
    price: 17500,
    image: 'https://avatars.mds.yandex.net/get-eda/17772865/1533fe4bc6a411ce7111f14d036b3969/1200x1200nocrop'
  },
  {
    id: 'p13',
    name: { ru: 'Autumn Warmth', kz: 'Autumn Warmth' },
    category: 'author',
    categoryLabel: { ru: 'Авторский букет', kz: 'Авторлық гүлшоқ' },
    shortDesc: { 
      ru: 'Осенний букет в теплых тонах', 
      kz: 'Жылы түстердегі күзгі гүлшоқ' 
    },
    desc: { 
      ru: 'Осенний букет в теплых тонах: хризантемы, розы и декоративная зелень. Создает уютную атмосферу и ощущение тепла. Идеален для осенних праздников и дней рождения.', 
      kz: 'Жылы түстердегі күзгі гүлшоқ: хризантемалар, розалар және безендіруші жасыл желек. Үйлі және жылылық сезімін береді. Күзгі мейрамдарға және туған күндерге идеалық.' 
    },
    price: 16500,
    image: 'https://kiosque.by/wp-content/uploads/2025/10/img_6371.webp'
  },
  {
    id: 'p14',
    name: { ru: 'Pure White', kz: 'Pure White' },
    category: 'roses',
    categoryLabel: { ru: 'Розы', kz: 'Розалар' },
    shortDesc: { 
      ru: 'Чистый букет белых роз', 
      kz: 'Таза ақ розалардың гүлшоғы' 
    },
    desc: { 
      ru: 'Чистый букет белых роз премиального качества. 15 белых роз в элегантной упаковке. Символ чистоты и невинности. Идеален для свадеб и важных событий.', 
      kz: 'Премиум сапалы таза ақ розалардың гүлшоғы. Элегантті орауда 15 ақ роза. Тазалық пен тазалықтың символы. Үйлену тойлары мен маңызды оқиғаларға идеалық.' 
    },
    price: 18900,
    image: 'https://i.letu.ru/common/img/pim/2025/03/AUX_7278f47d-bca6-483e-8e7e-695bc77d311e.jpg'
  },
  {
    id: 'p15',
    name: { ru: 'Violet Dreams', kz: 'Violet Dreams' },
    category: 'composition',
    categoryLabel: { ru: 'Композиция', kz: 'Композиция' },
    shortDesc: { 
      ru: 'Фиолетовая композиция с розами', 
      kz: 'Розалармен фиолет композициясы' 
    },
    desc: { 
      ru: 'Фиолетовая композиция с розами, лилиями и фиалками. Элегантный и загадочный букет для особых случаев. Создает атмосферу романтики и загадочности.', 
      kz: 'Розалар, лилиялар және фиалкамен фиолет композициясы. Ерекше оқиғаларға арналған элегантті және құпия гүлшоқ. Романтикалық және құпиялық атмосферасын жасайды.' 
    },
    price: 22500,
    image: 'https://i.pinimg.com/736x/0c/ed/b9/0cedb98a9f151fe6479a8a5dc78faaec.jpg'
  },
  {
    id: 'p16',
    name: { ru: 'Sweet Love', kz: 'Sweet Love' },
    category: 'roses',
    categoryLabel: { ru: 'Розы', kz: 'Розалар' },
    shortDesc: { 
      ru: 'Нежный букет розовых роз', 
      kz: 'Нәзік қызыл розалардың гүлшоғы' 
    },
    desc: { 
      ru: 'Нежный букет розовых роз с эустомой. 13 роз в розовой упаковке с лентой. Символ любви и нежности. Идеален для Дня святого Валентина и годовщин.', 
      kz: 'Эустомамен нәзік қызыл розалардың гүлшоғы. Лентамен қызыл орауда 13 роза. Махаббат пен нәзіліктің символы. Махаббат күні мен жылдықтарға идеалық.' 
    },
    price: 15500,
    image: 'https://avatars.mds.yandex.net/get-mpic/4343092/2a0000019963cdc43b468020a428f5094168/orig'
  },
  {
    id: 'p17',
    name: { ru: 'Garden Mix', kz: 'Garden Mix' },
    category: 'author',
    categoryLabel: { ru: 'Авторский букет', kz: 'Авторлық гүлшоқ' },
    shortDesc: { 
      ru: 'Садовая композиция из разных цветов', 
      kz: 'Әртүрлі гүлдерден бақ композициясы' 
    },
    desc: { 
      ru: 'Садовая композиция из разных цветов: розы, хризантемы, лилии и зелень. Яркий и разноцветный букет для поднятия настроения. Идеален для любых поводов.', 
      kz: 'Әртүрлі гүлдерден бақ композициясы: розалар, хризантемалар, лилиялар және жасыл желек. Көңіл-күй көтеру үшін жарқын және түрлі-түсті гүлшоқ. Кез келген мейрамға идеалық.' 
    },
    price: 17500,
    image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'p18',
    name: { ru: 'Elegant Red', kz: 'Elegant Red' },
    category: 'roses',
    categoryLabel: { ru: 'Розы', kz: 'Розалар' },
    shortDesc: { 
      ru: 'Элегантный букет красных роз', 
      kz: 'Қызыл розалардың элегантті гүлшоғы' 
    },
    desc: { 
      ru: 'Элегантный букет красных роз премиального качества. 19 роз в черной упаковке с золотистым бантом. Символ страсти и элегантности. Идеален для важных событий.', 
      kz: 'Премиум сапалы қызыл розалардың элегантті гүлшоғы. Алтын бантамен қара орауда 19 роза. Ықылас пен элеганттіліктің символы. Маңызды оқиғаларға идеалық.' 
    },
    price: 24500,
    image: 'https://kupitrozy.ru/thumb/2/6weN_tTVNA9xpNf-YCYg3A/600r600/d/1663543720_11-kartinkin-net-p-krasnie-rozi-v-upakovke-instagram-12.jpg'
  },
  {
    id: 'p19',
    name: { ru: 'Pastel Dreams', kz: 'Pastel Dreams' },
    category: 'composition',
    categoryLabel: { ru: 'Композиция', kz: 'Композиция' },
    shortDesc: { 
      ru: 'Пастельная композиция из нежных цветов', 
      kz: 'Нәзік гүлдерден пастель композициясы' 
    },
    desc: { 
      ru: 'Пастельная композиция из нежных цветов: розы, эустома, пионы и зелень. Мягкая и романтичная композиция для особенных моментов. Создает атмосферу нежности.', 
      kz: 'Нәзік гүлдерден пастель композициясы: розалар, эустома, пиондар және жасыл желек. Ерекше сәттерге арналған жұмсақ және романтикалық композиция. Нәзілік атмосферасын жасайды.' 
    },
    price: 21500,
    image: 'https://avatars.mds.yandex.net/i?id=d5d6740981b3cb8d430ba5313f72b2d7_l-5869782-images-thumbs&n=13'
  },
  {
    id: 'p20',
    name: { ru: 'Yellow Sunshine', kz: 'Yellow Sunshine' },
    category: 'mono',
    categoryLabel: { ru: 'Монобукет', kz: 'Моногүлшоқ' },
    shortDesc: { 
      ru: 'Солнечный монобукет из желтых тюльпанов', 
      kz: 'Сары лалагүлдерден күн нұры моногүлшоғы' 
    },
    desc: { 
      ru: 'Солнечный монобукет из желтых тюльпанов. 30 тюльпанов в яркой упаковке. Символ радости и солнечного настроения. Идеален для поднятия настроения и летних подарков.', 
      kz: 'Сары лалагүлдерден күн нұры моногүлшоғы. Жарқын орауда 30 лалагүл. Қуаныш пен күн сәулесі көңіл-күйінің символы. Көңіл-күй көтеру және жазғы сыйлықтарға идеалық.' 
    },
    price: 13500,
    image: 'https://main-cdn.sbermegamarket.ru/big2/hlr-system/891/957/487/112/515/48/100062291990b0.jpg'
  },
  {
    id: 'p21',
    name: { ru: 'Luxury Gold', kz: 'Luxury Gold' },
    category: 'gifts',
    categoryLabel: { ru: 'Подарочный набор', kz: 'Сыйлық жиынтығы' },
    shortDesc: { 
      ru: 'Роскошный подарочный набор с розами', 
      kz: 'Розалармен роскошты сыйлық жиынтығы' 
    },
    desc: { 
      ru: 'Роскошный подарочный набор с розами, шоколадом и шампанским. Идеальный комплект для особенных случаев. Создает атмосферу роскоши и праздника.', 
      kz: 'Розалар, шоколад және шампанмен роскошты сыйлық жиынтығы. Ерекше оқиғаларға арналған идеалық жиынтық. Роскошты және мереке атмосферасын жасайды.' 
    },
    price: 32500,
    image: 'https://i.pinimg.com/originals/95/39/8a/95398a317c1b0829cb7dad32538c42c7.jpg?nii=t'
  },
  {
    id: 'p22',
    name: { ru: 'Berry Delight', kz: 'Berry Delight' },
    category: 'author',
    categoryLabel: { ru: 'Авторский букет', kz: 'Авторлық гүлшоқ' },
    shortDesc: { 
      ru: 'Ягодная композиция с розами', 
      kz: 'Розалармен жеміс композициясы' 
    },
    desc: { 
      ru: 'Ягодная композиция с розами и декоративными ягодами. 15 роз с добавлением красных ягод и зелени. Символ сладости и любви. Идеален для романтических подарков.', 
      kz: 'Розалар және безендіруші жемістермен жеміс композициясы. Қызыл жемістер және жасыл желек қосылған 15 роза. Тәттілік пен махаббаттың символы. Романтикалық сыйлықтарға идеалық.' 
    },
    price: 18500,
    image: 'https://avatars.mds.yandex.net/get-mpic/5236357/2a000001939c79d70c5db32e86a866a36222/orig'
  },
  {
    id: 'p23',
    name: { ru: 'Morning Dew', kz: 'Morning Dew' },
    category: 'composition',
    categoryLabel: { ru: 'Композиция', kz: 'Композиция' },
    shortDesc: { 
      ru: 'Утренняя композиция с капельками росы', 
      kz: 'Таңғы композиция шөпімен' 
    },
    desc: { 
      ru: 'Утренняя композиция с белыми розами и зеленью. Имитация утренней росы создает ощущение свежести. Идеален для утренних подарков и начала нового дня.', 
      kz: 'Ақ розалар және жасыл желекпен таңғы композиция. Таңғы шөп имитациясы жаңалық сезімін береді. Таңғы сыйлықтарға және жаңа күннің басына идеалық.' 
    },
    price: 19500,
    image: 'https://avatars.mds.yandex.net/get-sprav-products/8331772/2a00000195a3b3c3304ed7f17826cf722765/XXL'
  },
  {
    id: 'p24',
    name: { ru: 'Romantic Evening', kz: 'Romantic Evening' },
    category: 'roses',
    categoryLabel: { ru: 'Розы', kz: 'Розалар' },
    shortDesc: { 
      ru: 'Вечерний романтический букет', 
      kz: 'Кешкі романтикалық гүлшоқ' 
    },
    desc: { 
      ru: 'Вечерний романтический букет из темно-розовых роз. 17 роз в темной упаковке с серебряными элементами. Создает атмосферу вечерней романтики. Идеален для свиданий.', 
      kz: 'Қою қызыл розалардан кешкі романтикалық гүлшоқ. Күміс элементтермен қою орауда 17 роза. Кешкі романтика атмосферасын жасайды. Кездесулерге идеалық.' 
    },
    price: 20500,
    image: 'https://cvetochnaymafia.ru/wp-content/uploads/2025/04/img_3864-scaled.jpg'
  },
  {
    id: 'p25',
    name: { ru: 'Tropical Paradise', kz: 'Tropical Paradise' },
    category: 'author',
    categoryLabel: { ru: 'Авторский букет', kz: 'Авторлық гүлшоқ' },
    shortDesc: { 
      ru: 'Тропический букет с экзотическими цветами', 
      kz: 'Экзотикалық гүлдерден тропикалық гүлшоқ' 
    },
    desc: { 
      ru: 'Тропический букет с экзотическими цветами: орхидеи, антуриум и зелень. Яркий и необычный букет для особенных случаев. Создает атмосферу тропического рая.', 
      kz: 'Экзотикалық гүлдерден тропикалық гүлшоқ: орхидеялар, антуриум және жасыл желек. Ерекше оқиғаларға арналған жарқын және әдеттен тыс гүлшоқ. Тропикалық құрай атмосферасын жасайды.' 
    },
    price: 26500,
    image: 'https://www.roza4u.ru/image/cache/catalog/Buket_s_orhideyami_i_rozovym_anturiumom_/Buket_s_orhideyami_i_rozovym_anturiumom_5-1400x1400.jpg'
  },
  {
    id: 'p26',
    name: { ru: 'Classic Elegance', kz: 'Classic Elegance' },
    category: 'roses',
    categoryLabel: { ru: 'Розы', kz: 'Розалар' },
    shortDesc: { 
      ru: 'Классический элегантный букет', 
      kz: 'Классикалық элегантті гүлшоқ' 
    },
    desc: { 
      ru: 'Классический элегантный букет из роз белого и розового цвета. 21 роза в белой упаковке с атласной лентой. Символ классической красоты и элегантности. Идеален для любых случаев.', 
      kz: 'Ақ және қызыл түсті розалардан классикалық элегантті гүлшоқ. Атлас лентамен ақ орауда 21 роза. Классикалық әдемілік пен элеганттіліктің символы. Кез келген оқиғаларға идеалық.' 
    },
    price: 22500,
    image: 'https://ir.ozone.ru/s3/multimedia-v/c600/6421372543.jpg'
  },
  {
    id: 'p27',
    name: { ru: 'Lavender Fields', kz: 'Lavender Fields' },
    category: 'composition',
    categoryLabel: { ru: 'Композиция', kz: 'Композиция' },
    shortDesc: { 
      ru: 'Лавандовая композиция с розами', 
      kz: 'Розалармен лаванда композициясы' 
    },
    desc: { 
      ru: 'Лавандовая композиция с розами и лавандой. Расслабляющий и успокаивающий букет. Создает атмосферу спокойствия и релаксации. Идеален для создания уютной атмосферы.', 
      kz: 'Розалар және лавандамен лаванда композициясы. Релаксациялық және тыныштырушы гүлшоқ. Тыныштық және релаксация атмосферасын жасайды. Үйлі атмосфера жасауға идеалық.' 
    },
    price: 18500,
    image: 'https://basket-29.wbbasket.ru/vol5696/part569695/569695061/images/big/1.webp'
  },
  {
    id: 'p28',
    name: { ru: 'Scarlet Rose', kz: 'Scarlet Rose' },
    category: 'roses',
    categoryLabel: { ru: 'Розы', kz: 'Розалар' },
    shortDesc: { 
      ru: 'Алая роза премиального качества', 
      kz: 'Премиум сапалы қызыл роза' 
    },
    desc: { 
      ru: 'Алая роза премиального качества в эксклюзивной упаковке. Одна большая роза с декоративными элементами. Символ страсти и exclusivity. Идеален для особых признаний в любви.', 
      kz: 'Эксклюзивті орауда премиум сапалы қызыл роза. Безендіру элементтерімен бір үлкен роза. Ықылас пен эксклюзивтіліктің символы. Махаббатқа арналған ерекше мойындауларға идеалық.' 
    },
    price: 8900,
    image: 'https://resources.cdn-kaspi.kz/img/m/p/ha3/h2d/80741594628126.jpg?format=gallery-large'
  }
];

const CATEGORIES = [
  { id: 'roses', label: { ru: 'Розы', kz: 'Розалар' }, image: 'https://main-cdn.sbermegamarket.ru/big2/hlr-system/-11/567/958/641/301/211/100064421770b0.jpg' },
  { id: 'mono', label: { ru: 'Монобукеты', kz: 'Моногүлшоқтар' }, image: 'https://content2.flowwow-images.com/data/flowers/524x524/38/1772691784_60764438.jpg' },
  { id: 'author', label: { ru: 'Авторские букеты', kz: 'Авторлық гүлшоқтар' }, image: 'https://avatars.mds.yandex.net/get-mpic/16125524/2a00000199436f1abf9991f2a4a1dff49c87/orig' },
  { id: 'composition', label: { ru: 'Композиции', kz: 'Композициялар' }, image: 'https://content3.flowwow-images.com/data/flowers/524x524/74/1757221467_1850874.jpg' },
  { id: 'gifts', label: { ru: 'Подарки', kz: 'Сыйлықтар' }, image: 'https://cdn.insales-shop.ru/images/products/1/3872/955240224/a6c2573d-92b6-49f3-a20f-4c7b6d6bc445.jpeg' }
];

const INSTAGRAM_IMAGES = [
  'https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=500&q=80',
  'https://resources.cdn-kaspi.kz/img/m/p/ha3/h2d/80741594628126.jpg?format=gallery-large',
  'https://avatars.mds.yandex.net/get-altay/10376970/2a0000018dfacd45552d94185815ed3432b1/XXL_height',
  'https://frankfurt.apollo.olxcdn.com/v1/files/8k2oewf9bkar2-KZ/image',
  'https://avatars.mds.yandex.net/get-altay/15388054/2a0000019a54b9c5b842d4c647956ec2cbd1/XXL_height'
];

const FAQ_ITEMS = [
  { 
    q: { ru: 'Можно ли заказать букет заранее?', kz: 'Гүлшоқты алдын-ала заказ беруге болады ма?' }, 
    a: { ru: 'Да, вы можете оформить заказ на нужную дату заранее через форму заказа на сайте или по телефону.', kz: 'Иә, сіз сайттағы заказ формасы арқылы немесе телефон арқылы қажетті күнге алдын-ала заказ бере аласыз.' } 
  },
  { 
    q: { ru: 'Можно ли добавить открытку?', kz: 'Ашықхат қосуға болады ма?' }, 
    a: { ru: 'Да, при оформлении заказа есть поле для текста открытки — мы вложим её в букет.', kz: 'Иә, заказды рәсімдеу кезінде ашықхат мәтіні үшін өріс бар — біз оны гүлшоққа қоямыз.' } 
  },
  { 
    q: { ru: 'Можно ли собрать букет по фотографии?', kz: 'Фотография бойынша гүлшоқ жинауға болады ма?' }, 
    a: { ru: 'Да, напишите нам в Instagram или укажите пожелания в форме «Создать свой букет», и флористы подберут похожую композицию.', kz: 'Иә, бізге Instagram-ға жазыңыз немесе «Өз гүлшоғыңызды жасаңыз» формасында тілекті көрсетіңіз, флористер ұқсас композицияны таңдайды.' } 
  },
  { 
    q: { ru: 'Есть ли доставка по Костанаю?', kz: 'Қостанай бойынша жеткізу бар ма?' }, 
    a: { ru: 'Да, у нас есть доставка по городу Костанай. Уточнить детали можно через форму заказа.', kz: 'Иә, бізде Қостанай қаласы бойынша жеткізу бар. Толығырақ ақпаратты заказ формасы арқылы сұрауға болады.' } 
  },
  { 
    q: { ru: 'Можно ли сделать анонимный подарок?', kz: 'Анонимді сыйлық жасауға болады ма?' }, 
    a: { ru: 'Да, при оформлении заказа отметьте пункт «Получатель не знает о заказе» — мы учтём это при доставке.', kz: 'Иә, заказды рәсімдеу кезінде «Алушы заказ туралы білмейді» пунктін белгілеңіз — біз жеткізу кезінде бұны ескереміз.' } 
  }
];

/* -------------------- STATE -------------------- */
let cart = [];
let currentFilter = 'all';
let quickViewProduct = null;
let quickViewQty = 1;
let currentLang = 'ru';

/* -------------------- HELPER FUNCTIONS -------------------- */
function getText(textObj) {
  if (typeof textObj === 'string') return textObj;
  return textObj[currentLang] || textObj.ru || textObj;
}

/* -------------------- TRANSLATIONS -------------------- */
const TRANSLATIONS = {
  ru: {
    nav: {
      catalog: 'Каталог',
      bouquets: 'Букеты',
      about: 'О магазине',
      delivery: 'Доставка',
      contacts: 'Контакты'
    },
    hero: {
      eyebrow: 'BELLE FLOWERS · KOSTANAY',
      title: 'Цветы, которые<br><em>говорят</em> за вас',
      subtitle: 'Свежие букеты и авторские композиции для важных моментов.',
      viewBouquets: 'Смотреть букеты',
      orderBouquet: 'Заказать букет'
    },
    categories: {
      title: 'Выберите настроение',
      roses: 'Розы',
      mono: 'Монобукеты',
      author: 'Авторские букеты',
      composition: 'Композиции',
      gifts: 'Подарки'
    },
    catalog: {
      title: 'Букеты Belle Flowers',
      subtitle: 'Выберите готовый букет или создайте свой.',
      filterAll: 'Все',
      filterRoses: 'Розы',
      filterMono: 'Монобукеты',
      filterAuthor: 'Авторские',
      filterComposition: 'Композиции',
      filterGifts: 'Подарки',
      note: '* Товары и цены являются демонстрационными данными.',
      empty: 'Букеты в этой категории скоро появятся.',
      searchNotFound: 'По запросу «{query}» ничего не найдено.'
    },
    why: {
      title: 'Почему Belle Flowers',
      fresh: 'Свежие цветы',
      author: 'Авторская флористика',
      delivery: 'Доставка по Костанаю',
      occasion: 'Букеты под ваш повод'
    },
    parallax: {
      quote: 'Иногда достаточно<br>одного букета,<br><em>чтобы сказать всё.</em>',
      cta: 'Выбрать букет'
    },
    delivery: {
      title: 'Доставим ваши эмоции',
      step1: 'Вы выбираете букет',
      step2: 'Мы собираем заказ',
      step3: 'Курьер доставляет его получателю',
      note: 'Доставка цветов по Костанаю.',
      clarify: 'Уточнить доставку'
    },
    instagram: {
      title: 'Мы в Instagram',
      cta: 'Перейти в Instagram'
    },
    custom: {
      title: 'Не нашли свой букет?',
      text: 'Расскажите нам, что вы хотите подарить — флористы помогут подобрать композицию под ваш повод, настроение и бюджет.',
      button: 'Создать свой букет'
    },
    faq: {
      title: 'Частые вопросы'
    },
    contacts: {
      address: 'Костанай, проспект Аль-Фараби, 32',
      call: 'Позвонить',
      instagram: 'Написать в Instagram',
      map: 'Открыть на карте'
    },
    footer: {
      tag: 'Цветы для ваших моментов'
    },
    cart: {
      title: 'Корзина',
      empty: 'Ваша корзина пока пуста.',
      total: 'Итого',
      checkout: 'Оформить заказ',
      addToCart: 'Добавить в корзину'
    },
    quickView: {
      extrasTitle: 'Дополнительно к заказу',
      extraLongevity: 'Добавить средство для увеличения стойкости цветка бесплатно',
      extraAquabox: 'Добавить аквабокс',
      extraCard: 'Добавить фирменную открытку бесплатно',
      free: 'Бесплатно'
    },
    modals: {
      orderTitle: 'Заказать букет',
      customTitle: 'Создать свой букет',
      checkoutTitle: 'Оформление заказа',
      name: 'Имя',
      phone: 'Телефон',
      address: 'Адрес доставки',
      date: 'Дата доставки',
      comment: 'Комментарий',
      cardText: 'Текст открытки',
      secret: 'Получатель не знает о заказе',
      occasion: 'Повод',
      palette: 'Цветовая гамма',
      budget: 'Бюджет',
      wishes: 'Пожелания',
      submit: 'Отправить',
      submitOrder: 'Отправить заявку',
      submitCheckout: 'Отправить заказ'
    },
    toast: {
      added: 'добавлен в корзину',
      success: 'Спасибо! Заявка принята. Belle Flowers свяжется с вами для подтверждения заказа.',
      cartEmpty: 'Добавьте товары в корзину перед оформлением заказа'
    }
  },
  kz: {
    nav: {
      catalog: 'Каталог',
      bouquets: 'Гүлшоқтар',
      about: 'Дүкен туралы',
      delivery: 'Жеткізу',
      contacts: 'Байланыс'
    },
    hero: {
      eyebrow: 'BELLE FLOWERS · KOSTANAY',
      title: 'Сіздің атыңыздан<br><em>сөйлейтін</em> гүлдер',
      subtitle: 'Маңызды сәттерге жаңа гүлшоқтар мен авторлық композициялар.',
      viewBouquets: 'Гүлшоқтарды қарау',
      orderBouquet: 'Гүлшоқ заказ беру'
    },
    categories: {
      title: 'Көңіл-күй таңдаңыз',
      roses: 'Розалар',
      mono: 'Моногүлшоқтар',
      author: 'Авторлық гүлшоқтар',
      composition: 'Композициялар',
      gifts: 'Сыйлықтар'
    },
    catalog: {
      title: 'Belle Flowers гүлшоқтары',
      subtitle: 'Дайын гүлшоқты таңдаңыз немесе өзіңіз жасаңыз.',
      filterAll: 'Барлығы',
      filterRoses: 'Розалар',
      filterMono: 'Моногүлшоқтар',
      filterAuthor: 'Авторлық',
      filterComposition: 'Композициялар',
      filterGifts: 'Сыйлықтар',
      note: '* Тауарлар мен бағалар көрсеткіш деректер.',
      empty: 'Бұл санаттағы гүлшоқтар жақында пайда болады.',
      searchNotFound: '«{query}» сұрағы бойынша ештеңе табылмады.'
    },
    why: {
      title: 'Неге Belle Flowers',
      fresh: 'Жаңа гүлдер',
      author: 'Авторлық флористика',
      delivery: 'Қостанай бойынша жеткізу',
      occasion: 'Сіздің мейрамыңызға гүлшоқтар'
    },
    parallax: {
      quote: 'Кейде бәрін айту үшін<br>бір гүлшоқтың өзі<br><em>жеткілікті.</em>',
      cta: 'Гүлшоқ таңдау'
    },
    delivery: {
      title: 'Эмоцияларыңызды жеткіземіз',
      step1: 'Сіз гүлшоқты таңдайсыз',
      step2: 'Біз заказды жинаймыз',
      step3: 'Қurier оны алушыға жеткізеді',
      note: 'Қостанай бойынша гүлдерді жеткізу.',
      clarify: 'Жеткізуді сұрау'
    },
    instagram: {
      title: 'Біз Instagram-да',
      cta: 'Instagram-ға өту'
    },
    custom: {
      title: 'Өз гүлшоғыңызды таппадыңыз ба?',
      text: 'Не сыйлағыңыз келетінін айтыңыз — флористер сіздің мейрамыңызға, көңіл-күйіңізге және бюджетіңізге сәйкес композицияны таңдайды.',
      button: 'Өз гүлшоғыңызды жасаңыз'
    },
    faq: {
      title: 'Жиі қойылатын сұрақтар'
    },
    contacts: {
      address: 'Қостанай, Әл-Фараби даңғылы, 32',
      call: 'Қоңырау соғу',
      instagram: 'Instagram-қа жазу',
      map: 'Картада ашу'
    },
    footer: {
      tag: 'Сіздің сәттеріңізге гүлдер'
    },
    cart: {
      title: 'Себет',
      empty: 'Сіздің себетіңіз бос.',
      total: 'Барлығы',
      checkout: 'Оформить заказ',
      addToCart: 'Себетке қосу'
    },
    quickView: {
      extrasTitle: 'Заказқа қосымша',
      extraLongevity: 'Гүлдің тұрақтылығын арттыру құралын тегін қосыңыз',
      extraAquabox: 'Аквабокс қосыңыз',
      extraCard: 'Фирмалық ашықхатты тегін қосыңыз',
      free: 'Тегін'
    },
    modals: {
      orderTitle: 'Гүлшоқ заказ беру',
      customTitle: 'Өз гүлшоғыңызды жасаңыз',
      checkoutTitle: 'Заказды рәсімдеу',
      name: 'Аты-жөніңіз',
      phone: 'Телефон',
      address: 'Жеткізу мекен-жайы',
      date: 'Жеткізу күні',
      comment: 'Түсініктеме',
      cardText: 'Ашықхат мәтіні',
      secret: 'Алушы заказ туралы білмейді',
      occasion: 'Мейрам',
      palette: 'Түс гаммасы',
      budget: 'Бюджет',
      wishes: 'Тілектер',
      submit: 'Жіберу',
      submitOrder: 'Арыз жіберу',
      submitCheckout: 'Заказды жіберу'
    },
    toast: {
      added: 'себетке қосылды',
      success: 'Рахмет! Арыз қабылданды. Belle Flowers заказды растау үшін сізбен байланысады.',
      cartEmpty: 'Заказды рәсімдеуге дейін себетке тауарлар қосыңыз'
    }
  }
};

/* -------------------- INIT -------------------- */
document.addEventListener('DOMContentLoaded', () => {
  loadCartFromStorage();
  renderCategories();
  renderProducts();
  renderInstagram();
  renderFAQ();
  updateCartUI();

  initHeaderScroll();
  initMobileMenu();
  initSearch();
  initFilters();
  initQuickView();
  initCartDrawer();
  initCheckoutModal();
  initOrderModal();
  initCustomBouquetModal();
  initFAQAccordion();
  initScrollAnimations();
  initParallax();
  initSmoothAnchors();
  initLanguageSwitcher();
});

/* -------------------- CATEGORIES -------------------- */
function renderCategories() {
  const wrap = document.getElementById('categoriesScroll');
  wrap.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card fade-up" data-category="${cat.id}">
      <img src="${cat.image}" alt="${getText(cat.label)}" loading="lazy">
      <div class="category-card-label">
        <span>${getText(cat.label)}</span>
        <i class="fa-solid fa-arrow-right"></i>
      </div>
    </div>
  `).join('');

  wrap.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const catId = card.dataset.category;
      currentFilter = catId;
      setActiveFilterButton(catId);
      renderProducts();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* -------------------- PRODUCT CATALOG -------------------- */
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const filtered = currentFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === currentFilter);

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color:var(--muted)">${TRANSLATIONS[currentLang].catalog.empty}</p>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card fade-up in-view" data-id="${p.id}">
      <div class="product-media" data-quickview="${p.id}">
        <img src="${p.image}" alt="${getText(p.name)}" loading="lazy">
        <button class="product-quickview" data-quickview="${p.id}" aria-label="Быстрый просмотр">
          <i class="fa-solid fa-magnifying-glass"></i>
        </button>
      </div>
      <div class="product-body">
        <p class="product-name">${getText(p.name)}</p>
        <p class="product-desc">${getText(p.shortDesc || p.desc)}</p>
        <div class="product-footer">
          <span class="product-price">${formatPrice(p.price)}</span>
          <button class="add-to-cart-btn" data-add="${p.id}" aria-label="Добавить в корзину">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('[data-quickview]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openQuickView(el.dataset.quickview);
    });
  });
  
  // Also add event listeners specifically for quick view buttons
  grid.querySelectorAll('.product-quickview').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openQuickView(el.dataset.quickview);
    });
  });
  grid.querySelectorAll('[data-add]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(el.dataset.add, 1, []);
    });
  });
}

function initFilters() {
  const filters = document.getElementById('filters');
  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    setActiveFilterButton(currentFilter);
    renderProducts();
  });
}

function setActiveFilterButton(filter) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

function formatPrice(value) {
  return value.toLocaleString('ru-RU') + ' ₸';
}

/* -------------------- QUICK VIEW MODAL -------------------- */
function initQuickView() {
  const overlay = document.getElementById('quickViewOverlay');
  document.getElementById('quickViewClose').addEventListener('click', closeQuickView);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeQuickView(); });
  document.getElementById('qvMinus').addEventListener('click', () => changeQvQty(-1));
  document.getElementById('qvPlus').addEventListener('click', () => changeQvQty(1));
  document.getElementById('qvAddToCart').addEventListener('click', () => {
    if (!quickViewProduct) return;
    
    // Get selected extras
    const extras = [];
    const extraLongevity = document.getElementById('extraLongevity');
    const extraAquabox = document.getElementById('extraAquabox');
    const extraCard = document.getElementById('extraCard');
    
    if (extraLongevity.checked) {
      extras.push({ id: 'longevity', name: 'Средство для стойкости', price: 0 });
    }
    if (extraAquabox.checked) {
      extras.push({ id: 'aquabox', name: 'Аквабокс', price: 1500 });
    }
    if (extraCard.checked) {
      extras.push({ id: 'card', name: 'Фирменная открытка', price: 0 });
    }
    
    addToCart(quickViewProduct.id, quickViewQty, extras);
    closeQuickView();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickView();
      closeCheckoutModal();
      closeOrderModal();
      closeCustomModal();
      closeCart();
    }
  });
}

function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  quickViewProduct = product;
  quickViewQty = 1;

  // Update modal content
  const qvImage = document.getElementById('qvImage');
  const qvCategory = document.getElementById('qvCategory');
  const qvName = document.getElementById('qvName');
  const qvDesc = document.getElementById('qvDesc');
  const qvPrice = document.getElementById('qvPrice');
  const qvQty = document.getElementById('qvQty');

  if (qvImage) qvImage.src = product.image;
  if (qvImage) qvImage.alt = getText(product.name);
  if (qvCategory) qvCategory.textContent = getText(product.categoryLabel);
  if (qvName) qvName.textContent = getText(product.name);
  if (qvDesc) qvDesc.textContent = getText(product.desc);
  if (qvPrice) qvPrice.textContent = formatPrice(product.price);
  if (qvQty) qvQty.textContent = quickViewQty;

  // Reset extras checkboxes
  const extraLongevity = document.getElementById('extraLongevity');
  const extraAquabox = document.getElementById('extraAquabox');
  const extraCard = document.getElementById('extraCard');
  
  if (extraLongevity) extraLongevity.checked = false;
  if (extraAquabox) extraAquabox.checked = false;
  if (extraCard) extraCard.checked = false;

  // Update extras translations
  const t = TRANSLATIONS[currentLang];
  const extrasTitle = document.querySelector('.extras-title');
  const extraLongevitySpan = document.querySelector('#extraLongevity + span');
  const extraAquaboxSpan = document.querySelector('#extraAquabox + span');
  const extraCardSpan = document.querySelector('#extraCard + span');
  
  if (extrasTitle) extrasTitle.textContent = t.quickView.extrasTitle;
  if (extraLongevitySpan) extraLongevitySpan.textContent = t.quickView.extraLongevity;
  if (extraAquaboxSpan) extraAquaboxSpan.textContent = t.quickView.extraAquabox;
  if (extraCardSpan) extraCardSpan.textContent = t.quickView.extraCard;

  // Show modal
  const overlay = document.getElementById('quickViewOverlay');
  if (overlay) {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeQuickView() {
  document.getElementById('quickViewOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function changeQvQty(delta) {
  quickViewQty = Math.max(1, quickViewQty + delta);
  document.getElementById('qvQty').textContent = quickViewQty;
}

/* -------------------- CART -------------------- */
function addToCart(productId, qty, extras = []) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  // Calculate extra price
  const extrasPrice = extras.reduce((sum, extra) => sum + extra.price, 0);
  const totalPrice = product.price + extrasPrice;

  const existing = cart.find(item => item.id === productId && JSON.stringify(item.extras) === JSON.stringify(extras));
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ 
      id: product.id, 
      name: getText(product.name), 
      price: product.price, 
      totalPrice: totalPrice,
      image: product.image, 
      qty,
      extras 
    });
  }

  saveCartToStorage();
  updateCartUI();
  showToast(`«${getText(product.name)}» ${TRANSLATIONS[currentLang].toast.added}`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCartToStorage();
  updateCartUI();
}

function changeCartQty(index, delta) {
  const item = cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(index);
  } else {
    saveCartToStorage();
    updateCartUI();
  }
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.totalPrice || item.price) * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const cartCountEl = document.getElementById('cartCount');
  cartCountEl.textContent = getCartCount();
  cartCountEl.classList.remove('bump');
  // reflow, чтобы анимацию можно было запускать повторно
  void cartCountEl.offsetWidth;
  cartCountEl.classList.add('bump');

  const itemsWrap = document.getElementById('cartItems');
  if (cart.length === 0) {
    itemsWrap.innerHTML = `<p class="cart-empty">Ваша корзина пока пуста.</p>`;
  } else {
    itemsWrap.innerHTML = cart.map((item, index) => {
      const extrasHtml = item.extras && item.extras.length > 0 
        ? `<div class="cart-item-extras">${item.extras.map(e => e.name).join(', ')}</div>` 
        : '';
      
      return `
      <div class="cart-item" data-index="${index}">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">${formatPrice(item.totalPrice || item.price)}</p>
          ${extrasHtml}
          <div class="cart-item-controls">
            <button data-qty="-1" aria-label="Уменьшить"><i class="fa-solid fa-minus"></i></button>
            <span>${item.qty}</span>
            <button data-qty="1" aria-label="Увеличить"><i class="fa-solid fa-plus"></i></button>
            <button class="cart-item-remove" data-remove aria-label="Удалить"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>
    `;
    }).join('');

    itemsWrap.querySelectorAll('.cart-item').forEach(row => {
      const index = parseInt(row.dataset.index, 10);
      row.querySelectorAll('[data-qty]').forEach(btn => {
        btn.addEventListener('click', () => changeCartQty(index, parseInt(btn.dataset.qty, 10)));
      });
      row.querySelector('[data-remove]').addEventListener('click', () => removeFromCart(index));
    });
  }

  document.getElementById('cartTotal').textContent = formatPrice(getCartTotal());
}

function saveCartToStorage() {
  try {
    localStorage.setItem('belleFlowersCart', JSON.stringify(cart));
  } catch (e) {
    /* localStorage unavailable — cart will simply not persist */
  }
}

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem('belleFlowersCart');
    if (saved) cart = JSON.parse(saved);
  } catch (e) {
    cart = [];
  }
}

function initCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');

  document.getElementById('cartToggle').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast(TRANSLATIONS[currentLang].toast.cartEmpty);
      return;
    }
    closeCart();
    openCheckoutModal();
  });

  function openCart() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* -------------------- CHECKOUT MODAL -------------------- */
function initCheckoutModal() {
  const overlay = document.getElementById('checkoutOverlay');
  document.getElementById('checkoutClose').addEventListener('click', closeCheckoutModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeCheckoutModal(); });

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const itemsSummary = cart.map(item => {
      const extrasText = item.extras && item.extras.length ? ` (доп: ${item.extras.map(ex => ex.name).join(', ')})` : '';
      return `${item.name} x${item.qty}${extrasText}`;
    }).join('; ');

    sendOrderToSheet({
      formType: 'Оформление заказа (корзина)',
      name: formData.get('name'),
      phone: formData.get('phone'),
      address: formData.get('address'),
      deliveryDate: formData.get('date'),
      comment: formData.get('comment'),
      cardText: formData.get('card'),
      secretRecipient: formData.get('secret') ? 'Да' : 'Нет',
      items: itemsSummary,
      total: getCartTotal()
    });

    closeCheckoutModal();
    cart = [];
    saveCartToStorage();
    updateCartUI();
    e.target.reset();
    showSuccessToast();
  });
}

function openCheckoutModal() {
  document.getElementById('checkoutOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  document.getElementById('checkoutOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* -------------------- GENERAL ORDER MODAL -------------------- */
function initOrderModal() {
  const overlay = document.getElementById('orderOverlay');

  document.querySelectorAll('[data-open-order]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openOrderModal();
    });
  });
  document.getElementById('headerOrderBtn').addEventListener('click', openOrderModal);
  document.getElementById('mobileOrderBtn').addEventListener('click', (e) => {
    e.preventDefault();
    closeMobileMenu();
    openOrderModal();
  });
  document.getElementById('deliveryClarifyBtn').addEventListener('click', (e) => {
    e.preventDefault();
    openOrderModal();
  });

  document.getElementById('orderClose').addEventListener('click', closeOrderModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeOrderModal(); });

  document.getElementById('orderForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    sendOrderToSheet({
      formType: 'Заказать букет (общая заявка)',
      name: formData.get('name'),
      phone: formData.get('phone'),
      comment: formData.get('comment')
    });

    closeOrderModal();
    e.target.reset();
    showSuccessToast();
  });
}

function openOrderModal() {
  document.getElementById('orderOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
  document.getElementById('orderOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* -------------------- CUSTOM BOUQUET MODAL -------------------- */
function initCustomBouquetModal() {
  const overlay = document.getElementById('customOverlay');
  document.getElementById('customBouquetBtn').addEventListener('click', () => {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('customClose').addEventListener('click', closeCustomModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeCustomModal(); });

  document.getElementById('customForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    sendOrderToSheet({
      formType: 'Создать свой букет',
      occasion: formData.get('occasion'),
      palette: formData.get('palette'),
      budget: formData.get('budget'),
      comment: formData.get('comment'),
      phone: formData.get('phone')
    });

    closeCustomModal();
    e.target.reset();
    showSuccessToast();
  });
}

function closeCustomModal() {
  document.getElementById('customOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* -------------------- TOAST NOTIFICATIONS -------------------- */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function showSuccessToast() {
  showToast(TRANSLATIONS[currentLang].toast.success);
}

/* -------------------- INSTAGRAM GRID -------------------- */
function renderInstagram() {
  const grid = document.getElementById('instagramGrid');
  grid.innerHTML = INSTAGRAM_IMAGES.map(src => `
    <a class="instagram-item" href="https://www.instagram.com/belle_flowers_kostanay/?hl=ru" target="_blank" rel="noopener">
      <img src="${src}" alt="Belle Flowers в Instagram" loading="lazy">
    </a>
  `).join('');
}

/* -------------------- FAQ ACCORDION -------------------- */
function renderFAQ() {
  const list = document.getElementById('faqList');
  if (!list) return;
  
  list.innerHTML = FAQ_ITEMS.map((item, i) => `
    <div class="faq-item" data-index="${i}">
      <button class="faq-question">
        <span>${getText(item.q)}</span>
        <i class="fa-light fa-plus"></i>
      </button>
      <div class="faq-answer">
        <p>${getText(item.a)}</p>
      </div>
    </div>
  `).join('');
}

function initFAQAccordion() {
  // Use event delegation on document for FAQ clicks
  document.addEventListener('click', (e) => {
    const question = e.target.closest('.faq-question');
    if (!question) return;
    
    const item = question.closest('.faq-item');
    if (!item) return;
    
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');

    // Close all other FAQ items
    document.querySelectorAll('.faq-item.open').forEach(open => {
      open.classList.remove('open');
      open.querySelector('.faq-answer').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
}

/* -------------------- HEADER SCROLL -------------------- */
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* -------------------- MOBILE MENU -------------------- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const overlay = document.getElementById('overlay');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      mobileNav.classList.add('open');
      overlay.classList.add('open');
      hamburger.classList.add('active');
    }
  });

  overlay.addEventListener('click', closeMobileMenu);

  mobileNav.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
}

function closeMobileMenu() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
  document.getElementById('hamburgerBtn').classList.remove('active');
}

/* -------------------- SEARCH -------------------- */
function initSearch() {
  const searchBar = document.getElementById('searchBar');
  const searchInput = document.getElementById('searchInput');

  document.getElementById('searchToggle').addEventListener('click', () => {
    searchBar.classList.toggle('open');
    if (searchBar.classList.contains('open')) {
      setTimeout(() => searchInput.focus(), 200);
    }
  });

  document.getElementById('searchClose').addEventListener('click', () => {
    searchBar.classList.remove('open');
    searchInput.value = '';
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim().toLowerCase();
      if (!query) return;
      currentFilter = 'all';
      setActiveFilterButton('all');
      renderProducts();
      const grid = document.getElementById('productGrid');
      const matches = PRODUCTS.filter(p =>
        getText(p.name).toLowerCase().includes(query) || 
        getText(p.shortDesc || p.desc).toLowerCase().includes(query) ||
        getText(p.desc).toLowerCase().includes(query)
      );
      if (matches.length > 0) {
        grid.innerHTML = matches.map(p => `
          <div class="product-card fade-up in-view" data-id="${p.id}">
            <div class="product-media" data-quickview="${p.id}">
              <img src="${p.image}" alt="${getText(p.name)}" loading="lazy">
              <button class="product-quickview" data-quickview="${p.id}" aria-label="Быстрый просмотр"><i class="fa-solid fa-magnifying-glass"></i></button>
            </div>
            <div class="product-body">
              <p class="product-name">${getText(p.name)}</p>
              <p class="product-desc">${getText(p.shortDesc || p.desc)}</p>
              <div class="product-footer">
                <span class="product-price">${formatPrice(p.price)}</span>
                <button class="add-to-cart-btn" data-add="${p.id}" aria-label="Добавить в корзину"><i class="fa-solid fa-plus"></i></button>
              </div>
            </div>
          </div>
        `).join('');
        grid.querySelectorAll('[data-quickview]').forEach(el => el.addEventListener('click', () => openQuickView(el.dataset.quickview)));
        grid.querySelectorAll('[data-add]').forEach(el => el.addEventListener('click', (ev) => { ev.stopPropagation(); addToCart(el.dataset.add, 1, []); }));
      } else {
        const notFoundText = TRANSLATIONS[currentLang].catalog.searchNotFound.replace('{query}', searchInput.value);
        grid.innerHTML = `<p style="color:var(--muted)">${notFoundText}</p>`;
      }
      searchBar.classList.remove('open');
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

/* -------------------- SCROLL ANIMATIONS -------------------- */
function initScrollAnimations() {
  fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  observeFadeUps(document);

  // Hero elements should animate immediately on load
  setTimeout(() => {
    document.querySelectorAll('.hero .fade-up').forEach(el => el.classList.add('in-view'));
  }, 100);
}

/* Наблюдатель хранится в общей переменной, чтобы им можно было
   «доозвучить» новые элементы, которые появляются после
   переключения языка (категории, товары, FAQ и т.д.) */
let fadeObserver = null;

function observeFadeUps(scope = document) {
  if (!fadeObserver) return;
  scope.querySelectorAll('.fade-up:not(.in-view)').forEach(el => fadeObserver.observe(el));
}

/* -------------------- PARALLAX -------------------- */
function initParallax() {
  const bg = document.getElementById('parallaxBg');
  const block = bg.closest('.parallax-block');
  if (!bg || !block) return;

  window.addEventListener('scroll', () => {
    const rect = block.getBoundingClientRect();
    const speed = 0.25;
    const offset = rect.top * speed;
    bg.style.transform = `translateY(${offset}px)`;
  }, { passive: true });
}

/* -------------------- SMOOTH ANCHORS -------------------- */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* -------------------- LANGUAGE SWITCHER -------------------- */
function initLanguageSwitcher() {
  const langButtons = document.querySelectorAll('.lang-btn');
  
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      setLanguage(lang);
    });
  });
}

function setLanguage(lang) {
  currentLang = lang;
  
  // Update active state of all language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  
  // Update page lang attribute
  document.documentElement.lang = lang;
  
  // Re-render components with translations
  renderCategories();
  renderProducts();
  renderFAQ();
  
  // Update all translatable elements
  updatePageTranslations();

  // Свежепересозданные карточки категорий (и любые другие fade-up
  // элементы) нужно снова поставить на наблюдение, иначе они
  // останутся невидимыми (opacity: 0) — именно это и «ломало»
  // раздел «Букеты» при смене языка.
  observeFadeUps(document);
}

function updatePageTranslations() {
  const t = TRANSLATIONS[currentLang];
  
  // Helper function to safely update text content
  const safeSetText = (selector, text) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = text;
  };
  
  const safeSetHTML = (selector, html) => {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = html;
  };
  
  // Navigation
  safeSetText('.main-nav a[href="#catalog"]', t.nav.catalog);
  safeSetText('.main-nav a[href="#categories"]', t.nav.bouquets);
  safeSetText('.main-nav a[href="#about"]', t.nav.about);
  safeSetText('.main-nav a[href="#delivery"]', t.nav.delivery);
  safeSetText('.main-nav a[href="#contacts"]', t.nav.contacts);
  
  // Mobile nav
  const mobileNavLinks = document.querySelectorAll('.mobile-nav nav a');
  if (mobileNavLinks.length >= 5) {
    mobileNavLinks[0].textContent = t.nav.catalog;
    mobileNavLinks[1].textContent = t.nav.bouquets;
    mobileNavLinks[2].textContent = t.nav.about;
    mobileNavLinks[3].textContent = t.nav.delivery;
    mobileNavLinks[4].textContent = t.nav.contacts;
  }
  
  // Hero
  safeSetText('.hero-eyebrow', t.hero.eyebrow);
  safeSetHTML('.hero-title', t.hero.title);
  safeSetText('.hero-sub', t.hero.subtitle);
  safeSetText('.hero-actions .btn-outline', t.hero.viewBouquets);
  safeSetText('.hero-actions .btn-primary', t.hero.orderBouquet);
  
  // Categories
  safeSetText('#categories .section-title', t.categories.title);
  
  // Catalog
  safeSetText('#catalog .section-title', t.catalog.title);
  safeSetText('#catalog .section-sub', t.catalog.subtitle);
  safeSetText('#catalog .catalog-note', t.catalog.note);
  
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach((btn, index) => {
    const filters = ['filterAll', 'filterRoses', 'filterMono', 'filterAuthor', 'filterComposition', 'filterGifts'];
    if (filters[index] && t.catalog[filters[index]]) {
      btn.textContent = t.catalog[filters[index]];
    }
  });
  
  // Why section
  safeSetText('#about .section-title', t.why.title);
  const whyItems = document.querySelectorAll('.why-item p');
  if (whyItems.length >= 4) {
    whyItems[0].textContent = t.why.fresh;
    whyItems[1].textContent = t.why.author;
    whyItems[2].textContent = t.why.delivery;
    whyItems[3].textContent = t.why.occasion;
  }
  
  // Parallax
  safeSetHTML('.parallax-quote', t.parallax.quote);
  safeSetText('.parallax-content .btn-light', t.parallax.cta);
  
  // Delivery
  safeSetText('#delivery .section-title', t.delivery.title);
  const deliverySteps = document.querySelectorAll('.delivery-step p');
  if (deliverySteps.length >= 3) {
    deliverySteps[0].textContent = t.delivery.step1;
    deliverySteps[1].textContent = t.delivery.step2;
    deliverySteps[2].textContent = t.delivery.step3;
  }
  safeSetText('.delivery-note', t.delivery.note);
  safeSetText('#deliveryClarifyBtn', t.delivery.clarify);
  
  // Instagram
  safeSetText('#instagram .section-title', t.instagram.title);
  safeSetText('.instagram-cta .btn-outline', t.instagram.cta);
  
  // Custom CTA
  safeSetText('.custom-cta .section-title', t.custom.title);
  safeSetText('.custom-cta-text', t.custom.text);
  safeSetText('#customBouquetBtn', t.custom.button);
  
  // FAQ
  safeSetText('#faq .section-title', t.faq.title);
  
  // Contacts
  safeSetText('.contacts-line', t.contacts.address);
  const contactButtons = document.querySelectorAll('.contacts-actions .btn');
  if (contactButtons.length >= 3) {
    contactButtons[0].textContent = t.contacts.call;
    contactButtons[1].textContent = t.contacts.instagram;
    contactButtons[2].textContent = t.contacts.map;
  }
  
  // Footer
  safeSetText('.footer-tag', t.footer.tag);
  
  // Cart
  safeSetText('#cartDrawer h3', t.cart.title);
  safeSetText('#checkoutBtn', t.cart.checkout);
  
  // Quick view extras - will be updated when modal opens
  
  // Modals
  safeSetText('#orderOverlay h3', t.modals.orderTitle);
  safeSetText('#customOverlay h3', t.modals.customTitle);
  safeSetText('#checkoutOverlay h3', t.modals.checkoutTitle);
  
  // Update cart empty message
  const cartEmpty = document.querySelector('.cart-empty');
  if (cartEmpty) cartEmpty.textContent = t.cart.empty;
  
  // Update cart total label
  const cartTotalLabel = document.querySelector('.cart-total-row span:first-child');
  if (cartTotalLabel) cartTotalLabel.textContent = t.cart.total;
}