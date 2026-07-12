import React from 'react';

export default function AnimatedList({ children, className = "" }) {
  const styleTag = (
    <style>
      {`
        @keyframes customFadeInUp {
          from {
            opacity: 0;
            transform: translateY(15px) scale(0.99);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animated-gallery-item {
          opacity: 0;
          animation: customFadeInUp 0.3s ease-out forwards;
          will-change: transform, opacity;
        }
      `}
    </style>
  );

  return (
    <div className={className}>
      {styleTag}
      {React.Children.map(children, (child, index) => (
        <div
          className="animated-gallery-item"
          style={{
            animationDelay: `${index * 0.03}s`,
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}