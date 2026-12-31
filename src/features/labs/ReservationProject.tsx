"use client";

import { useState } from "react";
import { ArrowRight, Download, RotateCcw } from "lucide-react";
import Link from "next/link";
import { usePracticeHistory } from "@/shared/hooks/usePracticeHistory";
import { remaining, reserve, type Book, type Receipt } from "./reservations";
import css from "./labs.module.css";

const steps = [
  { id: "start", title: "Run the service tests", href: "/courses/spring-boot/start-lab",
    task: "Use the README to configure a disposable PostgreSQL database. Run mvn test with the API stopped. Find the request that creates the first receipt in RetryHttpTest." },
  { id: "schema", title: "Protect the last copy", href: "/courses/databases/reservation-schema",
    task: "Find the stock check in schema.sql. Trace the conditional update in Reservations.java. Explain why the second writer gets a conflict when only one row can change." },
  { id: "input", title: "Validate the request", href: "/courses/java/spring-validation-errors",
    task: "Add a test in ReservationTest for a malformed request key. Expect HTTP 400 and verify that the available count stays the same. Compare it with the sold-out case." },
  { id: "retry", title: "Reproduce a lost response", href: "/courses/rest/create-contract",
    task: "Follow the README replay exercise on fresh data. Send the same request twice. Compare the receipt ID and confirm that the retry consumes no stock." },
  { id: "rollback", title: "Prove the rollback", href: "/courses/spring-boot/rollback",
    task: "Add a failing test for an exception just before the outbox insert. Confirm from a separate transaction that stock, receipt count and outbox count all stay unchanged." },
];

export function ReservationProject() {
  const [book, pickBook] = useState<Book>(20);
  const [key, pickKey] = useState("A");
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const { history, record, checking } = usePracticeHistory("project");
  const completed = steps.filter(step => history[step.id] === "passed").length;

  function send() {
    const response = reserve(receipts, book, key);
    setReceipts(response.receipts);
    const line = "POST /books/" + book + "/reservations   key=" + key + "\n" + response.code + "  " + response.message;
    setLog([line, ...log].slice(0, 3));
  }

  return (
    <>
      <div className={css.grid}>
        <section>
          <h2>Try the API contract</h2>
          <p>Simulate one reader. Reserve book 20 twice with key A, then switch to book 10 without changing the key. Predict which calls change stock.</p>
          <div className={css.fields}>
            <label><span id="book-label">Book</span>
              <select aria-labelledby="book-label" value={book} onChange={e => pickBook(Number(e.target.value) as Book)}>
                {([10, 20, 30] as const).map(id => <option key={id} value={id}>{id} · {remaining(receipts, id)} left</option>)}
              </select>
            </label>
            <label><span id="key-label">Request key</span>
              <select aria-labelledby="key-label" value={key} onChange={e => pickKey(e.target.value)}>
                {["A", "B", "C", "D"].map(k => <option key={k}>{k}</option>)}
              </select>
            </label>
          </div>
          <div className={css.actions}>
            <button className={css.action} onClick={send}>Reserve book <ArrowRight size={17} aria-hidden /></button>
            <button className={css.next} onClick={() => {
              setReceipts([]); setLog([]); pickBook(20); pickKey("A");
            }}><RotateCcw size={16} aria-hidden /> Reset</button>
          </div>
        </section>
        <div className={css.trace}>
          <strong>Simulated HTTP · Latest first</strong>
          <pre role="status">{log.length ? log.join("\n\n") : "Ready for your first reservation.\n\nBook 10   1 copy\nBook 20   2 copies\nBook 30   sold out"}</pre>
        </div>
      </div>
      <section className={css.workbook}>
        <h2>Build and test locally</h2>
        <p>The starter project includes a working implementation, tests and a 20-exercise workbook. Use JDK 21, Maven 3.9 and Docker Compose. The tests reset lab data, so use an empty disposable database.</p>
        <a className={css.action} download href="/labs/reservation-lab.zip"><Download size={18} aria-hidden /> Download project ZIP</a>
        <div className={css.progress}>
          <span>{completed} of {steps.length} steps checked on this browser</span>
          <progress max={steps.length} value={completed} aria-label="Project steps checked" />
        </div>
        {steps.map(step => <div key={step.id} className={css.step}>
          <label>
            <input type="checkbox" disabled={checking} checked={history[step.id] === "passed"}
              onChange={e => record(step.id, e.target.checked ? "passed" : null)} />
            {step.title}
          </label>
          <p>{step.task}</p>
          <Link href={step.href}>Read the lesson <ArrowRight size={16} aria-hidden /></Link>
        </div>)}
        <Link className={css.next} href="/debugging">Investigate a production incident <ArrowRight size={17} aria-hidden /></Link>
      </section>
    </>
  );
}
