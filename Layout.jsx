import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children, sidebarProps }) => {
  return (
    <div className="flex min-h-screen">
      <Sidebar {...sidebarProps} />
      <main className="flex-1 p-8 overflow-y-auto">
        <Header />
        {children}
      </main>
    </div>
  );
};

export default Layout;
