import Photo from "./Photo";
import About, { OurStory } from "./About";
import FAQ, { useFAQ } from "./FAQ";
import RideCTA from "./RideCTA";
import Testimonials from "./Testimonials";
import Footer from "./Footer";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Pause,
  Play,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Globe,
  Search,
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Tags,
  Headphones,
  Menu,
  X,
  Plus,
  Minus,
  Tag,
  Check,
} from "lucide-react";
import "@fontsource-variable/montserrat";
import "./style.css";
import { categories, products, markets, slides, faq } from "./data";

function useSaved(key, initial) {
  const [val, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }, [val]);
  return [val, set];
}
const gear = [6, 8, 9, 10, 7, 11].map((id) => products[id]);
function Hero({ shop }) {
  const [index, set] = useState(0),
    start = useRef();
  const video = useRef(null);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(media.matches);
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    observer.observe(video.current);
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);
  useEffect(() => {
    const el = video.current;
    if (index === 0 && inView && !paused && !failed) {
      el.play().catch((error) => {
        if (error.name !== "AbortError") setPaused(true);
      });
    } else el.pause();
  }, [paused, index, inView, failed]);
  const [photo, label, line, accent, copy, cta, cat] = slides[index];
  const move = (dir) => set((index + dir + slides.length) % slides.length);
  return (
    <section
      className={index === 0 ? "hero family" : "hero"}
      aria-label="Featured offers"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        let diff = start.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 65) move(Math.sign(diff));
      }}
    >
      <Photo
        src="/family-ride.webp"
        alt=""
        className="ride-film ride-poster"
        fetchPriority="high"
      />
      <video
        ref={video}
        className={playing && !failed ? "ride-film playing" : "ride-film"}
        onPlaying={() => setPlaying(true)}
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        src="/family-ride.mp4"
        onError={() => setFailed(true)}
      />
      {slides.map(
        ([img], i) =>
          i > 0 && (
            <Photo
              key={img}
              src={"/" + img + ".webp"}
              alt=""
              className={index === i ? "on" : ""}
              fetchPriority={i ? "low" : "high"}
            />
          ),
      )}
      <div className="wrap heroInner">
        <div key={photo} className="copy" aria-live="polite">
          <small>{label}</small>
          <h1>
            {line}
            <br />
            <em>{accent}</em>
          </h1>
          <p>{copy}</p>
          <div className="actions">
            <button className="btn" onClick={() => shop(cat)}>
              {cta}
              <ArrowRight />
            </button>
            <a href="#categories" className="btn outline">
              Explore Cycles
            </a>
          </div>
        </div>
        {index === 0 && !failed && (
          <button
            className="film-toggle"
            aria-label={paused ? "Play family ride" : "Pause family ride"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        )}
        <div className="controls">
          <button aria-label="Previous slide" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next slide" onClick={() => move(1)}>
            <ArrowRight />
          </button>
          <b>0{index + 1}</b>
          <div>
            {slides.map((s, i) => (
              <button
                key={i}
                aria-label={"Slide " + (i + 1)}
                onClick={() => set(i)}
                className={index === i ? "active" : ""}
              />
            ))}
          </div>
          03
        </div>
      </div>
    </section>
  );
}
function Panel({ title, close, children }) {
  const ref = useRef();
  useEffect(() => {
    let d = ref.current;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      aria-label={title}
    >
      <div className="sheet">
        <div className="bar">
          <h2>{title}</h2>
          <button onClick={close} aria-label="Close">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function App() {
  const { active, showQuestion } = useFAQ();
  const [market, setMarket] = useSaved("country", 0),
    [bag, setBag] = useSaved("bag", {}),
    [likes, setLikes] = useSaved("likes", []);
  const [panel, setPanel] = useState(""),
    [category, setCategory] = useState(5),
    [item, select] = useState(products[0]),
    [extras, setExtras] = useState([]),
    [query, search] = useState(""),
    [menu, toggle] = useState(false);
  const [country, currency, rate] = markets[market];
  const money = (n) =>
    new Intl.NumberFormat(market ? "en-US" : "en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(n);
  const rows = products.filter((p) => bag[p.id]),
    discount = rows.some((p) => p.bike);
  const price = (p, deal = discount) =>
    Math.round(Math.round(p.price * rate) * (!p.bike && deal ? 0.7 : 1));
  const sum = rows.reduce((n, p) => n + bag[p.id] * price(p), 0);
  const savings = rows.reduce(
    (n, p) => n + bag[p.id] * (price(p, false) - price(p)),
    0,
  );
  const count = rows.reduce((n, p) => n + bag[p.id], 0);
  function open(name) {
    toggle(false);
    setPanel(name);
    search("");
  }
  function shop(c) {
    open("");
    if (c !== 6) setCategory(c);
    document.getElementById(c === 6 ? "gear" : "shop").scrollIntoView();
  }
  function details(p) {
    select(p);
    setExtras([]);
    open("Product details");
  }
  function add(ids) {
    const next = { ...bag };
    ids.forEach((id) => (next[id] = (next[id] || 0) + 1));
    setBag(next);
    open("Shopping bag");
  }
  const favorite = (p) => (
    <button
      aria-label={"Save " + p.name}
      aria-pressed={likes.includes(p.id)}
      className="fav"
      onClick={() =>
        setLikes(
          likes.includes(p.id)
            ? likes.filter((id) => id !== p.id)
            : [...likes, p.id],
        )
      }
    >
      <Heart />
    </button>
  );
  function card(p) {
    return (
      <article key={p.id}>
        {favorite(p)}
        <button className="card" onClick={() => details(p)}>
          <div className="pic">
            <Photo src={p.img} loading="lazy" alt="" />
          </div>
          <h3>
            {p.name}
            <ArrowUpRight />
          </h3>
          <p>{p.details}</p>
          <strong>{money(price(p))}</strong>
        </button>
      </article>
    );
  }
  const link = (label, id) => (
    <a href={"#" + id} onClick={() => open("")}>
      {label}
    </a>
  );
  const links = (
    <>
      <button onClick={() => shop(0)}>Kids’ Cycles</button>
      {link("Accessories", "gear")}
      {link("About Us", "about")}
      <button className="offer" onClick={() => open("Accessory offer")}>
        <Tag />
        Offers
      </button>
    </>
  );
  const choices = [...categories, "All Cycles"];
  const list =
    panel === "Wishlist"
      ? products.filter((p) => likes.includes(p.id))
      : products.filter((p) =>
          [
            p.name,
            p.details,
            ...p.cats.map((i) => categories[i]),
            p.bike ? "bike cycle" : "accessories gear",
          ]
            .join(" ")
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
        );
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    const close = (e) => {
      if (!e.target.closest(".dropdown")) toggle(false);
    };
    document.addEventListener("click", close);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", close);
    };
  }, []);
  return (
    <>
      <header id="top">
        <div className="promo">
          <div className="wrap">
            <button onClick={() => open("Accessory offer")}>
              <Tags />
              Get <b>30% OFF</b> accessories with any cycle purchase
            </button>
            <button onClick={() => open("Country & currency")}>
              <Globe />
              {country} ({currency})<ChevronDown />
            </button>
          </div>
        </div>
        <div className="wrap nav">
          <button
            className="mobile"
            aria-label="Menu"
            onClick={() => open("Menu")}
          >
            <Menu />
          </button>
          <a href="#top">
            <img className="logo" src="/logo-light.svg" alt="Buildmybike" />
          </a>
          <nav>
            <div
              className="dropdown"
              onKeyDown={(e) => {
                if (e.key === "Escape") toggle(false);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
              }}
            >
              <button aria-expanded={menu} onClick={() => toggle(!menu)}>
                Cycles
                <ChevronDown />
              </button>
              {menu && (
                <div>
                  {choices.map((c, i) => (
                    <button key={i} onClick={() => shop(i)}>
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {links}
          </nav>
          <div className="icons">
            <button aria-label="Search" onClick={() => open("Search")}>
              <Search />
            </button>
            <button aria-label="Wishlist" onClick={() => open("Wishlist")}>
              <Heart />
              {likes.length > 0 && <i>{likes.length}</i>}
            </button>
            <button
              aria-label="Shopping bag"
              onClick={() => open("Shopping bag")}
            >
              <ShoppingBag />
              <i>{count}</i>
            </button>
          </div>
        </div>
      </header>
      <main>
        <Hero shop={shop} />
        <div className="trust">
          <div className="wrap">
            {[
              [Truck, "Global Delivery", "India, USA & Australia"],
              [ShieldCheck, "Quality Checked", "Before dispatch"],
              [Tags, "Accessory Savings", "30% off with a cycle"],
              [Headphones, "Rider Support", "Sizing & setup help"],
            ].map(([Icon, title, sub], i) => (
              <a
                key={title}
                onClick={
                  i < 2
                    ? (e) => {
                        e.preventDefault();
                        showQuestion(i === 0 ? "delivery" : "assembly");
                      }
                    : undefined
                }
                href={["#delivery", "#assembly", "#gear", "#faq"][i]}
              >
                <Icon />
                <div>
                  <b>{title}</b>
                  <span>{sub}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
        <section id="categories" className="wrap section">
          <div className="heading">
            <h2>Shop by Category</h2>
            <button onClick={() => shop(5)}>
              View All Cycles <ArrowRight />
            </button>
          </div>
          <div className="categories">
            {categories.map((c, i) => (
              <button key={i} onClick={() => shop(i)}>
                <Photo
                  src={i ? "/c" + (i - 1) + ".webp" : "/hero.webp"}
                  loading="lazy"
                  alt=""
                />
                <span>
                  {c}
                  <ArrowUpRight />
                </span>
              </button>
            ))}
          </div>
        </section>
        <section id="shop" className="wrap section reveal">
          <div className="heading">
            <h2>{choices[category] || "All Cycles"}</h2>
            <select
              aria-label="Filter cycles"
              value={category === 6 ? 5 : category}
              onChange={(e) => setCategory(+e.target.value)}
            >
              {choices.map((c, i) => (
                <option value={i} key={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="grid">
            {products
              .filter(
                (p) => p.bike && (category >= 5 || p.cats.includes(category)),
              )
              .map(card)}
          </div>
        </section>
        <section
          id="kids"
          className="section kids-band"
          aria-labelledby="kids-heading"
        >
          <div className="wrap kids-layout reveal">
            <div className="kids-photo">
              <Photo
                src="/kids-park.webp"
                alt="Girl in a mint helmet riding her bike through the park"
                loading="lazy"
              />
            </div>
            <div className="kids-copy">
              <small>Kids’ cycles</small>
              <h2 id="kids-heading">
                Just one <br />
                <span>
                  more lap!
                  <svg
                    viewBox="0 0 300 22"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 18Q125 -4 295 9Q300 10 295 13Q138 6 4 21Q0 21 3 18Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </h2>
              <p>
                Pick a 20-inch bike for spins around the park or a 24-inch bike
                with gears for their first trail ride.
              </p>
              <div className="kids-actions">
                <button className="btn" onClick={() => shop(0)}>
                  Buy Kids’ Cycles <ArrowRight />
                </button>
                <button
                  className="kids-guide"
                  onClick={() => showQuestion("size")}
                >
                  Size guide
                </button>
              </div>
            </div>
            <div className="kids-photo">
              <Photo
                src="/kids-trail.webp"
                alt="Boy riding an orange mountain bike along a sunny path"
                loading="lazy"
              />
            </div>
          </div>
        </section>
        <About {...{ open, shop, showQuestion }} />
        <section
          id="gear"
          className="section accessory-section"
          aria-labelledby="gear-title"
        >
          <div className="wrap reveal">
            <h2 id="gear-title">Cycling Accessories</h2>
            <button
              className="gear-deal"
              onClick={() => open("Accessory offer")}
            >
              <Tag />
              Save 30% on accessories with any cycle
              <ArrowUpRight />
            </button>
            <div className="accessory-grid">
              {gear.map((p) => (
                <article key={p.id}>
                  {favorite(p)}
                  <button className="accessory-tile" onClick={() => details(p)}>
                    <Photo src={p.img} alt="" loading="lazy" />
                    <span className="accessory-info">
                      <b>{p.name.split(" ").slice(1).join(" ")}</b>
                      <span>
                        {discount && <del>{money(price(p, false))}</del>}
                        {money(price(p))}
                      </span>
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Testimonials details={details} />
        <FAQ active={active} showQuestion={showQuestion} />
        <RideCTA shop={shop} />
      </main>
      <Footer
        help={showQuestion}
        {...{ open, shop, country, currency, link }}
      />
      {panel && (
        <Panel key={panel} title={panel} close={() => open("")}>
          {panel === "Our story" && <OurStory shop={shop} />}
          {panel === "Privacy" && (
            <p>
              This preview saves your wishlist, shopping bag and country in this
              browser. Clear site data to remove them. Checkout details are
              discarded when you close the form. Social sharing opens a
              third-party site and shares only the preview link, which requires
              access.
            </p>
          )}
          {panel === "Menu" && (
            <div className="links">
              <button onClick={() => shop(5)}>All Cycles</button>
              {links}
              {link("FAQs", "faq")}
              <button onClick={() => open("Country & currency")}>
                {country} ({currency})
              </button>
            </div>
          )}
          {panel === "Country & currency" && (
            <div className="links">
              {markets.map(([c, code], i) => (
                <button
                  key={code}
                  onClick={() => {
                    setMarket(i);
                    open("");
                  }}
                >
                  {c} ({code}) {i === market && <Check />}
                </button>
              ))}
            </div>
          )}
          {panel === "Accessory offer" && (
            <>
              <Photo
                className="banner"
                src="/slide1.webp"
                alt="Cycling accessories"
              />
              <h2>Save 30% on gear</h2>
              <p>{faq.find((entry) => entry.id === "offer").answer}</p>
              <button className="btn" onClick={() => shop(6)}>
                Shop Accessories
                <ArrowRight />
              </button>
              <button className="btn dark" onClick={() => shop(5)}>
                Explore Cycles
              </button>
            </>
          )}
          {["Search", "Wishlist"].includes(panel) && (
            <>
              {panel === "Search" && (
                <input
                  autoFocus
                  type="search"
                  placeholder="Search cycles and accessories"
                  aria-label="Search products"
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
              )}
              {list.map((p) => (
                <div key={p.id} className="row">
                  <button onClick={() => details(p)}>
                    <Photo src={p.img} alt="" />
                    {p.name}
                  </button>
                  {favorite(p)}
                </div>
              ))}
              {!list.length && (
                <>
                  <p>
                    {panel === "Wishlist"
                      ? "Tap a heart to save a product."
                      : "No matches. Try “kids” or “helmet”."}
                  </p>
                  <button className="btn" onClick={() => shop(5)}>
                    Explore Cycles
                  </button>
                </>
              )}
            </>
          )}
          {panel === "Product details" && (
            <>
              <Photo className="large" src={item.img} alt={item.name} />
              <h2>{item.name}</h2>
              <p>{item.details}</p>
              <strong>{money(price(item))}</strong>
              {item.bike ? (
                <>
                  <h3>Add accessories · Save 30%</h3>
                  {gear.map((p) => (
                    <label className="row" key={p.id}>
                      <input
                        type="checkbox"
                        onChange={(e) =>
                          setExtras(
                            e.target.checked
                              ? [...extras, p.id]
                              : extras.filter((id) => id !== p.id),
                          )
                        }
                      />
                      <Photo src={p.img} alt="" />
                      {p.name}
                      <span>
                        <del>{money(price(p, false))}</del>{" "}
                        {money(price(p, true))}
                      </span>
                    </label>
                  ))}
                </>
              ) : (
                <p>{money(price(item, true))} with any cycle in your bag.</p>
              )}
              <button className="btn" onClick={() => add([item.id, ...extras])}>
                Add to Bag ·{" "}
                {money(
                  price(item) +
                    extras.reduce(
                      (sum, id) => sum + price(products[id], true),
                      0,
                    ),
                )}
                <ShoppingBag />
              </button>
            </>
          )}
          {panel === "Shopping bag" &&
            (!count ? (
              <>
                <p>Your bag is empty.</p>
                <button className="btn" onClick={() => shop(5)}>
                  Explore Cycles
                </button>
              </>
            ) : (
              <>
                {rows.map((p) => (
                  <div className="row" key={p.id}>
                    <Photo src={p.img} alt="" />
                    <div>
                      {p.name}
                      <div className="qty">
                        {[-1, 1].map((dir) => (
                          <React.Fragment key={dir}>
                            {dir === 1 && bag[p.id]}
                            <button
                              aria-label={
                                (dir === 1 ? "Increase " : "Decrease ") + p.name
                              }
                              onClick={() =>
                                setBag({ ...bag, [p.id]: bag[p.id] + dir })
                              }
                            >
                              {dir === 1 ? <Plus /> : <Minus />}
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                    <span>{money(price(p) * bag[p.id])}</span>
                  </div>
                ))}
                <p>
                  {savings > 0
                    ? "You save " + money(savings) + " on accessories."
                    : discount
                      ? "Add gear to save 30% on accessories."
                      : "Add a cycle for 30% off accessories."}
                </p>
                <button onClick={() => shop(discount ? 6 : 5)}>
                  {discount ? "Browse accessories" : "Browse cycles"}
                  <ArrowRight />
                </button>
                <button className="btn" onClick={() => open("Checkout")}>
                  Checkout · {money(sum)}
                </button>
              </>
            ))}
          {panel === "Checkout" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                open("Demo complete");
              }}
            >
              <b>
                {count} items · {money(sum)} subtotal
              </b>
              <p>
                Demo checkout for {country}. Use sample details. No payment,
                delivery or order will be processed.
              </p>
              {["Name", "Email", "Street address", "City", "Postal code"].map(
                (s, i) => (
                  <label key={s}>
                    {s}
                    <input
                      type={i === 1 ? "email" : "text"}
                      required
                      pattern={i === 1 ? undefined : ".*\\S.*"}
                    />
                  </label>
                ),
              )}
              <button className="btn">Complete demo checkout</button>
            </form>
          )}
          {panel === "Demo complete" && (
            <>
              <p>
                No order was submitted or charged. Your bag is saved on this
                device.
              </p>
              <button className="btn" onClick={() => open("Shopping bag")}>
                Return to bag
              </button>
            </>
          )}
        </Panel>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
