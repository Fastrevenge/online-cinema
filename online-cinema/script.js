// Мобильное меню
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Поиск
const searchBtn = document.getElementById('searchBtn');
const searchPanel = document.getElementById('searchPanel');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

if (searchBtn) {
    searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        searchPanel.classList.toggle('active');
        if (searchPanel.classList.contains('active')) {
            searchInput.focus();
        }
    });
}

// Модальное окно подписки
const subscribeBtn = document.getElementById('subscribeBtn');
const subscribeModal = document.getElementById('subscribeModal');
const modalClose = document.querySelector('.modal-close');
const modalSubscribeForm = document.getElementById('modalSubscribeForm');

if (subscribeBtn) {
    subscribeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        subscribeModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (modalClose) {
    modalClose.addEventListener('click', () => {
        subscribeModal.classList.remove('active');
        document.body.style.overflow = '';
    });
}

// Закрытие по клику на оверлей
if (subscribeModal) {
    subscribeModal.addEventListener('click', (e) => {
        if (e.target === subscribeModal) {
            subscribeModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// 50 реальных фильмов с вашими PNG
const movies = [
    {
        id: 1,
        title: 'Дюна: Часть вторая',
        poster: 'https://ru-images.kinorium.com/movie/1080/2808886.jpg?1768988350',
        rating: 8.7,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        duration: '166 мин',
        year: 2024,
        description: 'Пол Атрейдес объединяется с фрименами, чтобы отомстить заговорщикам, уничтожившим его семью.'
    },
    {
        id: 2,
        title: 'Оппенгеймер',
        poster: 'https://ru-images.kinorium.com/movie/1080/2828885.jpg?1690229381',
        rating: 8.8,
        genre: 'drama',
        genreName: 'Драма',
        duration: '180 мин',
        year: 2023,
        description: 'История создателя атомной бомбы Роберта Оппенгеймера.'
    },
    {
        id: 3,
        title: 'Барби',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/501616.jpg?1694458556',
        rating: 7.2,
        genre: 'comedy',
        genreName: 'Комедия',
        duration: '114 мин',
        year: 2023,
        description: 'Барби покидает идеальный мир и отправляется в приключение.'
    },
    {
        id: 4,
        title: 'Джон Уик 4',
        poster: 'https://ru-images.kinorium.com/movie/1080/2055679.jpg?1682339416',
        rating: 7.9,
        genre: 'action',
        genreName: 'Экшн',
        duration: '169 мин',
        year: 2023,
        description: 'Легендарный киллер продолжает свою мисцию против Правления Кланов.'
    },
    {
        id: 5,
        title: 'Стражи Галактики. Часть 3',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/1615680.jpg?1767514417',
        rating: 8.3,
        genre: 'action',
        genreName: 'Экшн',
        duration: '150 мин',
        year: 2023,
        description: 'Питер Квилл собирает команду для спасения жизни Ракеты.'
    },
    {
        id: 6,
        title: 'Человек-паук: Паутина вселенных',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/2005077.jpg?1684410495',
        rating: 8.7,
        genre: 'action',
        genreName: 'Экшн',
        duration: '140 мин',
        year: 2023,
        description: 'Майлз Моралес отправляется в мультивселенную.'
    },
    {
        id: 7,
        title: 'Убийцы цветочной луны',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Убийцы+луны',
        rating: 8.2,
        genre: 'drama',
        genreName: 'Драма',
        duration: '206 мин',
        year: 2023,
        description: 'Расследование серии убийств в Осейдж-Нейшн.'
    },
    {
        id: 8,
        title: 'Бедные-несчастные',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Бедные',
        rating: 8.1,
        genre: 'comedy',
        genreName: 'Комедия',
        duration: '141 мин',
        year: 2023,
        description: 'Необычная история о женщине с мозгом ребенка.'
    },
    {
        id: 9,
        title: 'Миссия невыполнима: Смертельная расплата',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Миссия+7',
        rating: 8.4,
        genre: 'action',
        genreName: 'Экшн',
        duration: '163 мин',
        year: 2023,
        description: 'Итан Хант противостоит искусственному интеллекту.'
    },
    {
        id: 10,
        title: 'Форсаж 10',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Форсаж+10',
        rating: 6.5,
        genre: 'action',
        genreName: 'Экшн',
        duration: '141 мин',
        year: 2023,
        description: 'Доминик Торетто сталкивается с кибертеррористом.'
    },
    {
        id: 11,
        title: 'Индиана Джонс и Колесо судьбы',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Индиана+Джонс',
        rating: 7.2,
        genre: 'action',
        genreName: 'Экшн',
        duration: '154 мин',
        year: 2023,
        description: 'Последнее приключение великого археолога.'
    },
    {
        id: 12,
        title: 'Наполеон',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Наполеон',
        rating: 6.8,
        genre: 'drama',
        genreName: 'Драма',
        duration: '158 мин',
        year: 2023,
        description: 'История великого полководца и императора Франции.'
    },
    {
        id: 13,
        title: 'Аквамен и потерянное царство',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Аквамен+2',
        rating: 6.2,
        genre: 'action',
        genreName: 'Экшн',
        duration: '124 мин',
        year: 2023,
        description: 'Приключения короля морей в затерянном королевстве.'
    },
    {
        id: 14,
        title: 'Маэстро',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Маэстро',
        rating: 7.5,
        genre: 'drama',
        genreName: 'Драма',
        duration: '129 мин',
        year: 2023,
        description: 'Биография Леонарда Бернстайна и его отношения с Фелицией.'
    },
    {
        id: 15,
        title: 'Солтберн',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Солтберн',
        rating: 7.4,
        genre: 'drama',
        genreName: 'Драма',
        duration: '131 мин',
        year: 2023,
        description: 'Темная история о британской элите и одержимости.'
    },
    {
        id: 16,
        title: 'Переводчик',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Переводчик',
        rating: 7.1,
        genre: 'action',
        genreName: 'Экшн',
        duration: '118 мин',
        year: 2023,
        description: 'Бывший морпех пытается спасти семью афганского переводчика.'
    },
    {
        id: 17,
        title: 'Элементарно',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Элементарно',
        rating: 7.0,
        genre: 'comedy',
        genreName: 'Комедия',
        duration: '102 мин',
        year: 2023,
        description: 'Мультфильм о стихиях Огня и Воды.'
    },
    {
        id: 18,
        title: 'Трансформеры: Восхождение Звероботов',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Трансформеры',
        rating: 6.7,
        genre: 'action',
        genreName: 'Экшн',
        duration: '127 мин',
        year: 2023,
        description: 'Битва автоботов с новыми врагами на Земле.'
    },
    {
        id: 19,
        title: 'Годзилла: Минус один',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Годзилла',
        rating: 8.2,
        genre: 'action',
        genreName: 'Экшн',
        duration: '125 мин',
        year: 2023,
        description: 'Японский кайдзю-фильм о послевоенной Японии.'
    },
    {
        id: 20,
        title: 'Дом с прислугой',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Дом+с+прислугой',
        rating: 7.8,
        genre: 'thriller',
        genreName: 'Триллер',
        duration: '97 мин',
        year: 2023,
        description: 'Психологический хоррор о семье в изоляции.'
    },
    {
        id: 21,
        title: 'Тихая ночь',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Тихая+ночь',
        rating: 6.9,
        genre: 'action',
        genreName: 'Экшн',
        duration: '104 мин',
        year: 2023,
        description: 'Боевик без диалогов о мести отца.'
    },
    {
        id: 22,
        title: 'Крик 6',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Крик+6',
        rating: 7.3,
        genre: 'thriller',
        genreName: 'Триллер',
        duration: '122 мин',
        year: 2023,
        description: 'Новая глава культовой слэшер-франшизы в Нью-Йорке.'
    },
    {
        id: 23,
        title: 'Пчеловод',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/2816102.jpg?1723456999',
        rating: 7.5,
        genre: 'action',
        genreName: 'Экшн',
        duration: '105 мин',
        year: 2024,
        description: 'Бывший агент мстит за смерть подруги.'
    },
    {
        id: 24,
        title: 'Мадам Паутина',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/2154322.jpg?1708793655',
        rating: 5.8,
        genre: 'action',
        genreName: 'Экшн',
        duration: '116 мин',
        year: 2024,
        description: 'Новая героиня вселенной Человека-паука.'
    },
    {
        id: 25,
        title: 'Дюна: Пророчество',
        poster: 'https://en-images.kinorium.com/movie/1080/10933834.jpg?1764066432',
        rating: 8.1,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        duration: '155 мин',
        year: 2024,
        description: 'Приквел о сестрах Бене Гессерит.'
    },
    {
        id: 26,
        title: 'Гладиатор 2',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/1708456.jpg?1735389137',
        rating: 6.9,
        genre: 'action',
        genreName: 'Экшн',
        duration: '160 мин',
        year: 2024,
        description: 'Продолжение культового фильма Ридли Скотта.'
    },
    {
        id: 27,
        title: 'Битлджус 2',
        poster: 'https://ru-images.kinorium.com/movie/1080/604046.jpg?1728996203',
        rating: 7.1,
        genre: 'comedy',
        genreName: 'Комедия',
        duration: '120 мин',
        year: 2024,
        description: 'Возвращение самого эксцентричного призрака.'
    },
    {
        id: 28,
        title: 'Падение империи',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Падение+империи',
        rating: 7.6,
        genre: 'action',
        genreName: 'Экшн',
        duration: '109 мин',
        year: 2024,
        description: 'Журналисты пытаются выжить в охваченной войной Америке.'
    },
    {
        id: 29,
        title: 'Претенденты',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Претенденты',
        rating: 7.8,
        genre: 'drama',
        genreName: 'Драма',
        duration: '131 мин',
        year: 2024,
        description: 'Драма о теннисистах и любовном треугольнике.'
    },
    {
        id: 30,
        title: 'Фуриоса: Безумный Макс',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Фуриоса',
        rating: 0,
        genre: 'action',
        genreName: 'Экшн',
        duration: '150 мин',
        year: 2024,
        description: 'Приквел истории воительницы Фуриосы.'
    },
    {
        id: 31,
        title: 'Плохие парни 4',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Плохие+парни+4',
        rating: 0,
        genre: 'action',
        genreName: 'Экшн',
        duration: '125 мин',
        year: 2024,
        description: 'Майк Лоури и Маркус Бёрнетт снова в деле.'
    },
    {
        id: 32,
        title: 'Тихое место: День первый',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Тихое+место',
        rating: 0,
        genre: 'thriller',
        genreName: 'Триллер',
        duration: '110 мин',
        year: 2024,
        description: 'Приквел о первом дне вторжения монстров.'
    },
    {
        id: 33,
        title: 'Кунг-фу Панда 4',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Кунг-фу+Панда+4',
        rating: 7.2,
        genre: 'comedy',
        genreName: 'Комедия',
        duration: '94 мин',
        year: 2024,
        description: 'По ищет нового Воина Дракона.'
    },
    {
        id: 34,
        title: 'Головоломка 2',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Головоломка+2',
        rating: 0,
        genre: 'comedy',
        genreName: 'Комедия',
        duration: '100 мин',
        year: 2024,
        description: 'В голове Райли появляются новые эмоции.'
    },
    {
        id: 35,
        title: 'Дэдпул и Росомаха',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Дэдпул+3',
        rating: 0,
        genre: 'action',
        genreName: 'Экшн',
        duration: '135 мин',
        year: 2024,
        description: 'Дэдпул объединяется с Росомахой в мультивселенной.'
    },
    {
        id: 36,
        title: 'Собиратель душ',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Собиратель+душ',
        rating: 7.9,
        genre: 'thriller',
        genreName: 'Триллер',
        duration: '101 мин',
        year: 2024,
        description: 'Детектив охотится на серийного убийцу.'
    },
    {
        id: 37,
        title: 'Воображаемые друзья',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Воображаемые+друзья',
        rating: 7.4,
        genre: 'comedy',
        genreName: 'Комедия',
        duration: '104 мин',
        year: 2024,
        description: 'Девочка видит воображаемых друзей людей.'
    },
    {
        id: 38,
        title: 'Омен. Непорочная',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Непорочная',
        rating: 6.8,
        genre: 'thriller',
        genreName: 'Триллер',
        duration: '119 мин',
        year: 2024,
        description: 'Монахиня узнает о своей необычной беременности.'
    },
    {
        id: 39,
        title: 'Сто лет тому вперед',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Сто+лет+вперед',
        rating: 7.1,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        duration: '142 мин',
        year: 2024,
        description: 'Экранизация повести Кира Булычева.'
    },
    {
        id: 40,
        title: 'Лед 3',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Лед+3',
        rating: 6.9,
        genre: 'drama',
        genreName: 'Драма',
        duration: '130 мин',
        year: 2024,
        description: 'Продолжение истории фигуристов.'
    },
    {
        id: 41,
        title: 'Бременские музыканты',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Бременские',
        rating: 7.5,
        genre: 'comedy',
        genreName: 'Комедия',
        duration: '115 мин',
        year: 2024,
        description: 'Ремейк любимого мультфильма.'
    },
    {
        id: 42,
        title: 'Холоп 2',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Холоп+2',
        rating: 7.0,
        genre: 'comedy',
        genreName: 'Комедия',
        duration: '120 мин',
        year: 2024,
        description: 'Продолжение комедии о мажоре в прошлом.'
    },
    {
        id: 43,
        title: 'Воздух',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Воздух',
        rating: 7.8,
        genre: 'drama',
        genreName: 'Драма',
        duration: '150 мин',
        year: 2024,
        description: 'Драма о летчицах в годы войны.'
    },
    {
        id: 44,
        title: 'Мастер и Маргарита',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Мастер+и+Маргарита',
        rating: 8.0,
        genre: 'drama',
        genreName: 'Драма',
        duration: '157 мин',
        year: 2024,
        description: 'Новая экранизация романа Булгакова.'
    },
    {
        id: 45,
        title: 'Онегин',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Онегин',
        rating: 7.3,
        genre: 'drama',
        genreName: 'Драма',
        duration: '141 мин',
        year: 2024,
        description: 'Экранизация романа Пушкина.'
    },
    {
        id: 46,
        title: 'Майор Гром: Игра',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Майор+Гром',
        rating: 7.6,
        genre: 'action',
        genreName: 'Экшн',
        duration: '160 мин',
        year: 2024,
        description: 'Игорь Гром сталкивается с Призраком.'
    },
    {
        id: 47,
        title: 'Субстанция',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Субстанция',
        rating: 7.8,
        genre: 'thriller',
        genreName: 'Триллер',
        duration: '140 мин',
        year: 2024,
        description: 'Телеведущая использует опасный препарат.'
    },
    {
        id: 48,
        title: 'Анора',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Анора',
        rating: 7.9,
        genre: 'drama',
        genreName: 'Драма',
        duration: '139 мин',
        year: 2024,
        description: 'Драма о любви обладателя Золотой пальмовой ветви.'
    },
    {
        id: 49,
        title: 'Конклав',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Конклав',
        rating: 7.7,
        genre: 'drama',
        genreName: 'Драма',
        duration: '120 мин',
        year: 2024,
        description: 'Триллер о выборах Папы Римского.'
    },
    {
        id: 50,
        title: 'Боб Дилан: Совершенный незнакомец',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Боб+Дилан',
        rating: 7.5,
        genre: 'drama',
        genreName: 'Драма',
        duration: '141 мин',
        year: 2024,
        description: 'Биография легендарного музыканта.'
    }
];

// 50 реальных сериалов с вашими PNG
const series = [
    {
        id: 101,
        title: 'Одни из нас',
        poster: 'https://images-s.kinorium.com/movie/poster/774825/w1500_51743282.jpg',
        rating: 9.1,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 2,
        year: 2023,
        description: 'Постапокалиптическая драма по мотивам игры The Last of Us.'
    },
    {
        id: 102,
        title: 'Падение дома Ашеров',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/2851445.jpg?1697531349',
        rating: 8.4,
        genre: 'thriller',
        genreName: 'Триллер',
        seasons: 1,
        year: 2023,
        description: 'Хоррор-сериал по мотивам рассказов Эдгара По.'
    },
    {
        id: 103,
        title: 'Монарх: Наследие монстров',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/8337614.jpg?1697435599',
        rating: 7.6,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 1,
        year: 2023,
        description: 'Сериал о вселенной Годзиллы и организации Монарх.'
    },
    {
        id: 104,
        title: 'Локи (2 сезон)',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/1703630.jpg?1629489078',
        rating: 8.7,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        seasons: 2,
        year: 2023,
        description: 'Приключения бога хитрости в мультивселенной.'
    },
    {
        id: 105,
        title: 'Медленные лошади (3 сезон)',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/2099490.jpg?1650288188',
        rating: 8.9,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 3,
        year: 2023,
        description: 'Шпионский триллер с Гэри Олдманом.'
    },
    {
        id: 106,
        title: 'Фоллаут',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/2409863.jpg?1739872421',
        rating: 8.6,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        seasons: 1,
        year: 2024,
        description: 'Экранизация культовой игры Fallout.'
    },
    {
        id: 107,
        title: 'Рипли',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/2154326.jpg?1714128558',
        rating: 8.2,
        genre: 'thriller',
        genreName: 'Триллер',
        seasons: 1,
        year: 2024,
        description: 'Темный триллер с Эндрю Скоттом по роману Патриции Хайсмит.'
    },
    {
        id: 108,
        title: 'Сёгун',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/695493.jpg?1713429272',
        rating: 9.0,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 1,
        year: 2024,
        description: 'Историческая драма о феодальной Японии.'
    },
    {
        id: 109,
        title: 'Аватар: Легенда об Аанге',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/318973.jpg?1591820104',
        rating: 7.5,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 1,
        year: 2024,
        description: 'Экранизация культового мультсериала.'
    },
    {
        id: 110,
        title: 'Монстры: История Лайла и Эрика Менендес',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/2625931.jpg?1663920560',
        rating: 8.3,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 1,
        year: 2024,
        description: 'История знаменитых братьев Менендес.'
    },
    {
        id: 111,
        title: 'Корона (6 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Корона',
        rating: 8.8,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 6,
        year: 2023,
        description: 'Финальный сезон о правлении королевы Елизаветы II.'
    },
    {
        id: 112,
        title: 'Пацаны (4 сезон)',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/440746.jpg?1768998738',
        rating: 8.7,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 4,
        year: 2024,
        description: 'Команда продолжает борьбу с коррумпированными супергероями.'
    },
    {
        id: 113,
        title: 'Очень странные дела (5 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Очень+странные+дела',
        rating: 0,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        seasons: 5,
        year: 2025,
        description: 'Финальный сезон культового хита.'
    },
    {
        id: 114,
        title: 'Дом Дракона (2 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Дом+Дракона',
        rating: 8.5,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 2,
        year: 2024,
        description: 'Продолжение истории Таргариенов.'
    },
    {
        id: 115,
        title: 'Колесо времени (3 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Колесо+времени',
        rating: 7.4,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        seasons: 3,
        year: 2025,
        description: 'Экранизация фэнтези-саги Роберта Джордана.'
    },
    {
        id: 116,
        title: 'Властелин колец: Кольца власти (2 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Властелин+колец',
        rating: 7.2,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 2,
        year: 2024,
        description: 'Продолжение истории Второй эпохи Средиземья.'
    },
    {
        id: 117,
        title: 'Академия Амбрелла (4 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Академия+Амбрелла',
        rating: 7.8,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        seasons: 4,
        year: 2024,
        description: 'Финальный сезон о семье супергероев.'
    },
    {
        id: 118,
        title: 'Ведьмак (3 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Ведьмак',
        rating: 7.6,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 3,
        year: 2023,
        description: 'Геральт защищает Цири от новых врагов.'
    },
    {
        id: 119,
        title: 'Мандалорец (3 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Мандалорец',
        rating: 8.2,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        seasons: 3,
        year: 2023,
        description: 'Дин Джарин возвращается на Мандалор.'
    },
    {
        id: 120,
        title: 'Асока',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Асока',
        rating: 8.1,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        seasons: 1,
        year: 2023,
        description: 'Приключения бывшей ученицы Энакина Скайуокера.'
    },
    {
        id: 121,
        title: 'Секретное вторжение',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Секретное+вторжение',
        rating: 6.9,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 1,
        year: 2023,
        description: 'Ник Фьюри расследует вторжение Скруллов.'
    },
    {
        id: 122,
        title: 'Мисс Марвел',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Мисс+Марвел',
        rating: 7.5,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 1,
        year: 2022,
        description: 'История Камалы Хан, фанатки Мстителей.'
    },
    {
        id: 123,
        title: 'Лунный рыцарь',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Лунный+рыцарь',
        rating: 7.8,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 1,
        year: 2022,
        description: 'Стивен Грант становится аватаром египетского бога.'
    },
    {
        id: 124,
        title: 'ВандаВижен',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=ВандаВижен',
        rating: 8.1,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        seasons: 1,
        year: 2021,
        description: 'Ванда и Вижн живут идеальной жизнью в пригороде.'
    },
    {
        id: 125,
        title: 'Сокол и Зимний солдат',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Сокол+и+Зимний',
        rating: 7.6,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 1,
        year: 2021,
        description: 'Сэм Уилсон и Баки Барнс объединяются.'
    },
    {
        id: 126,
        title: 'Я есть Грут',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Я+есть+Грут',
        rating: 8.0,
        genre: 'comedy',
        genreName: 'Комедия',
        seasons: 2,
        year: 2023,
        description: 'Приключения малыша Грута.'
    },
    {
        id: 127,
        title: 'Что, если...? (2 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Что+если',
        rating: 7.9,
        genre: 'sci-fi',
        genreName: 'Фантастика',
        seasons: 2,
        year: 2023,
        description: 'Альтернативные версии событий в мультивселенной.'
    },
    {
        id: 128,
        title: 'Эхо',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Эхо',
        rating: 7.0,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 1,
        year: 2024,
        description: 'Майя Лопес возвращается в свой родной город.'
    },
    {
        id: 129,
        title: 'Это всё Агата',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Агата',
        rating: 0,
        genre: 'comedy',
        genreName: 'Комедия',
        seasons: 1,
        year: 2024,
        description: 'Спин-офф ВандаВижен о ведьме Агате.'
    },
    {
        id: 130,
        title: 'Сорвиголова: Рожденный заново',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Сорвиголова',
        rating: 0,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 1,
        year: 2025,
        description: 'Возвращение Мэтта Мёрдока с Чарли Коксом.'
    },
    {
        id: 131,
        title: 'Падение дома Ашеров',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Падение+Ашеров',
        rating: 8.4,
        genre: 'thriller',
        genreName: 'Триллер',
        seasons: 1,
        year: 2023,
        description: 'Хоррор Майка Флэгана по рассказам Эдгара По.'
    },
    {
        id: 132,
        title: 'Полуночная месса',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Полуночная+месса',
        rating: 8.3,
        genre: 'thriller',
        genreName: 'Триллер',
        seasons: 1,
        year: 2021,
        description: 'На изолированный остров приезжает загадочный священник.'
    },
    {
        id: 133,
        title: 'Призраки дома на холме',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Призраки+дома',
        rating: 8.6,
        genre: 'thriller',
        genreName: 'Триллер',
        seasons: 1,
        year: 2018,
        description: 'Семья сталкивается с призраками в старом особняке.'
    },
    {
        id: 134,
        title: 'Призраки поместья Блай',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Призраки+Блай',
        rating: 8.2,
        genre: 'thriller',
        genreName: 'Триллер',
        seasons: 1,
        year: 2020,
        description: 'Гувернантка приезжает в поместье с призраками.'
    },
    {
        id: 135,
        title: 'Клуб полуночников',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Клуб+полуночников',
        rating: 7.2,
        genre: 'thriller',
        genreName: 'Триллер',
        seasons: 1,
        year: 2022,
        description: 'Умирающие подростки рассказывают страшные истории.'
    },
    {
        id: 136,
        title: 'Чернобыль',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/1974495.jpg?1757495846',
        rating: 9.4,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 1,
        year: 2019,
        description: 'История катастрофы на Чернобыльской АЭС.'
    },
    {
        id: 137,
        title: 'Острые козырьки (6 сезон)',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/669090.jpg?1630233150',
        rating: 9.0,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 6,
        year: 2022,
        description: 'Финальный сезон о семье Шелби.'
    },
    {
        id: 138,
        title: 'Джентльмены',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Джентльмены',
        rating: 8.1,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 1,
        year: 2024,
        description: 'Сериал по фильму Гая Ричи о британском преступном мире.'
    },
    {
        id: 139,
        title: 'Дипломатка',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Дипломатка',
        rating: 8.2,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 2,
        year: 2024,
        description: 'Дипломат работает послом в Великобритании.'
    },
    {
        id: 140,
        title: 'Мужчина в полный рост',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Мужчина+в+полный+рост',
        rating: 8.5,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 1,
        year: 2024,
        description: 'Экранизация романа Джона Ле Карре.'
    },
    {
        id: 141,
        title: 'Преступник: Франция',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Преступник',
        rating: 8.0,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 1,
        year: 2024,
        description: 'Французский детектив о расследовании убийства.'
    },
    {
        id: 142,
        title: 'Медведь (3 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Медведь',
        rating: 8.9,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 3,
        year: 2024,
        description: 'Шеф-повар пытается спасти семейный ресторан.'
    },
    {
        id: 143,
        title: 'Уэнсдэй (2 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Уэнсдэй',
        rating: 8.5,
        genre: 'comedy',
        genreName: 'Комедия',
        seasons: 2,
        year: 2025,
        description: 'Приключения Уэнсдэй Аддамс в академии Nevermore.'
    },
    {
        id: 144,
        title: 'Отель Хазбин',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Отель+Хазбин',
        rating: 8.3,
        genre: 'comedy',
        genreName: 'Комедия',
        seasons: 1,
        year: 2024,
        description: 'Анимационный сериал о гостинице в Аду.'
    },
    {
        id: 145,
        title: 'Аркейн (2 сезон)',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/2754301.jpg?1636536655',
        rating: 9.0,
        genre: 'action',
        genreName: 'Экшн',
        seasons: 2,
        year: 2024,
        description: 'Анимационный сериал по игре League of Legends.'
    },
    {
        id: 146,
        title: 'Симпсоны (36 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Симпсоны',
        rating: 7.5,
        genre: 'comedy',
        genreName: 'Комедия',
        seasons: 36,
        year: 2024,
        description: 'Новые приключения семьи Симпсонов.'
    },
    {
        id: 147,
        title: 'Южный Парк (27 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Южный+Парк',
        rating: 8.4,
        genre: 'comedy',
        genreName: 'Комедия',
        seasons: 27,
        year: 2024,
        description: 'Сатирический мультсериал о четвероклассниках.'
    },
    {
        id: 148,
        title: 'Рик и Морти (8 сезон)',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Рик+и+Морти',
        rating: 8.8,
        genre: 'comedy',
        genreName: 'Комедия',
        seasons: 8,
        year: 2025,
        description: 'Приключения безумного ученого и его внука.'
    },
    {
        id: 149,
        title: 'Конь БоДжек (финал)',
        poster: 'https://ru-images-s.kinorium.com/movie/1080/753561.jpg?1575989408',
        rating: 9.2,
        genre: 'comedy',
        genreName: 'Комедия',
        seasons: 6,
        year: 2020,
        description: 'История антропоморфного коня-актера.'
    },
    {
        id: 150,
        title: 'Счастливчик Хэнк',
        poster: 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Счастливчик+Хэнк',
        rating: 7.8,
        genre: 'drama',
        genreName: 'Драма',
        seasons: 1,
        year: 2024,
        description: 'Драма о профессоре в кризисе среднего возраста.'
    }
];

// Популярное сегодня (фильмы с рейтингом выше 8.3)
function displayTrending() {
    const trendingContainer = document.getElementById('trendingContainer');
    if (!trendingContainer) return;

    const trending = [...movies, ...series]
        .filter(item => item.rating > 8.3)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 15);

    trendingContainer.innerHTML = trending.map(item => {
        if (item.seasons) {
            // Это сериал
            return `
                <div class="series-card" onclick="window.location.href='series.html?id=${item.id}'">
                    <span class="series-badge">${item.seasons} ${item.seasons === 1 ? 'сезон' : 'сезона'}</span>
                    <img src="${item.poster}" alt="${item.title}" class="series-poster">
                    <div class="series-info">
                        <h3>${item.title}</h3>
                        <div class="series-meta">
                            <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // Это фильм
            return `
                <div class="movie-card" onclick="window.location.href='movie.html?id=${item.id}'">
                    <img src="${item.poster}" alt="${item.title}" class="movie-poster">
                    <div class="movie-info">
                        <h3>${item.title}</h3>
                        <div class="movie-meta">
                            <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                            <span>${item.year}</span>
                        </div>
                    </div>
                </div>
            `;
        }
    }).join('');
}

// Новинки кино (2024-2025)
function displayNewMovies() {
    const newMoviesContainer = document.getElementById('newMoviesContainer');
    if (!newMoviesContainer) return;

    const newMovies = movies
        .filter(movie => movie.year >= 2024)
        .slice(0, 15);

    newMoviesContainer.innerHTML = newMovies.map(movie => `
        <div class="movie-card" onclick="window.location.href='movie.html?id=${movie.id}'">
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <div class="movie-meta">
                    <span class="rating"><i class="fas fa-star"></i> ${movie.rating}</span>
                    <span>${movie.year}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Новинки сериалов (2024-2025)
function displayNewSeries() {
    const newSeriesContainer = document.getElementById('newSeriesContainer');
    if (!newSeriesContainer) return;

    const newSeries = series
        .filter(serie => serie.year >= 2024)
        .slice(0, 15);

    newSeriesContainer.innerHTML = newSeries.map(serie => `
        <div class="series-card" onclick="window.location.href='series.html?id=${serie.id}'">
            <span class="series-badge">${serie.seasons} ${serie.seasons === 1 ? 'сезон' : 'сезона'}</span>
            <img src="${serie.poster}" alt="${serie.title}" class="series-poster">
            <div class="series-info">
                <h3>${serie.title}</h3>
                <div class="series-meta">
                    <span class="rating"><i class="fas fa-star"></i> ${serie.rating}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Рекомендуем посмотреть (случайные фильмы и сериалы)
function displayRecommended() {
    const recommendedContainer = document.getElementById('recommendedContainer');
    if (!recommendedContainer) return;

    const all = [...movies, ...series];
    // Исправлено: создаем копию массива перед сортировкой
    const shuffled = [...all].sort(() => 0.5 - Math.random());
    const recommended = shuffled.slice(0, 15);

    recommendedContainer.innerHTML = recommended.map(item => {
        if (item.seasons) {
            return `
                <div class="series-card" onclick="window.location.href='series.html?id=${item.id}'">
                    <span class="series-badge">${item.seasons} ${item.seasons === 1 ? 'сезон' : 'сезона'}</span>
                    <img src="${item.poster}" alt="${item.title}" class="series-poster">
                    <div class="series-info">
                        <h3>${item.title}</h3>
                        <div class="series-meta">
                            <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                        </div>
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="movie-card" onclick="window.location.href='movie.html?id=${item.id}'">
                    <img src="${item.poster}" alt="${item.title}" class="movie-poster">
                    <div class="movie-info">
                        <h3>${item.title}</h3>
                        <div class="movie-meta">
                            <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                            <span>${item.year}</span>
                        </div>
                    </div>
                </div>
            `;
        }
    }).join('');
}

// Отображение фильмов (все)
function displayMovies() {
    const moviesContainer = document.getElementById('moviesContainer');
    if (!moviesContainer) return;

    moviesContainer.innerHTML = movies.map(movie => `
        <div class="movie-card" onclick="window.location.href='movie.html?id=${movie.id}'">
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <div class="movie-meta">
                    <span class="rating"><i class="fas fa-star"></i> ${movie.rating}</span>
                    <span>${movie.year}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Отображение сериалов (все)
function displaySeries() {
    const seriesContainer = document.getElementById('seriesContainer');
    if (!seriesContainer) return;

    seriesContainer.innerHTML = series.map(serie => `
        <div class="series-card" onclick="window.location.href='series.html?id=${serie.id}'">
            <span class="series-badge">${serie.seasons} ${serie.seasons === 1 ? 'сезон' : 'сезона'}</span>
            <img src="${serie.poster}" alt="${serie.title}" class="series-poster">
            <div class="series-info">
                <h3>${serie.title}</h3>
                <div class="series-meta">
                    <span class="rating"><i class="fas fa-star"></i> ${serie.rating}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Функция для горизонтальной прокрутки
function setupHorizontalScroll(containerId, leftBtnId, rightBtnId) {
    const container = document.getElementById(containerId);
    const leftBtn = leftBtnId ? document.getElementById(leftBtnId) : null;
    const rightBtn = rightBtnId ? document.getElementById(rightBtnId) : null;
    
    if (!container) return;
    
    const scrollAmount = 300;
    
    if (leftBtn) {
        leftBtn.addEventListener('click', () => {
            container.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
    }
    
    if (rightBtn) {
        rightBtn.addEventListener('click', () => {
            container.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
    }
    
    if (leftBtn && rightBtn) {
        // Обновление состояния кнопок
        container.addEventListener('scroll', () => {
            leftBtn.disabled = container.scrollLeft <= 0;
            rightBtn.disabled = container.scrollLeft >= container.scrollWidth - container.clientWidth - 10;
        });
        
        // Проверка при загрузке
        setTimeout(() => {
            leftBtn.disabled = container.scrollLeft <= 0;
            rightBtn.disabled = container.scrollLeft >= container.scrollWidth - container.clientWidth - 10;
        }, 100);
    }
}

// Фильтрация по жанрам
function setupGenreFilters() {
    const genreContainer = document.getElementById('genreMovies');
    const genreBtns = document.querySelectorAll('.genre-btn');
    
    if (!genreContainer || !genreBtns.length) return;

    function filterMovies(genre) {
        const filtered = genre === 'all' 
            ? movies 
            : movies.filter(m => m.genre === genre);
        
        genreContainer.innerHTML = filtered.map(movie => `
            <div class="movie-card" onclick="window.location.href='movie.html?id=${movie.id}'">
                <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
                <div class="movie-info">
                    <h3>${movie.title}</h3>
                    <div class="movie-meta">
                        <span class="rating"><i class="fas fa-star"></i> ${movie.rating}</span>
                        <span>${movie.year}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    genreBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            genreBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterMovies(btn.dataset.genre);
        });
    });

    filterMovies('all');
}

// Функция поиска
function setupSearch() {
    if (!searchInput || !searchResults) return;
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            searchResults.classList.remove('active');
            return;
        }
        
        const movieResults = movies.filter(m => 
            m.title.toLowerCase().includes(query) || 
            m.description.toLowerCase().includes(query)
        );
        
        const seriesResults = series.filter(s => 
            s.title.toLowerCase().includes(query) || 
            s.description.toLowerCase().includes(query)
        );
        
        const allResults = [...movieResults, ...seriesResults].slice(0, 10);
        
        if (allResults.length > 0) {
            searchResults.innerHTML = allResults.map(item => `
                <div class="search-result-item" onclick="window.location.href='${item.seasons ? 'series' : 'movie'}.html?id=${item.id}'">
                    <img src="${item.poster}" alt="${item.title}" class="search-result-image">
                    <div class="search-result-info">
                        <h4>${item.title}</h4>
                        <p>${item.seasons ? `${item.seasons} сезона` : item.duration} • ${item.genreName} • ${item.year}</p>
                    </div>
                </div>
            `).join('');
            searchResults.classList.add('active');
        } else {
            searchResults.innerHTML = '<div class="search-result-item">Ничего не найдено</div>';
            searchResults.classList.add('active');
        }
    });
}

// Загрузка страницы фильма
function loadMoviePage() {
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = urlParams.get('id');
    
    if (!movieId) return;

    const movie = movies.find(m => m.id === parseInt(movieId));
    
    if (!movie) return;

    // Обновляем информацию о фильме
    const titleEl = document.getElementById('movieTitle');
    const genreEl = document.getElementById('movieGenre');
    const durationEl = document.getElementById('movieDuration');
    const yearEl = document.getElementById('movieYear');
    const ratingEl = document.getElementById('movieRating');
    const descriptionEl = document.getElementById('movieDescription');
    const posterEl = document.getElementById('moviePoster');
    
    if (titleEl) titleEl.textContent = movie.title;
    if (genreEl) genreEl.textContent = movie.genreName;
    if (durationEl) durationEl.textContent = movie.duration;
    if (yearEl) yearEl.textContent = movie.year;
    if (ratingEl) ratingEl.innerHTML = `<i class="fas fa-star"></i> ${movie.rating}`;
    if (descriptionEl) descriptionEl.textContent = movie.description;
    if (posterEl) posterEl.src = movie.poster;
    
    // Добавляем отзывы
    loadReviews();
}

// Отзывы
function loadReviews() {
    const reviewsList = document.getElementById('reviewsList');
    if (!reviewsList) return;

    const reviews = [
        { user: 'Анна', rating: 5, text: 'Отличный фильм! Обязательно к просмотру.', date: '25.02.2026' },
        { user: 'Михаил', rating: 4, text: 'Хороший сюжет, отличная игра актеров.', date: '24.02.2026' },
        { user: 'Елена', rating: 5, text: 'Один из лучших фильмов года!', date: '23.02.2026' },
        { user: 'Дмитрий', rating: 5, text: 'Визуально шикарно, сюжет держит в напряжении.', date: '22.02.2026' },
        { user: 'Ольга', rating: 4, text: 'Очень понравилось, буду пересматривать.', date: '21.02.2026' }
    ];

    reviewsList.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <strong>${review.user}</strong>
                <span class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}</span>
            </div>
            <p>${review.text}</p>
            <small>${review.date}</small>
        </div>
    `).join('');
}

// Звездный рейтинг в форме отзыва
function setupRatingStars() {
    const stars = document.querySelectorAll('.stars i');
    if (!stars.length) return;

    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = star.dataset.rating;
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.remove('far');
                    s.classList.add('fas', 'active');
                } else {
                    s.classList.remove('fas', 'active');
                    s.classList.add('far');
                }
            });
        });
    });
}

// Форма отзыва
const reviewForm = document.getElementById('reviewForm');
if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Спасибо за ваш отзыв!');
        reviewForm.reset();
        
        // Сбрасываем звезды
        const stars = document.querySelectorAll('.stars i');
        stars.forEach(star => {
            star.classList.remove('fas', 'active');
            star.classList.add('far');
        });
    });
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    // Отображаем все секции
    displayTrending();
    displayMovies();
    displaySeries();
    displayNewMovies();
    displayNewSeries();
    displayRecommended();
    setupGenreFilters();
    setupSearch();
    
    // Настройка горизонтальной прокрутки для всех контейнеров
    setupHorizontalScroll('trendingContainer', null, null);
    setupHorizontalScroll('moviesContainer', 'scrollMoviesLeft', 'scrollMoviesRight');
    setupHorizontalScroll('seriesContainer', 'scrollSeriesLeft', 'scrollSeriesRight');
    setupHorizontalScroll('newMoviesContainer', null, null);
    setupHorizontalScroll('newSeriesContainer', null, null);
    setupHorizontalScroll('recommendedContainer', null, null);
    
    // Проверяем, находимся ли мы на странице фильма
    if (window.location.pathname.includes('movie.html')) {
        loadMoviePage();
        setupRatingStars();
    }

    // Закрытие мобильного меню при клике на ссылку
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Закрытие поиска при клике вне
    document.addEventListener('click', (e) => {
        if (!searchPanel.contains(e.target) && !searchBtn.contains(e.target)) {
            searchPanel.classList.remove('active');
            searchResults.classList.remove('active');
        }
    });

    // Плавная прокрутка к якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Обработка формы подписки в модальном окне
    if (modalSubscribeForm) {
        modalSubscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Спасибо за подписку! Проверьте вашу почту.');
            modalSubscribeForm.reset();
            subscribeModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
});

// Универсальная функция загрузки страницы (для фильмов и сериалов)
function loadContentPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const contentId = urlParams.get('id');
    
    if (!contentId) {
        // Если нет ID, перенаправляем на главную
        window.location.href = 'index.html';
        return;
    }

    // Проверяем, фильм это или сериал
    const isSeries = window.location.pathname.includes('series.html');
    
    let content;
    if (isSeries) {
        content = series.find(s => s.id === parseInt(contentId));
    } else {
        content = movies.find(m => m.id === parseInt(contentId));
    }
    
    if (!content) {
        // Если контент не найден, показываем сообщение
        showError();
        return;
    }

    // Обновляем информацию на странице
    updatePageContent(content, isSeries);
}

// Функция обновления контента страницы
function updatePageContent(content, isSeries) {
    const titleEl = document.getElementById('movieTitle');
    const genreEl = document.getElementById('movieGenre');
    const yearEl = document.getElementById('movieYear');
    const ratingEl = document.getElementById('movieRating');
    const descriptionEl = document.getElementById('movieDescription');
    const posterEl = document.getElementById('moviePoster');
    
    if (titleEl) titleEl.textContent = content.title;
    if (genreEl) genreEl.textContent = content.genreName;
    if (yearEl) yearEl.textContent = content.year;
    if (ratingEl) ratingEl.innerHTML = `<i class="fas fa-star"></i> ${content.rating || '0.0'}`;
    if (descriptionEl) descriptionEl.textContent = content.description;
    if (posterEl) posterEl.src = content.poster || 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Нет+постера';
    
    // Для сериалов показываем количество сезонов
    if (isSeries) {
        const seasonsEl = document.getElementById('movieSeasons');
        if (seasonsEl) {
            const seasonsText = content.seasons === 1 ? '1 сезон' : `${content.seasons} сезона`;
            seasonsEl.textContent = seasonsText;
        }
    }
    
    // Добавляем отзывы
    loadReviews();
}

// Функция показа ошибки
function showError() {
    const container = document.querySelector('.container');
    if (container) {
        container.innerHTML = `
            <div style="text-align: center; padding: 100px 20px;">
                <h2 style="color: #e50914; font-size: 2rem;">404</h2>
                <p style="color: white; font-size: 1.2rem; margin: 20px 0;">Контент не найден</p>
                <a href="index.html" class="btn-primary">Вернуться на главную</a>
            </div>
        `;
    }
}

// Исправленная функция для карточек (чтобы избежать ошибок)
function createMovieCard(movie) {
    if (!movie || !movie.id) return '';
    
    return `
        <div class="movie-card" onclick="navigateToContent('movie', ${movie.id})">
            <img src="${movie.poster || 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Нет+постера'}" 
                 alt="${movie.title || 'Фильм'}" 
                 class="movie-poster"
                 onerror="this.src='https://via.placeholder.com/300x450/1a1a1a/e50914?text=Ошибка+загрузки'">
            <div class="movie-info">
                <h3>${movie.title || 'Без названия'}</h3>
                <div class="movie-meta">
                    <span class="rating"><i class="fas fa-star"></i> ${movie.rating || '0.0'}</span>
                    <span>${movie.year || 'N/A'}</span>
                </div>
            </div>
        </div>
    `;
}

function createSeriesCard(serie) {
    if (!serie || !serie.id) return '';
    
    return `
        <div class="series-card" onclick="navigateToContent('series', ${serie.id})">
            <span class="series-badge">${serie.seasons || 1} ${serie.seasons === 1 ? 'сезон' : 'сезона'}</span>
            <img src="${serie.poster || 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Нет+постера'}" 
                 alt="${serie.title || 'Сериал'}" 
                 class="series-poster"
                 onerror="this.src='https://via.placeholder.com/300x450/1a1a1a/e50914?text=Ошибка+загрузки'">
            <div class="series-info">
                <h3>${serie.title || 'Без названия'}</h3>
                <div class="series-meta">
                    <span class="rating"><i class="fas fa-star"></i> ${serie.rating || '0.0'}</span>
                </div>
            </div>
        </div>
    `;
}

// Глобальная функция для навигации
window.navigateToContent = function(type, id) {
    if (!id) return;
    window.location.href = `${type}.html?id=${id}`;
};

// Обновленные функции отображения
function displayTrending() {
    const trendingContainer = document.getElementById('trendingContainer');
    if (!trendingContainer) return;

    const trending = [...movies, ...series]
        .filter(item => item && item.rating > 8.3)
        .sort((a, b) => (b.rating || 0) - (a.rating || 0))
        .slice(0, 15);

    trendingContainer.innerHTML = trending.map(item => {
        if (!item) return '';
        if (item.seasons) {
            return createSeriesCard(item);
        } else {
            return createMovieCard(item);
        }
    }).join('');
}

function displayMovies() {
    const moviesContainer = document.getElementById('moviesContainer');
    if (!moviesContainer) return;

    moviesContainer.innerHTML = movies
        .filter(movie => movie && movie.id)
        .map(movie => createMovieCard(movie))
        .join('');
}

function displaySeries() {
    const seriesContainer = document.getElementById('seriesContainer');
    if (!seriesContainer) return;

    seriesContainer.innerHTML = series
        .filter(serie => serie && serie.id)
        .map(serie => createSeriesCard(serie))
        .join('');
}

function displayNewMovies() {
    const newMoviesContainer = document.getElementById('newMoviesContainer');
    if (!newMoviesContainer) return;

    const newMovies = movies
        .filter(movie => movie && movie.year >= 2024)
        .slice(0, 15);

    newMoviesContainer.innerHTML = newMovies.map(movie => createMovieCard(movie)).join('');
}

function displayNewSeries() {
    const newSeriesContainer = document.getElementById('newSeriesContainer');
    if (!newSeriesContainer) return;

    const newSeries = series
        .filter(serie => serie && serie.year >= 2024)
        .slice(0, 15);

    newSeriesContainer.innerHTML = newSeries.map(serie => createSeriesCard(serie)).join('');
}

function displayRecommended() {
    const recommendedContainer = document.getElementById('recommendedContainer');
    if (!recommendedContainer) return;

    const all = [...movies, ...series].filter(item => item && item.id);
    const shuffled = [...all].sort(() => 0.5 - Math.random());
    const recommended = shuffled.slice(0, 15);

    recommendedContainer.innerHTML = recommended.map(item => {
        if (!item) return '';
        if (item.seasons) {
            return createSeriesCard(item);
        } else {
            return createMovieCard(item);
        }
    }).join('');
}

function setupGenreFilters() {
    const genreContainer = document.getElementById('genreMovies');
    const genreBtns = document.querySelectorAll('.genre-btn');
    
    if (!genreContainer || !genreBtns.length) return;

    function filterMovies(genre) {
        const filtered = genre === 'all' 
            ? movies.filter(m => m && m.id)
            : movies.filter(m => m && m.genre === genre);
        
        genreContainer.innerHTML = filtered.map(movie => createMovieCard(movie)).join('');
    }

    genreBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            genreBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterMovies(btn.dataset.genre);
        });
    });

    filterMovies('all');
}

// Обновленная функция инициализации
document.addEventListener('DOMContentLoaded', () => {
    // Проверяем, на какой мы странице
    const currentPath = window.location.pathname;
    
    if (currentPath.includes('movie.html') || currentPath.includes('series.html')) {
        // Загружаем контент для страницы фильма/сериала
        loadContentPage();
        setupRatingStars();
    } else {
        // На главной странице отображаем все секции
        displayTrending();
        displayMovies();
        displaySeries();
        displayNewMovies();
        displayNewSeries();
        displayRecommended();
        setupGenreFilters();
        setupSearch();
        
        // Настройка горизонтальной прокрутки
        setupHorizontalScroll('trendingContainer', null, null);
        setupHorizontalScroll('moviesContainer', 'scrollMoviesLeft', 'scrollMoviesRight');
        setupHorizontalScroll('seriesContainer', 'scrollSeriesLeft', 'scrollSeriesRight');
        setupHorizontalScroll('newMoviesContainer', null, null);
        setupHorizontalScroll('newSeriesContainer', null, null);
        setupHorizontalScroll('recommendedContainer', null, null);
    }

    // Обработка мобильного меню
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Закрытие поиска при клике вне
    document.addEventListener('click', (e) => {
        if (!searchPanel?.contains(e.target) && !searchBtn?.contains(e.target)) {
            if (searchPanel) searchPanel.classList.remove('active');
            if (searchResults) searchResults.classList.remove('active');
        }
    });

    // Плавная прокрутка к якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Обработка формы подписки
    if (modalSubscribeForm) {
        modalSubscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Спасибо за подписку! Проверьте вашу почту.');
            modalSubscribeForm.reset();
            if (subscribeModal) {
                subscribeModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

// Подборки
const collections = [
    {
        id: 1,
        title: 'Новинки 2026',
        description: 'Самые свежие фильмы и сериалы этого года',
        image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: movies.filter(m => m.year === 2026).concat(series.filter(s => s.year === 2026))
    },
    {
        id: 2,
        title: 'По настроению',
        description: 'Для любого вашего настроения',
        image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: [
            // Комедии для хорошего настроения
            ...movies.filter(m => m.genre === 'comedy').slice(0, 5),
            ...series.filter(s => s.genre === 'comedy').slice(0, 5),
            // Драмы для глубоких размышлений
            ...movies.filter(m => m.genre === 'drama').slice(0, 5),
            ...series.filter(s => s.genre === 'drama').slice(0, 5),
            // Экшн для адреналина
            ...movies.filter(m => m.genre === 'action').slice(0, 5),
            ...series.filter(s => s.genre === 'action').slice(0, 5)
        ]
    },
    {
        id: 3,
        title: 'Лучшее за год',
        description: 'Топ-фильмы и сериалы 2024 года',
        image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: [...movies, ...series]
            .filter(item => item.year === 2024 && item.rating > 7.5)
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 30)
    },
    {
        id: 4,
        title: 'Топ-10 этой недели',
        description: 'Самое популярное сейчас',
        image: 'https://images.unsplash.com/photo-1595769816263-9b910be24d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: [...movies, ...series]
            .filter(item => item.rating > 8.0)
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 10)
    },
    {
        id: 5,
        title: 'Для всей семьи',
        description: 'Фильмы и сериалы, которые можно смотреть с детьми',
        image: 'https://images.unsplash.com/photo-1605806616949-1e87b487fc2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: [
            ...movies.filter(m => m.genre === 'comedy' || m.genre === 'animation').slice(0, 10),
            ...series.filter(s => s.genre === 'comedy' || s.genre === 'animation').slice(0, 10)
        ]
    },
    {
        id: 6,
        title: 'Оскар 2025',
        description: 'Лауреаты и номинанты премии Оскар',
        image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: movies
            .filter(m => m.rating > 8.0 && m.year >= 2024)
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 15)
    },
    {
        id: 7,
        title: 'Золотой глобус',
        description: 'Лучшие сериалы по версии Hollywood Foreign Press',
        image: 'https://images.unsplash.com/photo-1542204160-126bf84f845a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: series
            .filter(s => s.rating > 8.5)
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 15)
    },
    {
        id: 8,
        title: 'Киномания',
        description: 'Для настоящих киноманов',
        image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: [...movies, ...series]
            .filter(item => item.rating > 8.5)
            .sort((a, b) => b.rating - a.rating)
    },
    {
        id: 9,
        title: 'Новогоднее настроение',
        description: 'Праздничные фильмы и сериалы',
        image: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: [
            ...movies.filter(m => m.title.includes('Рождество') || m.title.includes('Новый год')).slice(0, 10),
            ...series.filter(s => s.title.includes('Рождество') || s.title.includes('Новый год')).slice(0, 10)
        ]
    },
    {
        id: 10,
        title: 'Научная фантастика',
        description: 'Лучшая фантастика',
        image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: [
            ...movies.filter(m => m.genre === 'sci-fi').sort((a, b) => b.rating - a.rating),
            ...series.filter(s => s.genre === 'sci-fi').sort((a, b) => b.rating - a.rating)
        ]
    },
    {
        id: 11,
        title: 'Детективы и триллеры',
        description: 'Захватывающие истории',
        image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: [
            ...movies.filter(m => m.genre === 'thriller').sort((a, b) => b.rating - a.rating),
            ...series.filter(s => s.genre === 'thriller').sort((a, b) => b.rating - a.rating)
        ]
    },
    {
        id: 12,
        title: 'Романтика',
        description: 'Истории любви',
        image: 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        items: [
            ...movies.filter(m => m.genre === 'drama' && m.title.includes('Love')),
            ...series.filter(s => s.genre === 'drama' && s.title.includes('Love'))
        ]
    }
];

// Функция отображения подборок на главной
function displayCollections() {
    const collectionGrid = document.querySelector('.collection-grid');
    if (!collectionGrid) return;

    collectionGrid.innerHTML = collections.slice(0, 3).map(collection => `
        <div class="collection-card" onclick="window.location.href='collection.html?id=${collection.id}'" style="background-image: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('${collection.image}')">
            <div class="collection-info">
                <h3>${collection.title}</h3>
                <p>${collection.items.length} фильмов и сериалов</p>
            </div>
        </div>
    `).join('');
}

// Функция для страницы подборки
function loadCollectionPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const collectionId = urlParams.get('id');
    
    if (!collectionId) {
        window.location.href = 'index.html#collections';
        return;
    }

    const collection = collections.find(c => c.id === parseInt(collectionId));
    
    if (!collection) {
        showCollectionError();
        return;
    }

    // Обновляем заголовок
    document.getElementById('collectionTitle').textContent = collection.title;
    document.getElementById('collectionDescription').textContent = collection.description;
    document.getElementById('collectionCount').textContent = `${collection.items.length} фильмов и сериалов`;

    // Отображаем контент подборки
    const collectionContent = document.getElementById('collectionContent');
    collectionContent.innerHTML = collection.items.map(item => {
        if (item.seasons) {
            return `
                <div class="collection-item series-card" onclick="window.location.href='series.html?id=${item.id}'">
                    <span class="series-badge">${item.seasons} ${item.seasons === 1 ? 'сезон' : 'сезона'}</span>
                    <img src="${item.poster}" alt="${item.title}" class="item-poster">
                    <div class="item-info">
                        <h3>${item.title}</h3>
                        <div class="item-meta">
                            <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                            <span>${item.year}</span>
                        </div>
                        <p class="item-description">${item.description.substring(0, 100)}...</p>
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="collection-item movie-card" onclick="window.location.href='movie.html?id=${item.id}'">
                    <img src="${item.poster}" alt="${item.title}" class="item-poster">
                    <div class="item-info">
                        <h3>${item.title}</h3>
                        <div class="item-meta">
                            <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                            <span>${item.year}</span>
                        </div>
                        <p class="item-description">${item.description.substring(0, 100)}...</p>
                    </div>
                </div>
            `;
        }
    }).join('');
}

// Функция показа ошибки для подборки
function showCollectionError() {
    const container = document.querySelector('.container');
    if (container) {
        container.innerHTML = `
            <div style="text-align: center; padding: 100px 20px;">
                <h2 style="color: #e50914; font-size: 2rem;">404</h2>
                <p style="color: white; font-size: 1.2rem; margin: 20px 0;">Подборка не найдена</p>
                <a href="index.html#collections" class="btn-primary">Вернуться к подборкам</a>
            </div>
        `;
    }
}

// Функция для отображения всех подборок на отдельной странице
function displayAllCollections() {
    const allCollectionsGrid = document.getElementById('allCollectionsGrid');
    if (!allCollectionsGrid) return;

    allCollectionsGrid.innerHTML = collections.map(collection => `
        <div class="collection-card-large" onclick="window.location.href='collection.html?id=${collection.id}'">
            <div class="collection-image" style="background-image: url('${collection.image}')">
                <div class="collection-overlay">
                    <h3>${collection.title}</h3>
                    <p>${collection.description}</p>
                    <span class="collection-count">${collection.items.length} позиций</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Добавляем стили для страницы подборки (добавьте в style.css)
const collectionStyles = `
/* Страница подборки */
.collection-page {
    padding: 40px 0;
}

.collection-header {
    text-align: center;
    margin-bottom: 40px;
}

.collection-header h1 {
    font-size: 3rem;
    margin-bottom: 10px;
    background: linear-gradient(45deg, #fff, #e50914);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.collection-header p {
    color: #ccc;
    font-size: 1.2rem;
    margin-bottom: 10px;
}

.collection-count {
    display: inline-block;
    padding: 5px 15px;
    background: rgba(229, 9, 20, 0.2);
    border-radius: 20px;
    color: #e50914;
    font-weight: bold;
}

.collection-grid-large {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 30px;
    padding: 20px 0;
}

.collection-card-large {
    cursor: pointer;
    border-radius: 15px;
    overflow: hidden;
    transition: transform 0.3s, box-shadow 0.3s;
    height: 200px;
}

.collection-card-large:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(229, 9, 20, 0.3);
}

.collection-image {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    position: relative;
}

.collection-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.3));
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
}

.collection-overlay h3 {
    color: white;
    font-size: 1.5rem;
    margin-bottom: 5px;
}

.collection-overlay p {
    color: #ccc;
    font-size: 0.9rem;
    margin-bottom: 10px;
}

.collection-count {
    display: inline-block;
    padding: 3px 10px;
    background: #e50914;
    color: white;
    border-radius: 15px;
    font-size: 0.8rem;
    width: fit-content;
}

/* Сетка контента подборки */
.collection-content {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
    margin-top: 30px;
}

.collection-item {
    display: flex;
    flex-direction: column;
    background: rgba(20, 20, 20, 0.8);
    border-radius: 10px;
    overflow: hidden;
    transition: transform 0.3s;
    cursor: pointer;
    border: 1px solid rgba(229, 9, 20, 0.1);
}

.collection-item:hover {
    transform: translateY(-5px);
    border-color: #e50914;
    box-shadow: 0 0 20px rgba(229, 9, 20, 0.3);
}

.item-poster {
    width: 100%;
    height: 150px;
    object-fit: cover;
}

.item-info {
    padding: 15px;
}

.item-info h3 {
    font-size: 1.1rem;
    margin-bottom: 8px;
    color: white;
}

.item-meta {
    display: flex;
    gap: 10px;
    font-size: 0.9rem;
    color: #ccc;
    margin-bottom: 10px;
}

.item-description {
    font-size: 0.9rem;
    color: #999;
    line-height: 1.4;
}

/* Адаптация для мобильных */
@media (max-width: 768px) {
    .collection-header h1 {
        font-size: 2rem;
    }
    
    .collection-grid-large {
        grid-template-columns: 1fr;
    }
    
    .collection-content {
        grid-template-columns: 1fr;
    }
    
    .collection-item {
        flex-direction: row;
    }
    
    .item-poster {
        width: 100px;
        height: 150px;
    }
}
`;

// Добавляем стили в head документа
const styleSheet = document.createElement("style");
styleSheet.textContent = collectionStyles;
document.head.appendChild(styleSheet);

// Обновляем функцию инициализации
document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname;
    
    if (currentPath.includes('movie.html') || currentPath.includes('series.html')) {
        loadContentPage();
        setupRatingStars();
    } else if (currentPath.includes('collection.html')) {
        loadCollectionPage();
    } else if (currentPath.includes('collections.html')) {
        displayAllCollections();
    } else {
        displayCollections(); // Отображаем подборки на главной
        displayTrending();
        displayMovies();
        displaySeries();
        displayNewMovies();
        displayNewSeries();
        displayRecommended();
        setupGenreFilters();
        setupSearch();
        
        setupHorizontalScroll('trendingContainer', null, null);
        setupHorizontalScroll('moviesContainer', 'scrollMoviesLeft', 'scrollMoviesRight');
        setupHorizontalScroll('seriesContainer', 'scrollSeriesLeft', 'scrollSeriesRight');
        setupHorizontalScroll('newMoviesContainer', null, null);
        setupHorizontalScroll('newSeriesContainer', null, null);
        setupHorizontalScroll('recommendedContainer', null, null);
    }

    // Остальная инициализация...
});

// Обновленная функция отображения подборок на главной
function displayCollections() {
    const collectionGrid = document.querySelector('.collection-grid');
    if (!collectionGrid) return;

    // Берем первые 3 подборки для главной
    const mainCollections = collections.slice(0, 3);
    
    collectionGrid.innerHTML = mainCollections.map(collection => `
        <div class="collection-card" onclick="window.location.href='collection.html?id=${collection.id}'" 
             style="background-image: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('${collection.image}')">
            <div class="collection-info">
                <h3>${collection.title}</h3>
                <p>${collection.items.length} фильмов и сериалов</p>
            </div>
        </div>
    `).join('');
}

// Функция для страницы всех подборок
function displayAllCollections() {
    const allCollectionsGrid = document.getElementById('allCollectionsGrid');
    if (!allCollectionsGrid) return;

    allCollectionsGrid.innerHTML = collections.map(collection => `
        <div class="collection-card-large" onclick="window.location.href='collection.html?id=${collection.id}'">
            <div class="collection-image" style="background-image: url('${collection.image}')">
                <div class="collection-overlay">
                    <h3>${collection.title}</h3>
                    <p>${collection.description}</p>
                    <span class="collection-count">${collection.items.length} позиций</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Функция для страницы конкретной подборки
function loadCollectionPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const collectionId = urlParams.get('id');
    
    if (!collectionId) {
        window.location.href = 'collections.html';
        return;
    }

    const collection = collections.find(c => c.id === parseInt(collectionId));
    
    if (!collection) {
        showCollectionError();
        return;
    }

    // Обновляем заголовок
    const titleEl = document.getElementById('collectionTitle');
    const descEl = document.getElementById('collectionDescription');
    const countEl = document.getElementById('collectionCount');
    
    if (titleEl) titleEl.textContent = collection.title;
    if (descEl) descEl.textContent = collection.description;
    if (countEl) countEl.textContent = `${collection.items.length} фильмов и сериалов`;

    // Отображаем контент подборки
    const collectionContent = document.getElementById('collectionContent');
    if (!collectionContent) return;
    
    if (collection.items.length === 0) {
        collectionContent.innerHTML = '<p class="no-items">В этой подборке пока нет контента</p>';
        return;
    }

    collectionContent.innerHTML = collection.items.map(item => {
        if (!item) return '';
        
        if (item.seasons) {
            // Это сериал
            return `
                <div class="collection-item" onclick="window.location.href='series.html?id=${item.id}'">
                    <img src="${item.poster || 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Нет+постера'}" 
                         alt="${item.title}" 
                         class="item-poster"
                         onerror="this.src='https://via.placeholder.com/300x450/1a1a1a/e50914?text=Ошибка'">
                    <div class="item-info">
                        <h3>${item.title}</h3>
                        <div class="item-meta">
                            <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                            <span>${item.year}</span>
                            <span>${item.seasons} ${item.seasons === 1 ? 'сезон' : 'сезона'}</span>
                        </div>
                        <p class="item-description">${item.description.substring(0, 100)}${item.description.length > 100 ? '...' : ''}</p>
                    </div>
                </div>
            `;
        } else {
            // Это фильм
            return `
                <div class="collection-item" onclick="window.location.href='movie.html?id=${item.id}'">
                    <img src="${item.poster || 'https://via.placeholder.com/300x450/1a1a1a/e50914?text=Нет+постера'}" 
                         alt="${item.title}" 
                         class="item-poster"
                         onerror="this.src='https://via.placeholder.com/300x450/1a1a1a/e50914?text=Ошибка'">
                    <div class="item-info">
                        <h3>${item.title}</h3>
                        <div class="item-meta">
                            <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                            <span>${item.year}</span>
                            <span>${item.duration}</span>
                        </div>
                        <p class="item-description">${item.description.substring(0, 100)}${item.description.length > 100 ? '...' : ''}</p>
                    </div>
                </div>
            `;
        }
    }).join('');
}

// Функция показа ошибки для подборки
function showCollectionError() {
    const container = document.querySelector('.container');
    if (container) {
        container.innerHTML = `
            <div style="text-align: center; padding: 100px 20px;">
                <h2 style="color: #e50914; font-size: 2rem;">404</h2>
                <p style="color: white; font-size: 1.2rem; margin: 20px 0;">Подборка не найдена</p>
                <a href="collections.html" class="btn-primary">Все подборки</a>
            </div>
        `;
    }
}

// Добавьте в функцию инициализации
document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname;
    
    if (currentPath.includes('movie.html') || currentPath.includes('series.html')) {
        loadContentPage();
        setupRatingStars();
    } else if (currentPath.includes('collection.html')) {
        loadCollectionPage();
    } else if (currentPath.includes('collections.html')) {
        displayAllCollections();
    } else {
        displayCollections(); // Отображаем подборки на главной
        displayTrending();
        displayMovies();
        displaySeries();
        displayNewMovies();
        displayNewSeries();
        displayRecommended();
        setupGenreFilters();
        setupSearch();
        
        setupHorizontalScroll('trendingContainer', null, null);
        setupHorizontalScroll('moviesContainer', 'scrollMoviesLeft', 'scrollMoviesRight');
        setupHorizontalScroll('seriesContainer', 'scrollSeriesLeft', 'scrollSeriesRight');
        setupHorizontalScroll('newMoviesContainer', null, null);
        setupHorizontalScroll('newSeriesContainer', null, null);
        setupHorizontalScroll('recommendedContainer', null, null);
    }
});