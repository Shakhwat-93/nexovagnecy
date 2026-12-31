import { ImageResponse } from 'next/og';

export const alt = 'Nexova Hub — Motion Designer, Website Development & SaaS Agency';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'linear-gradient(135deg, #280B6A 0%, #5B1DD6 48%, #7B2FF2 100%)',
          backgroundColor: '#3B0F8C',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '18px',
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(255,255,255,0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#7328E8',
              fontSize: '36px',
              fontWeight: 800,
            }}
          >
            N
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '32px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1 }}>
              Nexova Hub
            </span>
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#D8C7FF', marginTop: '6px', letterSpacing: '0.18em' }}>
              DIGITAL SERVICES · BANGLADESH &amp; WORLDWIDE
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '920px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
            }}
          >
            Motion Graphics, Website Development &amp; SaaS Studio
          </div>
          <div style={{ fontSize: '26px', fontWeight: 500, color: '#EDE7FF', marginTop: '20px' }}>
            Promo Videos (৳999) · Next.js Websites (৳20,000) · Custom SaaS (৳30,000+)
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.25)',
            paddingTop: '24px',
            fontSize: '20px',
            fontWeight: 600,
            color: '#F3EEFF',
          }}
        >
          <span>235+ Live Video Demos at /demo</span>
          <span>WhatsApp: +880 1540-400247</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
