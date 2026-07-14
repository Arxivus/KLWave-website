import { STEPS_DATA } from "@pages/CalculateCostPage/briefData";

/** Индекс задачи в coefficients.xlsx (costForm.js). */
const TASK_INDEX_BY_STEP1 = {
    requests: 0,
    data: 1,
    access: 2,
};

/** Маппинг id опций сайта → selectedText в Excel (costForm.js). */
const OPTION_TEXT = {
    step2: {
        show_status: "Статус заявки",
        payment: "Онлайн-оплата",
        notifications: "Уведомления",
    },
    step3: {
        table: "Передача и хранение данных в таблице",
        crm: "Передача и хранение данных в системе учета",
    },
    step4: {
        telegram: "Приложение будет в Telegram",
        max: "Приложение будет в MAX",
        vk: "Приложение будет в VK",
        all: "Приложение будет в MAX, в VK и в Telegram",
    },
    step5: {
        brand_design: "Дизайн под ваш фирменный стиль",
        creative_design: {
            0: "Уникальный дизайн",
            1: "Креативный дизайн",
            2: "Креативный дизайн",
        },
    },
    step6: {
        standard: "Не срочная разработка",
        fast: "Ускоренная разработка",
        urgent: "Очень срочная разработка",
    },
};

/**
 * Собирает payload для GET /calculatedCost?costJson=… (как CostContext в Mini App).
 *
 * @param {Record<string, unknown>} selections — состояние шагов калькулятора.
 * @returns {{ taskIndex: number, selectedOptions: string[][], quantity: number } | null}
 */
export function buildCostJsonPayload(selections) {
    if (!selections.step1) {
        return null;
    }

    const taskIndex = TASK_INDEX_BY_STEP1[selections.step1];

    if (taskIndex === undefined) {
        return null;
    }

    /** @type {string[][]} */
    const selectedOptions = [[], [], [], [], []];

    for (const id of selections.step2 || []) {
        const text = OPTION_TEXT.step2[id];
        if (text) selectedOptions[0].push(text);
    }

    for (const id of selections.step3 || []) {
        const text = OPTION_TEXT.step3[id];
        if (text) selectedOptions[1].push(text);
    }

    if (selections.step4) {
        const text = OPTION_TEXT.step4[selections.step4];
        if (text) selectedOptions[2].push(text);
    }

    if (selections.step5) {
        const mapped = OPTION_TEXT.step5[selections.step5];
        const text =
            typeof mapped === "object" ? mapped[taskIndex] : mapped;
        if (text) selectedOptions[3].push(text);
    }

    if (selections.step6) {
        const text = OPTION_TEXT.step6[selections.step6];
        if (text) selectedOptions[4].push(text);
    }

    return {
        taskIndex,
        selectedOptions,
        quantity: 1,
    };
}

/**
 * Человекочитаемое описание выбранных опций для заявки.
 *
 * @param {Record<string, unknown>} selections
 * @returns {string}
 */
export function buildCalculatorSummary(selections) {
    const lines = [];

    const step1Opt = STEPS_DATA[0].options.find((o) => o.id === selections.step1);
    if (step1Opt) {
        lines.push(`Задача: ${step1Opt.title}`);
    }

    STEPS_DATA.slice(1).forEach((stepData, idx) => {
        const stepKey = `step${idx + 2}`;
        const value = selections[stepKey];

        if (Array.isArray(value)) {
            value.forEach((id) => {
                const opt = stepData.options.find((o) => o.id === id);
                if (opt) lines.push(`${stepData.question}: ${opt.title}`);
            });
        } else if (value) {
            const opt = stepData.options.find((o) => o.id === value);
            if (opt) lines.push(`${stepData.question}: ${opt.title}`);
        }
    });

    return lines.join("\n");
}
