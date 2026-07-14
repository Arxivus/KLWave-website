import {
    STEPS_DATA,
    DATA_BRANCH_STEPS,
    ACCESS_CONTROL_STEPS,
} from "@pages/CalculateCostPage/briefData";

/** Индекс задачи в coefficients.xlsx. */
const TASK_INDEX_BY_STEP1 = {
    requests: 0,
    data: 1,
    access: 2,
};

// ─── Miniapp (taskIndex=0) ────────────────────────────────────────────────────

const MINIAPP_STEP2 = {
    show_status: "Статус заявки",
    payment: "Онлайн-оплата",
    notifications: "Уведомления",
};

const MINIAPP_STEP3 = {
    table: "Передача и хранение данных в таблице",
    crm: "Передача и хранение данных в системе учета",
};

const MINIAPP_STEP4 = {
    all: "Приложение будет в MAX, в VK и в Telegram",
};

const MINIAPP_STEP5 = {
    brand_design: "Дизайн под ваш фирменный стиль",
    creative_design: "Уникальный дизайн",
};

const MINIAPP_STEP6 = {
    fast: "Ускоренная разработка",
    urgent: "Очень срочная разработка",
};

// ─── Data / Analytics (taskIndex=1) ──────────────────────────────────────────

const DATA_SOURCE = {
    up_to_4: "До 4 источников данных",
    more_than_4: "Более 4 источников данных",
};

const DATA_FORMATS = {
    pdf_word: "PDF, Word, TXT",
    scans: "Сканы и изображения",
};

const DATA_ANALYSIS = {
    dashboards: "Дашбоарды и графики",
    comparison: "Сопоставление и сверка данных",
    statuses: "Статусы и предупреждения",
};

const DATA_USERS = {
    extended_roles: "Расширенные роли (до 15)",
    history: "История действия",
};

const DATA_DESIGN = {
    brand_design_d: "Дизайн под ваш фирменный стиль",
    creative_design_d: "Креативный дизайн",
};

const DATA_EXTRAS = {
    notifications_d: "Отправлять уведомления",
    extra_sections: "Дополнительные разделы",
};

const DATA_TIMELINE = {
    fast_d: "Ускоренная разработка",
    urgent_d: "Очень срочная разработка",
};

// ─── Access Control / Biometrics (taskIndex=2) ────────────────────────────────

