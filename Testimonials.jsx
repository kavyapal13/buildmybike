import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { products } from "./data";

const stories = [
  [
    0,
    "Priya Rao",
    "Bengaluru, India",
    "My daughter used to walk her bike up the hill by our house.",
    "Once she figured out the gears on her Trailblazer, she rode all the way to the top.",
    "Now she waits there for me.",
  ],
  [
    3,
    "Arjun Shah",
    "Pune, India",
    "Our Sunday ride starts on tarmac and ends on a rocky stretch by the lake.",
    "The Summit feels steady on the loose gravel, even on the way down.",
    "I finally enjoy that part of the ride.",
  ],
  [
    4,
    "Lucy Reed",
    "Melbourne, Australia",
    "I bought the Bloom to ride to the station.",
    "The low frame makes it easy to hop on and off at every stop, and my work bag fits in the basket.",
    "I use it for the weekend market too.",
  ],
  [
    5,
    "Marcus Hill",
    "Austin, USA",
    "I used to turn back at the bridge on our Saturday rides.",
    "On the Aero I can settle into a rhythm and stay with the group for the whole loop.",
    "Last week I even took the long way home.",
  ],
  [
    1,
    "Nikhil Das",
    "Kochi, India",
    "My son picked the blue Bolt and I added a helmet and bottle to the order.",
    "I could see the discount on each accessory before I paid.",
    "We had everything ready for his birthday ride.",
  ],
];
export default function Testimonials({ details }) {
  const [active, setActive] = useState(0);
  const [id, name, city, start, highlight, end] = stories[active];
  const bike = products[id];
  return (
    <section
      id="testimonials"
      className="wrap section reveal stories"
      aria-labelledby="story-title"
    >
      <h2 id="story-title">What Customers Say</h2>
      <div className="story-layout">
        <div
          className="story-list"
          role="group"
          aria-label="Select a bike to read its review"
        >
          {stories.map(([key], i) => (
            <button
              key={key}
              aria-pressed={i === active}
              aria-controls="story"
              aria-label={products[key].name}
              onClick={() => setActive(i)}
            >
              <img loading="lazy" alt="" src={products[key].img} />
              <span>{products[key].name}</span>
            </button>
          ))}
        </div>
        <div id="story" aria-live="polite" aria-atomic="true">
          <figure key={id}>
            <blockquote>
              “{start} <strong>{highlight}</strong> {end}”
            </blockquote>
            <figcaption>
              <div className="rider">
                <span
                  aria-hidden="true"
                  style={{ backgroundPosition: active * 25 + "% center" }}
                />
                <div>
                  <b>{name}</b>
                  {city}
                </div>
              </div>
              <button onClick={() => details(bike)}>
                <div>
                  <b>
                    {bike.name} <ArrowUpRight />
                  </b>
                  {bike.details}
                </div>
              </button>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="story-note">Sample reviews · Illustrative portraits</div>
    </section>
  );
}
