type Props = {
  className?: string;
  fill?: string;
  size?: number;
};

export function PawIcon({ className, fill = '#F37A24', size }: Props) {
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
    >
      <ellipse cx="60" cy="60" rx="22" ry="30" fill={fill} />
      <ellipse cx="100" cy="42" rx="22" ry="30" fill={fill} />
      <ellipse cx="140" cy="60" rx="22" ry="30" fill={fill} />
      <ellipse cx="170" cy="100" rx="20" ry="26" fill={fill} />
      <path
        d="M 60 110 Q 100 80 140 110 Q 160 145 100 165 Q 40 145 60 110 Z"
        fill={fill}
      />
    </svg>
  );
}

export function PawMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <ellipse cx="30" cy="30" rx="10" ry="13" fill="white" />
      <ellipse cx="50" cy="22" rx="10" ry="13" fill="white" />
      <ellipse cx="70" cy="30" rx="10" ry="13" fill="white" />
      <ellipse cx="82" cy="50" rx="9" ry="12" fill="white" />
      <path d="M30 55 Q50 40 70 55 Q80 75 50 82 Q20 75 30 55Z" fill="white" />
    </svg>
  );
}
