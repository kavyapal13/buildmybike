import Photo from "./Photo";
import React, { useState, useRef, useEffect } from "react";
import { Pause, Play, ArrowUpRight } from "lucide-react";
import { products } from "./data";
import { stories } from "./stories";

function DeliveryRow({ row, paused, details }) {
  const strip = useRef(null);
  const [held, hold] = useState(false);
  const [visible, show] = useState(false);
  useEffect(() => {
    const node = strip.current;
    const observer = new IntersectionObserver(([entry]) =>
      show(entry.isIntersecting),
    );
    observer.observe(node);
    const resize = new ResizeObserver(() => {
      const set = node.firstElementChild;
      const offset = node.clientWidth < 700
        ? (set.firstElementChild.offsetWidth - node.clientWidth) / 2
        : row ? node.clientWidth * 0.13 : 0;
      node.scrollLeft = set.offsetWidth + offset;
    });
    resize.observe(node);
    return () => {
      resize.disconnect();
      observer.disconnect();
    };
  }, [row]);
  useEffect(() => {
    if (paused || held || !visible) return;
    const el = strip.current;
    let frame,
      last = performance.now(),
      x = el.scrollLeft;
    function tick(now) {
      const length = el.firstElementChild.offsetWidth;
      if (Math.abs(el.scrollLeft - x) > 1) x = el.scrollLeft;
      x += (row ? -1 : 1) * Math.min(60, now - last) * 0.027;
      last = now;
      if (x >= length * 1.75) x -= length;
      if (x < length * 0.75) x += length;
      el.scrollLeft = x;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [row, paused, held, visible]);
  return (
    <div
      ref={strip}
      className="delivery-strip"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hold(true);
      }}
      onPointerLeave={() => hold(false)}
      onTouchStart={() => hold(true)}
      onTouchEnd={() => hold(false)}
      onFocus={() => hold(true)}
      onBlur={() => hold(false)}
    >
      {[0, 1, 2].map((copy) => (
        <div className="delivery-set" key={copy} aria-hidden={copy !== 1}>
          {stories[row].map(([photo, id, name, quote]) => {
            const bike = products[id];
            return (
              <button
                className="delivery-card"
                key={photo}
                tabIndex={copy === 1 ? 0 : -1}
                onClick={() => details(bike)}
              >
                <Photo
                  src={"/delivery" + photo + ".webp"}
                  loading="lazy"
                  alt=""
                />
                <span className="delivery-caption">
                  <span>“{quote}”</span>
                  <b>
                    {name} · {bike.name}
                    <ArrowUpRight />
                  </b>
                </span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
export default function Testimonials({ details }) {
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function changed() {
      setPaused(media.matches);
    }
    media.addEventListener("change", changed);
    return () => media.removeEventListener("change", changed);
  }, []);
  return (
    <section
      className="section deliveries"
      id="testimonials"
      aria-labelledby="delivery-title"
    >
      <div className="wrap">
        <h2 id="delivery-title">
          New bikes, big smiles.
          <br />
          Delivery day with our riders.
        </h2>
        <button
          className="motion-control"
          aria-label={paused ? "Play testimonials" : "Pause testimonials"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
      {[0, 1].map((row) => (
        <DeliveryRow key={row} row={row} paused={paused} details={details} />
      ))}
      <div className="wrap sample-note">
        Sample reviews and AI-generated delivery photos
      </div>
    </section>
  );
}
