import { useEffect, useLayoutEffect } from 'react'
import { Icon } from './components/Icon'
import { ProductPreview } from './components/ProductPreview'
import { SiteLayout } from './components/SiteLayout'
import { business } from './data/business'
import { assetUrl } from './lib/assets'
import { catalogueUrl } from './lib/catalogue'
import { watchHomeEntrances } from './lib/home-entrances'

function ShopAddress() {
  return (
    <address className="not-italic">
      {business.address.map((line) => <span className="block" key={line}>{line}</span>)}
      <span className="address-kn" lang="kn">
        {business.addressKn.map((line) => <span className="block" key={line}>{line}</span>)}
      </span>
    </address>
  )
}

function App() {
  const [brandName, ...nameSuffix] = business.name.split(' ')

  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [])

  useEffect(() => {
    const main = document.getElementById('main')
    if (main) return watchHomeEntrances(main)
  }, [])

  return (
    <SiteLayout>
      <section id="home" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="section-label hero-label">{business.trade}</p>
            <h1 id="hero-title">{brandName} <span>{nameSuffix.join(' ')}</span></h1>
            <p className="hero-description">Explore workshop machinery and tools from our dealership in {business.locality}.</p>
            <div className="hero-actions flex flex-wrap gap-3">
              <a className="button button-primary" href={catalogueUrl()}>Browse products</a>
              <a className="button button-outline" href="#location">Visit the shop</a>
            </div>
          </div>
        </div>
      </section>

      <section id="shop" className="shop-intro section-space" aria-labelledby="shop-title">
        <div className="shell shop-intro-inner" data-scroll-reveal>
          <div className="shop-intro-language">
            <h2 id="shop-title">Welcome to Beetech Enterprises</h2>
            <p className="shop-intro-lead">Your local machinery and tools dealership in Mangalore, Karnataka.</p>
            <p>From battery testing and charging to metal cutting and automotive body repair, our catalogue brings together equipment for a range of workshop needs. Looking for a product or have a question? <a href="#contact">Get in touch with us</a>—we’ll be glad to help.</p>
          </div>
          <div className="shop-intro-language" lang="kn">
            <h2>{business.nameKn} ಮಳಿಗೆಗೆ ಸ್ವಾಗತ</h2>
            <p className="shop-intro-lead">ಮಂಗಳೂರಿನ ನಿಮ್ಮ ಯಂತ್ರೋಪಕರಣಗಳು ಮತ್ತು ಉಪಕರಣಗಳ ಮಳಿಗೆ.</p>
            <p>ಬ್ಯಾಟರಿ ಪರೀಕ್ಷೆ ಮತ್ತು ಚಾರ್ಜಿಂಗ್‌ನಿಂದ ಹಿಡಿದು ಲೋಹ ಕತ್ತರಿಸುವಿಕೆ ಹಾಗೂ ವಾಹನದ ಬಾಡಿ ರಿಪೇರಿ ಉಪಕರಣಗಳವರೆಗೆ, ನಮ್ಮ ಕ್ಯಾಟಲಾಗ್‌ನಲ್ಲಿ ವಿವಿಧ ಯಂತ್ರೋಪಕರಣಗಳು ಮತ್ತು ಉಪಕರಣಗಳಿವೆ. ಉತ್ಪನ್ನಗಳ ಬಗ್ಗೆ ವಿಚಾರಿಸಲು <a href="#contact">ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ</a>—ಸಹಾಯ ಮಾಡಲು ನಮಗೆ ಸಂತೋಷ.</p>
          </div>
        </div>
      </section>

      <ProductPreview />

      <section id="about" className="about section-space" aria-labelledby="about-title" tabIndex={-1}>
        <div className="shell" data-scroll-reveal>
          <div className="about-heading">
            <p className="section-label">About us</p>
            <h2 id="about-title" className="section-title">Our story</h2>
            <p className="section-title-kn" lang="kn">ನಮ್ಮ ಕಥೆ</p>
          </div>
          <div className="about-inner">
            <div className="about-copy">
              <p>{business.name} opened in Kankanady, Mangalore, in {business.established}. Also known as <strong>{business.shopName}</strong>, our shop serves customers from Kankanady and across Mangalore.</p>
              <p>We deal in high-pressure water pumps, power tools and air compressors. You’ll find us at Shree Complex near Taj Motor Showroom. If you have a question about equipment, give us a call or stop by the shop.</p>
            </div>
            <div className="about-copy" lang="kn">
              <p>{business.established}ರಲ್ಲಿ ಮಂಗಳೂರಿನ ಕಂಕನಾಡಿಯಲ್ಲಿ {business.nameKn} ಮಳಿಗೆ ಆರಂಭವಾಯಿತು. <strong>{business.shopNameKn}</strong> ಎಂದೂ ಪರಿಚಿತವಾಗಿರುವ ನಮ್ಮ ಮಳಿಗೆಗೆ ಕಂಕನಾಡಿ ಮತ್ತು ಮಂಗಳೂರಿನ ಇತರ ಭಾಗಗಳಿಂದ ಗ್ರಾಹಕರು ಬರುತ್ತಾರೆ.</p>
              <p>ನಾವು ಹೆಚ್ಚಿನ ಒತ್ತಡದ ನೀರಿನ ಪಂಪುಗಳು, ಪವರ್ ಟೂಲ್ಸ್ ಮತ್ತು ಏರ್ ಕಂಪ್ರೆಸರ್‌ಗಳನ್ನು ಮಾರಾಟ ಮಾಡುತ್ತೇವೆ. ನಮ್ಮ ಮಳಿಗೆ ತಾಜ್ ಮೋಟಾರ್ ಶೋರೂಮ್ ಹತ್ತಿರದ ಶ್ರೀ ಕಾಂಪ್ಲೆಕ್ಸ್‌ನಲ್ಲಿದೆ. ಉಪಕರಣಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ ನಮಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಮಳಿಗೆಗೆ ಭೇಟಿ ನೀಡಿ.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="location" className="location section-space" aria-labelledby="location-title" tabIndex={-1}>
        <div className="shell location-inner" data-scroll-reveal>
          <div className="location-copy">
            <p className="section-label">Location</p>
            <h2 id="location-title" className="section-title">Visit our shop</h2>
            <p className="section-title-kn" lang="kn">ನಮ್ಮ ಮಳಿಗೆಗೆ ಭೇಟಿ ನೀಡಿ</p>
            <div className="location-address flex items-start gap-3">
              <Icon name="pin" />
              <div>
                <ShopAddress />
                <div className="shop-hours">
                  <p><strong>Opening hours</strong><br />{business.hours}<br />Sunday closed</p>
                  <p lang="kn"><strong>ಮಳಿಗೆಯ ಸಮಯ</strong><br />{business.hoursKn}<br />ಭಾನುವಾರ ಮಳಿಗೆ ಮುಚ್ಚಿರುತ್ತದೆ</p>
                </div>
              </div>
            </div>
            <a className="button button-primary" href={business.directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
          <figure className="location-frame">
            <img
              className="location-photo"
              src={assetUrl(business.images.storefront)}
              alt="Blue Beetech Machine Tools sign above the Beetech Enterprises shop entrance"
              width="1139"
              height="1162"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section id="contact" className="contact section-space" aria-labelledby="contact-title" tabIndex={-1}>
        <div className="shell" data-scroll-reveal>
          <p className="section-label">Contact</p>
          <h2 id="contact-title" className="section-title">Get in touch</h2>
          <p className="section-title-kn" lang="kn">ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ</p>
          <div className="contact-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="contact-item">
              <Icon name="phone" />
              <h3>Call the shop <span className="contact-label-kn" lang="kn">ಮಳಿಗೆಗೆ ಕರೆ ಮಾಡಿ</span></h3>
              <ul>
                {business.phones.map((number) => (
                  <li key={number}><a href={`tel:+91${number}`}>+91 {number.slice(0, 5)} {number.slice(5)}</a></li>
                ))}
              </ul>
            </div>
            <div className="contact-item">
              <Icon name="mail" />
              <h3>Email <span className="contact-label-kn" lang="kn">ಇಮೇಲ್</span></h3>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </div>
            <div className="contact-item">
              <Icon name="pin" />
              <h3>Shop address <span className="contact-label-kn" lang="kn">ಮಳಿಗೆಯ ವಿಳಾಸ</span></h3>
              <ShopAddress />
            </div>
          </div>
          <div className="contact-listings">
            <h3 className="font-bold">Business listings <span className="contact-label-kn" lang="kn">ಆನ್‌ಲೈನ್ ವ್ಯವಹಾರ ಪಟ್ಟಿಗಳು</span></h3>
            <ul className="contact-directory-links">
              <li>
                <a href={business.justdialUrl} target="_blank" rel="noopener noreferrer">
                  View on Justdial<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={business.indiaMartUrl} target="_blank" rel="noopener noreferrer">
                  View on IndiaMART<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}

export default App
