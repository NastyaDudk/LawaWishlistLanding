
import "./App.css";

const APP_URL = "https://apps.shopify.com/lava-favorites-wishlist-app";
const images = "/images/";

const features = [
  {
    number: "01",
    title: "A heart in every corner",
    description:
      "Let customers save products directly from collection pages with a beautiful animated lava heart.",
    image: "catalog-preview.webp",
    alt: "Wishlist hearts on product collection cards",
  },
  {
    number: "02",
    title: "A wishlist they love",
    description:
      "A clean slide-out drawer keeps saved products close, with quick actions to add to cart or remove items.",
    image: "wishlist-drawer-preview.webp",
    alt: "Lava Favorites wishlist drawer",
  },
  {
    number: "03",
    title: "Right on the product page",
    description:
      "Give shoppers another natural moment to save a product while they are exploring its details.",
    image: "product-page-preview.webp",
    alt: "Add to wishlist button on product page",
  },
  {
    number: "04",
    title: "Your store, your experience",
    description:
      "A responsive wishlist experience designed to fit into your Shopify storefront on desktop and mobile.",
    image: "home-preview.webp",
    alt: "Lava Favorites storefront preview",
  },
];

const faqs = [
  {
    question: "Does Lava Favorites work with Shopify themes?",
    answer:
      "Lava Favorites is designed to work with Shopify themes through its Theme App Embed. Enable the app embed in your theme editor to get started.",
  },
  {
    question: "Can customers add wishlist products to their cart?",
    answer:
      "Yes. Customers can add saved products to their cart directly from the wishlist drawer.",
  },
  {
    question: "What is included in the Free plan?",
    answer:
      "The Free plan includes up to 20 wishlist saves per month, Theme App Embed, mobile optimization and basic wishlist functionality.",
  },
  {
    question: "Is there a free trial for Pro?",
    answer:
      "Yes. The Pro plan includes a 3-day free trial.",
  },
  {
    question: "Can I use the app on mobile?",
    answer:
      "Yes. The wishlist experience is designed to be responsive and mobile optimized.",
  },
];

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Lava Favorites home">
          <img src={`${images}lava-heart.webp`} alt="" />
          <span>
            LAVA <strong>FAVORITES</strong>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>

        <a className="header-cta" href={APP_URL} target="_blank" rel="noreferrer">
          Get the app <span>↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            WISHLIST APP FOR SHOPIFY
          </div>

          <h1>
            Make every
            <br />
            favorite <span>count.</span>
          </h1>

          <p className="hero-description">
            Turn saved products into future purchases. Give your customers a
            beautiful wishlist experience they will love coming back to.
          </p>

          <div className="hero-actions">
            <a className="button button-light" href={APP_URL} target="_blank" rel="noreferrer">
              Add to Shopify <span>↗</span>
            </a>
            <a className="button button-outline" href="#features">
              Explore features <span>↓</span>
            </a>
          </div>

          <div className="hero-note">
            <img src={`${images}lava-heart.webp`} alt="" />
            Simple setup. Beautiful experience. More engagement.
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-heart-frame">
            <img src={`${images}lava-heart.webp`} alt="" />
          </div>
          <span className="spark spark-one">✦</span>
          <span className="spark spark-two">✧</span>
          <span className="spark spark-three">✦</span>
        </div>

        <div className="hero-bottom">
          <span>MADE FOR SHOPIFY</span>
          <span className="hero-bottom-line" />
          <span>BUILT TO BRING CUSTOMERS BACK</span>
        </div>
      </section>

      <section className="preview-section section-wrap">
        <div className="section-heading preview-heading">
          <div>
            <span className="eyebrow">SEE IT IN ACTION</span>
            <h2>A little love.<br />A better shopping experience.</h2>
          </div>
          <p>
            From the first heart tap to the final add-to-cart, make saving
            favorites feel effortless.
          </p>
        </div>

        <div className="preview-layout">
          <div className="preview-main">
            <img
              src={`${images}home-preview.webp`}
              alt="Lava Favorites homepage preview"
            />
            <div className="preview-caption">
              <span>01 / STOREFRONT EXPERIENCE</span>
              <span>Made to feel native</span>
            </div>
          </div>

          <div className="preview-side">
            <div className="preview-drawer">
              <img
                src={`${images}wishlist-drawer.webp`}
                alt="Lava Favorites wishlist drawer"
              />
            </div>
            <div className="preview-caption">
              <span>02 / WISHLIST DRAWER</span>
              <span>Saved in one place</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">MADE FOR THE DETAILS</span>
              <h2>Everything your wishlist needs.</h2>
            </div>
            <p>
              Thoughtful features that make it easier for customers to save,
              revisit and shop their favorite products.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-image">
                  <img src={`${images}${feature.image}`} alt={feature.alt} />
                  <span className="feature-number">{feature.number}</span>
                </div>
                <div className="feature-copy">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="how-section section-wrap" id="how-it-works">
        <div className="how-intro">
          <span className="eyebrow">SIMPLE BY DESIGN</span>
          <h2>From a heart tap<br />to a happy checkout.</h2>
          <p>
            A simple journey that helps shoppers keep track of the products
            they love.
          </p>
          <a className="text-link" href={APP_URL} target="_blank" rel="noreferrer">
            Try Lava Favorites <span>↗</span>
          </a>
        </div>

        <div className="steps">
          <article className="step">
            <span className="step-index">01</span>
            <div className="step-icon">♡</div>
            <div>
              <h3>Discover a favorite</h3>
              <p>Customers browse your store and find something they love.</p>
            </div>
          </article>
          <article className="step">
            <span className="step-index">02</span>
            <div className="step-icon">
              <img src={`${images}lava-heart.webp`} alt="" />
            </div>
            <div>
              <h3>Save it for later</h3>
              <p>One tap saves the product to their personal wishlist.</p>
            </div>
          </article>
          <article className="step">
            <span className="step-index">03</span>
            <div className="step-icon">↗</div>
            <div>
              <h3>Come back and shop</h3>
              <p>Customers open their wishlist and add favorites to cart.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="pricing-section" id="pricing">
        <div className="section-wrap">
          <div className="pricing-heading">
            <span className="eyebrow">SIMPLE & FLEXIBLE</span>
            <h2>Choose your plan.</h2>
            <p>Start for free. Upgrade when your store is ready for more.</p>
          </div>

          <div className="pricing-grid">
            <article className="plan-card">
              <div className="plan-top">
                <div>
                  <span className="plan-label">START HERE</span>
                  <h3>Free Plan</h3>
                  <p>Perfect for small stores</p>
                </div>
                <span className="plan-symbol">♡</span>
              </div>
              <div className="plan-price">
                $0 <span>/ forever</span>
              </div>
              <div className="plan-limit">Up to 20 wishlist saves / month</div>
              <ul>
                <li>Theme App Embed</li>
                <li>Mobile optimized</li>
                <li>Works with Shopify themes</li>
                <li>Basic wishlist functionality</li>
              </ul>
              <a className="button plan-button plan-button-light" href={APP_URL} target="_blank" rel="noreferrer">
                Get started <span>↗</span>
              </a>
            </article>

            <article className="plan-card plan-pro">
              <div className="popular-label">MOST FEATURES</div>
              <div className="plan-top">
                <div>
                  <span className="plan-label">FOR GROWING STORES</span>
                  <h3>Pro Plan</h3>
                  <p>For stores ready for more</p>
                </div>
                <img className="plan-heart" src={`${images}lava-heart.webp`} alt="" />
              </div>
              <div className="plan-price">
                $5.99<span>/month</span>
              </div>
              <div className="plan-limit">Includes 3-day free trial</div>
              <ul>
                <li>Unlimited wishlist saves</li>
                <li>Priority performance</li>
                <li>Unlimited customer usage</li>
                <li>Premium lava UI</li>
                <li>Fast add to cart</li>
                <li>Future Pro updates included</li>
                <li>Priority support</li>
              </ul>
              <a className="button plan-button plan-button-dark" href={APP_URL} target="_blank" rel="noreferrer">
                Try Pro free for 3 days <span>↗</span>
              </a>
            </article>
          </div>
          <p className="pricing-footnote">
            Plan details and billing are managed securely through Shopify.
          </p>
        </div>
      </section>

      <section className="faq-section section-wrap" id="faq">
        <div className="faq-intro">
          <span className="eyebrow">GOOD TO KNOW</span>
          <h2>Questions?<br />We've got you.</h2>
          <p>Everything you need to know before adding Lava Favorites to your store.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details className="faq-item" key={faq.question}>
              <summary>
                <span className="faq-number">0{index + 1}</span>
                <span>{faq.question}</span>
                <span className="faq-plus">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta-glow" />
        <img src={`${images}lava-heart.webp`} alt="" />
        <span className="eyebrow">YOUR STORE, WITH MORE HEART</span>
        <h2>Make room for<br />more favorites.</h2>
        <p>Give your customers a reason to come back to the products they love.</p>
        <a className="button button-light" href={APP_URL} target="_blank" rel="noreferrer">
          Add to Shopify <span>↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <img src={`${images}lava-heart.webp`} alt="" />
          <span>LAVA <strong>FAVORITES</strong></span>
        </a>
        <span className="footer-copy">A little more love in every shopping journey.</span>
        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <a href="mailto:support@lavawishlist.com">Contact</a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Lava Favorites</span>
      </footer>
    </main>
  );
}

export default App;
