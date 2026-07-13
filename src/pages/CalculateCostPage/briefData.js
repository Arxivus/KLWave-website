export const SOLUTION_TYPES = {
    mini_app: {
        name: "мини-приложения",
        label: "Мини-приложение",
        basePrice: 500000,
    },
    data_platform: {
        name: "аналитической системы",
        label: "Аналитическая система",
        basePrice: 2000000,
    },
    access_control: {
        name: "системы контроля",
        label: "Система контроля",
        basePrice: 500000,
    },
};

export const BASE_INCLUDED = [
    "Базовый сценарий",
    "Форма заявки",
    "Базовый дизайн",
];

export const DATA_BASE_INCLUDED = [
    "Базовая структура системы",
    "1 источник данных",
    "Стандартные фильтры",
    "До 5 пользователей",
    "Базовый дизайн",
];

export const STEPS_DATA = [
    {
        step: 1,
        question: "Какую задачу нужно решить?",
        type: "radio",
        layout: "grid",
        options: [
            {
                id: "requests",
                title: "Заявки, заказы и записи",
                description:
                    "Чтобы клиенты могли быстро оставить заявку, оформить заказ или записаться на услугу",
                solutionType: "mini_app",
                hint: "мини-приложение",
                icon: "File_Edit",
            },
            {
                id: "data",
                title: "Данные, документы и показатели",
                description:
                    "Чтобы видеть важную информацию в одном месте и контролировать процессы",
                solutionType: "data_platform",
                hint: "аналитическая система",
                icon: "Chart_Bar_Vertical_1",
            },
            {
                id: "access",
                title: "Контроль доступа",
                description:
                    "Чтобы проверять людей, которые входят в помещение, следить за тем, кто управляет транспортом или пользуется электронными системами",
                solutionType: "access_control",
                hint: "биометрические модули",
                icon: "User_Check",
            },
        ],
    },
    {
        step: 2,
        question: "Что должно делать мини-приложение?",
        type: "checkbox",
        layout: "grid",
        options: [
            {
                id: "accept_requests",
                title: "Принимать заявки от клиентов",
                description: "Клиенты заполняют форму, а вы получаете заявки",
                included: true,
                price: 0,
                optionLabel: null,
                icon: "File_Edit",
            },
            {
                id: "show_status",
                title: "Показывать статус заявки",
                description:
                    "Клиенты смогут видеть, на каком этапе находится их обращение",
                included: false,
                price: 40000,
                optionLabel: "Статус заявки",
                icon: "Flag",
            },
            {
                id: "notifications",
                title: "Отправлять уведомления",
                description:
                    "Клиенты смогут получать уведомления об изменении статуса заявки, а также о других важных событиях",
                included: false,
                price: null,
                optionLabel: "Уведомления",
                icon: "Bell",
            },
            {
                id: "payment",
                title: "Принимать оплату онлайн",
                description:
                    "Клиенты смогут оплачивать услуги прямо в приложении",
                included: false,
                price: 150000,
                optionLabel: "Онлайн-оплата",
                icon: "Credit_Card",
            },
        ],
    },
    {
        step: 3,
        question: "Как вы хотите получать обращения?",
        type: "checkbox",
        layout: "grid",
        options: [
            {
                id: "email_chat",
                title: "На почту или в чат",
                description: "Обращения приходят на указанную почту или в чат",
                included: true,
                price: 0,
                optionLabel: null,
                icon: "Mail",
            },
            {
                id: "table",
                title: "В таблицу",
                description:
                    "Все обращения собираются и хранятся в общей таблице",
                included: false,
                price: 55000,
                optionLabel: "Передача и хранение данных в таблице",
                icon: "Table_Add",
            },
            {
                id: "crm",
                title: "В систему учёта клиентов",
                description:
                    "Заявки автоматически будут передаваться в CRM или другую вашу систему учёта",
                included: false,
                price: null,
                optionLabel: "CRM интеграция",
                icon: "Data",
            },
        ],
    },
    {
        step: 4,
        question: "Где должно работать решение?",
        type: "radio",
        layout: "grid-4",
        options: [
            {
                id: "telegram",
                title: "Telegram",
                iconType: "telegram",
                price: null,
                badgeText: null,
                includedLabel: "Приложение будет в Telegram",
            },
            {
                id: "max",
                title: "MAX",
                iconType: "max",
                price: 0,
                badgeText: "Без доплаты",
                includedLabel: "Приложение будет в MAX",
            },
            {
                id: "vk",
                title: "VK",
                iconType: "vk",
                price: null,
                badgeText: null,
                includedLabel: "Приложение будет в VK",
            },
            {
                id: "all",
                title: "Все мессенджеры",
                iconType: "all",
                price: null,
                badgeText: null,
                includedLabel: "Все мессенджеры",
            },
        ],
    },
    {
        step: 5,
        question: "Насколько индивидуальным должен быть дизайн?",
        type: "radio",
        layout: "grid",
        options: [
            {
                id: "basic_design",
                title: "Базовый дизайн",
                description: "Стандартные элементы и экраны",
                included: true,
                price: 0,
                optionLabel: null,
                icon: "Design_Basic",
            },
            {
                id: "brand_design",
                title: "Под фирменный стиль компании",
                description:
                    "Адаптация цветов, фирменные шрифты и элементы под ваш бренд",
                included: false,
                price: 80000,
                optionLabel: "Дизайн под ваш фирменный стиль",
                icon: "Design_Profi",
            },
            {
                id: "creative_design",
                title: "Креативный дизайн",
                description:
                    "Уникальные визуальные решения и нестандартные интерактивные элементы. Красивые анимации",
                included: false,
                price: null,
                optionLabel: "Креативный дизайн",
                icon: "Design_Epic",
            },
        ],
    },
    {
        step: 6,
        question: "В какие сроки нужно получить готовое решение?",
        type: "radio",
        layout: "list",
        options: [
            {
                id: "standard",
                title: "Можно в стандартные сроки",
                description: "Подходит, если сроки запуска не ограничены",
                multiplier: 1,
                badge: "Без доплаты",
                badgeType: "neutral",
                optionLabel: null,
                icon: "Calendar_Check",
            },
            {
                id: "fast",
                title: "Нужно быстрее обычного",
                description:
                    "Ускоренный запуск требует выделения дополнительных ресурсов",
                multiplier: 1.1,
                badge: "Коэффициент × 1,1",
                badgeType: "primary",
                optionLabel: "Ускоренная разработка",
                icon: "Clock",
            },
            {
                id: "urgent",
                title: "Нужно срочно",
                description:
                    "Подходит, если запуск требуется в максимально короткий срок",
                multiplier: 1.2,
                badge: "Коэффициент × 1,2",
                badgeType: "primary",
                optionLabel: "Срочная разработка",
                icon: "Flash_Payment",
            },
        ],
    },
];

