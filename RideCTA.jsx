import Photo from "./Photo";
import React, { useRef } from "react";
import { ArrowRight } from "lucide-react";

function Snapshot({ index }) {
  const origin = useRef(null);
  function start(e) {
    if (e.button !== 0 || !e.isPrimary) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    origin.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    e.currentTarget.classList.add("held");
  }
  function move(e) {
    const el = e.currentTarget;
    const first = origin.current;
    if (first && first.id !== e.pointerId) return;
    if (
      !first &&
      (e.pointerType !== "mouse" ||
        matchMedia("(prefers-reduced-motion: reduce)").matches)
    )
      return;
    const box = el.getBoundingClientRect();
    const dx = e.clientX - (first ? first.x : box.left + box.width / 2);
    const dy = e.clientY - (first ? first.y : box.top + box.height / 2);
    const limit = first ? Math.min(32, box.width * 0.16) : 6;
    const scale = first ? 50 : box.width * 0.45;
    el.style.setProperty("--shift-x", limit * Math.tanh(dx / scale) + "px");
    el.style.setProperty("--shift-y", limit * Math.tanh(dy / scale) + "px");
  }
  function reset(e) {
    if (origin.current && origin.current.id !== e.pointerId) return;
    origin.current = null;
    const el = e.currentTarget;
    el.classList.remove("held");
    el.style.removeProperty("--shift-x");
    el.style.removeProperty("--shift-y");
  }
  return (
    <div
      className={"snapshot print-" + index}
      aria-hidden="true"
      onPointerDown={start}
      onPointerMove={move}
      onPointerLeave={(e) => {
        if (!origin.current) reset(e);
      }}
      onLostPointerCapture={reset}
      onPointerCancel={reset}
      onPointerUp={reset}
    >
      <Photo
        src={"/print" + index + ".webp"}
        loading="lazy"
        alt=""
        draggable={false}
      />
    </div>
  );
}
export default function RideCTA({ shop }) {
  return (
    <section
      id="next-ride"
      className="wrap section ride-cta"
      aria-labelledby="ride-title"
    >
      {[0, 1, 2, 3].map((index) => (
        <Snapshot key={index} index={index} />
      ))}
      <div className="ride-copy">
        <span>Buildmybike</span>
        <h2 id="ride-title">
          Ready to find your
          <br />
          next ride?
        </h2>
        <p>
          Choose your cycle and save 30% on helmets, bottles and sunglasses when
          you buy them together.
        </p>
        <button className="btn" onClick={() => shop(5)}>
          Explore Cycles <ArrowRight />
        </button>
      </div>
    </section>
  );
}
