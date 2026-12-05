function SocialIcon({ name }) {
  if (name === 'Facebook') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h2.7l.4-3.1H14V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3.1h2.6v8H14Z" /></svg>;
  if (name === 'Twitter') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 6.2c-.7.3-1.4.5-2.2.6a3.8 3.8 0 0 0 1.7-2.1c-.7.4-1.5.7-2.4.9a3.7 3.7 0 0 0-6.4 2.5c0 .3 0 .6.1.9a10.6 10.6 0 0 1-7.7-3.9 3.7 3.7 0 0 0 1.2 5 3.7 3.7 0 0 1-1.7-.5v.1a3.7 3.7 0 0 0 3 3.6 3.8 3.8 0 0 1-1.7.1 3.7 3.7 0 0 0 3.5 2.6A7.5 7.5 0 0 1 3 17.2a10.6 10.6 0 0 0 16.3-8.9v-.5c.7-.5 1.3-1 1.7-1.6Z" /></svg>;
  if (name === 'Pinterest') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-3.3 17.4c0-.7 0-1.6.2-2.4l1.2-5.2s-.3-.6-.3-1.4c0-1.3.8-2.3 1.8-2.3.8 0 1.2.6 1.2 1.4 0 .8-.5 2-.8 3.1-.2.9.4 1.6 1.3 1.6 1.6 0 2.8-1.7 2.8-4.2 0-2.2-1.6-3.7-3.8-3.7-2.6 0-4.2 2-4.2 4 0 .8.3 1.7.7 2.2.1.2.2.3.1.5l-.3 1c-.1.3-.2.4-.5.2-1.1-.5-1.7-2.1-1.7-3.4 0-2.8 2-5.4 5.8-5.4 3 0 5.4 2.1 5.4 5 0 3-1.9 5.5-4.5 5.5-.9 0-1.8-.5-2.1-1.1l-.6 2.4c-.2.9-.8 1.8-1.2 2.5A9 9 0 1 0 12 3Z" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.7" cy="6.6" r=".8" className="eco-insta-dot" /></svg>;
}

const columns = [
  { title: 'My Account', links: ['My Account', 'Order History', 'Shopping Cart', 'Wishlist'] },
  { title: 'Helps', links: ['Contact', 'Faqs', 'Terms & Condition', 'Privacy Policy'] },
  { title: 'Proxy', links: ['About', 'Shop', 'Product', 'Track Order'] },
  { title: 'Categories', links: ['Vegetables'] },
];

export default function EcobazarFooter({ onSubscribe = (_email: string) => {} }: { onSubscribe?: (email: string) => void }) {
  function handleSubscribe(event) {
    event.preventDefault();
     const email = new FormData(event.currentTarget).get('email')?.toString().trim();
    if (email) onSubscribe?.(email);
  }

  return (
    <footer className="eco-footer">
      <section className="eco-newsletter" id="blog">
        <div className="eco-newsletter-copy">
          <h2>Subscribe our Newsletter</h2>
          <p>Pellentesque eu nibh eget mauris congue mattis nec<br className="eco-desktop-break" /> ultrices lectus. Please subscribe to get our latest.</p>
        </div>
        <form className="eco-newsletter-form" onSubmit={handleSubscribe}>
          <input name="email" type="email" placeholder="Your email address" aria-label="Your email address" required />
          <button type="submit">Subscribe</button>
        </form>
        <div className="eco-socials" aria-label="Social media">
          {['Facebook', 'Twitter', 'Pinterest', 'Instagram'].map(name => <a href={`#${name.toLowerCase()}`} key={name} aria-label={name}><SocialIcon name={name} /></a>)}
        </div>
      </section>

      <section className="eco-footer-main">
        <div className="eco-footer-about" id="about">
          <p>Fresh vegetables selected for your everyday meals.</p>
          <div className="eco-footer-contact" id="contact"><a href="tel:+12195550114">(219) 555-0114</a><span>or</span><a href="mailto:Proxy@gmail.com">Proxy@gmail.com</a></div>
        </div>
        {columns.map(column => <div className="eco-footer-column" key={column.title}>
          <h3>{column.title}</h3>
          {column.links.map(link => <a href={`#${link.toLowerCase().replaceAll(' ', '-')}`} key={link}>{link}</a>)}
        </div>)}
      </section>

      <section className="eco-footer-bottom">
        <p>Fresh vegetables for your kitchen.</p>
        <div className="eco-payment-methods" aria-label="Accepted payment methods">
          <span className="eco-payment-apple">Pay</span><span className="eco-payment-visa">VISA</span><span className="eco-payment-discover">DISCOVER</span><span className="eco-payment-mc"><i /><b /></span><span className="eco-payment-secure">♙ Secure<br />Payment</span>
        </div>
      </section>
    </footer>
  );
}