export const ACCESS_CONTROL_STEPS = [
    {
        step: 2,
        question: "Выберите модель биометрического модуля",
        type: "radio",
        layout: "biometric-list",
        options: [
            {
                id: "model_m",
                title: "Model M",
                description:
                    "Вход в информационные системы. Подходит, если нужно безопасно входить в корпоративные программы, ноутбуки, планшеты или компьютеры без логина и пароля",
                image: "Model-M",
                price: 45000,
            },
            {
                id: "model_c",
                title: "Model C",
                description:
                    "Транспорт. Подходит, если нужно контролировать, кто находится за рулём транспортного средства",
                image: "Model-C",
                price: 65000,
            },
            {
                id: "model_p",
                title: "Model P",
                description:
                    "Контроль доступа. Подходит, если нужно автоматизировать идентификацию людей при входе в офисы, здания, сервисные зоны или при удалённой проверке личности",
                image: "Model-P",
                price: 85000,
            },
        ],
    },
    {
        step: 3,
        question: "Сколько устройств вам нужно?",
        type: "quantity",
        layout: "quantity",
        options: [
            {
                id: "single",
                title: "1 устройство",
                description: "Для одной точки доступа или тестового внедрения",
                hint: null,
                hasCounter: false,
            },
            {
                id: "unknown",
                title: "Не знаю, сколько нужно",
                description:
                    "После заполнения заявки, мы свяжемся с вами, проконсультируем и определим нужное количество",
                hint: {
                    prefix: "Подсказка: ",
                    highlighted: "отправьте заявку и мы обсудим количество",
                },
                hasCounter: false,
            },
            {
                id: "exact",
                title: "Точное количество",
                description: null,
                hint: {
                    prefix: "Максимальное количество: ",
                    highlighted: "100",
                },
                hasCounter: true,
            },
        ],
    },
];
