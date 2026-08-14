import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site.config';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = siteConfig.seo.title;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0b0d10',
          padding: '80px 88px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 72,
            height: 72,
            border: '2px solid #c98a3d',
            borderRadius: 10,
            color: '#eef1f4',
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          MK
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ color: '#eef1f4', fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
            {siteConfig.author.name}
          </div>
          <div style={{ color: '#c98a3d', fontSize: 32, fontWeight: 600 }}>
            {siteConfig.author.jobTitle}
          </div>
          <div style={{ color: '#9aa3ae', fontSize: 26, maxWidth: 900 }}>
            {siteConfig.author.tagline}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
