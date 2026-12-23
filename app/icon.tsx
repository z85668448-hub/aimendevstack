import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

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
          background: '#0B0F19',
          borderRadius: 7,
          border: '1.5px solid rgba(16, 185, 129, 0.45)',
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 3L4.5 19.5H8L12 10.5L16 19.5H19.5L12 3Z"
            fill="#F8FAFC"
          />
          <path d="M12 12.5L8.8 14.3L12 16.1L15.2 14.3L12 12.5Z" fill="#34D399" />
          <path d="M12 16.4L8.8 18.2L12 20L15.2 18.2L12 16.4Z" fill="#10B981" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
