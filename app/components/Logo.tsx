export function LogoMark({ className = "w-6 h-6", fill = "#040404" }: { className?: string; fill?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 124.63 124.63" className={className}>
      <g>
        <g>
          <polygon fill={fill} points="41.31 32 22.51 13.38 13.38 22.52 32.01 41.31 41.31 32" />
          <polygon fill={fill} points="41.31 92.64 40.51 93.43 37.37 96.55 22.52 111.25 13.38 102.12 28.09 87.27 31.22 84.13 32.01 83.33 41.31 92.64" />
          <polygon fill={fill} points="83.33 92.63 102.13 111.26 111.26 102.12 92.64 83.32 83.33 92.63" />
          <polygon fill={fill} points="111.26 22.51 92.58 41.24 83.39 32.07 83.33 32.01 102.12 13.38 111.26 22.51" />
        </g>
        <path fill={fill} d="M71.93,0v41.61l-30.27,30.32H0v-19.22h43.1c5.3,0,9.61-4.31,9.61-9.61V0h19.22Z" />
        <path fill={fill} d="M124.63,52.71v19.22h-43.1c-5.3,0-9.61,4.31-9.61,9.61v43.1h-19.22v-41.74l30.16-30.19h41.77Z" />
      </g>
    </svg>
  );
}
