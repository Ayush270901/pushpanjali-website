import Collection from "@/components/Collection";
import Pwa from "@/components/Pwa";
import { HoursTable, OpenBadge } from "@/components/ShopStatus";
import { shop, waLink } from "@/lib/shop";

const hello = waLink(`Hello ${shop.name}, I saw your website and have a question.`);

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap bar">
          <a href="#main" className="brand">
            <img src="/icons/icon.svg" alt="" width={40} height={40} />
            <span>{shop.name}</span>
          </a>
          <nav aria-label="Main">
            <a href="#collection">Collection</a>
            <a href="#visit">Visit us</a>
            <a href={`tel:${shop.phone}`} className="btn gold">Call shop</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="hero">
          <div className="wrap hero-in">
            <div>
              <h1>
                <span lang="mr">{shop.marathiName}</span>
                <small>Sarees and fabrics on {shop.area}</small>
              </h1>
              <p>Choose sarees and unstitched cloth at our shop near Socialist Square, or ask us on WhatsApp before you come.</p>
              <div className="actions">
                <a className="btn gold" href={hello} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
                <a className="btn line" href={shop.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
              </div>
              <OpenBadge />
              <Pwa />
            </div>
            <img src="/images/hero.svg" alt="Three colourful sarees hanging under a marigold garland" width={700} height={690} />
          </div>
        </div>
        <div className="zari" aria-hidden="true" />

        <Collection />

        <section id="visit" className="visit">
          <div className="wrap section visit-in">
            <div>
              <h2>Visit the shop</h2>
              <address>{shop.address}</address>
              <p>
                Phone: <a href={`tel:${shop.phone}`}>{shop.phoneLabel}</a>
              </p>
              <div className="actions">
                <a className="btn gold" href={shop.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
                <a className="btn line" href={shop.mapUrl} target="_blank" rel="noreferrer">Read Google reviews</a>
              </div>
            </div>
            <HoursTable />
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <p>© {shop.name}, Wardha</p>
        {shop.isDemo && <p>Preview version. Pictures and items are samples until the shop confirms them.</p>}
      </footer>

      <nav className="dock" aria-label="Contact the shop">
        <a href={`tel:${shop.phone}`}>Call</a>
        <a href={hello} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href={shop.mapUrl} target="_blank" rel="noreferrer">Directions</a>
      </nav>
    </>
  );
}
