export function LoginBackgroundDecoration() {
  return (
    <div className="fixed top-0 right-0 -z-10 pointer-events-none opacity-20 lg:opacity-10">
      <svg fill="none" height="600" viewBox="0 0 600 600" width="600" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M500 300C500 410.457 410.457 500 300 500C189.543 500 100 410.457 100 300C100 189.543 189.543 100 300 100C410.457 100 500 189.543 500 300Z"
          fill="url(#paint0_linear)"
          fillOpacity="0.5"
        ></path>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear" x1="100" x2="500" y1="100" y2="500">
            <stop stopColor="#0058bc"></stop>
            <stop offset="1" stopColor="#4c4aca" stopOpacity="0"></stop>
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
