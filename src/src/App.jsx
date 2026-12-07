
import React, { useState } from 'react';

const services = [
  { name: 'Hair Styling', price: '₦15,000', icon: '💇🏽‍♀️', desc: 'Beautiful styles for every occasion.' },
  { name: 'Braids & Wigs', price: '₦25,000', icon: '✨', desc: 'Gorgeous braids and flawless wig installations.' },
  { name: 'Nail Care', price: '₦10,000', icon: '💅🏽', desc: 'Elegant manicures, pedicures and nail art.' },
  { name: 'Makeup', price: '₦20,000', icon: '💄', desc: 'Soft glam and breathtaking makeup looks.' },
  { name: 'Facials & Skincare', price: '₦15,000', icon: '🧖🏽‍♀️', desc: 'Refresh, nourish and glow.' },
  { name: 'Lash Extensions', price: '₦12,000', icon: '👁️', desc: 'Beautiful lashes that elevate your look.' },
  { name: 'Waxing', price: '₦8,000', icon: '🌸', desc: 'Smooth skin and gentle care.' }
];

const photos = [
  'photo-1522337360788-8b13dee7a37e',
  'photo-1487412720507-e7ab37603c6f',
  'photo-1512496015851-a90fb38ba796',
  'photo-1524250502761-1ac6f2e30d43',
  'photo-1596462502278-27bfdc403348',
  'photo-1515377905703-c4788e51af15'
];

