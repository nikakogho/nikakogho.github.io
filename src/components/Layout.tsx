import React, { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const isImmersive = pathname === '/';
  const isNexus = /^\/nexus(?:\/|$)/i.test(pathname);
  const isGraphView = pathname === '/nexus/graph';

  useEffect(() => {
    // Section links manage their own target. Every ordinary route change should
    // start at the top instead of inheriting a long post's scroll position.
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className={`app-container${isImmersive ? ' app-container--immersive' : ''}${isNexus ? ' app-container--nexus' : ''}${isGraphView ? ' app-container--graph' : ''}`}>
      {!isImmersive && <Header />}
      <main className={`content-container${isImmersive ? ' content-container--immersive' : ''}${isGraphView ? ' content-container--graph' : ''}`}>
        {children}
      </main>
    </div>
  );
};

export default Layout;
