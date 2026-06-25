import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export function Shell() {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />

      <main
        style={{
          flex: 1,
          marginLeft: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-expanded)',
          transition: 'margin-left var(--transition-base)',
          minHeight: '100vh',
          backgroundColor: 'var(--color-surface)',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--content-max-width)',
            margin: '0 auto',
            padding: 'var(--space-8) var(--space-8)',
          }}
        >
          <Outlet />
        </div>
      </main>
    </div>
  );
}
