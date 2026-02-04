import React, { CSSProperties } from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.content}>
          <p style={styles.text}>
            © {currentYear} <strong>community-support</strong>
          </p>
          <p style={styles.tagline}>Building communities, supporting each other.</p>
        </div>
        <div style={styles.links}>
          <a href="#privacy" style={styles.link}>Privacy Policy</a>
          <a href="#terms" style={styles.link}>Terms of Service</a>
          <a href="#contact" style={styles.link}>Contact</a>
        </div>
      </div>
    </footer>
  );
};

const styles: { [key: string]: CSSProperties } = {
  footer: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '2rem 0',
    marginTop: 'auto',
  } as CSSProperties,
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '2rem',
  } as CSSProperties,
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  } as CSSProperties,
  text: {
    margin: 0,
    fontSize: '0.95rem',
  } as CSSProperties,
  tagline: {
    margin: 0,
    fontSize: '0.85rem',
    color: '#95a5a6',
  } as CSSProperties,
  links: {
    display: 'flex',
    gap: '1.5rem',
  } as CSSProperties,
  link: {
    color: '#3498db',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.3s ease',
  } as CSSProperties,
};
