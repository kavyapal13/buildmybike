import Photo from "./Photo";
import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function About({ open, shop, showQuestion }) {
  return (
    <section
      className="wrap section about-brand reveal"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-photos">
        <Photo
          src="/c2.webp"
          loading="lazy"
          alt="Road cyclist riding in the mountains"
        />
        <Photo
          src="/about-city.webp"
          loading="lazy"
          alt="City rider with her bicycle"
        />
      </div>
      <div className="about-intro">
        <small>About Buildmybike</small>
        <h2 id="about-title">
          One bike shop.
          <br />
          <span className="about-faces" aria-hidden="true">
            <Photo src="/kids-park.webp" alt="" loading="lazy" />
            <Photo src="/c0.webp" alt="" loading="lazy" />
          </span>
          Every rider<span className="period">.</span>
        </h2>
        <div className="about-lead">
          <p>
            We help families choose bikes for the way they ride, from a child’s
            first lap around the park to a weekend on the trails.
          </p>
          <button className="btn" onClick={() => open("Our story")}>
            More about us <ArrowUpRight />
          </button>
        </div>
      </div>
      <div className="about-gear">
        <h3>More than a bike</h3>
        <p>
          A helmet that fits. A bottle for the ride home. We bring bikes and
          gear together so you can get ready for that first ride in one place.
        </p>
        <div className="gear-strip">
          <button className="btn" onClick={() => shop(6)}>
            Explore accessories <ArrowUpRight />
          </button>
          <div aria-hidden="true">
            {["/p6.webp", "/p7.webp", "/p8.webp"].map((src) => (
              <Photo key={src} src={src} loading="lazy" alt="" />
            ))}
          </div>
        </div>
      </div>
      <div className="about-lines" aria-hidden="true" />
      <button className="about-fit" onClick={() => showQuestion("size")}>
        <Photo
          src="/about-fit.webp"
          loading="lazy"
          alt="A parent adjusting a child’s bike helmet"
        />
        <span>
          Choosing their first bike <ArrowUpRight />
        </span>
        <span>Read our kids’ size guide</span>
      </button>
    </section>
  );
}

export function OurStory({ shop }) {
  return (
    <div className="brand-story">
      <Photo
        src="/about-fit.webp"
        alt="A father helping his daughter get ready to ride"
      />
      <h3>Why we started Buildmybike</h3>
      <p>
        Finding a first bike means answering a lot of questions. Can my child
        reach the brakes? Will they need gears for the hill near school? What
        else should we take on that first ride?
      </p>
      <p>
        We started Buildmybike to make those choices easier for families. You
        can compare wheel sizes, see how many gears a bike has and choose a
        model that suits the paths you ride.
      </p>
      <h3>Getting ready together</h3>
      <p>
        Whether you’re picking out a kids’ cycle or a mountain bike for
        yourself, you can add a helmet, bottle or sunglasses to the same order.
        You’ll see your accessory savings in the bag before checkout.
      </p>
      <button className="btn" onClick={() => shop(5)}>
        Explore cycles <ArrowUpRight />
      </button>
    </div>
  );
}
