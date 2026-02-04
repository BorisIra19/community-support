import React, { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();

  return (
    <aside style={styles.sidebar}>
      <div style={styles.sidebarContent}>
        <h3 style={styles.heading}>Quick Links</h3>
        <nav style={styles.nav}>
          <Link to="/feed" style={styles.navItem}>Latest Requests</Link>
          <Link to="/profile" style={styles.navItem}>My Profile</Link>
          {user?.role === 'admin' && (
            <Link to="/admin" style={styles.navItem}>Admin Dashboard</Link>
          )}
        </nav>

        <h3 style={styles.heading}>About</h3>
        <p style={styles.about}>
          community-support is a platform for community members to share requests and support each other.
        </p>
      </div>
    </aside>
  );
};

const styles: { [key: string]: CSSProperties } = {
  sidebar: {
    width: '250px',
    backgroundColor: '#ecf0f1',
    borderRadius: '8px',
    padding: '1.5rem',
    height: 'fit-content',
    position: 'sticky',
    top: '100px',
  } as CSSProperties,
  sidebarContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  } as CSSProperties,
  heading: {
    fontSize: '1.1rem',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  } as CSSProperties,
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  } as CSSProperties,
  navItem: {
    color: '#3498db',
    textDecoration: 'none',
    padding: '0.5rem 0',
    transition: 'color 0.3s ease',
  } as CSSProperties,
  about: {
    fontSize: '0.9rem',
    color: '#555',
    lineHeight: '1.5',
  } as CSSProperties,
};
