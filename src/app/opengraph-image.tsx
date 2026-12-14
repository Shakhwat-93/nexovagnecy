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
            'radial-gradient(circle at 82% 38%, rgba(164, 100, 255, 0.32) 0%, rgba(248, 246, 252, 1) 62%)',
          backgroundColor: '#F8F6FC',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #9C5BFF 0%, #6D22DF 50%, #31097A 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: '34px',
              fontWeight: 800,
            }}
          >
            N
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '30px', fontWeight: 800, color: '#7328E8', lineHeight: 1 }}>
              Nexova Hub
            </span>
            <span style={{ fontSize: '15px', fontWeight: 600, color: '#584F73', marginTop: '4px' }}>
              CREATIVE DIGITAL AGENCY · BANGLADESH &amp; WORLDWIDE
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '880px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 800,
              color: '#180E30',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
            }}
          >
            Motion Graphics, Website Development &amp; SaaS Studio
          </div>
          <div style={{ fontSize: '26px', fontWeight: 500, color: '#584F73', marginTop: '20px' }}>
            Promo Videos (৳999) · Next.js Websites (৳20,000) · Custom SaaS (৳30,000+)
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(115, 40, 232, 0.18)',
            paddingTop: '24px',
            fontSize: '20px',
            fontWeight: 600,
            color: '#340B7E',
          }}
        >
          <span>99+ Live Video Demos at /demo</span>
          <span>WhatsApp: +880 1540-400247</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
