import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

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
          backgroundColor: '#ece7dc',
          color: '#0a0a0a',
          borderTop: '14px solid #b4101c',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            <div
              style={{
                width: '56px',
                height: '56px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#0a0a0a',
                color: '#ece7dc',
                fontSize: '28px',
                fontWeight: 900,
              }}
            >
              MJ
            </div>
            <span
              style={{
                fontSize: '22px',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
              }}
            >
              MOHD-JUNAID-05
            </span>
          </div>
          <span
            style={{
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#b4101c',
            }}
          >
            VOLUME 01
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              fontSize: '108px',
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
          >
            MOHD JUNAID
          </div>
          <div
            style={{
              fontSize: '34px',
              color: '#5c5850',
              fontWeight: 600,
            }}
          >
            Full-Stack Developer · AI Engineering · Hyderabad
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '3px solid #0a0a0a',
            paddingTop: '20px',
            fontSize: '20px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          <span>NEXT.JS · TYPESCRIPT · PYTHON · C</span>
          <span style={{ color: '#b4101c' }}>DEVELOPER PORTFOLIO</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
