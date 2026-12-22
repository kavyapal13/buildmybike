import Photo from "./Photo";
import React, { useEffect, useState } from "react";
import { faq } from "./data";

export function useFAQ() {
  const [active, setActive] = useState("size");
  function showQuestion(id, collapse = false) {
    const item = document.getElementById(id);
    const trigger = item.querySelector("button");
    // Account for any answers above this question that are still collapsing.
    const shift = Array.from(item.parentElement.children)
      .slice(
        0,
        faq.findIndex((entry) => entry.id === id),
      )
      .reduce(
        (sum, el) =>
          sum + el.querySelector(".answer").getBoundingClientRect().height,
        0,
      );
    const top = window.scrollY + item.getBoundingClientRect().top - shift;
    const margin = collapse
      ? Math.min(innerHeight * 0.32, 250)
      : Math.min(innerHeight * 0.17, 150);
    setActive(collapse ? null : id);
    trigger.focus({ preventScroll: true });
    window.scrollTo({
      top: top - margin,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  useEffect(() => {
    function fromHash() {
      const id = location.hash.slice(1);
      if (faq.some((entry) => entry.id === id)) showQuestion(id);
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  return { active, showQuestion };
}

export default function FAQ({ active, showQuestion }) {
  return (
    <section className="wrap section faq" id="faq" aria-labelledby="faq-title">
      <div className="faq-intro">
        <h2 id="faq-title">
          Frequently asked
          <br /> questions
        </h2>
        <p>
          Find the right bike size, check delivery options and get ready for
          your first ride.
        </p>
        <Photo src="/faq.webp" loading="lazy" alt="" />
      </div>
      <div className="questions">
        {faq.map(({ id, question, answer }) => {
          const expanded = active === id;
          return (
            <div className="question" key={id} id={id}>
              <h3>
                <button
                  aria-expanded={expanded}
                  aria-controls={id + "-answer"}
                  onClick={() => showQuestion(id, expanded)}
                >
                  {question}
                  <span aria-hidden="true" />
                </button>
              </h3>
              <div
                id={id + "-answer"}
                className="answer"
                aria-hidden={!expanded}
              >
                <div>
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
