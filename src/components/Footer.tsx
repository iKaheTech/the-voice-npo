import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/content/site';

export default function Footer() {
  const { footer } = site;

  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link className="logo-plate" href="/" aria-label="The Voice NPO home">
              <Image src="/assets/logo.jpg" alt="The Voice NPO" width={420} height={420} />
            </Link>
            <ul className="links">
              {footer.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href={site.facebook} target="_blank" rel="noreferrer">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Contact us</h2>
            <address>
              <p>
                <strong>Address</strong>
                <br />
                <a
                  className="contact-link"
                  href={footer.contact.address.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View The Voice NPO address on Google Maps"
                >
                  <span className="address-line">{footer.contact.address.location}</span>
                  <span className="address-line">
                    {footer.contact.address.city}, {footer.contact.address.province}
                  </span>
                  <span className="address-line">
                    {footer.contact.address.postalCode}, {footer.contact.address.country}
                  </span>
                </a>
              </p>
              <p>
                <strong>Email</strong>
                <br />
                <a className="contact-link" href={`mailto:${footer.contact.email}`}>
                  {footer.contact.email}
                </a>
              </p>
              <p>
                <strong>Phone</strong>
                <br />
                <a className="contact-link" href="tel:+27601776462">
                  {footer.contact.phone}
                </a>
              </p>
            </address>
          </div>
        </div>
        <p className="legal">{footer.legal}</p>
      </div>
    </footer>
  );
}
