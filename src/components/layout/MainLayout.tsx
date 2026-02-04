import React, { CSSProperties, ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div style={styles.wrapper}>
      <Navbar />
      <div style={styles.container}>
        <Sidebar />
        <main style={styles.mainContent}>
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

const styles: { [key: string]: CSSProperties } = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  } as CSSProperties,
  container: {
    display: 'flex',
    flex: 1,
    maxWidth: '1400px',
    margin: '0 auto',
    width: '100%',
    gap: '2rem',
    padding: '2rem 1rem',
  } as CSSProperties,
  mainContent: {
    flex: 1,
    minWidth: 0,
  } as CSSProperties,
};
