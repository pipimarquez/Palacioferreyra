import { asset } from "../lib/asset";

const STEPS = ["Fecha", "Cantidad", "Datos", "Pagar"] as const;

type StepperProps = {
  current: number; // 1-4
};

export function Stepper({ current }: StepperProps) {
  return (
    <div className="stepper" aria-label="Progreso de compra">
      {STEPS.map((label, index) => {
        const step = index + 1;
        const done = step < current;
        const active = step === current;
        return (
          <div key={label} style={{ display: "contents" }}>
            {index > 0 && (
              <div className={`stepper__line${done || active ? " stepper__line--done" : ""}`} />
            )}
            <div className="stepper__item">
              <div
                className={`stepper__dot${
                  done ? " stepper__dot--done" : active ? " stepper__dot--current" : " stepper__dot--todo"
                }`}
                aria-current={active ? "step" : undefined}
              >
                {done ? <img src={asset("/assets/check.svg")} alt="" width={16} height={16} /> : step}
              </div>
              <span className={`stepper__label${!done && !active ? " stepper__label--todo" : ""}`}>
                {label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
