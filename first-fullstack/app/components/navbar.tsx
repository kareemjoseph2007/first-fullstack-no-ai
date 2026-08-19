export default function Navbar() {
  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 32px',
        backgroundColor: '#111827',
        color: '#ffffff',
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
      }}
    >
      <div>
        <a
          href="/"
          style={{
            color: '#ffffff',
            textDecoration: 'none',
            fontSize: '1.25rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          MyBrand
        </a>
      </div>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        <a href="#home" style={navLinkStyle}>
          Home
        </a>
        <a href="#about" style={navLinkStyle}>
          About
        </a>
        <a href="#services" style={navLinkStyle}>
          Services
        </a>
        <a href="#contact" style={navLinkStyle}>
          Contact
        </a>
      </div>
    </nav>
  );
}

const navLinkStyle = {
  color: '#d1d5db',
  textDecoration: 'none',
  fontSize: '0.95rem',
  transition: 'color 0.2s ease',
};
