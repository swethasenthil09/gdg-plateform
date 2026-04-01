import { useState, useEffect, useRef } from "react";

const GDG_COLORS = {
  blue: "#4285F4",
  red: "#EA4335",
  yellow: "#FBBC05",
  green: "#34A853",
  darkBg: "#0f1117",
  cardBg: "#1a1d27",
  surface: "#232736",
  border: "#2e3347",
  text: "#e8eaf6",
  muted: "#8892b0",
};

const MOCK_EVENT = {
  id: 1,
  title: "GDG DevFest 2025 — Coimbatore",
  date: "2025-05-15T09:00:00",
  endDate: "2025-05-15T18:00:00",
  venue: "PSG College of Technology, Coimbatore",
  description: "Join us for the biggest Google Developer Group event of the year! Featuring talks on AI/ML, Flutter, Web Technologies, Cloud, and more. Network with developers, attend workshops, and win amazing prizes.",
  tags: ["AI/ML", "Flutter", "Cloud", "Web", "Android"],
  capacity: 300,
  registered: 187,
  speakers: [
    { name: "Priya Sharma", role: "Google Developer Expert — ML", avatar: "PS" },
    { name: "Arjun Menon", role: "Flutter GDE, India", avatar: "AM" },
    { name: "Divya Nair", role: "Cloud Architect, Google", avatar: "DN" },
    { name: "Karthik R", role: "Android GDE", avatar: "KR" },
  ],
  schedule: [
    { time: "9:00 AM", title: "Registration & Breakfast", type: "break" },
    { time: "10:00 AM", title: "Keynote: Future of AI", type: "talk" },
    { time: "11:00 AM", title: "Flutter in Production", type: "talk" },
    { time: "12:30 PM", title: "Lunch Break", type: "break" },
    { time: "2:00 PM", title: "Cloud Workshop", type: "workshop" },
    { time: "3:30 PM", title: "Web Performance Deep Dive", type: "talk" },
    { time: "5:00 PM", title: "Networking & Closing", type: "break" },
  ],
};

const GALLERY_IMAGES = [
  { id: 1, url: null, caption: "Opening Keynote 2024", color: "#1a2a4a" },
  { id: 2, url: null, caption: "Flutter Workshop", color: "#1a3a2a" },
  { id: 3, url: null, caption: "Panel Discussion", color: "#3a1a2a" },
  { id: 4, url: null, caption: "Networking Hour", color: "#2a2a1a" },
  { id: 5, url: null, caption: "Cloud Hands-on", color: "#1a3a3a" },
  { id: 6, url: null, caption: "Award Ceremony", color: "#3a2a1a" },
];

const SAMPLE_REGISTRATIONS = [
  { id: 1, name: "Aakash Patel", email: "aakash@gmail.com", phone: "9876543210", college: "PSG Tech", year: "3rd Year", track: "AI/ML", rsvp: "confirmed", timestamp: "2025-04-10" },
  { id: 2, name: "Meena Krishnan", email: "meena@outlook.com", phone: "9123456780", college: "Amrita University", year: "4th Year", track: "Flutter", rsvp: "confirmed", timestamp: "2025-04-11" },
  { id: 3, name: "Rahul Dev", email: "rahul@yahoo.com", phone: "9988776655", college: "CIT Coimbatore", year: "2nd Year", track: "Cloud", rsvp: "pending", timestamp: "2025-04-12" },
  { id: 4, name: "Sneha Iyer", email: "sneha@gmail.com", phone: "9871234560", college: "KCT", year: "3rd Year", track: "Web", rsvp: "confirmed", timestamp: "2025-04-12" },
  { id: 5, name: "Vijay Kumar", email: "vijay@tech.com", phone: "9765432100", college: "GCT", year: "Final Year", track: "Android", rsvp: "waitlist", timestamp: "2025-04-13" },
];

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({});
  useEffect(() => {
    const timer = setInterval(() => {
      const diff = new Date(targetDate) - new Date();
      if (diff <= 0) { setTimeLeft({ d: 0, h: 0, m: 0, s: 0 }); return; }
      setTimeLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);
  return timeLeft;
}

function GDGLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ display: "flex", gap: 3 }}>
        {[GDG_COLORS.blue, GDG_COLORS.red, GDG_COLORS.yellow, GDG_COLORS.green].map((c, i) => (
          <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
        ))}
      </div>
      <span style={{ fontFamily: "'Google Sans', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: "-0.5px", color: GDG_COLORS.text }}>
        GDG <span style={{ color: GDG_COLORS.muted, fontWeight: 400 }}>Coimbatore</span>
      </span>
    </div>
  );
}

