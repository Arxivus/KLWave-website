import ModelPImg from '@assets/images/Model-P.png';
import ModelMImg from '@assets/images/Model-M.png';

import step1Img from '@assets/images/demo/logistics/step-1.png';
import step2Img from '@assets/images/demo/logistics/step-2.png';
import step3Img from '@assets/images/demo/logistics/step-3.png';
import step4Img from '@assets/images/demo/logistics/step-4.png';
import step5Img from '@assets/images/demo/logistics/step-5.png';
import step6Img from '@assets/images/demo/logistics/step-6.png';
import step7Img from '@assets/images/demo/logistics/step-7.png';
 
 export const modelsList = [
    {image: ModelPImg, title: 'Model P', text: 'Контроль доступа'},
    {image: ModelMImg, title: 'Model M', text: 'Вход в информационные системы'},
 ] 

 export const LOGISTICS_DEMO_STEPS = [
    {
        step: 1,
        title: "Экран загрузки",
        description: "Этот экран применяется тогда, когда система загружает данные",
        screenImage: step1Img,
        hotspots: [
            { id: 1, label: 'Анимация загрузки', hint: 'Визуальная анимация загрузки экрана', x: -6, y: 53 },
            { id: 2, label: 'Кнопка «Продолжить»', hint: 'При нажатии вы перейдете на главный экран мини-приложения', x: -6, y: 84 },
         ],
    },
    {
        step: 2,
        title: "Главный экран",
        description: "На главном экране находится информация о том, как работает сервис",
        screenImage: step2Img,
        hotspots: [
            { id: 1, label: 'Блок “Принцип работы”', hint: 'Это информация о том, что нужно сделать для оформления заявки', x: -6, y: 14 },
            { id: 2, label: 'Блок “Как это работает”', hint: 'Краткая информация об основных этапах оформления заявки', x: -6, y: 48 },
            { id: 3, label: 'Кнопка “Оформит заявку”', hint: 'При нажатии вы перейдете на экран с выбором маршрута', x: -6, y: 84 },
         ],
    },
    {
        step: 3,
        title: "Маршрут",
        description: "На этом экране можно выбрать откуда и куда будет доставлен груз",
        screenImage: step3Img,
        hotspots: [
            { id: 1, label: 'Блок “Маршрут перевозки”', hint: 'Здесь можно указать откуда везется груз и его пункт назначения', x: -6, y: 14 },
            { id: 2, label: 'Кнопка “Далее”', hint: 'При нажатии вы перейдете на экран, где нужно указать, какой груз будет перевозиться', x: -6, y: 84 },
         ],
    },
    {
        step: 4,
        title: "Груз",
        description: "На этом экране можно заполнить информацию о грузе",
        screenImage: step4Img,
        hotspots: [
            { id: 1, label: 'Блок “Тип груза”', hint: 'Здесь можно выбрать, какой тип груза вы хотите перевезти', x: -6, y: 21 },
            { id: 2, label: 'Блок “Вес груза”', hint: 'Здесь можно указать примерный вес груза или объем', x: -6, y: 65 },
            { id: 3, label: 'Кнопка “Далее”', hint: 'При нажатии вы перейдете на экран, где можно выбрать дату доставки', x: -6, y: 84 },
         ],
    },
    {
        step: 5,
        title: "Дата отправки",
        description: "На этом экране можно выбрать дату отправки груза",
        screenImage: step5Img,
        hotspots: [
            { id: 1, label: 'Блок “Дата отправки”', hint: 'Здесь можно выбрать вариант “Как можно скорее” или конкретную дату', x: -6, y: 13 },
            { id: 2, label: 'Кнопка “Отправить заявку”', hint: 'При нажатии вы перейдете на экран, где нужно будет заполнить контактные данные отправителя', x: -6, y: 84 },
         ],
    },
    {
        step: 6,
        title: "Контактные данные",
        description: "На этом экране нужно ввести контактные данные отправителя",
        screenImage: step6Img,
        hotspots: [
            { id: 1, label: 'Блок “Контактный телефон”', hint: 'Здесь нужно ввести телефон, чтобы менеджер мог связаться с вами по поводу заявки', x: -6, y: 13 },
            { id: 2, label: 'Кнопка “Подтвердить и отправить”', hint: 'При нажатии вы перейдете на экран, где нужно будет заполнить контактные данные отправителя', x: -6, y: 84 },
         ],
    },
    {
        step: 7,
        title: "Заявка отправлена",
        description: "Завершающий экран создания заявки",
        screenImage: step7Img,
        hotspots: [
            { id: 1, label: 'Информация о заявке', hint: 'Здесь видна общая информация: номер заявки, маршрут, дата отправки, тип груза, объем и статус', x: -6, y: 50 },
            { id: 2, label: 'Кнопка “На главную”', hint: 'При нажатии вы перейдете на главный экран', x: -6, y: 84 },
         ],
    }
];