const imageUrl = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [booking, setBooking] = useState({
    name: '', phone: '', email: '', service: '', date: '', time: ''
  });
  const [message, setMessage] = useState('');

  const update = (e) => {
    setBooking({ ...booking, [e.target.name]: e.target.value });
  };

  const submitBooking = (e) => {
    e.preventDefault();
    const text = `Hello Glam by Goodie! I would like to book an appointment.%0AName: ${encodeURIComponent(booking.name)}%0APhone: ${encodeURIComponent(booking.phone)}%0AEmail: ${encodeURIComponent(booking.email)}%0AService: ${encodeURIComponent(booking.service)}%0ADate: ${encodeURIComponent(booking.date)}%0ATime: ${encodeURIComponent(booking.time)}`;
    setMessage('Your booking request is ready. Please send it through WhatsApp to confirm your appointment.');
    window.open(`https://wa.me/2348131525128?text=${text}`, '_blank');
  };

  const nav = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Services', '#services'],
    ['Gallery', '#gallery'],
    ['Contact', '#contact']
  ];

  return (
    <div className="glam-site">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; font-family: 'DM Sans', sans-serif; }
        .glam-site { color: #24334d; background: #fbf8f0; overflow: hidden; }
        .glam-site h1,.glam-site h2,.glam-site h3 { font-family: 'Playfair Display', serif; }
        .container { width: min(1120px, 90%); margin: auto; }
        .topbar { background: #172c4b; color: #f4dfaa; text-align: center; padding: 9px; font-size: 12px; letter-spacing: 1px; }
        .navbar { background: #fbf8f0; display: flex; justify-content: space-between; align-items: center; padding: 17px 5%; position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 15px #172c4b12; }
        .brand { font-family: 'Playfair Display',serif; font-size: 25px; color: #172c4b; font-weight: 700; }
        .brand span { color: #bd944c; }
        .navlinks { display: flex; gap: 27px; align-items: center; }
        .navlinks a { text-decoration: none; color: #24334d; font-size: 13px; }
        .navlinks a:hover { color: #bd944c; }
        .btn { display: inline-block; background: #bd944c; color: white; border: 0; padding: 14px 24px; text-decoration: none; cursor: pointer; font-weight: 600; font-size: 13px; border-radius: 3px; }
        .btn:hover { background: #987333; }
        .menu-btn { display: none; background: none; border: 0; font-size: 25px; color: #172c4b; }
        .hero { min-height: 590px; display: flex; align-items: center; background: linear-gradient(90deg,#132744eF 0%,#132744b5 48%,#13274425 100%),url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1800&q=90') center/cover; color: white; }
        .hero-content { max-width: 620px; padding: 85px 0; }
        .eyebrow { color: #d8b66e; text-transform: uppercase; letter-spacing: 3px; font-size: 11px; font-weight: 700; }
        .hero h1 { font-size: clamp(42px,7vw,75px); line-height: 1.08; margin: 20px 0; }
        .hero p { line-height: 1.9; max-width: 480px; color: #f2eee7; font-size: 15px; margin-bottom: 30px; }
        .section { padding: 85px 0; }
        .section-title { text-align: center; margin-bottom: 45px; }
        .section-title h2 { font-size: clamp(30px,5vw,43px); margin: 12px 0; color: #172c4b; }
        .section-title p { color: #777; font-size: 14px; line-height: 1.8; }
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 55px; align-items: center; }
        .about-img { width: 100%; height: 450px; object-fit: cover; border-radius: 3px; }
        .about-copy h2 { font-size: 42px; color: #172c4b; line-height: 1.2; }
        .about-copy p { color: #6d6d6d; line-height: 1.9; font-size: 14px; }
        .services-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
        .service-card { background: white; padding: 30px 23px; border: 1px solid #eee5d5; transition: .2s; }
        .service-card:hover { transform: translateY(-5px); box-shadow: 0 12px 25px #172c4b12; }
        .service-icon { font-size: 29px; }
        .service-card h3 { color: #172c4b; font-size: 22px; margin: 16px 0 8px; }
        .service-card p { color: #777; font-size: 13px; line-height: 1.7; min-height: 43px; }
        .price { color: #b58a3e; font-weight: 700; font-size: 15px; }
        .gallery-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
        .gallery-grid img { width: 100%; height: 290px; object-fit: cover; }
        .booking-section { background: #172c4b; color: white; }
        .booking-section .section-title h2 { color: white; }
        .booking-section .section-title p { color: #d8dce4; }
        .booking-form { max-width: 760px; margin: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 17px; }
        .booking-form label { display: block; font-size: 12px; color: #f1dfb8; margin-bottom: 8px; }
        .booking-form input,.booking-form select { width: 100%; padding: 14px; border: 1px solid #52627a; background: #213957; color: white; border-radius: 3px; outline: none; }
        .booking-form input:focus,.booking-form select:focus { border-color: #d2ad65; }
        .booking-form option { color: #172c4b; }
        .full { grid-column: 1/-1; }
        .booking-form button { width: 100%; }
        .notice { color: #f4dfaa; font-size: 13px; line-height: 1.7; }
        .reviews { display: grid; grid-template-columns: repeat(3,1fr); gap: 18px; }
        .review { background: white; padding: 27px; border: 1px solid #eee5d5; }
        .review .stars { color: #bd944c; letter-spacing: 3px; }
        .review p { color: #666; line-height: 1.8; font-size: 14px; }
        .review h4 { color: #172c4b; margin-bottom: 0; }
        .faq { max-width: 760px; margin: auto; }
        .faq details { background: white; border-bottom: 1px solid #e9dfce; padding: 19px; }
        .faq summary { cursor: pointer; color: #172c4b; font-weight: 600; }
        .faq p { color: #777; font-size: 14px; line-height: 1.8; }
        .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 35px; }
        .contact-card { background: white; padding: 30px; }
        .contact-card p { color: #666; line-height: 2; font-size: 14px; overflow-wrap: anywhere; }
        .contact-card a { color: #987333; }
        footer { background: #10223c; color: #e9e1d2; text-align: center; padding: 35px 15px; font-size: 13px; line-height: 2; }
        footer strong { font-family: 'Playfair Display',serif; font-size: 23px; color: #e0bd75; }
        @media(max-width:750px) {
          .navbar { padding: 15px 5%; }
          .menu-btn { display: block; }
          .navlinks { display: none; position: absolute; top: 65px; left: 0; width: 100%; background: #fbf8f0; padding: 22px 5%; flex-direction: column; align-items: flex-start; gap: 20px; box-shadow: 0 10px 15px #0001; }
          .navlinks.open { display: flex; }
          .navlinks .btn { width: 100%; text-align: center; }
          .hero { min-height: 520px; background-position: 60% center; }
          .hero-content { padding: 65px 0; }
          .about-grid,.contact-grid { grid-template-columns: 1fr; gap: 28px; }
          .about-img { height: 330px; }
          .services-grid { grid-template-columns: 1fr 1fr; }
          .gallery-grid { grid-template-columns: 1fr 1fr; }
          .gallery-grid img { height: 210px; }
          .reviews { grid-template-columns: 1fr; }
          .section { padding: 65px 0; }
        }
        @media(max-width:430px) {
          .services-grid { grid-template-columns: 1fr; }
          .booking-form { grid-template-columns: 1fr; }
          .booking-form .full { grid-column: auto; }
          .brand { font-size: 22px; }
        }
      `}</style>

      <div className="topbar">BEAUTY • ELEGANCE • CONFIDENCE &nbsp; | &nbsp; PORT HARCOURT, NIGERIA</div>

      <header className="navbar">
        <div className="brand">Glam by <span>Goodie</span></div>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
        <nav className={`navlinks ${menuOpen ? 'open' : ''}`}>
          {nav.map(([label, link]) => (
            <a key={label} href={link} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="btn" href="#booking" onClick={() => setMenuOpen(false)}>Book Appointment</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <div className="eyebrow">Welcome to Glam by Goodie</div>
            <h1>Where Beauty Meets Elegance.</h1>
            <p>Discover a beauty experience designed to make you look radiant, feel confident and celebrate the most beautiful version of yourself.</p>
            <a className="btn" href="#booking">BOOK YOUR EXPERIENCE &nbsp; →</a>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container about-grid">
          <img className="about-img" src={imageUrl('photo-1487412720507-e7ab37603c6f')} alt="Beauty portrait" />
          <div className="about-copy">
            <div className="eyebrow">A little about us</div>
            <h2>Your Beauty. Our Passion.</h2>
            <p>At Glam by Goodie, we believe beauty is more than appearance. It is confidence, self-expression and the joy of feeling your best.</p>
            <p>Our mission is to provide a welcoming beauty experience, thoughtful care and beautiful results that leave every client feeling special.</p>
            <p>From hair and makeup to nails and skincare, we bring elegance and attention to detail to every service.</p>
            <a className="btn" href="#services">EXPLORE OUR SERVICES</a>
          </div>
        </div>
      </section>

      <section className="section" id="services" style={{background:'#f3eee3'}}>
        <div className="container">
          <div className="section-title">
            <div className="eyebrow">What we offer</div>
            <h2>Our Beauty Services</h2>
            <p>A little luxury, a lot of confidence. Find the perfect treatment for you.</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.name}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.name}</h3>
                <p>{service.desc}</p>
                <div className="price">From {service.price}</div>
              </article>
            ))}
          </div>
          <p style={{textAlign:'center',fontSize:12,color:'#888',marginTop:25}}>Prices shown are sample starting prices and can be updated to your actual price list.</p>
        </div>
      </section>

      <section className="section" id="gallery">
        <div className="container">
          <div className="section-title">
            <div className="eyebrow">The beauty gallery</div>
            <h2>A Glimpse of Glamour</h2>
            <p>Beautiful moments, inspiring looks and a touch of luxury.</p>
          </div>
          <div className="gallery-grid">
            {photos.map((photo, index) => (
              <img key={photo} src={imageUrl(photo)} alt={`Beauty inspiration ${index + 1}`} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section className="section booking-section" id="booking">
        <div className="container">
          <div className="section-title">
            <div className="eyebrow">Your moment starts here</div>
            <h2>Book an Appointment</h2>
            <p>Complete the form and send your appointment request to us on WhatsApp.</p>
          </div>
          <form className="booking-form" onSubmit={submitBooking}>
            <div>
              <label>Full Name *</label>
              <input name="name" value={booking.name} onChange={update} placeholder="Your full name" required />
            </div>
            <div>
              <label>Phone Number *</label>
              <input name="phone" type="tel" value={booking.phone} onChange={update} placeholder="Your phone number" required />
            </div>
            <div>
              <label>Email Address</label>
              <input name="email" type="email" value={booking.email} onChange={update} placeholder="Your email address" />
            </div>
            <div>
              <label>Select a Service *</label>
              <select name="service" value={booking.service} onChange={update} required>
                <option value="">Choose a service</option>
                {services.map(s => <option key={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label>Preferred Date *</label>
              <input type="date" name="date" min={new Date().toISOString().split('T')[0]} value={booking.date} onChange={update} required />
            </div>
            <div>
              <label>Preferred Time *</label>
              <select name="time" value={booking.time} onChange={update} required>
                <option value="">Choose a time</option>
                {['9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="full">
              <button className="btn" type="submit">SEND BOOKING REQUEST ON WHATSAPP →</button>
              {message && <p className="notice">{message}</p>}
            </div>
          </form>
        </div>
      </section>

      <section className="section" style={{background:'#f3eee3'}}>
        <div className="container">
          <div className="section-title">
            <div className="eyebrow">Kind words</div>
            <h2>Love From Our Clients</h2>
            <p>Every visit should leave you feeling beautiful and appreciated.</p>
          </div>
          <div className="reviews">
            {[
              ['The experience was lovely! I felt welcomed and the attention to detail was amazing.','A Happy Client'],
              ['Beautiful service and such a relaxing experience. I absolutely loved my look!','A Glam Client'],
              ['Professional, friendly and so much care. I will definitely be coming back.','A Valued Client']
            ].map(([review, name]) => (
              <article className="review" key={name}>
                <div className="stars">★★★★★</div>
                <p>“{review}”</p>
                <h4>{name}</h4>
              </article>
            ))}
          </div>
          <p style={{textAlign:'center',fontSize:12,color:'#888'}}>Sample testimonials: replace with genuine client reviews.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <div className="eyebrow">Need to know?</div>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq">
            <details><summary>How do I book an appointment?</summary><p>Fill in the booking form on this website and send your request through WhatsApp. We will respond to confirm availability.</p></details>
            <details><summary>Do I need to book ahead?</summary><p>We recommend booking ahead so we can plan your preferred service and time.</p></details>
            <details><summary>Can I enquire about service prices?</summary><p>Yes. Send us a WhatsApp message for details and current prices.</p></details>
            <details><summary>Where are you located?</summary><p>We are located at No. 2 Arthur Nzerine Street, Igbogo Road, Choba, Port Harcourt.</p></details>
          </div>
        </div>
      </section>

      <section className="section" id="contact" style={{background:'#f3eee3'}}>
        <div className="container">
          <div className="section-title">
            <div className="eyebrow">We would love to hear from you</div>
            <h2>Visit or Contact Us</h2>
            <p>Let's make your next beauty moment unforgettable.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-card">
              <h3>Get in Touch</h3>
              <p>📍 No. 2 Arthur Nzerine Street, Igbogo Road, Choba, Port Harcourt.</p>
              <p>📞 <a href="tel:08131525128">08131525128</a></p>
              <p>✉️ <a href="mailto:goodluckugochionyeche@gmail.com">goodluckugochionyeche@gmail.com</a></p>
              <a className="btn" href="https://wa.me/2348131525128" target="_blank" rel="noreferrer">CHAT WITH US ON WHATSAPP</a>
            </div>
            <div className="contact-card">
              <h3>Opening Hours</h3>
              <p>Monday – Friday: 9:00 AM – 6:00 PM</p>
              <p>Saturday: 9:00 AM – 6:00 PM</p>
              <p>Sunday: By appointment</p>
              <p style={{color:'#987333'}}>Please contact us to confirm availability before visiting.</p>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <strong>Glam by Goodie</strong>
        <p>Where Beauty Meets Elegance.</p>
        <p>© {new Date().getFullYear()} Glam by Goodie. All rights reserved.</p>
      </footer>
    </div>
  );
}
