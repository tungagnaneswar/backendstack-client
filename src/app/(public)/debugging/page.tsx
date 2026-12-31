import brand from "@/shared/components/layout/brand.module.css";
import css from "@/features/labs/labs.module.css";
import { DebuggingLab } from "@/features/labs/DebuggingLab";

export const metadata = {
  title: "Debugging lab",
  description: "Diagnose five backend incidents using simulated traces, compare fixes and explain the results.",
};

export default function Page() {
  return (
    <div className={brand.brand}>
      <div className={css.page}>
        <header>
          <h1>Debugging <em>lab</em></h1>
          <p>Read a trace, pick a change and compare the simulated outcome with the original failure.</p>
        </header>
        <DebuggingLab />
      </div>
    </div>
  );
}
