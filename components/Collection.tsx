"use client";
import { useState } from "react";
import { categories, products } from "@/lib/products";
import { waLink } from "@/lib/shop";
import { useSaved } from "./useSaved";

export default function Collection() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const { saved, toggle } = useSaved();
  const shown = products.filter((p) => active === "All" || p.category === active);
  const picked = products.filter((p) => saved.includes(p.id));
  const list = picked.map((p) => `• ${p.name}`).join("\n");

  return (
    <section id="collection" className="wrap section">
      <h2>Browse the collection</h2>
      <p className="lead">Tap the heart to save what you like, then send the whole list to the shop.</p>
      <div className="filters" role="group" aria-label="Filter by type">
        {categories.map((c) => (
          <button key={c} className="chip" aria-pressed={active === c} onClick={() => setActive(c)}>
            {c}
          </button>
        ))}
      </div>
      <ul className="grid">
        {shown.map((p) => {
          const isSaved = saved.includes(p.id);
          return (
            <li key={p.id} className="item">
              <div className="photo">
                <img src={`/images/${p.id}.svg`} alt={p.name} width={600} height={750} />
                <button className="heart" aria-pressed={isSaved} aria-label={`Save ${p.name}`} onClick={() => toggle(p.id)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 20s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 6.9a4.4 4.4 0 0 1 8 2.5C20 15.1 12 20 12 20z" />
                  </svg>
                </button>
              </div>
              <h3>{p.name}</h3>
              <p>{p.detail}</p>
              <a className="ask" target="_blank" rel="noreferrer" href={waLink(`Hello, what is the price of your ${p.name}?`)}>
                Ask price on WhatsApp
              </a>
            </li>
          );
        })}
      </ul>
      {picked.length > 0 && (
        <aside className="shortlist" aria-live="polite">
          <span>{picked.length} saved</span>
          <a className="btn gold" target="_blank" rel="noreferrer" href={waLink(`Hello, I am interested in:\n${list}`)}>
            Send list on WhatsApp
          </a>
        </aside>
      )}
    </section>
  );
}
