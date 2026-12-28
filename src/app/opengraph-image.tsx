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
            'radial-gradient(circle at 80% 34%, rgba(255, 30, 60, 0.34) 0%, rgba(14, 7, 10, 1) 62%)',
          backgroundColor: '#070508',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '18px',
              backgroundColor: '#0E070A',
              border: '2px solid #FF1E3C',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FF1E3C',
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
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#FF5A70', marginTop: '6px', letterSpacing: '0.18em' }}>
              DIGITAL SERVICES · BANGLADESH &amp; WORLDWIDE
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '900px' }}>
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
          <div style={{ fontSize: '26px', fontWeight: 500, color: '#BEB0B6', marginTop: '20px' }}>
            Promo Videos (৳999) · Next.js Websites (৳20,000) · Custom SaaS (৳30,000+)
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 30, 60, 0.28)',
            paddingTop: '24px',
            fontSize: '20px',
            fontWeight: 600,
            color: '#FF6E82',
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