function CountdownBlock({ value, label }) {
  return (
    <div style={{ textAlign: "center", minWidth: 64 }}>
      <div style={{
        background: GDG_COLORS.surface, border: `1px solid ${GDG_COLORS.border}`,
        borderRadius: 12, padding: "12px 16px", marginBottom: 6,
        fontFamily: "monospace", fontSize: 32, fontWeight: 700, color: GDG_COLORS.text,
        lineHeight: 1
      }}>
        {String(value ?? 0).padStart(2, "0")}
      </div>
      <div style={{ fontSize: 11, color: GDG_COLORS.muted, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
    </div>
  );
}

function TagBadge({ tag, color }) {
  const colors = { "AI/ML": GDG_COLORS.blue, "Flutter": GDG_COLORS.red, "Cloud": GDG_COLORS.yellow, "Web": GDG_COLORS.green, "Android": "#5C6BC0" };
  const c = color || colors[tag] || GDG_COLORS.muted;
  return (
    <span style={{
      background: c + "22", color: c, border: `1px solid ${c}44`,
      borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 600
    }}>{tag}</span>
  );
}

function Avatar({ initials, size = 40, color }) {
  const colors = [GDG_COLORS.blue, GDG_COLORS.red, GDG_COLORS.green, GDG_COLORS.yellow];
  const bg = color || colors[initials?.charCodeAt(0) % 4];
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: bg + "33",
      border: `2px solid ${bg}66`, display: "flex", alignItems: "center",
      justifyContent: "center", color: bg, fontWeight: 700, fontSize: size * 0.35, flexShrink: 0
    }}>{initials}</div>
  );
}

function ProgressBar({ value, max, color }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ background: GDG_COLORS.border, borderRadius: 99, height: 6, overflow: "hidden" }}>
      <div style={{
        width: `${pct}%`, height: "100%", background: pct > 80 ? GDG_COLORS.red : pct > 50 ? GDG_COLORS.yellow : GDG_COLORS.green,
        borderRadius: 99, transition: "width 0.5s ease"
      }} />
    </div>
  );
}

