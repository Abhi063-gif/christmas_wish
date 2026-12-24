export function Jacaranda() {
  const blobs: [number, number, number, string][] = [
    [60, 90, 46, '#7a5fc0'], [120, 56, 54, '#8d72d2'], [176, 92, 48, '#7a5fc0'], [92, 48, 40, '#a08ae0'],
    [150, 38, 36, '#a08ae0'], [36, 112, 28, '#6a50ae'], [200, 116, 28, '#6a50ae'], [118, 100, 46, '#8d72d2'],
  ]
  return (
    <svg viewBox="0 0 236 300" aria-hidden="true">
      <path d="M108 296C114 240 112 200 84 140M116 296C118 230 122 190 158 130M112 230C114 190 118 150 118 110" stroke="#4a2c44" strokeWidth="12" fill="none" strokeLinecap="round" />
      {blobs.map(([x, y, r, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={c} />)}
      {[[50, 78], [84, 34], [130, 30], [170, 76], [110, 80], [146, 100], [70, 110], [196, 108], [100, 60]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="7" fill="#bba9ef" />)}
      <ellipse cx="114" cy="296" rx="74" ry="5" fill="#8d72d2" opacity=".6" />
    </svg>
  )
}

export function Palm() {
  return (
    <svg viewBox="0 0 200 330" aria-hidden="true">
      <path d="M96 326C104 240 104 170 88 92" stroke="#8a5a45" strokeWidth="15" fill="none" strokeLinecap="round" />
      {[-150, -115, -70, -35, 0, 32, 175].map((a, i) => (
        <path key={a} transform={`translate(88 92) rotate(${a})`} d="M0 0C30 -26 66 -22 90 14C62 0 32 2 0 0Z" fill={i % 2 ? '#3f8a62' : '#57a474'} />
      ))}
      <circle cx="82" cy="98" r="8" fill="#6b4030" /><circle cx="97" cy="100" r="8" fill="#7a4a38" />
    </svg>
  )
}

export function Kangaroo() {
  return (
    <svg viewBox="-22 0 122 130" aria-hidden="true">
      <path d="M34 96C16 98 6 114 -18 114C-6 124 24 124 44 114Z" fill="#a9683f" />
      <path d="M50 44C66 44 72 62 69 80C68 100 60 116 42 116C24 116 20 98 27 80C32 64 38 48 50 44Z" fill="#c07d4d" />
      <path d="M58 62C66 72 66 94 56 106C50 96 50 76 58 62Z" fill="#e8b98a" />
      <path d="M44 56C44 40 50 24 62 21C72 19 86 29 89 33C89 39 78 41 71 40C66 46 65 54 66 62Z" fill="#c07d4d" />
      <path d="M58 24C50 14 50 4 53 -1C60 4 64 12 65 21ZM66 21C64 11 67 3 72 0C76 7 74 15 72 23Z" fill="#a9683f" />
      <circle cx="71" cy="29" r="2.200" fill="#22142f" /><circle cx="88" cy="34" r="2.400" fill="#22142f" />
      <path d="M62 66L77 72L76 82" stroke="#a9683f" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="42" cy="98" rx="19" ry="17" fill="#b37245" />
      <path d="M36 112L44 122H76" stroke="#a9683f" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 22C50 10 60 6 72 8C68 11 68 15 71 19Z" fill="#d42a58" /><circle cx="73" cy="8" r="4" fill="#fff6ea" />
      <path d="M48 23L73 19" stroke="#fff6ea" strokeWidth="6" strokeLinecap="round" />
      <path d="M52 48Q58 56 68 53" stroke="#d42a58" strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function Cockatoo() {
  return (
    <svg viewBox="0 0 70 80" aria-hidden="true">
      <path d="M26 58L8 78L22 74L34 64Z" fill="#e9dfd8" />
      <path d="M22 40C22 22 34 14 46 16C58 18 58 32 52 42C50 56 42 66 32 66C24 64 22 52 22 40Z" fill="#fffaf2" />
      <path className="wing" d="M28 36C18 44 16 60 24 70C36 64 44 50 42 38Z" fill="#efe5dc" />
      <path d="M40 17C30 12 26 4 26 0C32 2 36 5 38 8C36 4 38 0 38 -2C44 3 48 10 48 17Z" fill="#ffd23f" />
      <path d="M55 24C64 23 65 32 58 36C57 32 54 30 53 28Z" fill="#3a2c45" />
      <circle cx="47" cy="26" r="2.600" fill="#22142f" />
      <path d="M36 66V74M42 63V73" stroke="#6b5a72" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** The rotary clothesline: an Australian backyard icon, ideal for fairy lights. */
export function Clothesline() {
  return (
    <svg viewBox="0 0 170 150" aria-hidden="true">
      <path d="M85 150V34" stroke="#d6dde0" strokeWidth="6" />
      <g className="spin">
        <path d="M85 46L8 22M85 46L162 22M85 46L48 14M85 46L122 14" stroke="#d6dde0" strokeWidth="4" strokeLinecap="round" />
        <path d="M8 22L48 14H122L162 22L85 34Z" fill="none" stroke="#d6dde0" strokeWidth="2" />
        <path d="M20 26h26v30h-26zM132 25h22v34h-22z" fill="#fff6ea" />
        <path d="M58 30h22v22l-6 10h-10l-6 -10z" fill="#d42a58" /><path d="M58 30h22v6h-22z" fill="#fff6ea" />
        <path d="M98 31h20v14h-14v12h-6z" fill="#2d6a5a" />
        {[8, 28, 48, 73, 97, 122, 142, 162].map((x, i) => <circle key={x} cx={x} cy={[22, 18, 14, 14, 14, 14, 18, 22][i]} r="3.500" fill={['#ffd66b', '#ff5f8f', '#7fe0b4'][i % 3]} />)}
      </g>
    </svg>
  )
}

function LeapingRoo({ x, i }: { x: number; i: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="leap" style={{ animationDelay: `${i * -0.21}s` }}>
        <path d="M34 42C18 44 6 52 -10 66C8 64 24 62 40 58Z" />
        <path d="M26 48C28 30 50 21 70 25C82 28 84 34 79 40C72 50 56 60 40 60C30 60 25 56 26 48Z" />
        <path d="M68 28C76 20 82 12 90 10C97 8 106 13 110 17C110 21 102 23 96 22C90 26 87 32 80 42Z" />
        <path d="M89 12L84 -4L95 8ZM94 10L95 -6L100 9Z" />
        <path d="M44 56L24 66L34 80L50 82M76 38L84 48L94 46" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  )
}

export function Sleigh() {
  return (
    <svg viewBox="0 -20 720 130" aria-hidden="true" fill="currentColor">
      <path d="M150 40Q300 66 340 40T500 38T650 34" fill="none" stroke="currentColor" strokeWidth="2" opacity=".7" />
      {/* Sack, Santa, sleigh */}
      <path d="M22 56C6 34 22 8 46 14C66 20 70 44 60 60Z" opacity=".8" />
      <path d="M70 60C66 34 80 24 96 26C112 28 118 44 112 60Z" />
      <circle cx="98" cy="16" r="11" /><path d="M88 11C88 -4 100 -12 116 -6C110 -2 110 4 110 10Z" /><circle cx="118" cy="-5" r="4" />
      <path d="M104 38L136 44" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <path d="M8 46C18 56 30 58 60 58H118C132 58 140 46 152 34C158 60 146 84 122 86H44C22 84 10 68 8 46Z" />
      <path d="M28 102H138C156 102 164 90 158 80M52 86V102M112 86V102" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => <LeapingRoo key={i} x={210 + i * 128} i={i} />)}
    </svg>
  )
}
