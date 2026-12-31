import brand from "@/shared/components/layout/brand.module.css";
import css from "@/features/labs/labs.module.css";
import { ReservationProject } from "@/features/labs/ReservationProject";

export const metadata = {
  title: "Build a reservation API",
  description: "Simulate reservation requests and work through a Java, Spring Boot and PostgreSQL project with integration tests.",
};

export default function Page() {
  return (
    <div className={brand.brand}>
      <div className={css.page}>
        <header>
          <h1>The last <em>copy</em></h1>
          <p>Build a Spring Boot reservation API that protects inventory and handles retries. Start in the browser, then test it against PostgreSQL.</p>
        </header>
        <ReservationProject />
      </div>
    </div>
  );
}
