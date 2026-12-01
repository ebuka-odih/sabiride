import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { SocialIcon } from './Icons.jsx';
import { CONTACT, SOCIALS } from '../lib/site.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div>
            <Logo variant="footer" />
            <a href={`mailto:${CONTACT.email}`} className="f-first">{CONTACT.email}</a>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <p>{CONTACT.city}</p>
            <div className="soc">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.href} aria-label={`Sabi Ride on ${s.name}`} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h6>Products</h6>
            <Link to="/services#svc-rides">Rides</Link>
            <Link to="/services#svc-vip">VIP ride</Link>
            <Link to="/services#svc-dispatch">Dispatch</Link>
            <Link to="/services#svc-food">Food delivery</Link>
            <Link to="/services#svc-groceries">Groceries</Link>
            <Link to="/products">Our products</Link>
            <Link to="/products#sabi-cash-detail">Sabi Cash</Link>
          </div>
          <div>
            <h6>Company</h6>
            <Link to="/about">About us</Link>
            <Link to="/blog">News and updates</Link>
            <Link to="/drive">Drive or deliver</Link>
            <Link to="/about#contact">Contact</Link>
            <Link to="/signup">Sign up</Link>
          </div>
          <div>
            <h6>Legal</h6>
            <Link to="/terms">Terms and conditions</Link>
            <Link to="/privacy">Privacy policy</Link>
          </div>
        </div>
        <div className="fb">
          <span>© {new Date().getFullYear()} Sabi Ride. All rights reserved.</span>
          <div><span>Made in Abuja</span></div>
        </div>
      </div>
    </footer>
  );
}
