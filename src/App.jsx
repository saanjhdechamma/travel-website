import { useState, useEffect, useRef } from "react";

// ─── Embedded Styles ────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --sand: #F5EFE0;
      --sand-dark: #E8DEC8;
      --ink: #1A1410;
      --ink-soft: #3D2F22;
      --gold: #C9923A;
      --gold-light: #E8B86D;
      --teal: #2A6B6E;
      --teal-light: #3D9198;
      --cream: #FAF7F2;
      --rust: #B84C2A;
      --muted: #8C7B6E;
      --white: #FFFFFF;
      --shadow-sm: 0 2px 8px rgba(26,20,16,0.08);
      --shadow-md: 0 8px 32px rgba(26,20,16,0.12);
      --shadow-lg: 0 20px 60px rgba(26,20,16,0.18);
      --radius: 4px;
      --radius-lg: 12px;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--cream);
      color: var(--ink);
      font-size: 15px;
      line-height: 1.6;
    }

    h1,h2,h3,h4 { font-family: 'Cormorant Garamond', serif; line-height: 1.2; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--sand); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 3px; }

    /* Animations */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes shimmer {
      0%   { background-position: -200% 0; }
      100% { background-position:  200% 0; }
    }
    @keyframes pulse {
      0%,100% { opacity: 1; }
      50%      { opacity: 0.5; }
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to   { transform: translateX(0);    opacity: 1; }
    }

    .animate-fadeUp  { animation: fadeUp  0.5s ease both; }
    .animate-fadeIn  { animation: fadeIn  0.4s ease both; }
    .animate-slideIn { animation: slideIn 0.35s ease both; }

    /* Staggered children */
    .stagger > *:nth-child(1) { animation-delay: 0.05s; }
    .stagger > *:nth-child(2) { animation-delay: 0.12s; }
    .stagger > *:nth-child(3) { animation-delay: 0.19s; }
    .stagger > *:nth-child(4) { animation-delay: 0.26s; }
    .stagger > *:nth-child(5) { animation-delay: 0.33s; }
    .stagger > *:nth-child(6) { animation-delay: 0.40s; }

    /* Utilities */
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); }
  `}</style>
);

// ─── Mock Data ───────────────────────────────────────────────────────────────
const INITIAL_PACKAGES = [
  {
    id: 1, title: "Santorini Escape", location: "Greece", region: "Europe",
    price: 2499, duration: 7, rating: 4.9, reviews: 312,
    category: "Beach", available: 8, booked: 42,
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
    highlights: ["Caldera Views","Wine Tasting","Sunset Cruise"],
    description: "Perched on volcanic cliffs above the Aegean Sea, Santorini's white-washed villages and iconic blue domes await. Sip local Assyrtiko wine as the sun melts into the horizon.",
    services: ["Hotel","Flights","Transfers","Breakfast"],
    tag: "Bestseller"
  },
  {
    id: 2, title: "Kyoto Sakura Trail", location: "Japan", region: "Asia",
    price: 3199, duration: 10, rating: 4.8, reviews: 198,
    category: "Cultural", available: 5, booked: 31,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
    highlights: ["Temple Hopping","Tea Ceremony","Bamboo Grove"],
    description: "Walk beneath canopies of cherry blossoms, meditate in ancient Zen gardens, and experience the timeless art of the Japanese tea ceremony in the spiritual heart of Japan.",
    services: ["Ryokan","Flights","JR Pass","Guided Tours"],
    tag: "Seasonal"
  },
  {
    id: 3, title: "Patagonia Trek", location: "Chile", region: "South America",
    price: 3899, duration: 14, rating: 4.7, reviews: 87,
    category: "Adventure", available: 12, booked: 18,
    image: "https://images.unsplash.com/photo-1531761535209-180857e963b9?w=600&q=80",
    highlights: ["Torres del Paine","Glacier Hiking","Wildlife"],
    description: "At the bottom of the world, jagged granite spires pierce the sky above ancient glaciers. This is raw, elemental wilderness at its most dramatic.",
    services: ["Eco-Lodge","Trekking Gear","Guide","Meals"],
    tag: "Challenging"
  },
  {
    id: 4, title: "Marrakech Medina", location: "Morocco", region: "Africa",
    price: 1799, duration: 6, rating: 4.6, reviews: 244,
    category: "Cultural", available: 15, booked: 56,
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600&q=80",
    highlights: ["Souk Markets","Riads","Sahara Day Trip"],
    description: "Lose yourself in a labyrinth of spice-scented souks, ornate palaces, and hammams. A sensory feast where ancient trade routes still pulse with life.",
    services: ["Riad","Flights","Airport Transfer","Breakfast"],
    tag: "Popular"
  },
  {
    id: 5, title: "Maldives Overwater", location: "Maldives", region: "Asia",
    price: 4999, duration: 8, rating: 5.0, reviews: 521,
    category: "Beach", available: 3, booked: 89,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80",
    highlights: ["Overwater Bungalow","Snorkeling","Dolphin Watching"],
    description: "Your private overwater villa floats above a crystal lagoon. Step directly into turquoise waters teeming with manta rays and technicolor reef fish.",
    services: ["Overwater Villa","Seaplane Transfer","All-Inclusive","Spa"],
    tag: "Luxury"
  },
  {
    id: 6, title: "Banff Winter Wonder", location: "Canada", region: "North America",
    price: 2799, duration: 9, rating: 4.8, reviews: 163,
    category: "Adventure", available: 7, booked: 24,
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=600&q=80",
    highlights: ["Ice Skating","Skiing","Aurora Borealis"],
    description: "Frozen waterfalls, steaming hot springs, and the otherworldly shimmer of the Northern Lights paint the Canadian Rockies in pure magic.",
    services: ["Ski Lodge","Flights","Ski Pass","Breakfast"],
    tag: "Winter"
  },
  {
    id: 7, title: "Amalfi Coast Drive", location: "Italy", region: "Europe",
    price: 2199, duration: 7, rating: 4.7, reviews: 289,
    category: "Beach", available: 10, booked: 38,
    image: "https://images.unsplash.com/photo-1533606688076-b6f6a6dc74dc?w=600&q=80",
    highlights: ["Coastal Drive","Limoncello Tasting","Pompeii"],
    description: "Pastel-hued villages cling to dramatic cliffs above sapphire water. Drive the most scenic coastal road on earth, stopping for fresh seafood and cold Aperol Spritz.",
    services: ["Boutique Hotel","Car Rental","Breakfast","Guide"],
    tag: "Romantic"
  },
  {
    id: 8, title: "Bali Spiritual Retreat", location: "Indonesia", region: "Asia",
    price: 1599, duration: 10, rating: 4.6, reviews: 401,
    category: "Wellness", available: 20, booked: 71,
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600&q=80",
    highlights: ["Yoga Retreat","Rice Terraces","Temple Ceremonies"],
    description: "Rice terraces cascade down volcanic hillsides while incense drifts from thousand-year-old temples. Find your centre in the Island of the Gods.",
    services: ["Villa","Yoga Classes","Spa","Breakfast"],
    tag: "Wellness"
  },
];

const INITIAL_BOOKINGS = [
  { id: "BK001", packageId: 1, packageTitle: "Santorini Escape", customer: "Priya Sharma", email: "priya@email.com", date: "2025-06-15", travelers: 2, status: "Confirmed", total: 4998 },
  { id: "BK002", packageId: 5, packageTitle: "Maldives Overwater", customer: "James Okafor", email: "james@email.com", date: "2025-07-20", travelers: 2, status: "Pending", total: 9998 },
  { id: "BK003", packageId: 2, packageTitle: "Kyoto Sakura Trail", customer: "Mei-Ling Chen", email: "mei@email.com", date: "2025-04-05", travelers: 1, status: "Confirmed", total: 3199 },
  { id: "BK004", packageId: 3, packageTitle: "Patagonia Trek", customer: "Carlos Ruiz", email: "carlos@email.com", date: "2025-11-10", travelers: 4, status: "Pending", total: 15596 },
  { id: "BK005", packageId: 8, packageTitle: "Bali Spiritual Retreat", customer: "Sophie Laurent", email: "sophie@email.com", date: "2025-08-01", travelers: 1, status: "Cancelled", total: 1599 },
];

// ─── Utility components ───────────────────────────────────────────────────────

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span style={{ color: "#C9923A", fontSize: 13, letterSpacing: -1 }}>
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
};

const Badge = ({ label, variant = "default" }) => {
  const colors = {
    default: { bg: "#F5EFE0", color: "#8C7B6E" },
    gold:    { bg: "#F7EDD8", color: "#C9923A" },
    teal:    { bg: "#D6EEEF", color: "#2A6B6E" },
    rust:    { bg: "#F9E5DE", color: "#B84C2A" },
    green:   { bg: "#D6EDDC", color: "#2E7D32" },
  };
  const c = colors[variant] || colors.default;
  return (
    <span style={{
      display: "inline-block", padding: "2px 10px",
      borderRadius: 99, fontSize: 11, fontWeight: 600,
      letterSpacing: "0.06em", textTransform: "uppercase",
      background: c.bg, color: c.color
    }}>{label}</span>
  );
};

const Button = ({ children, variant = "primary", size = "md", onClick, disabled, style: sx }) => {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 8,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.55 : 1,
    border: "none", fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500, letterSpacing: "0.02em",
    transition: "all 0.2s ease", borderRadius: 4,
  };
  const sizes = { sm: { padding: "7px 16px", fontSize: 13 }, md: { padding: "11px 24px", fontSize: 14 }, lg: { padding: "14px 32px", fontSize: 15 } };
  const variants = {
    primary:   { background: "#C9923A", color: "#fff" },
    secondary: { background: "#1A1410", color: "#F5EFE0" },
    outline:   { background: "transparent", color: "#1A1410", border: "1.5px solid #1A1410" },
    ghost:     { background: "transparent", color: "#8C7B6E" },
    danger:    { background: "#B84C2A", color: "#fff" },
    teal:      { background: "#2A6B6E", color: "#fff" },
  };
  return (
    <button
      onClick={onClick} disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant], ...sx }}
      onMouseEnter={e => {
        if (!disabled) {
          if (variant === "primary") e.target.style.background = "#B07830";
          if (variant === "secondary") e.target.style.background = "#3D2F22";
          if (variant === "teal") e.target.style.background = "#1D4E50";
        }
      }}
      onMouseLeave={e => {
        if (!disabled && variants[variant]) e.target.style.background = variants[variant].background;
      }}
    >{children}</button>
  );
};

const Input = ({ label, value, onChange, type = "text", placeholder, options, ...rest }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    {label && <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C7B6E" }}>{label}</label>}
    {options ? (
      <select value={value} onChange={onChange} style={inputStyle} {...rest}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    ) : (
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} style={inputStyle} {...rest} />
    )}
  </div>
);

const inputStyle = {
  padding: "10px 14px", border: "1.5px solid #E0D6C8",
  borderRadius: 4, fontFamily: "'DM Sans', sans-serif",
  fontSize: 14, color: "#1A1410", background: "#FDFAF6",
  outline: "none", width: "100%",
  transition: "border-color 0.2s"
};

const Toast = ({ message, type, onClose }) => (
  <div className="animate-slideIn" style={{
    position: "fixed", bottom: 28, right: 28, zIndex: 9999,
    background: type === "success" ? "#2A6B6E" : type === "error" ? "#B84C2A" : "#1A1410",
    color: "#FAF7F2", padding: "14px 20px", borderRadius: 8,
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)", display: "flex",
    alignItems: "center", gap: 12, fontSize: 14, fontWeight: 500,
    minWidth: 280, maxWidth: 400
  }}>
    <span style={{ fontSize: 18 }}>{type === "success" ? "✓" : type === "error" ? "✕" : "ℹ"}</span>
    <span style={{ flex: 1 }}>{message}</span>
    <button onClick={onClose} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", opacity: 0.7, fontSize: 18, lineHeight: 1 }}>×</button>
  </div>
);

const Modal = ({ title, children, onClose, width = 560 }) => (
  <div className="animate-fadeIn" style={{
    position: "fixed", inset: 0, zIndex: 1000,
    background: "rgba(26,20,16,0.6)", backdropFilter: "blur(4px)",
    display: "flex", alignItems: "center", justifyContent: "center", padding: 20
  }} onClick={e => e.target === e.currentTarget && onClose()}>
    <div className="animate-fadeUp" style={{
      background: "#FAF7F2", borderRadius: 12, width: "100%", maxWidth: width,
      maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 80px rgba(0,0,0,0.25)"
    }}>
      <div style={{ padding: "24px 28px", borderBottom: "1px solid #E8DEC8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h3 style={{ fontSize: 22, fontWeight: 600 }}>{title}</h3>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 24, color: "#8C7B6E", lineHeight: 1 }}>×</button>
      </div>
      <div style={{ padding: 28 }}>{children}</div>
    </div>
  </div>
);

// ─── Nav ──────────────────────────────────────────────────────────────────────
const Nav = ({ page, setPage, cartCount }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 900,
      background: scrolled ? "rgba(250,247,242,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      boxShadow: scrolled ? "0 1px 0 #E0D6C8" : "none",
      padding: "0 40px", height: 68,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      transition: "all 0.3s ease"
    }}>
      <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 22, letterSpacing: -1, color: "#C9923A" }}>✦</span>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, color: scrolled ? "#1A1410" : "#FAF7F2", letterSpacing: "0.04em" }}>Wanderlust</span>
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {["home","packages","mood","about"].map(p => (
          <button key={p} onClick={() => setPage(p)} style={{
            background: "none", border: "none", cursor: "pointer",
            padding: "8px 16px", fontSize: 13, fontWeight: 500,
            letterSpacing: "0.06em", textTransform: "uppercase",
            color: page === p ? "#C9923A" : (scrolled ? "#3D2F22" : "#FAF7F2"),
            borderBottom: page === p ? "2px solid #C9923A" : "2px solid transparent",
            transition: "color 0.2s",
            position: "relative"
          }}>
            {p === "mood" ? "✦ Mood Match" : p}
            {p === "mood" && (
              <span style={{ position: "absolute", top: 2, right: -2, width: 6, height: 6, borderRadius: "50%", background: "#C9923A", display: "block" }} />
            )}
          </button>
        ))}
        <button onClick={() => setPage("admin")} style={{
          background: "none", border: "1.5px solid", cursor: "pointer",
          padding: "7px 18px", borderRadius: 4, fontSize: 12, fontWeight: 600,
          letterSpacing: "0.08em", textTransform: "uppercase", marginLeft: 8,
          borderColor: scrolled ? "#8C7B6E" : "rgba(250,247,242,0.5)",
          color: scrolled ? "#8C7B6E" : "rgba(250,247,242,0.8)",
          transition: "all 0.2s"
        }}>Admin</button>
        <button onClick={() => setPage("cart")} style={{
          position: "relative", background: "none", border: "none",
          cursor: "pointer", marginLeft: 8, fontSize: 20,
          color: scrolled ? "#1A1410" : "#FAF7F2"
        }}>
          🧳
          {cartCount > 0 && (
            <span style={{
              position: "absolute", top: -6, right: -6,
              background: "#C9923A", color: "#fff",
              borderRadius: 99, width: 18, height: 18,
              fontSize: 10, fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>{cartCount}</span>
          )}
        </button>
      </div>
    </nav>
  );
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
const Hero = ({ setPage }) => {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <div style={{ position: "relative", height: "100vh", minHeight: 600, overflow: "hidden" }}>
      {/* Background */}
      <div style={{
        position: "absolute", inset: 0,
        background: "url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800&q=80) center/cover",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(26,20,16,0.55) 0%, rgba(26,20,16,0.3) 50%, rgba(26,20,16,0.75) 100%)" }} />

      {/* Decorative lines */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(201,146,58,0.5), transparent)" }} />

      <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 20px" }}>
        <div className="animate-fadeUp">
          <div style={{ color: "#C9923A", fontSize: 12, fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 20 }}>
            ✦ &nbsp;The World Awaits &nbsp;✦
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(52px, 9vw, 96px)", fontWeight: 300, color: "#FAF7F2", lineHeight: 1, marginBottom: 12 }}>
            Travel Beyond<br /><em style={{ fontStyle: "italic", color: "#E8B86D" }}>Boundaries</em>
          </h1>
          <p style={{ color: "rgba(250,247,242,0.75)", fontSize: 17, maxWidth: 520, margin: "20px auto 40px", fontWeight: 300 }}>
            Curated journeys to the world's most extraordinary places. Every detail, perfectly crafted.
          </p>
        </div>

        {/* Search Bar */}
        <div className="animate-fadeUp" style={{ animationDelay: "0.2s", width: "100%", maxWidth: 640 }}>
          <div style={{
            display: "flex", background: "rgba(250,247,242,0.97)",
            borderRadius: 6, overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
          }}>
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && setPage("packages")}
              placeholder="Where do you want to go?"
              style={{ flex: 1, padding: "18px 24px", border: "none", background: "transparent", fontSize: 15, fontFamily: "'DM Sans', sans-serif", outline: "none", color: "#1A1410" }}
            />
            <button
              onClick={() => setPage("packages")}
              style={{ padding: "18px 28px", background: "#C9923A", border: "none", cursor: "pointer", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", transition: "background 0.2s" }}
              onMouseEnter={e => e.target.style.background = "#B07830"}
              onMouseLeave={e => e.target.style.background = "#C9923A"}
            >Explore</button>
          </div>
        </div>

        {/* Stats */}
        <div className="animate-fadeUp stagger" style={{ animationDelay: "0.35s", display: "flex", gap: 48, marginTop: 56 }}>
          {[["500+","Destinations"],["98%","Happy Travellers"],["12K+","Trips Booked"]].map(([n,l]) => (
            <div key={l} className="animate-fadeUp" style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 600, color: "#E8B86D" }}>{n}</div>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(250,247,242,0.6)", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: "rgba(250,247,242,0.5)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase" }}>
        <span>Scroll</span>
        <div style={{ width: 1, height: 32, background: "linear-gradient(to bottom, rgba(250,247,242,0.5), transparent)", animation: "pulse 1.5s ease infinite" }} />
      </div>
    </div>
  );
};

// ─── Package Card ─────────────────────────────────────────────────────────────
const PackageCard = ({ pkg, onView, onBook }) => {
  const [hovered, setHovered] = useState(false);
  const tagColors = { Bestseller: "gold", Luxury: "teal", Seasonal: "rust", Popular: "gold", Winter: "teal", Romantic: "rust", Wellness: "teal", Challenging: "rust" };

  return (
    <div
      className="animate-fadeUp"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff", borderRadius: 8,
        overflow: "hidden", cursor: "pointer",
        boxShadow: hovered ? "0 20px 50px rgba(26,20,16,0.16)" : "0 2px 12px rgba(26,20,16,0.08)",
        transform: hovered ? "translateY(-4px)" : "none",
        transition: "all 0.3s ease"
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: 220, overflow: "hidden" }} onClick={() => onView(pkg)}>
        <img src={pkg.image} alt={pkg.title} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.06)" : "scale(1)", transition: "transform 0.5s ease" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,20,16,0.5) 0%, transparent 50%)" }} />
        <div style={{ position: "absolute", top: 14, left: 14 }}>
          <Badge label={pkg.tag} variant={tagColors[pkg.tag] || "default"} />
        </div>
        <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(26,20,16,0.65)", color: "#FAF7F2", padding: "4px 10px", borderRadius: 99, fontSize: 12, fontWeight: 600 }}>
          {pkg.available} left
        </div>
        <div style={{ position: "absolute", bottom: 14, left: 14, right: 14, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ color: "#FAF7F2", fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, lineHeight: 1 }}>{pkg.title}</div>
            <div style={{ color: "rgba(250,247,242,0.8)", fontSize: 12, marginTop: 2 }}>📍 {pkg.location}</div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "18px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <StarRating rating={pkg.rating} />
            <span style={{ fontSize: 12, color: "#8C7B6E" }}>({pkg.reviews})</span>
          </div>
          <span style={{ fontSize: 12, color: "#8C7B6E" }}>⏱ {pkg.duration} days</span>
        </div>

        <p style={{ fontSize: 13, color: "#6B5A4E", lineHeight: 1.55, marginBottom: 14, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {pkg.description}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
          {pkg.highlights.map(h => (
            <span key={h} style={{ fontSize: 11, padding: "3px 9px", background: "#F5EFE0", color: "#6B5A4E", borderRadius: 99 }}>{h}</span>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontSize: 11, color: "#8C7B6E", display: "block" }}>from</span>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 600, color: "#C9923A" }}>${pkg.price.toLocaleString()}</span>
            <span style={{ fontSize: 11, color: "#8C7B6E" }}>/person</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="outline" size="sm" onClick={() => onView(pkg)}>Details</Button>
            <Button variant="primary" size="sm" onClick={() => onBook(pkg)}>Book Now</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Packages Page ────────────────────────────────────────────────────────────
const PackagesPage = ({ packages, onView, onBook }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [sort, setSort] = useState("popular");

  const categories = ["All", "Beach", "Cultural", "Adventure", "Wellness"];
  const regions = ["All", "Europe", "Asia", "Africa", "South America", "North America"];
  const priceRanges = [
    { value: "All", label: "Any Price" },
    { value: "0-2000", label: "Under $2,000" },
    { value: "2000-3000", label: "$2,000–$3,000" },
    { value: "3000-9999", label: "Over $3,000" },
  ];

  const filtered = packages
    .filter(p => {
      const q = search.toLowerCase();
      if (q && !p.title.toLowerCase().includes(q) && !p.location.toLowerCase().includes(q)) return false;
      if (category !== "All" && p.category !== category) return false;
      if (region !== "All" && p.region !== region) return false;
      if (priceRange !== "All") {
        const [min, max] = priceRange.split("-").map(Number);
        if (p.price < min || p.price > max) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "duration") return a.duration - b.duration;
      return b.booked - a.booked;
    });

  return (
    <div style={{ minHeight: "100vh", background: "#FAF7F2", paddingTop: 68 }}>
      {/* Header */}
      <div style={{ background: "#1A1410", padding: "56px 40px 48px", textAlign: "center" }}>
        <div style={{ color: "#C9923A", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 12 }}>✦ Curated Journeys</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(38px, 5vw, 60px)", fontWeight: 300, color: "#FAF7F2", marginBottom: 12 }}>
          Explore Our Packages
        </h1>
        <p style={{ color: "#8C7B6E", maxWidth: 480, margin: "0 auto" }}>
          {packages.length} carefully curated travel experiences — find yours below.
        </p>
      </div>

      {/* Filters */}
      <div style={{ background: "#fff", borderBottom: "1px solid #E8DEC8", padding: "20px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-end" }}>
            <div style={{ flex: "1 1 220px" }}>
              <Input label="Search" placeholder="Destination or package name…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div style={{ flex: "0 1 160px" }}>
              <Input label="Category" value={category} onChange={e => setCategory(e.target.value)} options={categories.map(c => ({ value: c, label: c }))} />
            </div>
            <div style={{ flex: "0 1 160px" }}>
              <Input label="Region" value={region} onChange={e => setRegion(e.target.value)} options={regions.map(r => ({ value: r, label: r }))} />
            </div>
            <div style={{ flex: "0 1 160px" }}>
              <Input label="Price" value={priceRange} onChange={e => setPriceRange(e.target.value)} options={priceRanges} />
            </div>
            <div style={{ flex: "0 1 160px" }}>
              <Input label="Sort By" value={sort} onChange={e => setSort(e.target.value)} options={[
                { value: "popular", label: "Most Popular" },
                { value: "rating", label: "Top Rated" },
                { value: "price-low", label: "Price: Low → High" },
                { value: "price-high", label: "Price: High → Low" },
                { value: "duration", label: "Shortest First" },
              ]} />
            </div>
            {(search || category !== "All" || region !== "All" || priceRange !== "All") && (
              <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setCategory("All"); setRegion("All"); setPriceRange("All"); }}>
                Clear filters ×
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 40px 80px" }}>
        <div style={{ marginBottom: 24, color: "#8C7B6E", fontSize: 13 }}>
          Showing <strong style={{ color: "#1A1410" }}>{filtered.length}</strong> packages
        </div>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#8C7B6E" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: "#3D2F22", marginBottom: 8 }}>No packages found</h3>
            <p>Try adjusting your search filters.</p>
          </div>
        ) : (
          <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 28 }}>
            {filtered.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} onView={onView} onBook={onBook} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Home Page ─────────────────────────────────────────────────────────────────
const HomePage = ({ packages, setPage, onView, onBook }) => {
  const featured = packages.filter(p => ["Bestseller","Luxury","Seasonal"].includes(p.tag)).slice(0, 3);
  return (
    <div>
      <Hero setPage={setPage} />

      {/* Featured */}
      <div style={{ padding: "80px 40px", background: "#FAF7F2" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ color: "#C9923A", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 12 }}>✦ Editor's Picks</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px,5vw,52px)", fontWeight: 300 }}>Featured Journeys</h2>
          </div>
          <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px,1fr))", gap: 28 }}>
            {featured.map(pkg => <PackageCard key={pkg.id} pkg={pkg} onView={onView} onBook={onBook} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Button variant="secondary" size="lg" onClick={() => setPage("packages")}>View All Packages →</Button>
          </div>
        </div>
      </div>

      {/* Mood Planner Teaser */}
      <div style={{ background: "linear-gradient(135deg, #1A1410 60%, #2A4040 100%)", padding: "72px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 320, height: 320, borderRadius: "50%", background: "rgba(42,107,110,0.15)" }} />
        <div style={{ position: "absolute", bottom: -40, left: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(201,146,58,0.1)" }} />
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 40, flexWrap: "wrap", position: "relative" }}>
          <div style={{ flex: "1 1 400px" }}>
            <div style={{ display: "inline-block", background: "rgba(201,146,58,0.15)", border: "1px solid rgba(201,146,58,0.35)", borderRadius: 99, padding: "4px 16px", fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#E8B86D", marginBottom: 18 }}>
              ✦ Our Unique Feature
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(30px,4vw,48px)", fontWeight: 300, color: "#FAF7F2", marginBottom: 14, lineHeight: 1.15 }}>
              Don't know where to go?<br /><em style={{ fontStyle: "italic", color: "#E8B86D" }}>Tell us how you feel.</em>
            </h2>
            <p style={{ color: "#8C7B6E", fontSize: 15, lineHeight: 1.7, marginBottom: 28, maxWidth: 460 }}>
              Our Mood-to-Destination Planner goes beyond filters. It reads your emotional state, vibes, budget, and travel party — then scores every destination against your life at this moment.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 32 }}>
              {[["🧠","Mood-aware"],["📊","4-axis score"],["💬","Why it fits"]].map(([e, l]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#C9923A" }}>
                  <span style={{ fontSize: 20 }}>{e}</span> <span style={{ color: "#8C7B6E" }}>{l}</span>
                </div>
              ))}
            </div>
            <Button variant="primary" size="lg" onClick={() => setPage("mood")}>Try the Mood Planner ✦</Button>
          </div>
          <div style={{ flex: "0 1 340px", display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { mood: "🪫 Burnt out", match: "Bali Spiritual Retreat", score: 94, color: "#5DCAA5" },
              { mood: "🌹 Romantic", match: "Santorini Escape", score: 91, color: "#E8B86D" },
              { mood: "⚡ Adventurous", match: "Patagonia Trek", score: 88, color: "#FAC775" },
            ].map((ex, i) => (
              <div key={i} style={{ background: "rgba(250,247,242,0.06)", border: "1px solid rgba(250,247,242,0.1)", borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ fontSize: 20 }}>{ex.mood.split(" ")[0]}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: "#6B5A4E", marginBottom: 2 }}>Feeling {ex.mood.split(" ").slice(1).join(" ")}?</div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "#FAF7F2" }}>{ex.match}</div>
                </div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, color: ex.color }}>{ex.score}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ background: "#1A1410", padding: "80px 40px", color: "#FAF7F2" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <div style={{ color: "#C9923A", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 14 }}>✦ Why Wanderlust</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(30px,4vw,46px)", fontWeight: 300, marginBottom: 48 }}>Travel, Elevated</h2>
          <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 40 }}>
            {[
              ["🗺️", "Expert Curation", "Every package is hand-selected by our destination specialists."],
              ["🏅", "Best Price Guarantee", "We match any comparable quote—no questions asked."],
              ["🔒", "Secure Bookings", "SSL-protected payments and instant confirmation."],
              ["📞", "24/7 Support", "Our travel advisors are available any time, anywhere."],
            ].map(([icon, title, desc]) => (
              <div key={title} className="animate-fadeUp" style={{ padding: "28px 20px", border: "1px solid rgba(201,146,58,0.2)", borderRadius: 8 }}>
                <div style={{ fontSize: 32, marginBottom: 14 }}>{icon}</div>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, marginBottom: 8, color: "#E8B86D" }}>{title}</h4>
                <p style={{ fontSize: 13, color: "#8C7B6E", lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div style={{ padding: "72px 40px", background: "#F5EFE0", textAlign: "center" }}>
        <div style={{ maxWidth: 540, margin: "0 auto" }}>
          <div style={{ color: "#C9923A", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 12 }}>✦ Stay Inspired</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 300, marginBottom: 12 }}>Get Travel Inspiration</h2>
          <p style={{ color: "#8C7B6E", marginBottom: 28 }}>Early access to deals, destination guides, and stories from the road.</p>
          <div style={{ display: "flex", gap: 0, maxWidth: 440, margin: "0 auto", borderRadius: 4, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
            <input placeholder="Your email address" style={{ ...inputStyle, borderRadius: 0, border: "none", flex: 1 }} />
            <Button variant="primary" style={{ borderRadius: 0 }}>Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Package Detail Modal ─────────────────────────────────────────────────────
const PackageDetail = ({ pkg, onClose, onBook }) => (
  <Modal title="" onClose={onClose} width={760}>
    <div style={{ marginTop: -28, marginLeft: -28, marginRight: -28, marginBottom: 24, borderRadius: "12px 12px 0 0", overflow: "hidden", height: 300 }}>
      <img src={pkg.image} alt={pkg.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
      <div>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 600 }}>{pkg.title}</h2>
        <div style={{ color: "#8C7B6E", marginTop: 4 }}>📍 {pkg.location} · {pkg.region}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, fontWeight: 600, color: "#C9923A" }}>${pkg.price.toLocaleString()}</div>
        <div style={{ fontSize: 12, color: "#8C7B6E" }}>per person · {pkg.duration} days</div>
      </div>
    </div>

    <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
      <StarRating rating={pkg.rating} />
      <span style={{ fontSize: 13, color: "#8C7B6E" }}>{pkg.reviews} reviews</span>
      <span style={{ fontSize: 13, color: "#2A6B6E", fontWeight: 600 }}>✓ {pkg.available} spots available</span>
    </div>

    <p style={{ color: "#4A3728", lineHeight: 1.7, marginBottom: 24 }}>{pkg.description}</p>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 28 }}>
      <div>
        <h4 style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C7B6E", marginBottom: 12 }}>Highlights</h4>
        {pkg.highlights.map(h => (
          <div key={h} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 14 }}>
            <span style={{ color: "#C9923A" }}>✦</span> {h}
          </div>
        ))}
      </div>
      <div>
        <h4 style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C7B6E", marginBottom: 12 }}>Included Services</h4>
        {pkg.services.map(s => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 14 }}>
            <span style={{ color: "#2A6B6E" }}>✓</span> {s}
          </div>
        ))}
      </div>
    </div>

    <div style={{ display: "flex", gap: 12 }}>
      <Button variant="secondary" onClick={onClose} style={{ flex: 1 }}>Close</Button>
      <Button variant="primary" size="lg" onClick={() => { onClose(); onBook(pkg); }} style={{ flex: 2 }}>Book This Journey →</Button>
    </div>
  </Modal>
);

// ─── Booking Modal ────────────────────────────────────────────────────────────
const BookingModal = ({ pkg, onClose, onConfirm }) => {
  const [form, setForm] = useState({ name: "", email: "", date: "", travelers: "1", notes: "" });
  const [step, setStep] = useState(1);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const total = pkg.price * parseInt(form.travelers || 1);
  const valid1 = form.name && form.email && form.date && form.travelers;

  return (
    <Modal title={`Book: ${pkg.title}`} onClose={onClose} width={520}>
      {/* Step indicator */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {[1, 2].map(s => (
          <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: step >= s ? "#C9923A" : "#E8DEC8", transition: "background 0.3s" }} />
        ))}
      </div>

      {step === 1 && (
        <div className="stagger animate-fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ padding: "14px 16px", background: "#F5EFE0", borderRadius: 6, borderLeft: "3px solid #C9923A" }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600 }}>{pkg.title}</div>
            <div style={{ fontSize: 13, color: "#8C7B6E", marginTop: 2 }}>📍 {pkg.location} · {pkg.duration} days</div>
          </div>
          <Input label="Full Name *" value={form.name} onChange={e => set("name", e.target.value)} placeholder="Your full name" />
          <Input label="Email Address *" type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="your@email.com" />
          <Input label="Travel Date *" type="date" value={form.date} onChange={e => set("date", e.target.value)} />
          <Input label="Number of Travellers *" value={form.travelers} onChange={e => set("travelers", e.target.value)} options={[1,2,3,4,5,6,7,8].map(n => ({ value: n, label: `${n} traveller${n>1?"s":""}` }))} />
          <Input label="Special Requests (optional)" value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="Dietary needs, accessibility, etc." />
          <Button variant="primary" size="lg" onClick={() => setStep(2)} disabled={!valid1} style={{ marginTop: 8 }}>
            Continue to Review →
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22 }}>Booking Summary</h3>
          <div style={{ background: "#F5EFE0", borderRadius: 8, padding: 20 }}>
            {[
              ["Package", pkg.title],
              ["Destination", pkg.location],
              ["Duration", `${pkg.duration} days`],
              ["Travel Date", form.date],
              ["Travellers", form.travelers],
              ["Guest Name", form.name],
              ["Email", form.email],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #E8DEC8", fontSize: 14 }}>
                <span style={{ color: "#8C7B6E" }}>{k}</span>
                <span style={{ fontWeight: 500 }}>{v}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0 0", fontSize: 18 }}>
              <span style={{ fontWeight: 600 }}>Total</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 600, color: "#C9923A" }}>${total.toLocaleString()}</span>
            </div>
          </div>
          {form.notes && <div style={{ fontSize: 13, color: "#8C7B6E", padding: "10px 14px", background: "#fff", borderRadius: 4, border: "1px solid #E8DEC8" }}>
            <strong>Notes:</strong> {form.notes}
          </div>}
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <Button variant="outline" onClick={() => setStep(1)} style={{ flex: 1 }}>← Back</Button>
            <Button variant="primary" size="lg" onClick={() => onConfirm({ ...form, total, packageId: pkg.id, packageTitle: pkg.title })} style={{ flex: 2 }}>
              Confirm Booking ✓
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};

// ─── Cart Page ────────────────────────────────────────────────────────────────
const CartPage = ({ cart, packages, onRemove, onBook }) => {
  const total = cart.reduce((sum, item) => sum + (item.total || 0), 0);
  if (cart.length === 0) return (
    <div style={{ minHeight: "100vh", paddingTop: 68, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, color: "#8C7B6E" }}>
      <div style={{ fontSize: 64 }}>🧳</div>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, color: "#3D2F22" }}>Your journey awaits</h2>
      <p>No bookings yet. Browse our packages to get started.</p>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", paddingTop: 80, padding: "80px 40px 60px", background: "#FAF7F2" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, marginBottom: 32 }}>Your Bookings</h1>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {cart.map((item, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 8, padding: 20, display: "flex", gap: 16, alignItems: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
              <img src={packages.find(p => p.id === item.packageId)?.image} alt="" style={{ width: 100, height: 70, objectFit: "cover", borderRadius: 6 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600 }}>{item.packageTitle}</div>
                <div style={{ fontSize: 12, color: "#8C7B6E", marginTop: 2 }}>
                  {item.date} · {item.travelers} traveller(s) · {item.name}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: "#C9923A", fontWeight: 600 }}>${item.total?.toLocaleString()}</div>
                <Badge label="Confirmed" variant="teal" />
              </div>
              <button onClick={() => onRemove(i)} style={{ background: "none", border: "none", cursor: "pointer", color: "#B84C2A", fontSize: 20, padding: 4 }}>×</button>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, padding: 24, background: "#1A1410", borderRadius: 8, color: "#FAF7F2", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 12, color: "#8C7B6E", letterSpacing: "0.1em", textTransform: "uppercase" }}>Total Value</div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, color: "#E8B86D", fontWeight: 600 }}>${total.toLocaleString()}</div>
          </div>
          <Button variant="primary" size="lg">Proceed to Payment →</Button>
        </div>
      </div>
    </div>
  );
};

// ─── About Page ───────────────────────────────────────────────────────────────
const AboutPage = () => (
  <div style={{ minHeight: "100vh", paddingTop: 68, background: "#FAF7F2" }}>
    <div style={{ height: 360, background: "url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1800&q=80) center/cover", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(26,20,16,0.55)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", color: "#FAF7F2" }}>
          <div style={{ color: "#C9923A", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 12 }}>✦ Our Story</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(40px,6vw,72px)", fontWeight: 300 }}>Born from a Love of Travel</h1>
        </div>
      </div>
    </div>
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "72px 40px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", marginBottom: 72 }}>
        <div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, fontWeight: 300, marginBottom: 20 }}>We believe travel changes everything.</h2>
          <p style={{ color: "#6B5A4E", lineHeight: 1.8, marginBottom: 16 }}>Wanderlust was founded in 2015 by two seasoned explorers who believed the best travel is deeply personal. We don't do cookie-cutter tours.</p>
          <p style={{ color: "#6B5A4E", lineHeight: 1.8 }}>Every package we offer has been personally vetted by our team — the hotels, guides, routes, and hidden gems that make a trip truly unforgettable.</p>
        </div>
        <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80" alt="Mountains" style={{ borderRadius: 8, width: "100%", height: 320, objectFit: "cover" }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, textAlign: "center" }}>
        {[["10+","Years of Experience"],["500+","Destinations"],["12,000+","Happy Travellers"]].map(([n,l]) => (
          <div key={l} style={{ padding: 32, background: "#fff", borderRadius: 8, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 600, color: "#C9923A" }}>{n}</div>
            <div style={{ fontSize: 13, color: "#8C7B6E", letterSpacing: "0.06em", textTransform: "uppercase", marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── Admin Panel ──────────────────────────────────────────────────────────────
const AdminPanel = ({ packages, setPackages, bookings, setBookings, showToast }) => {
  const [tab, setTab] = useState("dashboard");
  const [editPkg, setEditPkg] = useState(null);
  const [pkgForm, setPkgForm] = useState({});
  const [search, setSearch] = useState("");

  const stats = {
    totalBookings: bookings.length,
    confirmed: bookings.filter(b => b.status === "Confirmed").length,
    pending: bookings.filter(b => b.status === "Pending").length,
    revenue: bookings.filter(b => b.status !== "Cancelled").reduce((s, b) => s + b.total, 0),
  };

  const updateBookingStatus = (id, status) => {
    setBookings(bks => bks.map(b => b.id === id ? { ...b, status } : b));
    showToast(`Booking ${id} marked as ${status}`, "success");
  };

  const startEdit = (pkg) => {
    setEditPkg(pkg);
    setPkgForm({ ...pkg, highlights: pkg.highlights.join(", "), services: pkg.services.join(", ") });
  };

  const savePackage = () => {
    const updated = {
      ...pkgForm,
      price: Number(pkgForm.price),
      duration: Number(pkgForm.duration),
      available: Number(pkgForm.available),
      highlights: pkgForm.highlights.split(",").map(s => s.trim()).filter(Boolean),
      services: pkgForm.services.split(",").map(s => s.trim()).filter(Boolean),
    };
    setPackages(pkgs => pkgs.map(p => p.id === updated.id ? updated : p));
    setEditPkg(null);
    showToast("Package updated successfully", "success");
  };

  const deletePackage = (id) => {
    if (window.confirm("Delete this package?")) {
      setPackages(pkgs => pkgs.filter(p => p.id !== id));
      showToast("Package deleted", "error");
    }
  };

  const filteredBookings = bookings.filter(b =>
    !search || b.customer.toLowerCase().includes(search.toLowerCase()) ||
    b.packageTitle.toLowerCase().includes(search.toLowerCase()) ||
    b.id.toLowerCase().includes(search.toLowerCase())
  );

  const statusColor = { Confirmed: "teal", Pending: "gold", Cancelled: "rust" };

  return (
    <div style={{ minHeight: "100vh", background: "#F5EFE0", display: "flex" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: "#1A1410", color: "#FAF7F2", padding: "24px 0", display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 800 }}>
        <div style={{ padding: "12px 24px 28px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ color: "#C9923A", fontSize: 18, letterSpacing: "0.04em", fontFamily: "'Cormorant Garamond', serif" }}>✦ Wanderlust</div>
          <div style={{ fontSize: 11, color: "#6B5A4E", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>Admin Console</div>
        </div>
        <nav style={{ padding: "16px 0", flex: 1 }}>
          {[
            ["dashboard", "📊", "Dashboard"],
            ["bookings",  "📋", "Bookings"],
            ["packages",  "✈️",  "Packages"],
          ].map(([id, icon, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              display: "flex", alignItems: "center", gap: 12,
              width: "100%", padding: "12px 24px", background: tab === id ? "rgba(201,146,58,0.15)" : "none",
              border: "none", color: tab === id ? "#E8B86D" : "#8C7B6E", cursor: "pointer",
              fontSize: 14, fontFamily: "'DM Sans', sans-serif",
              borderLeft: tab === id ? "3px solid #C9923A" : "3px solid transparent",
              transition: "all 0.15s"
            }}>{icon} {label}</button>
          ))}
        </nav>
        <div style={{ padding: "20px 24px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ fontSize: 12, color: "#6B5A4E" }}>Logged in as</div>
          <div style={{ fontSize: 13, color: "#FAF7F2", fontWeight: 500, marginTop: 2 }}>Admin User</div>
        </div>
      </div>

      {/* Main */}
      <div style={{ marginLeft: 220, flex: 1, padding: 32 }}>
        <div style={{ maxWidth: 1100 }}>

          {/* Dashboard */}
          {tab === "dashboard" && (
            <div className="animate-fadeIn">
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, marginBottom: 8 }}>Dashboard</h1>
              <p style={{ color: "#8C7B6E", marginBottom: 32 }}>Overview of your travel business</p>

              {/* Stats Cards */}
              <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 36 }}>
                {[
                  { label: "Total Bookings", value: stats.totalBookings, icon: "📋", color: "#2A6B6E" },
                  { label: "Confirmed", value: stats.confirmed, icon: "✅", color: "#2E7D32" },
                  { label: "Pending", value: stats.pending, icon: "⏳", color: "#C9923A" },
                  { label: "Total Revenue", value: `$${stats.revenue.toLocaleString()}`, icon: "💰", color: "#B84C2A" },
                ].map(s => (
                  <div key={s.label} className="animate-fadeUp" style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", borderTop: `3px solid ${s.color}` }}>
                    <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 600, color: s.color }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: "#8C7B6E", letterSpacing: "0.06em", textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Recent Bookings */}
              <div style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, marginBottom: 20 }}>Recent Bookings</h3>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid #E8DEC8" }}>
                      {["ID","Package","Customer","Date","Total","Status"].map(h => (
                        <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C7B6E", fontWeight: 600 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.slice(0, 5).map(b => (
                      <tr key={b.id} style={{ borderBottom: "1px solid #F0E8DC" }}>
                        <td style={{ padding: "12px 12px", fontFamily: "monospace", color: "#8C7B6E" }}>{b.id}</td>
                        <td style={{ padding: "12px 12px", fontWeight: 500 }}>{b.packageTitle}</td>
                        <td style={{ padding: "12px 12px" }}>{b.customer}</td>
                        <td style={{ padding: "12px 12px", color: "#8C7B6E" }}>{b.date}</td>
                        <td style={{ padding: "12px 12px", fontFamily: "'Cormorant Garamond', serif", fontSize: 17, color: "#C9923A", fontWeight: 600 }}>${b.total.toLocaleString()}</td>
                        <td style={{ padding: "12px 12px" }}><Badge label={b.status} variant={statusColor[b.status]} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Bookings */}
          {tab === "bookings" && (
            <div className="animate-fadeIn">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
                <div>
                  <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38 }}>Bookings</h1>
                  <p style={{ color: "#8C7B6E", marginTop: 4 }}>Manage all customer reservations</p>
                </div>
                <div style={{ width: 280 }}>
                  <Input placeholder="Search bookings…" value={search} onChange={e => setSearch(e.target.value)} />
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 10, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: "#F5EFE0" }}>
                      {["Booking ID","Package","Customer","Date","Travellers","Total","Status","Actions"].map(h => (
                        <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C7B6E", fontWeight: 600 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map(b => (
                      <tr key={b.id} style={{ borderBottom: "1px solid #F0E8DC" }}>
                        <td style={{ padding: "14px 16px", fontFamily: "monospace", fontSize: 12, color: "#6B5A4E" }}>{b.id}</td>
                        <td style={{ padding: "14px 16px", fontWeight: 500 }}>{b.packageTitle}</td>
                        <td style={{ padding: "14px 16px" }}>
                          <div>{b.customer}</div>
                          <div style={{ fontSize: 11, color: "#8C7B6E" }}>{b.email}</div>
                        </td>
                        <td style={{ padding: "14px 16px", color: "#8C7B6E" }}>{b.date}</td>
                        <td style={{ padding: "14px 16px", textAlign: "center" }}>{b.travelers}</td>
                        <td style={{ padding: "14px 16px", fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: "#C9923A", fontWeight: 600 }}>${b.total.toLocaleString()}</td>
                        <td style={{ padding: "14px 16px" }}><Badge label={b.status} variant={statusColor[b.status]} /></td>
                        <td style={{ padding: "14px 16px" }}>
                          <div style={{ display: "flex", gap: 6 }}>
                            {b.status !== "Confirmed" && <Button variant="teal" size="sm" onClick={() => updateBookingStatus(b.id, "Confirmed")}>✓</Button>}
                            {b.status !== "Pending" && b.status !== "Cancelled" && <Button variant="outline" size="sm" onClick={() => updateBookingStatus(b.id, "Pending")}>⏳</Button>}
                            {b.status !== "Cancelled" && <Button variant="danger" size="sm" onClick={() => updateBookingStatus(b.id, "Cancelled")}>✕</Button>}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Packages Management */}
          {tab === "packages" && (
            <div className="animate-fadeIn">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
                <div>
                  <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38 }}>Packages</h1>
                  <p style={{ color: "#8C7B6E", marginTop: 4 }}>Manage travel packages and availability</p>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {packages.map(pkg => (
                  <div key={pkg.id} style={{ background: "#fff", borderRadius: 10, padding: 20, display: "flex", gap: 16, alignItems: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
                    <img src={pkg.image} alt={pkg.title} style={{ width: 120, height: 80, objectFit: "cover", borderRadius: 6, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600 }}>{pkg.title}</span>
                        <Badge label={pkg.tag} variant="gold" />
                      </div>
                      <div style={{ fontSize: 13, color: "#8C7B6E" }}>📍 {pkg.location} · {pkg.duration} days · {pkg.category}</div>
                    </div>
                    <div style={{ textAlign: "center", padding: "0 20px" }}>
                      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 600, color: "#C9923A" }}>${pkg.price.toLocaleString()}</div>
                      <div style={{ fontSize: 11, color: "#8C7B6E" }}>per person</div>
                    </div>
                    <div style={{ textAlign: "center", padding: "0 20px" }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color: pkg.available <= 5 ? "#B84C2A" : "#2A6B6E" }}>{pkg.available}</div>
                      <div style={{ fontSize: 11, color: "#8C7B6E" }}>available</div>
                    </div>
                    <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                      <Button variant="outline" size="sm" onClick={() => startEdit(pkg)}>✏️ Edit</Button>
                      <Button variant="danger" size="sm" onClick={() => deletePackage(pkg.id)}>🗑</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Package Modal */}
      {editPkg && (
        <Modal title={`Edit: ${editPkg.title}`} onClose={() => setEditPkg(null)} width={600}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Input label="Title" value={pkgForm.title} onChange={e => setPkgForm(f => ({ ...f, title: e.target.value }))} />
            <Input label="Location" value={pkgForm.location} onChange={e => setPkgForm(f => ({ ...f, location: e.target.value }))} />
            <Input label="Price ($)" type="number" value={pkgForm.price} onChange={e => setPkgForm(f => ({ ...f, price: e.target.value }))} />
            <Input label="Duration (days)" type="number" value={pkgForm.duration} onChange={e => setPkgForm(f => ({ ...f, duration: e.target.value }))} />
            <Input label="Available Spots" type="number" value={pkgForm.available} onChange={e => setPkgForm(f => ({ ...f, available: e.target.value }))} />
            <Input label="Category" value={pkgForm.category} onChange={e => setPkgForm(f => ({ ...f, category: e.target.value }))}
              options={["Beach","Cultural","Adventure","Wellness"].map(c => ({ value: c, label: c }))} />
            <div style={{ gridColumn: "1/-1" }}>
              <Input label="Description" value={pkgForm.description} onChange={e => setPkgForm(f => ({ ...f, description: e.target.value }))} />
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <Input label="Highlights (comma separated)" value={pkgForm.highlights} onChange={e => setPkgForm(f => ({ ...f, highlights: e.target.value }))} />
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <Input label="Services (comma separated)" value={pkgForm.services} onChange={e => setPkgForm(f => ({ ...f, services: e.target.value }))} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <Button variant="outline" onClick={() => setEditPkg(null)} style={{ flex: 1 }}>Cancel</Button>
            <Button variant="primary" onClick={savePackage} style={{ flex: 2 }}>Save Changes ✓</Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── Mood Planner ─────────────────────────────────────────────────────────────
const MOOD_PACKAGE_DATA = [
  { id:1, moods:["romantic","celebratory","inspired"], vibes:["luxury","culture","food","crowds"] },
  { id:2, moods:["curious","burnt-out","inspired"],    vibes:["culture","solitude","food","wellness"] },
  { id:3, moods:["adventurous","inspired","curious"],  vibes:["nature","thrill","solitude"] },
  { id:4, moods:["curious","inspired","celebratory"],  vibes:["culture","food","crowds"] },
  { id:5, moods:["burnt-out","romantic","stressed"],   vibes:["luxury","wellness","solitude"] },
  { id:6, moods:["adventurous","curious","romantic"],  vibes:["nature","thrill","solitude"] },
  { id:7, moods:["romantic","celebratory","inspired"], vibes:["food","culture","crowds"] },
  { id:8, moods:["burnt-out","stressed","lonely","inspired"], vibes:["wellness","solitude","culture","nature"] },
];

const MOODS_LIST = [
  { val: "burnt-out",    emoji: "🪫", label: "Burnt out" },
  { val: "adventurous",  emoji: "⚡", label: "Adventurous" },
  { val: "romantic",     emoji: "🌹", label: "Romantic" },
  { val: "curious",      emoji: "🔍", label: "Curious" },
  { val: "lonely",       emoji: "🤝", label: "Lonely" },
  { val: "celebratory",  emoji: "🎉", label: "Celebratory" },
  { val: "stressed",     emoji: "😤", label: "Stressed" },
  { val: "inspired",     emoji: "✨", label: "Inspired" },
];

const VIBES_LIST = [
  { val: "solitude", label: "Quiet solitude" },
  { val: "crowds",   label: "Lively crowds" },
  { val: "nature",   label: "Raw nature" },
  { val: "culture",  label: "Deep culture" },
  { val: "food",     label: "Amazing food" },
  { val: "luxury",   label: "Pure luxury" },
  { val: "thrill",   label: "Adrenaline" },
  { val: "wellness", label: "Wellness & rest" },
];

const ScoreBar = ({ label, value }) => {
  const color = value >= 75 ? "#2A6B6E" : value >= 50 ? "#C9923A" : "#B84C2A";
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#8C7B6E", marginBottom: 4 }}>
        <span>{label}</span><span style={{ fontWeight: 600, color }}>{value}%</span>
      </div>
      <div style={{ height: 5, background: "#F0E8DC", borderRadius: 99, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: 99, transition: "width 0.7s cubic-bezier(.4,0,.2,1)" }} />
      </div>
    </div>
  );
};

const MoodChip = ({ emoji, label, selected, onClick }) => (
  <button onClick={onClick} style={{
    padding: "9px 18px", borderRadius: 99,
    border: selected ? "1.5px solid #2A6B6E" : "1.5px solid #E0D6C8",
    background: selected ? "#D6EEEF" : "#fff",
    color: selected ? "#1D4E50" : "#3D2F22",
    fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500,
    cursor: "pointer", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 6
  }}>
    <span>{emoji}</span> {label}
  </button>
);

const VibeChip = ({ label, selected, onClick }) => (
  <button onClick={onClick} style={{
    padding: "8px 16px", borderRadius: 99,
    border: selected ? "1.5px solid #C9923A" : "1.5px solid #E0D6C8",
    background: selected ? "#F7EDD8" : "#fff",
    color: selected ? "#7A4D10" : "#3D2F22",
    fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500,
    cursor: "pointer", transition: "all 0.15s"
  }}>
    {label}
  </button>
);

function computeScore(pkg, moodData, mood, vibes, budget, days, party) {
  let s = 0;
  const breakdown = {};

  const moodHits = mood ? (moodData.moods.includes(mood) ? 1 : 0) : 0;
  const moodScore = mood ? (moodHits * 100) : 60;
  breakdown.mood = moodScore; s += moodScore * 0.35;

  const vibeHits = vibes.length ? vibes.filter(v => moodData.vibes.includes(v)).length : 0;
  const vibeScore = vibes.length ? Math.round((vibeHits / vibes.length) * 100) : 60;
  breakdown.vibe = vibeScore; s += vibeScore * 0.30;

  let budgetScore = pkg.price <= budget ? 100 : pkg.price <= budget * 1.15 ? 70 : pkg.price <= budget * 1.35 ? 40 : 10;
  breakdown.budget = budgetScore; s += budgetScore * 0.20;

  const diff = Math.abs(pkg.duration - days);
  const daysScore = diff === 0 ? 100 : diff <= 2 ? 80 : diff <= 4 ? 50 : 20;
  breakdown.days = daysScore; s += daysScore * 0.10;

  const partyMap = { solo: [1,2,4], couple: [1,2,4,5,7,8], friends: [1,3,4,6,7], family: [4,8] };
  const partyScore = (partyMap[party] || []).includes(pkg.id) ? 100 : 35;
  breakdown.party = partyScore; s += partyScore * 0.05;

  return { total: Math.round(s), breakdown };
}

const MatchCard = ({ pkg, moodData, score, matchedMoods, matchedVibes, missedVibes, onView, onBook, isTop }) => {
  const [hov, setHov] = useState(false);
  const { total, breakdown } = score;
  const scoreColor = total >= 75 ? "#2A6B6E" : total >= 50 ? "#C9923A" : "#B84C2A";
  const ring = total >= 75 ? "2px solid #2A6B6E" : total >= 50 ? "2px solid #C9923A" : "1.5px solid #E0D6C8";

  const STRENGTHS = {
    1: ["Iconic sunsets","Romantic atmosphere","World-class wine"],
    2: ["Zen temples","Cherry blossom season","Tea ceremony"],
    3: ["Wild Patagonian peaks","Glacier walks","Ultimate adventure"],
    4: ["Vibrant spice markets","Riad luxury","Sahara day trips"],
    5: ["Complete seclusion","Crystal-clear lagoon","All-inclusive pampering"],
    6: ["Northern Lights","Skiing & hot springs","Snow-dusted scenery"],
    7: ["Coastal drives","Fresh seafood","La dolce vita"],
    8: ["Yoga & meditation","Rice terrace walks","Affordable luxury"],
  };
  const CAVEATS = {
    1: "Best for couples — can feel crowded solo.",
    2: "Long flight from most Western cities.",
    3: "Physically demanding — not for relaxed trips.",
    4: "Sensory overload — great if you lean into it.",
    5: "Premium price point; limited cultural depth.",
    6: "Very cold in winter — plan layers.",
    7: "Narrow mountain roads; busy peak season.",
    8: "Touristy in parts — choose your area wisely.",
  };

  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: "#fff", borderRadius: 10,
      border: isTop ? ring : "1.5px solid #E8DEC8",
      overflow: "hidden",
      boxShadow: hov ? "0 12px 40px rgba(26,20,16,0.14)" : "0 2px 10px rgba(26,20,16,0.06)",
      transform: hov ? "translateY(-3px)" : "none",
      transition: "all 0.25s ease"
    }}>
      {isTop && (
        <div style={{ background: "#2A6B6E", color: "#E1F5EE", fontSize: 11, fontWeight: 600, padding: "5px 14px", letterSpacing: "0.08em", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 6 }}>
          ✦ Best match for your mood
        </div>
      )}
      <div style={{ position: "relative", height: 170, overflow: "hidden" }}>
        <img src={pkg.image} alt={pkg.title} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hov ? "scale(1.05)" : "scale(1)", transition: "transform 0.5s ease" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,20,16,0.6) 0%, transparent 55%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ color: "#FAF7F2", fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600 }}>{pkg.title}</div>
            <div style={{ color: "rgba(250,247,242,0.75)", fontSize: 12 }}>📍 {pkg.location}</div>
          </div>
          <div style={{ background: "rgba(250,247,242,0.15)", backdropFilter: "blur(8px)", borderRadius: 8, padding: "6px 12px", textAlign: "center", border: "1px solid rgba(250,247,242,0.25)" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: total >= 75 ? "#5DCAA5" : total >= 50 ? "#FAC775" : "#F09595", lineHeight: 1 }}>{total}%</div>
            <div style={{ fontSize: 9, color: "rgba(250,247,242,0.6)", letterSpacing: "0.1em", textTransform: "uppercase" }}>match</div>
          </div>
        </div>
      </div>
      <div style={{ padding: "14px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, alignItems: "baseline" }}>
          <div>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 600, color: "#C9923A" }}>${pkg.price.toLocaleString()}</span>
            <span style={{ fontSize: 11, color: "#8C7B6E" }}> / person · {pkg.duration}d</span>
          </div>
          <span style={{ fontSize: 11, padding: "3px 10px", background: "#F5EFE0", color: "#6B5A4E", borderRadius: 99 }}>{pkg.category}</span>
        </div>

        <ScoreBar label="Mood alignment" value={breakdown.mood} />
        <ScoreBar label="Vibe match" value={breakdown.vibe} />
        <ScoreBar label="Budget fit" value={breakdown.budget} />
        <ScoreBar label="Duration fit" value={breakdown.days} />

        {(matchedVibes.length > 0 || missedVibes.length > 0) && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, margin: "10px 0" }}>
            {matchedVibes.map(v => (
              <span key={v} style={{ fontSize: 11, padding: "2px 9px", background: "#D6EEEF", color: "#1D4E50", borderRadius: 99 }}>✓ {v}</span>
            ))}
            {missedVibes.slice(0, 2).map(v => (
              <span key={v} style={{ fontSize: 11, padding: "2px 9px", background: "#F9E5DE", color: "#7A2D10", borderRadius: 99 }}>✕ {v}</span>
            ))}
          </div>
        )}

        {matchedMoods.length > 0 && (
          <div style={{ background: "#F5EFE0", borderRadius: 6, padding: "10px 12px", fontSize: 12, color: "#6B5A4E", lineHeight: 1.5, marginBottom: 12, borderLeft: "3px solid #C9923A" }}>
            <strong style={{ color: "#4A2E0A" }}>Why this fits:</strong> Great when you're feeling {matchedMoods.join(" or ")}. {STRENGTHS[pkg.id]?.[0]}.
            {CAVEATS[pkg.id] && <><br /><span style={{ color: "#8C7B6E" }}><em>Note:</em> {CAVEATS[pkg.id]}</span></>}
          </div>
        )}

        <div style={{ display: "flex", gap: 8 }}>
          <Button variant="outline" size="sm" onClick={() => onView(pkg)} style={{ flex: 1 }}>Details</Button>
          <Button variant="primary" size="sm" onClick={() => onBook(pkg)} style={{ flex: 1 }}>Book Now →</Button>
        </div>
      </div>
    </div>
  );
};

const MoodPlannerPage = ({ packages, onView, onBook }) => {
  const [mood, setMood] = useState(null);
  const [vibes, setVibes] = useState([]);
  const [budget, setBudget] = useState(3000);
  const [days, setDays] = useState(8);
  const [party, setParty] = useState("couple");
  const [results, setResults] = useState(null);
  const [step, setStep] = useState(1);
  const resultsRef = useRef(null);

  const toggleVibe = (v) => setVibes(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v]);

  const runMatch = () => {
    const moodMeta = MOOD_PACKAGE_DATA;
    const scored = packages.map(pkg => {
      const meta = moodMeta.find(m => m.id === pkg.id) || { moods: [], vibes: [] };
      const score = computeScore(pkg, meta, mood, vibes, budget, days, party);
      const matchedVibes = vibes.filter(v => meta.vibes.includes(v));
      const missedVibes = vibes.filter(v => !meta.vibes.includes(v));
      const matchedMoods = mood && meta.moods.includes(mood) ? [mood] : [];
      return { pkg, score, meta, matchedVibes, missedVibes, matchedMoods };
    }).sort((a, b) => b.score.total - a.score.total);
    setResults(scored);
    setStep(2);
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  };

  const reset = () => { setMood(null); setVibes([]); setBudget(3000); setDays(8); setParty("couple"); setResults(null); setStep(1); };

  return (
    <div style={{ minHeight: "100vh", background: "#FAF7F2", paddingTop: 68 }}>
      {/* Header */}
      <div style={{ background: "#1A1410", padding: "56px 40px 52px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 80%, rgba(201,146,58,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(42,107,110,0.12) 0%, transparent 50%)" }} />
        <div style={{ position: "relative" }}>
          <div style={{ display: "inline-block", background: "rgba(201,146,58,0.15)", border: "1px solid rgba(201,146,58,0.3)", borderRadius: 99, padding: "5px 18px", fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#E8B86D", marginBottom: 20 }}>
            ✦ New · Unique Feature
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px,5vw,64px)", fontWeight: 300, color: "#FAF7F2", marginBottom: 14 }}>
            Mood-to-Destination<br /><em style={{ fontStyle: "italic", color: "#E8B86D" }}>Planner</em>
          </h1>
          <p style={{ color: "#8C7B6E", maxWidth: 540, margin: "0 auto", fontSize: 16, lineHeight: 1.7 }}>
            Not just "where do you want to go?" — but <em style={{ color: "#C9923A" }}>how are you feeling right now?</em><br />
            We match your emotional state, travel style, and budget to find destinations that genuinely fit your life at this moment.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 36, flexWrap: "wrap" }}>
            {[["🧠","Mood-aware scoring"],["📊","4-axis compatibility"],["💬","Personalised reasoning"]].map(([e, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 24, marginBottom: 4 }}>{e}</div>
                <div style={{ fontSize: 12, color: "#6B5A4E", letterSpacing: "0.06em", textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "56px 40px 80px" }}>
        {/* Step 1 — Input */}
        <div style={{ background: "#fff", borderRadius: 12, border: "1.5px solid #E8DEC8", padding: "36px 40px", marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: step === 1 ? "#C9923A" : "#2A6B6E", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>1</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 600 }}>How are you feeling right now?</h2>
          </div>
          <p style={{ fontSize: 13, color: "#8C7B6E", marginBottom: 20 }}>Pick the one that resonates most — this is the core of your match.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 36 }}>
            {MOODS_LIST.map(m => (
              <MoodChip key={m.val} emoji={m.emoji} label={m.label} selected={mood === m.val} onClick={() => setMood(mood === m.val ? null : m.val)} />
            ))}
          </div>

          <div style={{ height: 1, background: "#F0E8DC", margin: "0 0 28px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#C9923A", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>2</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 600 }}>What would you enjoy on this trip?</h2>
          </div>
          <p style={{ fontSize: 13, color: "#8C7B6E", marginBottom: 16 }}>Select all that appeal to you right now.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 36 }}>
            {VIBES_LIST.map(v => (
              <VibeChip key={v.val} label={v.label} selected={vibes.includes(v.val)} onClick={() => toggleVibe(v.val)} />
            ))}
          </div>

          <div style={{ height: 1, background: "#F0E8DC", margin: "0 0 28px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#C9923A", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>3</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 600 }}>Your constraints</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C7B6E", marginBottom: 10 }}>Budget per person</div>
              <input type="range" min={500} max={6000} step={100} value={budget} onChange={e => setBudget(Number(e.target.value))} style={{ width: "100%", marginBottom: 6 }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#8C7B6E" }}>
                <span>$500</span>
                <strong style={{ color: "#1A1410", fontSize: 16, fontFamily: "'Cormorant Garamond', serif" }}>${budget.toLocaleString()}</strong>
                <span>$6,000</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C7B6E", marginBottom: 10 }}>Trip duration</div>
              <input type="range" min={3} max={14} step={1} value={days} onChange={e => setDays(Number(e.target.value))} style={{ width: "100%", marginBottom: 6 }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#8C7B6E" }}>
                <span>3 days</span>
                <strong style={{ color: "#1A1410", fontSize: 16, fontFamily: "'Cormorant Garamond', serif" }}>{days} days</strong>
                <span>14 days</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C7B6E", marginBottom: 10 }}>Travelling with</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[["solo","Solo ✈️"],["couple","Couple 💑"],["friends","Friends 🍻"],["family","Family 👨‍👩‍👧"]].map(([v, l]) => (
                  <button key={v} onClick={() => setParty(v)} style={{
                    padding: "8px 16px", borderRadius: 99, fontSize: 13, cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                    border: party === v ? "1.5px solid #2A6B6E" : "1.5px solid #E0D6C8",
                    background: party === v ? "#D6EEEF" : "#fff",
                    color: party === v ? "#1D4E50" : "#3D2F22",
                    transition: "all 0.15s"
                  }}>{l}</button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 36, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <Button variant="primary" size="lg" onClick={runMatch} disabled={!mood}>
              ✦ Find my perfect destinations
            </Button>
            {(mood || vibes.length > 0) && (
              <Button variant="ghost" size="sm" onClick={reset}>Reset all</Button>
            )}
            {!mood && <span style={{ fontSize: 13, color: "#8C7B6E" }}>Select a mood to continue</span>}
          </div>
        </div>

        {/* Results */}
        {results && (
          <div ref={resultsRef} className="animate-fadeIn">
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 300 }}>
                    Your Matches
                  </h2>
                  <p style={{ color: "#8C7B6E", fontSize: 14, marginTop: 4 }}>
                    {results.length} destinations ranked by emotional + practical compatibility
                    {mood && <> for feeling <strong style={{ color: "#C9923A" }}>{MOODS_LIST.find(m => m.val === mood)?.emoji} {mood}</strong></>}
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={reset}>← Start over</Button>
              </div>

              {/* Top match summary bar */}
              <div style={{ marginTop: 20, padding: "18px 24px", background: "#1A1410", borderRadius: 10, display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
                <div style={{ fontSize: 32, flexShrink: 0 }}>🏆</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: "#8C7B6E", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Top pick for you</div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: "#FAF7F2", fontWeight: 600 }}>{results[0].pkg.title}</div>
                  <div style={{ fontSize: 13, color: "#8C7B6E" }}>{results[0].pkg.location} · ${results[0].pkg.price.toLocaleString()} · {results[0].pkg.duration} days</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 600, color: "#5DCAA5", lineHeight: 1 }}>{results[0].score.total}%</div>
                  <div style={{ fontSize: 11, color: "#6B5A4E", letterSpacing: "0.1em", textTransform: "uppercase" }}>compatible</div>
                </div>
              </div>
            </div>

            <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
              {results.map((r, i) => (
                <MatchCard
                  key={r.pkg.id}
                  pkg={r.pkg}
                  moodData={r.meta}
                  score={r.score}
                  matchedMoods={r.matchedMoods}
                  matchedVibes={r.matchedVibes}
                  missedVibes={r.missedVibes}
                  onView={onView}
                  onBook={onBook}
                  isTop={i === 0}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [packages, setPackages] = useState(INITIAL_PACKAGES);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [cart, setCart] = useState([]);
  const [viewPkg, setViewPkg] = useState(null);
  const [bookPkg, setBookPkg] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleBook = (pkg) => { setViewPkg(null); setBookPkg(pkg); };

  const handleConfirmBooking = (form) => {
    const id = "BK" + String(bookings.length + 100).padStart(3, "0");
    const newBooking = { id, ...form, status: "Confirmed" };
    setBookings(bks => [...bks, newBooking]);
    setCart(c => [...c, newBooking]);
    setBookPkg(null);
    showToast(`Booking confirmed! Reference: ${id}`, "success");
  };

  return (
    <>
      <GlobalStyle />
      {page !== "admin" && (
        <Nav page={page} setPage={setPage} cartCount={cart.length} />
      )}

      {page === "home" && <HomePage packages={packages} setPage={setPage} onView={setViewPkg} onBook={handleBook} />}
      {page === "packages" && <PackagesPage packages={packages} onView={setViewPkg} onBook={handleBook} />}
      {page === "mood" && <MoodPlannerPage packages={packages} onView={setViewPkg} onBook={handleBook} />}
      {page === "about" && <AboutPage />}
      {page === "cart" && <CartPage cart={cart} packages={packages} onRemove={i => setCart(c => c.filter((_, idx) => idx !== i))} onBook={handleBook} />}
      {page === "admin" && (
        <>
          <div style={{ position: "fixed", top: 0, right: 0, zIndex: 901, padding: "12px 20px" }}>
            <Button variant="outline" size="sm" onClick={() => setPage("home")}>← Back to Site</Button>
          </div>
          <AdminPanel packages={packages} setPackages={setPackages} bookings={bookings} setBookings={setBookings} showToast={showToast} />
        </>
      )}

      {viewPkg && <PackageDetail pkg={viewPkg} onClose={() => setViewPkg(null)} onBook={handleBook} />}
      {bookPkg && <BookingModal pkg={bookPkg} onClose={() => setBookPkg(null)} onConfirm={handleConfirmBooking} />}
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </>
  );
}
