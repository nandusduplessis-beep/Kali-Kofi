import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { BrandFooter, BrandHeader } from '../components/Brand'
import '../App.css'

const sizes = [
  { size: '250 g', price: 'R150', query: '250g' },
  { size: '1 kg', price: 'R370', query: '1kg' },
]

export default function Home() {
  return (
    <div className="site-shell home-page">
      <BrandHeader />
      <main id="main-content">
        <section className="home-hero" aria-labelledby="home-title" data-scene>
          <div className="home-hero-art">
            <span className="hero-solid-mark" aria-hidden="true" data-depth="-8" />
            <span className="pack-ground-shadow hero-ground-shadow" aria-hidden="true" data-depth="-8" />
            <img
              className="hero-pack"
              src="/assets/evergreen-250-cutout.webp"
              alt="Kali Kofi Medium Roast ground coffee, 250 g pack"
              width="1220"
              height="1500"
              data-depth="-8"
            />
            <img className="hero-origin-seal" src="/assets/origin-seal.png" alt="Single Origin Coffee Malawi" />
            <span className="hero-art-note">Product of Malawi</span>
            <span className="hero-art-index" aria-hidden="true">01 / 02</span>
          </div>

          <div className="home-hero-copy">
            <p className="hero-origin">Phoka &amp; Misuku Highlands <span>·</span> Malawi</p>
            <h1 id="home-title">
              <span className="title-line"><span>Kultivating a life</span></span>{' '}
              <span className="title-line"><span>worth living.</span></span>
            </h1>
            <p className="hero-description">
              100% Arabica, single-origin coffee.<br />Roasted and packed in South Africa.
            </p>
            <Link className="pill-button" to="/phoka-misuku">
              <span>Meet the coffee</span><span className="button-arrow"><ArrowRight aria-hidden="true" size={18} /></span>
            </Link>
          </div>

          <a className="scroll-cue" href="#origin">
            <span>From origin to cup</span><ArrowDown aria-hidden="true" size={16} />
          </a>
        </section>

        <section className="origin-section" id="origin" aria-labelledby="origin-title" data-scene>
          <div className="origin-heading" data-reveal>
            <p className="section-kicker">01 — The northern highlands</p>
            <h2 id="origin-title">A specific place.<br />Not a vague origin.</h2>
          </div>
          <figure className="origin-image" data-reveal="mask">
            <div className="origin-image-frame" data-depth="12">
              <img src="/assets/estate.webp" alt="Coffee fields and trees under a broad Malawi sky" />
            </div>
            <figcaption><span>Phoka &amp; Misuku Highlands</span><span>Malawi</span></figcaption>
          </figure>
          <div className="origin-copy" data-reveal>
            <p className="origin-intro">
              Grown under shade in Malawi’s northern highlands, this 100% Arabica coffee is fully washed and sun-dried before being roasted and packed in South Africa.
            </p>
            <dl className="origin-facts">
              <div><dt>Origin</dt><dd>Phoka &amp; Misuku Highlands, Malawi</dd></div>
              <div><dt>Coffee</dt><dd>100% Arabica · Single origin</dd></div>
              <div><dt>Process</dt><dd>Fully washed &amp; sun-dried</dd></div>
              <div><dt>Roasted &amp; packed</dt><dd>South Africa</dd></div>
            </dl>
            <Link className="text-link" to="/phoka-misuku">
              More about the coffee <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </section>

        <section className="roast-section" aria-labelledby="roast-title">
          <div className="roast-heading" data-reveal>
            <p className="section-kicker">02 — Find your roast</p>
            <h2 id="roast-title">Two distinct cups.<br />One Malawian origin.</h2>
          </div>
          <div className="roast-list">
            <article data-reveal>
              <span className="roast-number">01</span>
              <div><h3>Medium Roast</h3><p>Milk Chocolate · Caramel · Stone Fruit</p></div>
              <p>Balanced sweetness for filter, plunger or espresso.</p>
            </article>
            <article data-reveal>
              <span className="roast-number">02</span>
              <div><h3>Dark Roast</h3><p>Dark Chocolate · Cacao · Dried Fig</p></div>
              <p>A bold, full-bodied cup, black or with milk.</p>
            </article>
          </div>
          <img className="roast-watermark" src="/assets/brand-mark.svg" alt="" aria-hidden="true" />
        </section>

        <section className="coffee-section" aria-labelledby="coffee-title" data-scene>
          <div className="product-stage" data-reveal="mask">
            <span className="stage-mark" aria-hidden="true" data-depth="-8" />
            <span className="pack-ground-shadow stage-ground-shadow" aria-hidden="true" data-depth="-8" />
            <img className="stage-pack stage-pack-large" src="/assets/evergreen-1kg-cutout.webp" alt="Kali Kofi Medium Roast ground coffee, 1 kg pack" width="1294" height="1640" data-depth="-8" />
            <img className="stage-pack stage-pack-small" src="/assets/evergreen-250-cutout.webp" alt="Kali Kofi Medium Roast ground coffee, 250 g pack" width="1220" height="1500" data-depth="-8" />
            <span className="stage-caption">Medium Roast · Ground · Pack imagery shown</span>
          </div>
          <div className="coffee-copy" data-reveal>
            <p className="section-kicker">03 — Phoka &amp; Misuku Highlands</p>
            <h2 id="coffee-title">Choose your size.<br />Make it your cup.</h2>
            <p>Medium or Dark Roast. Whole bean or ground. Two retail sizes.</p>
            <div className="size-list">
              {sizes.map((item) => (
                <Link key={item.size} to={`/phoka-misuku?size=${item.query}#order`}>
                  <span>{item.size}</span><strong>{item.price}</strong><ArrowUpRight aria-hidden="true" size={20} />
                </Link>
              ))}
            </div>
            <p className="order-note">Availability, final total and collection/delivery are confirmed in WhatsApp.</p>
          </div>
        </section>

        <section className="home-closing" aria-labelledby="closing-title">
          <img src="/assets/brand-mark.svg" alt="" aria-hidden="true" />
          <p className="section-kicker">Phoka &amp; Misuku Highlands</p>
          <h2 id="closing-title">Your coffee,<br />your way.</h2>
          <Link className="pill-button" to="/phoka-misuku#order">
            <span>Order your coffee</span><span className="button-arrow"><ArrowRight aria-hidden="true" size={18} /></span>
          </Link>
        </section>
      </main>
      <BrandFooter />
    </div>
  )
}
