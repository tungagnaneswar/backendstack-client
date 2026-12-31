import { annualSavings, periods, tier } from "./plan-periods";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import type { Plan } from "@/shared/api/catalog";
import brand from "@/shared/components/layout/brand.module.css";
import { PlanPlant } from "./plan-plant";
import css from "./pricing.module.css";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", minimumFractionDigits: 0,
});

const withPaise = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

function money(amount: number) {
  return (Number.isInteger(amount) ? inr : withPaise).format(amount);
}

function PlanCard({ plan, savings = 0 }: { plan: Plan; savings?: number }) {
  const pro = tier(plan) === "pro";
  const yearly = plan.duration_days === 365;
  const monthly = plan.duration_days === 30;
  const title = plan.display_name.replace(/ (Yearly|Monthly) Plan$| Plan$/i, "");
  const period = yearly ? "year" : monthly ? "month" : "";
  const enquiry = period ? `${title} Plan (${yearly ? "yearly" : "monthly"})` : plan.display_name;
  return (
    <article className={css.card} data-featured={pro}>
      <div className={css.top}>
        <h2>{title}</h2>
        <PlanPlant stage={pro ? 1 : tier(plan) === "elite" ? 2 : 0} />
      </div>

      <div className={css.cost}>
        <p className={css.price}>
          <strong>{money(Number(plan.price_inr))}</strong>
          <span>/ {period || `${plan.duration_days} days`}</span>
        </p>
        {period && <p className={css.term}>{plan.duration_days} days of access
          {savings > 0 && <strong>Save {money(savings)}</strong>}
        </p>}
      </div>
      <Link className={css.action} href={`/contact?plan=${encodeURIComponent(enquiry)}#enquiry`}>
        Ask about {title} <ArrowRight size={18} aria-hidden />
      </Link>

    </article>
  );
}

export function PricingSection({ plans }: { plans: Plan[] | null }) {
  const { monthly, yearly, other } = periods(plans ?? []);
  const showPicker = monthly.length > 0;
  const questions = [
    ["Can I read lessons for free?", <>Yes. You can <Link href="/courses">browse the courses</Link> and read lessons without choosing a plan.</>],
    ["How long does access last?", [monthly.length ? "Monthly plans include 30 days of access." : "",
      yearly.length ? "Yearly plans cover 365 days. Any savings shown compare the yearly total with twelve 30-day plans." : "",
      ...other.map(p => `${p.display_name} covers ${p.duration_days} days.`)].filter(Boolean).join(" ")],
    ["What does each plan include?", "Use the plan enquiry to request a current course list, available formats and support options for that plan."],
    ["What happens when I choose a plan?", "We’ll open a contact form with your plan filled in. You can edit the message before sending it. Choosing a plan here won’t charge you."],
  ] as const;

  return (
    <div className={brand.brand + " " + css.page}>
      <header className={css.intro}>
        <h1>Pick your <em>pace.<svg viewBox="0 0 190 16" preserveAspectRatio="none" aria-hidden>
          <path d="M3 13Q91 -2 187 8Q114 6 76 13" />
        </svg></em></h1>
        <p>Read <Link href="/courses">lessons</Link> and <Link href="/practice">practice coding</Link> for free. Ask about a plan to confirm what it includes before paying.</p>
      </header>
      {plans?.length ? <>
        {showPicker && <fieldset className={css.switch}>
          <legend className="sr-only">Access period</legend>
          {["Monthly", "Yearly"].map((label, index) => (
            <label key={label}>
              <input type="radio" name="period" value={label} defaultChecked={index === 0} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>}
        {showPicker && !yearly.length && <section className={css.pending} data-term="Yearly">
          <PlanPlant stage={2} />
          <h2>Planning for the year?</h2>
          <p>Yearly prices haven’t been published yet. Ask us about 365-day access.</p>
          <Link className={css.action} href="/contact?plan=Yearly%20Plan#enquiry">
            Ask about yearly access <ArrowRight size={18} aria-hidden />
          </Link>
        </section>}
        {([["Monthly", monthly], ["Yearly", yearly], ["Other", other]] as const).map(([term, options]) =>
          options.length > 0 && <section key={term} className={css.grid} data-term={term} aria-label={term + " plans"}>
            {options.map(plan => <PlanCard key={plan.id} plan={plan} savings={annualSavings(plan, monthly)} />)}
          </section>
        )}
        <section className={css.faq} aria-labelledby="pricing-faq">
          <h2 id="pricing-faq">Common questions</h2>
          {questions.map(([question, answer]) => <details key={question}>
            <summary>{question}<Plus size={20} aria-hidden /></summary>
            <p>{answer}</p>
          </details>)}
        </section>
      </> : <div className={css.faq}>
        <h2>{plans ? "No paid plans available" : "We couldn’t load the plans"}</h2>
        <p>{!plans && <><a href="/pricing">Try again</a> or </>}<Link href="/contact">Contact us about pricing</Link></p>
      </div>}
    </div>
  );
}
