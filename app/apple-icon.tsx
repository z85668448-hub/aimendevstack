import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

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
          background: '#0B0F19',
          borderRadius: 36,
          border: '4px solid rgba(16, 185, 129, 0.4)',
        }}
      >
        <svg
          width="124"
          height="124"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2.8L4 20H7.6L12 10.2L16.4 20H20L12 2.8Z"
            fill="#F8FAFC"
          />
          <path d="M12 11.4L8.6 13.3L12 15.2L15.4 13.3L12 11.4Z" fill="#34D399" />
          <path d="M12 14.5L8.6 16.4L12 18.3L15.4 16.4L12 14.5Z" fill="#10B981" />
          <path d="M12 17.6L8.6 19.5L12 21.4L15.4 19.5L12 17.6Z" fill="#0EA5E9" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
