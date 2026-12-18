import { ArrowDown, ArrowRight } from 'lucide-react'
import { BrandFooter, BrandHeader } from '../components/Brand'
import OrderForm from '../components/OrderForm'
import '../App.css'

export default function Product() {
  return (
    <div className="site-shell product-page">
      <BrandHeader />
      <main id="main-content">
        <section className="product-hero" aria-labelledby="product-title" data-scene>
          <div className="product-hero-copy">
            <p className="hero-origin">100% Arabica <span>·</span> Single origin</p>
            <h1 id="product-title">
              <span className="title-line"><span>Phoka &amp; Misuku</span></span>{' '}
              <span className="title-line accent-line"><span>Highlands</span></span>
            </h1>
            <p className="product-description">
              Coffee from Malawi’s northern highlands. Fully washed and sun-dried, then roasted and packed in South Africa.
            </p>
            <a className="pill-button" href="#order">
              <span>Choose your coffee</span><span className="button-arrow"><ArrowDown aria-hidden="true" size={18} /></span>
            </a>
          </div>
          <div className="product-hero-visual">
            <span className="product-solid-mark" aria-hidden="true" data-depth="-8" />
            <span className="pack-ground-shadow product-ground-shadow" aria-hidden="true" data-depth="-8" />
            <img
              className="product-hero-pack"
              src="/assets/evergreen-250-cutout.webp"
              alt="Kali Kofi Medium Roast ground coffee, 250 g pack"
              width="1220"
              height="1500"
              data-depth="-8"
            />
            <img className="product-origin-seal" src="/assets/origin-seal.png" alt="Single Origin Coffee Malawi" />
            <span className="product-visual-caption">Medium Roast · Ground · 250 g</span>
          </div>
          <span className="product-side-note">Product of Malawi · Roasted and Packed in South Africa</span>
        </section>

        <section className="product-provenance" aria-label="Coffee origin and process" data-reveal>
          <div><span>Origin</span><strong>Phoka &amp; Misuku Highlands</strong></div>
          <div><span>Coffee</span><strong>100% Arabica · Single origin</strong></div>
          <div><span>Process</span><strong>Fully washed &amp; sun-dried</strong></div>
          <div><span>Roasted &amp; packed</span><strong>South Africa</strong></div>
        </section>

        <section className="tasting-section" aria-labelledby="tasting-title">
          <div className="tasting-heading" data-reveal>
            <p className="section-kicker">Choose by taste</p>
            <h2 id="tasting-title">Same origin.<br />Different expression.</h2>
          </div>
          <div className="tasting-list">
            <article data-reveal>
              <span>Medium Roast</span>
              <h3>Milk Chocolate<br />Caramel<br />Stone Fruit</h3>
              <p>Balanced sweetness for filter, plunger or espresso.</p>
            </article>
            <article data-reveal>
              <span>Dark Roast</span>
              <h3>Dark Chocolate<br />Cacao<br />Dried Fig</h3>
              <p>A bold, full-bodied cup, black or with milk.</p>
            </article>
          </div>
        </section>

        <section className="order-section" id="order" aria-labelledby="order-title">
          <div className="order-heading" data-reveal>
            <p className="section-kicker">Retail order</p>
            <h2 id="order-title">Make your selection.</h2>
            <p>Choose your roast, size and grind. Your subtotal updates as you go.</p>
          </div>
          <OrderForm />
          <p className="storage-note">STORE IN A COOL, DRY PLACE. ONCE OPENED, KEEP SEALED IN AN AIRTIGHT CONTAINER.</p>
        </section>

        <section className="product-closing" aria-label="Kali Kofi brand promise">
          <img src="/assets/wordmark.svg" alt="Kali Kofi" />
          <p>Kultivating a life worth living.</p>
          <a className="text-link" href="#order">Choose your coffee <ArrowRight aria-hidden="true" size={17} /></a>
        </section>
      </main>
      <BrandFooter />
    </div>
  )
}
