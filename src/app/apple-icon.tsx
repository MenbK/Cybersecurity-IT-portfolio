import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0b0d10',
          border: '6px solid #c98a3d',
          borderRadius: 32,
          color: '#eef1f4',
          fontSize: 76,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        MK
      </div>
    ),
    { ...size }
  );
}