function Modal({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`,
        borderRadius: 20, padding: "28px 32px", width: "100%", maxWidth: 540,
        maxHeight: "90vh", overflowY: "auto"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, color: GDG_COLORS.text, fontSize: 20, fontWeight: 700 }}>{title}</h2>
          <button onClick={onClose} style={{
            background: GDG_COLORS.surface, border: "none", color: GDG_COLORS.muted,
            width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 18
          }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Input({ label, type = "text", value, onChange, placeholder, required, options }) {
  const style = {
    width: "100%", background: GDG_COLORS.surface, border: `1px solid ${GDG_COLORS.border}`,
    borderRadius: 10, padding: "10px 14px", color: GDG_COLORS.text, fontSize: 14,
    outline: "none", boxSizing: "border-box", fontFamily: "inherit"
  };
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", color: GDG_COLORS.muted, fontSize: 13, marginBottom: 6, fontWeight: 500 }}>
        {label}{required && <span style={{ color: GDG_COLORS.red }}> *</span>}
      </label>
      {type === "select" ? (
        <select value={value} onChange={e => onChange(e.target.value)} style={{ ...style, cursor: "pointer" }}>
          <option value="">Select...</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : type === "textarea" ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          style={{ ...style, resize: "vertical", minHeight: 80 }} />
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          style={style} />
      )}
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", small, full, disabled }) {
  const variants = {
    primary: { background: GDG_COLORS.blue, color: "#fff", border: "none" },
    danger: { background: GDG_COLORS.red, color: "#fff", border: "none" },
    success: { background: GDG_COLORS.green, color: "#fff", border: "none" },
    ghost: { background: "transparent", color: GDG_COLORS.muted, border: `1px solid ${GDG_COLORS.border}` },
    gdg: {
      background: `linear-gradient(135deg, ${GDG_COLORS.blue}, ${GDG_COLORS.green})`,
      color: "#fff", border: "none"
    }
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...variants[variant], borderRadius: 10, padding: small ? "7px 16px" : "11px 22px",
      fontSize: small ? 13 : 14, fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer",
      width: full ? "100%" : "auto", opacity: disabled ? 0.5 : 1, fontFamily: "inherit",
      letterSpacing: 0.3, transition: "opacity 0.2s"
    }}>{children}</button>
  );
}

// ——— PAGES ———

function HomePage({ setPage, event, countdown }) {
  const pct = Math.round((event.registered / event.capacity) * 100);
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${GDG_COLORS.cardBg} 0%, #0d1b2e 100%)`,
        borderRadius: 24, padding: "48px 40px", marginBottom: 28, position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: -40, right: -40, width: 220, height: 220,
          borderRadius: "50%", background: GDG_COLORS.blue + "15"
        }} />
        <div style={{
          position: "absolute", bottom: -30, left: "40%", width: 160, height: 160,
          borderRadius: "50%", background: GDG_COLORS.green + "12"
        }} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
          {event.tags.map(t => <TagBadge key={t} tag={t} />)}
        </div>
        <h1 style={{ margin: "0 0 12px", fontSize: "clamp(24px, 4vw, 38px)", fontWeight: 800, color: GDG_COLORS.text, lineHeight: 1.2 }}>
          {event.title}
        </h1>
        <p style={{ color: GDG_COLORS.muted, fontSize: 16, margin: "0 0 24px", maxWidth: 520, lineHeight: 1.6 }}>
          {event.description}
        </p>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: GDG_COLORS.muted, fontSize: 14 }}>
            <span style={{ fontSize: 16 }}>📅</span>
            {new Date(event.date).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: GDG_COLORS.muted, fontSize: 14 }}>
            <span style={{ fontSize: 16 }}>📍</span> {event.venue}
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Btn onClick={() => setPage("register")} variant="gdg">Register Now</Btn>
          <Btn onClick={() => setPage("event")} variant="ghost">View Details →</Btn>
        </div>
      </div>

      {/* Countdown */}
      <div style={{
        background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`,
        borderRadius: 20, padding: "28px 32px", marginBottom: 24
      }}>
        <h3 style={{ margin: "0 0 20px", color: GDG_COLORS.muted, fontSize: 13, textTransform: "uppercase", letterSpacing: 1.5 }}>
          Event Starts In
        </h3>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <CountdownBlock value={countdown.d} label="Days" />
          <div style={{ color: GDG_COLORS.border, fontSize: 28, alignSelf: "flex-start", paddingTop: 12 }}>:</div>
          <CountdownBlock value={countdown.h} label="Hours" />
          <div style={{ color: GDG_COLORS.border, fontSize: 28, alignSelf: "flex-start", paddingTop: 12 }}>:</div>
          <CountdownBlock value={countdown.m} label="Minutes" />
          <div style={{ color: GDG_COLORS.border, fontSize: 28, alignSelf: "flex-start", paddingTop: 12 }}>:</div>
          <CountdownBlock value={countdown.s} label="Seconds" />
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Registered", value: event.registered, color: GDG_COLORS.blue },
          { label: "Capacity", value: event.capacity, color: GDG_COLORS.green },
          { label: "Seats Left", value: event.capacity - event.registered, color: event.capacity - event.registered < 50 ? GDG_COLORS.red : GDG_COLORS.yellow },
          { label: "Fill Rate", value: pct + "%", color: GDG_COLORS.green },
        ].map(s => (
          <div key={s.label} style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 16, padding: "20px 20px" }}>
            <div style={{ color: GDG_COLORS.muted, fontSize: 12, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Capacity bar */}
      <div style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 16, padding: "20px 24px", marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ color: GDG_COLORS.muted, fontSize: 13 }}>Registration Progress</span>
          <span style={{ color: GDG_COLORS.text, fontSize: 13, fontWeight: 600 }}>{event.registered}/{event.capacity} ({pct}%)</span>
        </div>
        <ProgressBar value={event.registered} max={event.capacity} />
        {pct > 80 && <div style={{ color: GDG_COLORS.red, fontSize: 12, marginTop: 8 }}>⚠ Limited seats remaining — register soon!</div>}
      </div>

      {/* Speakers preview */}
      <div style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 20, padding: "24px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0, color: GDG_COLORS.text, fontSize: 17, fontWeight: 700 }}>Featured Speakers</h3>
          <button onClick={() => setPage("event")} style={{ background: "none", border: "none", color: GDG_COLORS.blue, cursor: "pointer", fontSize: 13 }}>View all →</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          {event.speakers.map(sp => (
            <div key={sp.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Avatar initials={sp.avatar} size={44} />
              <div>
                <div style={{ color: GDG_COLORS.text, fontSize: 14, fontWeight: 600 }}>{sp.name}</div>
                <div style={{ color: GDG_COLORS.muted, fontSize: 12 }}>{sp.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EventPage({ event }) {
  return (
    <div>
      <h2 style={{ color: GDG_COLORS.text, marginTop: 0, fontSize: 22 }}>Event Details</h2>

      {/* Info cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 28 }}>
        {[
          { icon: "📅", label: "Date", value: new Date(event.date).toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) },
          { icon: "⏰", label: "Time", value: "9:00 AM – 6:00 PM" },
          { icon: "📍", label: "Venue", value: event.venue },
          { icon: "👥", label: "Capacity", value: `${event.capacity} attendees` },
        ].map(i => (
          <div key={i.label} style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 14, padding: "18px 20px" }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{i.icon}</div>
            <div style={{ color: GDG_COLORS.muted, fontSize: 12, marginBottom: 4 }}>{i.label}</div>
            <div style={{ color: GDG_COLORS.text, fontWeight: 600, fontSize: 14 }}>{i.value}</div>
          </div>
        ))}
      </div>

      {/* Schedule */}
      <div style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 20, padding: "24px 28px", marginBottom: 24 }}>
        <h3 style={{ margin: "0 0 20px", color: GDG_COLORS.text, fontSize: 17 }}>Schedule</h3>
        {event.schedule.map((s, i) => {
          const typeColors = { talk: GDG_COLORS.blue, workshop: GDG_COLORS.green, break: GDG_COLORS.muted };
          const c = typeColors[s.type];
          return (
            <div key={i} style={{
              display: "flex", gap: 16, alignItems: "flex-start",
              paddingBottom: i < event.schedule.length - 1 ? 16 : 0,
              marginBottom: i < event.schedule.length - 1 ? 16 : 0,
              borderBottom: i < event.schedule.length - 1 ? `1px solid ${GDG_COLORS.border}` : "none"
            }}>
              <div style={{ width: 72, color: GDG_COLORS.muted, fontSize: 13, flexShrink: 0 }}>{s.time}</div>
              <div style={{ width: 3, background: c, borderRadius: 99, alignSelf: "stretch", flexShrink: 0 }} />
              <div>
                <div style={{ color: GDG_COLORS.text, fontWeight: 600, fontSize: 14 }}>{s.title}</div>
                <span style={{ background: c + "22", color: c, fontSize: 11, padding: "2px 8px", borderRadius: 4, fontWeight: 600, textTransform: "uppercase" }}>{s.type}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Speakers */}
      <div style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 20, padding: "24px 28px" }}>
        <h3 style={{ margin: "0 0 20px", color: GDG_COLORS.text, fontSize: 17 }}>Speakers</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {event.speakers.map(sp => (
            <div key={sp.name} style={{
              background: GDG_COLORS.surface, border: `1px solid ${GDG_COLORS.border}`,
              borderRadius: 14, padding: "20px", textAlign: "center"
            }}>
              <Avatar initials={sp.avatar} size={56} />
              <div style={{ marginTop: 12, color: GDG_COLORS.text, fontWeight: 700, fontSize: 15 }}>{sp.name}</div>
              <div style={{ color: GDG_COLORS.muted, fontSize: 12, marginTop: 4 }}>{sp.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RegisterPage({ onRegister, registered }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", college: "", year: "", track: "", tshirt: "", dietary: "", linkedin: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = true;
    if (!form.email.includes("@")) e.email = true;
    if (form.phone.length < 10) e.phone = true;
    if (!form.college.trim()) e.college = true;
    if (!form.year) e.year = true;
    if (!form.track) e.track = true;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onRegister({ ...form, id: Date.now(), rsvp: "confirmed", timestamp: new Date().toISOString().split("T")[0] });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "60px 20px" }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
        <h2 style={{ color: GDG_COLORS.text, fontSize: 26 }}>Registration Confirmed!</h2>
        <p style={{ color: GDG_COLORS.muted, maxWidth: 400, margin: "0 auto 24px" }}>
          Welcome aboard, <strong style={{ color: GDG_COLORS.text }}>{form.name}</strong>! A confirmation email has been sent to <strong style={{ color: GDG_COLORS.blue }}>{form.email}</strong>.
        </p>
        <div style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.green}44`, borderRadius: 16, padding: "20px 24px", maxWidth: 340, margin: "0 auto 28px" }}>
          <div style={{ color: GDG_COLORS.green, fontWeight: 700, marginBottom: 12 }}>✓ Your RSVP Details</div>
          {[["Track", form.track], ["College", form.college], ["Year", form.year]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", color: GDG_COLORS.muted, fontSize: 13, marginBottom: 6 }}>
              <span>{k}</span><strong style={{ color: GDG_COLORS.text }}>{v}</strong>
            </div>
          ))}
        </div>
        <Btn onClick={() => setSubmitted(false)} variant="ghost" small>Register another person</Btn>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ color: GDG_COLORS.text, marginTop: 0 }}>Register for DevFest 2025</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
        {/* Personal info */}
        <div style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 20, padding: "24px" }}>
          <h4 style={{ color: GDG_COLORS.blue, margin: "0 0 16px", fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>Personal Info</h4>
          <Input label="Full Name" value={form.name} onChange={set("name")} placeholder="Your full name" required />
          {errors.name && <div style={{ color: GDG_COLORS.red, fontSize: 12, marginTop: -10, marginBottom: 12 }}>Required</div>}
          <Input label="Email Address" type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" required />
          {errors.email && <div style={{ color: GDG_COLORS.red, fontSize: 12, marginTop: -10, marginBottom: 12 }}>Valid email required</div>}
          <Input label="Phone Number" value={form.phone} onChange={set("phone")} placeholder="10-digit number" required />
          {errors.phone && <div style={{ color: GDG_COLORS.red, fontSize: 12, marginTop: -10, marginBottom: 12 }}>Valid phone required</div>}
          <Input label="LinkedIn (optional)" value={form.linkedin} onChange={set("linkedin")} placeholder="linkedin.com/in/..." />
        </div>

        {/* Academic info */}
        <div style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 20, padding: "24px" }}>
          <h4 style={{ color: GDG_COLORS.green, margin: "0 0 16px", fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>Academic & Event</h4>
          <Input label="College / Institution" value={form.college} onChange={set("college")} placeholder="Your college name" required />
          {errors.college && <div style={{ color: GDG_COLORS.red, fontSize: 12, marginTop: -10, marginBottom: 12 }}>Required</div>}
          <Input label="Year of Study" type="select" value={form.year} onChange={set("year")} required
            options={["1st Year", "2nd Year", "3rd Year", "4th Year", "Final Year", "Faculty", "Professional"]} />
          {errors.year && <div style={{ color: GDG_COLORS.red, fontSize: 12, marginTop: -10, marginBottom: 12 }}>Required</div>}
          <Input label="Preferred Track" type="select" value={form.track} onChange={set("track")} required
            options={["AI/ML", "Flutter", "Cloud", "Web", "Android"]} />
          {errors.track && <div style={{ color: GDG_COLORS.red, fontSize: 12, marginTop: -10, marginBottom: 12 }}>Required</div>}
          <Input label="T-Shirt Size" type="select" value={form.tshirt} onChange={set("tshirt")}
            options={["XS", "S", "M", "L", "XL", "XXL"]} />
          <Input label="Dietary Preference" type="select" value={form.dietary} onChange={set("dietary")}
            options={["Vegetarian", "Non-Vegetarian", "Vegan", "Jain"]} />
        </div>
      </div>

      <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}>
        <Btn onClick={handleSubmit} variant="gdg">Submit Registration →</Btn>
      </div>
    </div>
  );
}

