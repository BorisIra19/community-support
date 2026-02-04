import React, { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link to="/" style={styles.brand}>
          <span style={styles.logo}>🤝</span>
          <span style={styles.brandText}>community-support</span>
        </Link>
        
        <div style={styles.navLinks}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/feed" style={styles.link}>Feed</Link>
          
          {user ? (
            <>
              <Link to="/create-request" style={styles.link}>New Request</Link>
              <Link to="/profile" style={styles.link}>Profile</Link>
              <button onClick={logout} style={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              <Link to="/register" style={styles.link}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles: { [key: string]: CSSProperties } = {
  navbar: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '1rem 0',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  } as CSSProperties,
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as CSSProperties,
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    textDecoration: 'none',
    color: 'white',
    fontSize: '1.3rem',
    fontWeight: 'bold',
  } as CSSProperties,
  logo: {
    fontSize: '1.5rem',
  } as CSSProperties,
  brandText: {
    color: '#3498db',
    textDecoration: 'none',
  } as CSSProperties,
  navLinks: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  } as CSSProperties,
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '0.95rem',
    transition: 'color 0.3s ease',
  } as CSSProperties,
  logoutBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    transition: 'background-color 0.3s ease',
  } as CSSProperties,
};
