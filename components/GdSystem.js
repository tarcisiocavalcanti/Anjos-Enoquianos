'use client';

import WatchtowerPanel from './WatchtowerPanel';

export default function GdSystem({ compact = false }) {
  return (
    <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <WatchtowerPanel compact={compact} />
      </div>
    </div>
  );
}
