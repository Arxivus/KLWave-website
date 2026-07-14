import {
    STEPS_DATA,
    ACCESS_CONTROL_STEPS,
    DATA_BRANCH_STEPS,
    SOLUTION_TYPES,
} from "../briefData";

export function computePrice(selections) {
    if (!selections.step1) return 0;

    const step1opt = STEPS_DATA[0].options.find((o) => o.id === selections.step1);
    const sol = SOLUTION_TYPES[step1opt?.solutionType];
    if (!sol) return 0;

    if (selections.step1 === "access") {
        if (!selections.ac_model) return 0;
        const modelOpt = ACCESS_CONTROL_STEPS[0].options.find(
            (o) => o.id === selections.ac_model,
        );
        const modelPrice = modelOpt?.price ?? 0;
        if (selections.ac_quantity_type === "single") return modelPrice;
        if (selections.ac_quantity_type === "exact")
            return modelPrice * selections.ac_quantity;
        return 0;
    }

    if (selections.step1 === "data") {
        let base = 2000000;
        let addons = 0;

        if (selections.data_source) {
            const srcOpt = DATA_BRANCH_STEPS[0].options.find(
                (o) => o.id === selections.data_source,
            );
            if (srcOpt?.price) addons += srcOpt.price;
        }
        DATA_BRANCH_STEPS[1].options.forEach((opt) => {
            if (!opt.included && opt.price && selections.data_formats.includes(opt.id))
                addons += opt.price;
        });
        DATA_BRANCH_STEPS[2].options.forEach((opt) => {
            if (!opt.included && opt.price && selections.data_analysis.includes(opt.id))
                addons += opt.price;
        });
        DATA_BRANCH_STEPS[3].options.forEach((opt) => {
            if (!opt.included && opt.price && selections.data_users.includes(opt.id))
                addons += opt.price;
        });
        if (selections.data_design) {
            const dOpt = DATA_BRANCH_STEPS[4].options.find(
                (o) => o.id === selections.data_design,
            );
            if (dOpt && !dOpt.included && dOpt.price) addons += dOpt.price;
        }
        DATA_BRANCH_STEPS[5].options.forEach((opt) => {
            if (!opt.included && opt.price && selections.data_extras.includes(opt.id))
                addons += opt.price;
        });
        const tlOpt = selections.data_timeline
            ? DATA_BRANCH_STEPS[6].options.find((o) => o.id === selections.data_timeline)
            : null;
        const mult = tlOpt?.multiplier ?? 1;
        return Math.round((base + addons) * mult);
    }

    const { step2, step3, step5, step6 } = selections;
    let base = sol.basePrice;
    let addons = 0;

    STEPS_DATA[1].options.forEach((opt) => {
        if (!opt.included && opt.price && step2.includes(opt.id)) addons += opt.price;
    });
    STEPS_DATA[2].options.forEach((opt) => {
        if (!opt.included && opt.price && step3.includes(opt.id)) addons += opt.price;
    });

    const s5opt = STEPS_DATA[4].options.find((o) => o.id === step5);
    if (s5opt && !s5opt.included && s5opt.price) addons += s5opt.price;

    const s6opt = STEPS_DATA[5].options.find((o) => o.id === step6);
    const multiplier = s6opt ? s6opt.multiplier : 1;

    return Math.round((base + addons) * multiplier);
}

export function computeAdditionalOptions(selections) {
    if (selections.step1 === "access") {
        const opts = [];
        if (selections.ac_model) {
            const modelOpt = ACCESS_CONTROL_STEPS[0].options.find(
                (o) => o.id === selections.ac_model,
            );
            if (modelOpt) opts.push({ id: "ac_model", label: modelOpt.title, price: null });
        }
        if (selections.ac_quantity_type) {
            const qtyLabel =
                selections.ac_quantity_type === "single"
                    ? "1 устройство"
                    : selections.ac_quantity_type === "exact"
                      ? `${selections.ac_quantity} устройств`
                      : "Уточняется";
            opts.push({ id: "ac_qty", label: qtyLabel, price: null });
        }
        return opts;
    }

    const { step2, step3, step4, step5, step6 } = selections;
    const opts = [];

    STEPS_DATA[1].options.forEach((opt) => {
        if (!opt.included && step2.includes(opt.id))
            opts.push({ id: `s2_${opt.id}`, label: opt.optionLabel, price: opt.price, stepKey: "step2", optId: opt.id });
    });
    STEPS_DATA[2].options.forEach((opt) => {
        if (!opt.included && step3.includes(opt.id))
            opts.push({ id: `s3_${opt.id}`, label: opt.optionLabel, price: opt.price, stepKey: "step3", optId: opt.id });
    });
    if (step4) {
        const s4opt = STEPS_DATA[3].options.find((o) => o.id === step4);
        if (s4opt)
            opts.push({ id: "s4", label: s4opt.includedLabel, price: s4opt.id === "max" ? null : s4opt.price, stepKey: "step4", optId: step4 });
    }
    if (step5) {
        const s5opt = STEPS_DATA[4].options.find((o) => o.id === step5);
        if (s5opt && !s5opt.included)
            opts.push({ id: "s5", label: s5opt.optionLabel, price: s5opt.price, stepKey: "step5", optId: step5 });
    }
    if (step6) {
        const s6opt = STEPS_DATA[5].options.find((o) => o.id === step6);
        if (s6opt && s6opt.multiplier !== 1)
            opts.push({ id: "s6", label: s6opt.optionLabel, badge: s6opt.badge, price: null, stepKey: "step6", optId: step6 });
    }

    return opts;
}
