import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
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
          border: '2px solid #c98a3d',
          borderRadius: 6,
          color: '#eef1f4',
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: -0.5,
        }}
      >
        MK
      </div>
    ),
    { ...size }
  );
}