const AC_MODEL = {
    model_m: 'Биометрический модуль "Model M"',
    model_c: 'Биометрический модуль "Model C"',
    model_p: 'Биометрический модуль "Model P"',
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function collectCheckbox(ids, map) {
    const result = [];
    for (const id of ids || []) {
        const text = map[id];
        if (text) result.push(text);
    }
    return result;
}

// ─── buildCostJsonPayload ─────────────────────────────────────────────────────

/**
 * Формирует payload для GET /api/calculatedCost?costJson=…
 *
 * @param {Record<string, unknown>} selections
 * @returns {{ taskIndex: number, selectedOptions: string[][], quantity: number } | null}
 */
export function buildCostJsonPayload(selections) {
    if (!selections.step1) return null;

    const taskIndex = TASK_INDEX_BY_STEP1[selections.step1];
    if (taskIndex === undefined) return null;

    // ── Miniapp ──────────────────────────────────────────────────────────────
    if (taskIndex === 0) {
        const s4 = selections.step4 ? MINIAPP_STEP4[selections.step4] : null;
        const s5 = selections.step5 ? MINIAPP_STEP5[selections.step5] : null;
        const s6 = selections.step6 ? MINIAPP_STEP6[selections.step6] : null;

        return {
            taskIndex,
            selectedOptions: [
                collectCheckbox(selections.step2, MINIAPP_STEP2),
                collectCheckbox(selections.step3, MINIAPP_STEP3),
                s4 ? [s4] : [],
                s5 ? [s5] : [],
                s6 ? [s6] : [],
            ],
            quantity: 1,
        };
    }

    // ── Data / Analytics ─────────────────────────────────────────────────────
    if (taskIndex === 1) {
        const src = selections.data_source ? DATA_SOURCE[selections.data_source] : null;
        const design = selections.data_design ? DATA_DESIGN[selections.data_design] : null;
        const timeline = selections.data_timeline ? DATA_TIMELINE[selections.data_timeline] : null;

        return {
            taskIndex,
            selectedOptions: [
                src ? [src] : [],
                collectCheckbox(selections.data_formats, DATA_FORMATS),
                collectCheckbox(selections.data_analysis, DATA_ANALYSIS),
                collectCheckbox(selections.data_users, DATA_USERS),
                design ? [design] : [],
                collectCheckbox(selections.data_extras, DATA_EXTRAS),
                timeline ? [timeline] : [],
            ],
            quantity: 1,
        };
    }

    // ── Access Control / Biometrics ───────────────────────────────────────────
    if (taskIndex === 2) {
        if (!selections.ac_model) return null;

        const modelText = AC_MODEL[selections.ac_model];
        if (!modelText) return null;

        const isExact = selections.ac_quantity_type === "exact";
        const quantity = isExact ? Math.max(1, Number(selections.ac_quantity) || 1) : 1;

        return {
            taskIndex,
            selectedOptions: [
                [modelText],
                isExact ? ["Несколько устройств"] : [],
            ],
            quantity,
        };
    }

    return null;
}

// ─── buildCalculatorSummary ───────────────────────────────────────────────────

/**
 * Человекочитаемое описание выбранных опций для заявки (Telegram / Yougile).
 *
 * @param {Record<string, unknown>} selections
 * @returns {string}
 */
export function buildCalculatorSummary(selections) {
    const lines = [];

    const step1Opt = STEPS_DATA[0].options.find((o) => o.id === selections.step1);
    if (step1Opt) lines.push(`Тип решения: ${step1Opt.title}`);

    // ── Miniapp ──────────────────────────────────────────────────────────────
    if (selections.step1 === "requests") {
        STEPS_DATA.slice(1).forEach((stepData, idx) => {
            const key = `step${idx + 2}`;
            const value = selections[key];
            if (Array.isArray(value)) {
                value.forEach((id) => {
                    const opt = stepData.options.find((o) => o.id === id && !o.included);
                    if (opt) lines.push(`${stepData.question}: ${opt.title}`);
                });
            } else if (value) {
                const opt = stepData.options.find((o) => o.id === value && !o.included);
                if (opt) lines.push(`${stepData.question}: ${opt.title}`);
            }
        });
    }

    // ── Data / Analytics ─────────────────────────────────────────────────────
    if (selections.step1 === "data") {
        DATA_BRANCH_STEPS.forEach((stepData) => {
            const key = stepData.selectionKey;
            const value = selections[key];
            if (Array.isArray(value)) {
                value.forEach((id) => {
                    const opt = stepData.options.find((o) => o.id === id && !o.included);
                    if (opt) lines.push(`${stepData.question}: ${opt.title}`);
                });
            } else if (value) {
                const opt = stepData.options.find((o) => o.id === value && !o.included);
                if (opt) lines.push(`${stepData.question}: ${opt.title}`);
            }
        });
    }

    // ── Access Control ───────────────────────────────────────────────────────
    if (selections.step1 === "access") {
        const modelStep = ACCESS_CONTROL_STEPS[0];
        const modelOpt = modelStep.options.find((o) => o.id === selections.ac_model);
        if (modelOpt) lines.push(`${modelStep.question}: ${modelOpt.title}`);

        const qtyStep = ACCESS_CONTROL_STEPS[1];
        const qtyOpt = qtyStep.options.find((o) => o.id === selections.ac_quantity_type);
        if (qtyOpt) {
            const qtyStr =
                selections.ac_quantity_type === "exact"
                    ? `${qtyOpt.title}: ${selections.ac_quantity}`
                    : qtyOpt.title;
            lines.push(`${qtyStep.question}: ${qtyStr}`);
        }
    }

    return lines.join("\n");
}