function GalleryPage() {
  const [images, setImages] = useState(GALLERY_IMAGES);
  const [selected, setSelected] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploading(true);
    files.forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImages(prev => [...prev, {
          id: Date.now() + idx,
          url: ev.target.result,
          caption: file.name.replace(/\.[^.]+$/, ""),
          color: null,
          isNew: true
        }]);
        if (idx === files.length - 1) setUploading(false);
      };
      reader.readAsDataURL(file);
    });
  };

  const iconColors = [GDG_COLORS.blue, GDG_COLORS.red, GDG_COLORS.yellow, GDG_COLORS.green];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <h2 style={{ color: GDG_COLORS.text, margin: 0 }}>Event Gallery</h2>
        <div style={{ display: "flex", gap: 10 }}>
          <input ref={fileRef} type="file" accept="image/*" multiple onChange={handleUpload} style={{ display: "none" }} />
          <Btn onClick={() => fileRef.current.click()} variant="primary">
            {uploading ? "Uploading..." : "Upload Photos"}
          </Btn>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
        {images.map((img, i) => (
          <div key={img.id} onClick={() => setSelected(img)} style={{
            cursor: "pointer", borderRadius: 16, overflow: "hidden",
            border: `1px solid ${GDG_COLORS.border}`, position: "relative",
            aspectRatio: "4/3",
            background: img.url ? "transparent" : (img.color || GDG_COLORS.surface),
            transition: "transform 0.2s"
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            {img.url ? (
              <img src={img.url} alt={img.caption} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 8 }}>
                <div style={{ display: "flex", gap: 4 }}>
                  {iconColors.map((c, ci) => <div key={ci} style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.6 }} />)}
                </div>
                <div style={{ color: GDG_COLORS.muted, fontSize: 12 }}>GDG Photo</div>
              </div>
            )}
            {img.isNew && <div style={{ position: "absolute", top: 8, right: 8, background: GDG_COLORS.green, color: "#fff", fontSize: 10, padding: "2px 8px", borderRadius: 99, fontWeight: 700 }}>NEW</div>}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
              padding: "20px 12px 10px", color: "#fff", fontSize: 13, fontWeight: 500
            }}>{img.caption}</div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 1000,
          display: "flex", alignItems: "center", justifyContent: "center", padding: 20
        }} onClick={() => setSelected(null)}>
          <div style={{ maxWidth: 800, width: "100%", textAlign: "center" }}>
            {selected.url
              ? <img src={selected.url} alt="" style={{ maxWidth: "100%", maxHeight: "75vh", borderRadius: 16, objectFit: "contain" }} />
              : <div style={{ height: 400, background: GDG_COLORS.surface, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", color: GDG_COLORS.muted }}>
                  Sample Photo
                </div>
            }
            <p style={{ color: "#fff", marginTop: 16, fontSize: 16 }}>{selected.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function AttendeesPage({ registrations }) {
  const [search, setSearch] = useState("");
  const [filterTrack, setFilterTrack] = useState("All");
  const [filterRsvp, setFilterRsvp] = useState("All");

  const tracks = ["All", "AI/ML", "Flutter", "Cloud", "Web", "Android"];
  const rsvpStatus = ["All", "confirmed", "pending", "waitlist"];

  const filtered = registrations.filter(r => {
    const q = search.toLowerCase();
    const matchSearch = r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q) || r.college.toLowerCase().includes(q);
    const matchTrack = filterTrack === "All" || r.track === filterTrack;
    const matchRsvp = filterRsvp === "All" || r.rsvp === filterRsvp;
    return matchSearch && matchTrack && matchRsvp;
  });

  const rsvpColor = { confirmed: GDG_COLORS.green, pending: GDG_COLORS.yellow, waitlist: GDG_COLORS.red };
  const trackCounts = ["AI/ML", "Flutter", "Cloud", "Web", "Android"].reduce((acc, t) => {
    acc[t] = registrations.filter(r => r.track === t).length;
    return acc;
  }, {});

  return (
    <div>
      <h2 style={{ color: GDG_COLORS.text, marginTop: 0 }}>Registered Attendees</h2>

      {/* Summary stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Total", value: registrations.length, color: GDG_COLORS.blue },
          { label: "Confirmed", value: registrations.filter(r => r.rsvp === "confirmed").length, color: GDG_COLORS.green },
          { label: "Pending", value: registrations.filter(r => r.rsvp === "pending").length, color: GDG_COLORS.yellow },
          { label: "Waitlist", value: registrations.filter(r => r.rsvp === "waitlist").length, color: GDG_COLORS.red },
        ].map(s => (
          <div key={s.label} style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 14, padding: "16px 18px" }}>
            <div style={{ color: GDG_COLORS.muted, fontSize: 12, marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Track distribution */}
      <div style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 16, padding: "20px 24px", marginBottom: 24 }}>
        <h4 style={{ margin: "0 0 14px", color: GDG_COLORS.muted, fontSize: 13, textTransform: "uppercase", letterSpacing: 1 }}>By Track</h4>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {Object.entries(trackCounts).map(([t, c]) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <TagBadge tag={t} />
              <span style={{ color: GDG_COLORS.text, fontWeight: 700, fontSize: 13 }}>{c}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, email, college..."
          style={{
            flex: 1, minWidth: 200, background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`,
            borderRadius: 10, padding: "9px 14px", color: GDG_COLORS.text, fontSize: 14, outline: "none", fontFamily: "inherit"
          }}
        />
        <select value={filterTrack} onChange={e => setFilterTrack(e.target.value)} style={{
          background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`,
          borderRadius: 10, padding: "9px 14px", color: GDG_COLORS.text, fontSize: 14, cursor: "pointer", fontFamily: "inherit"
        }}>
          {tracks.map(t => <option key={t}>{t}</option>)}
        </select>
        <select value={filterRsvp} onChange={e => setFilterRsvp(e.target.value)} style={{
          background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`,
          borderRadius: 10, padding: "9px 14px", color: GDG_COLORS.text, fontSize: 14, cursor: "pointer", fontFamily: "inherit"
        }}>
          {rsvpStatus.map(s => <option key={s} value={s}>{s === "All" ? "All RSVP" : s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div style={{ background: GDG_COLORS.cardBg, border: `1px solid ${GDG_COLORS.border}`, borderRadius: 16, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 640 }}>
            <thead>
              <tr style={{ background: GDG_COLORS.surface }}>
                {["#", "Name", "College", "Year", "Track", "RSVP", "Registered On"].map(h => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", color: GDG_COLORS.muted, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8, whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: "center", color: GDG_COLORS.muted, padding: 32 }}>No attendees found</td></tr>
              ) : filtered.map((r, i) => (
                <tr key={r.id} style={{ borderTop: `1px solid ${GDG_COLORS.border}` }}
                  onMouseEnter={e => e.currentTarget.style.background = GDG_COLORS.surface}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <td style={{ padding: "12px 16px", color: GDG_COLORS.muted, fontSize: 13 }}>{i + 1}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Avatar initials={r.name.split(" ").map(n => n[0]).join("").slice(0, 2)} size={32} />
                      <div>
                        <div style={{ color: GDG_COLORS.text, fontSize: 14, fontWeight: 600 }}>{r.name}</div>
                        <div style={{ color: GDG_COLORS.muted, fontSize: 12 }}>{r.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px", color: GDG_COLORS.text, fontSize: 13 }}>{r.college}</td>
                  <td style={{ padding: "12px 16px", color: GDG_COLORS.muted, fontSize: 13 }}>{r.year}</td>
                  <td style={{ padding: "12px 16px" }}><TagBadge tag={r.track} /></td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{
                      background: (rsvpColor[r.rsvp] || GDG_COLORS.muted) + "22",
                      color: rsvpColor[r.rsvp] || GDG_COLORS.muted,
                      fontSize: 12, padding: "3px 10px", borderRadius: 6, fontWeight: 600, textTransform: "capitalize"
                    }}>{r.rsvp}</span>
                  </td>
                  <td style={{ padding: "12px 16px", color: GDG_COLORS.muted, fontSize: 12 }}>{r.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: "12px 20px", borderTop: `1px solid ${GDG_COLORS.border}`, color: GDG_COLORS.muted, fontSize: 13 }}>
          Showing {filtered.length} of {registrations.length} registrations
        </div>
      </div>
    </div>
  );
}

// ——— LOGIN MODAL ———
function LoginModal({ open, onClose, onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const set = k => v => setForm(f => ({ ...f, [k]: v }));

  const handle = () => {
    if (form.email && form.password) {
      onLogin({ name: form.name || form.email.split("@")[0], email: form.email, role: "attendee" });
      onClose();
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={mode === "login" ? "Sign In" : "Create Account"}>
      {mode === "signup" && (
        <Input label="Full Name" value={form.name} onChange={set("name")} placeholder="Your name" required />
      )}
      <Input label="Email" type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" required />
      <Input label="Password" type="password" value={form.password} onChange={set("password")} placeholder="••••••••" required />
      <Btn onClick={handle} variant="gdg" full>{mode === "login" ? "Sign In" : "Create Account"}</Btn>
      <div style={{ textAlign: "center", marginTop: 16 }}>
        <button onClick={() => setMode(m => m === "login" ? "signup" : "login")} style={{
          background: "none", border: "none", color: GDG_COLORS.blue, cursor: "pointer", fontSize: 13
        }}>
          {mode === "login" ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>
      <div style={{ marginTop: 20, paddingTop: 20, borderTop: `1px solid ${GDG_COLORS.border}` }}>
        <div style={{ color: GDG_COLORS.muted, fontSize: 12, textAlign: "center", marginBottom: 12 }}>Or continue with</div>
        <div style={{ display: "flex", gap: 10 }}>
          {[["🔵", "Google"], ["🔷", "GitHub"]].map(([icon, name]) => (
            <button key={name} onClick={() => { onLogin({ name: "Demo User", email: "demo@gdg.com", role: "attendee" }); onClose(); }}
              style={{
                flex: 1, background: GDG_COLORS.surface, border: `1px solid ${GDG_COLORS.border}`,
                borderRadius: 10, padding: "10px", cursor: "pointer", color: GDG_COLORS.text, fontSize: 13, fontFamily: "inherit"
              }}>
              {icon} {name}
            </button>
          ))}
        </div>
      </div>
    </Modal>
  );
}

// ——— MAIN APP ———
export default function GDGPlatform() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registrations, setRegistrations] = useState(SAMPLE_REGISTRATIONS);
  const event = { ...MOCK_EVENT, registered: MOCK_EVENT.registered + (registrations.length - SAMPLE_REGISTRATIONS.length) };
  const countdown = useCountdown(event.date);

  const navItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "event", label: "Event", icon: "📋" },
    { id: "register", label: "Register", icon: "✍" },
    { id: "gallery", label: "Gallery", icon: "🖼" },
    { id: "attendees", label: "Attendees", icon: "👥" },
  ];

  const handleRegister = (data) => {
    setRegistrations(prev => [...prev, data]);
  };

  return (
    <div style={{
      fontFamily: "'Google Sans', 'Segoe UI', sans-serif",
      background: GDG_COLORS.darkBg,
      minHeight: "100vh",
      color: GDG_COLORS.text,
    }}>
      {/* Navbar */}
      <nav style={{
        background: GDG_COLORS.cardBg, borderBottom: `1px solid ${GDG_COLORS.border}`,
        padding: "0 24px", position: "sticky", top: 0, zIndex: 100
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <GDGLogo />
          <div style={{ display: "flex", gap: 4, overflowX: "auto" }}>
            {navItems.map(n => (
              <button key={n.id} onClick={() => setPage(n.id)} style={{
                background: page === n.id ? GDG_COLORS.blue + "22" : "transparent",
                border: "none", borderRadius: 8, padding: "7px 14px",
                color: page === n.id ? GDG_COLORS.blue : GDG_COLORS.muted,
                cursor: "pointer", fontSize: 13, fontWeight: page === n.id ? 700 : 500,
                transition: "all 0.2s", whiteSpace: "nowrap", fontFamily: "inherit"
              }}>
                <span style={{ display: "none" }}>{n.icon} </span>{n.label}
              </button>
            ))}
          </div>
          <div>
            {user ? (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Avatar initials={user.name.slice(0, 2).toUpperCase()} size={34} />
                <button onClick={() => setUser(null)} style={{ background: "none", border: "none", color: GDG_COLORS.muted, cursor: "pointer", fontSize: 12 }}>Sign out</button>
              </div>
            ) : (
              <Btn onClick={() => setLoginOpen(true)} variant="primary" small>Sign In</Btn>
            )}
          </div>
        </div>
      </nav>

      {/* Page content */}
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 20px 60px" }}>
        {page === "home" && <HomePage setPage={setPage} event={event} countdown={countdown} />}
        {page === "event" && <EventPage event={event} />}
        {page === "register" && <RegisterPage onRegister={handleRegister} registrations={registrations} />}
        {page === "gallery" && <GalleryPage />}
        {page === "attendees" && <AttendeesPage registrations={registrations} />}
      </main>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${GDG_COLORS.border}`, padding: "24px 20px", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 10 }}>
          {[GDG_COLORS.blue, GDG_COLORS.red, GDG_COLORS.yellow, GDG_COLORS.green].map((c, i) => (
            <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div style={{ color: GDG_COLORS.muted, fontSize: 13 }}>
          Google Developer Group Coimbatore · Built with ❤ for the community
        </div>
      </footer>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} onLogin={setUser} />
    </div>
  );
}