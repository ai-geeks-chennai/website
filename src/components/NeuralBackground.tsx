export function NeuralBackground() {
  return (
    <div className="neural-background" aria-hidden="true">
      <svg
        viewBox="0 0 1440 1100"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="background-neural-line" x1="0" y1="0" x2="1440" y2="1100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#54D9FF" stopOpacity=".04" />
            <stop offset=".48" stopColor="#54D9FF" stopOpacity=".8" />
            <stop offset="1" stopColor="#C785FF" stopOpacity=".24" />
          </linearGradient>
        </defs>
        <g className="neural-connections" stroke="url(#background-neural-line)" strokeWidth="1.15" strokeDasharray="4 10">
          <path d="M22 170 142 115 260 195 350 88 465 160 560 76M22 170l94 145 144-120 104 172 101-207 95 120M116 315l170 62 78-10 153-207 140 95M142 115l118 80 90-107 115 72 95-84" />
          <path d="m890 100 102 82 110-128 100 91 135-55M890 100l75 175 129-93 85 148 123-240 135 55M965 275l99 142 115-87 85 89 138-89M992 182l72 235 85-322 100 230 50-139" />
          <path d="M210 710 324 630l106 99 128-134 100 87M210 710l80 158 140-139 122 95 106-142M324 630l106 179 128-214 78 87 108-134" />
          <path d="m770 825 112-135 110 93 125-166 130 106M770 825l89 152 133-194 125 96 130-156M882 690l110 93 125-166 120 106" />
        </g>
        <g className="neural-points">
          <circle cx="22" cy="170" r="3" /><circle cx="142" cy="115" r="2.5" /><circle cx="260" cy="195" r="3.5" />
          <circle cx="350" cy="88" r="2.5" /><circle cx="465" cy="160" r="3" /><circle cx="560" cy="76" r="2.5" />
          <circle cx="116" cy="315" r="2.5" /><circle cx="286" cy="377" r="3" /><circle cx="390" cy="367" r="2.5" />
          <circle cx="992" cy="182" r="3" /><circle cx="1102" cy="54" r="2.5" /><circle cx="1202" cy="145" r="3" />
          <circle cx="1337" cy="90" r="2.5" /><circle cx="965" cy="275" r="3.5" /><circle cx="1064" cy="417" r="2.5" />
          <circle cx="1179" cy="330" r="3" /><circle cx="1264" cy="419" r="2.5" /><circle cx="1402" cy="330" r="3" />
          <circle cx="210" cy="710" r="3" /><circle cx="324" cy="630" r="2.5" /><circle cx="430" cy="729" r="3.5" />
          <circle cx="558" cy="595" r="2.5" /><circle cx="664" cy="682" r="3" /><circle cx="290" cy="868" r="2.5" />
          <circle cx="430" cy="729" r="3" /><circle cx="552" cy="824" r="2.5" /><circle cx="658" cy="682" r="3" />
          <circle cx="770" cy="825" r="3" /><circle cx="882" cy="690" r="2.5" /><circle cx="992" cy="783" r="3" />
          <circle cx="1117" cy="617" r="2.5" /><circle cx="1247" cy="723" r="3" /><circle cx="859" cy="977" r="2.5" />
          <circle cx="992" cy="783" r="3" /><circle cx="1117" cy="879" r="2.5" /><circle cx="1247" cy="723" r="3" />
        </g>
      </svg>
    </div>
  );
}
