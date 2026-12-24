import type { ReactElement } from 'react'
import { Lights } from './Lights'

export interface House {
  id: string
  name: string
  wish: string
  /** Position and size on the street, in street units (the street is 2200 wide). */
  x: number
  w: number
  h: number
  Art: () => ReactElement
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

const SantaHat = ({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-12 0C-10 -16 2 -26 18 -18C14 -14 12 -8 12 0Z" fill="#d42a58" />
    <circle cx="19" cy="-16" r="4.5" fill="#fff6ea" />
    <rect x="-15" y="-4" width="30" height="8" rx="4" fill="#fff6ea" />
  </g>
)

function Window({ x, y, w, h, panes = 2, frame = '#fff1e0' }: { x: number; y: number; w: number; h: number; panes?: number; frame?: string }) {
  return (
    <g>
      <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} fill={frame} />
      <rect className="glass" x={x} y={y} width={w} height={h} />
      {range(panes - 1).map((i) => (
        <rect key={i} x={x + ((i + 1) * w) / panes - 1} y={y} width="2" height={h} fill={frame} />
      ))}
      <rect x={x} y={y + h * 0.38} width={w} height="2" fill={frame} />
      <rect x={x - 6} y={y + h + 3} width={w + 12} height="4" fill={frame} opacity=".85" />
    </g>
  )
}

function MiniWreath({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="8" fill="none" stroke="#5f9a76" strokeWidth="5" />
      {range(6).map((i) => (
        <circle key={i} cx={Math.round(Math.cos(i * 1.047) * 80) / 10} cy={Math.round(Math.sin(i * 1.047) * 80) / 10} r="1.8" fill="#e0355f" />
      ))}
    </g>
  )
}

function Federation() {
  return (
    <svg viewBox="0 -30 360 310">
      <defs>
        <pattern id="brick" width="16" height="10" patternUnits="userSpaceOnUse">
          <rect width="16" height="10" fill="#b0503f" />
          <path d="M0 0H16M0 5H16M4 0V5M12 5V10" stroke="#8f3c33" strokeWidth="1" />
        </pattern>
        <pattern id="tile" width="14" height="9" patternUnits="userSpaceOnUse">
          <rect width="14" height="9" fill="#c9623f" />
          <path d="M0 9Q3.500 5 7 9T14 9" stroke="#9f4630" strokeWidth="1.300" fill="none" />
        </pattern>
      </defs>
      {/* Santa, mid-delivery */}
      <g className="reveal santa-legs">
        <g className="kick kick-a"><path d="M110 26V2" stroke="#d42a58" strokeWidth="11" strokeLinecap="round" /><path d="M105 -4H116V-12Q116 -17 108 -17H98Q96 -11 105 -10Z" fill="#22142f" /><rect x="103" y="-5" width="14" height="6" rx="3" fill="#fff6ea" /></g>
        <g className="kick kick-b"><path d="M126 26V6" stroke="#d42a58" strokeWidth="11" strokeLinecap="round" /><path d="M121 0H132V-8Q132 -13 140 -13H142Q146 -6 132 -6Z" fill="#22142f" /><rect x="119" y="-1" width="14" height="6" rx="3" fill="#fff6ea" /></g>
      </g>
      <rect x="98" y="24" width="40" height="62" fill="url(#brick)" />
      <rect x="93" y="20" width="50" height="9" rx="1" fill="#f3dcc0" />
      <path d="M18 134L92 58H276L344 134Z" fill="url(#tile)" />
      <path d="M92 58H276" stroke="#e98a5d" strokeWidth="6" strokeLinecap="round" />
      <rect x="36" y="132" width="290" height="128" fill="url(#brick)" />
      <rect x="36" y="132" width="172" height="30" fill="#5d2536" opacity=".45" />
      {/* Gable */}
      <path d="M200 142L268 62L336 142Z" fill="#f7e3c8" />
      {[222, 245, 268, 291, 314].map((x) => <path key={x} d={`M${x} 142V${142 - (46 - Math.abs(x - 268)) * 1.17 - 26}`} stroke="#7e2f3f" strokeWidth="4" />)}
      <path d="M192 148L268 58L344 148" fill="none" stroke="#fff1e0" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M268 58V40" stroke="#fff1e0" strokeWidth="4" strokeLinecap="round" />
      <rect x="212" y="142" width="114" height="118" fill="url(#brick)" />
      <Window x={232} y={168} w={74} h={56} panes={3} />
      <path d="M224 160H314L320 168H218Z" fill="#7e2f3f" />
      {/* Verandah */}
      <Window x={52} y={178} w={30} h={48} />
      <Window x={156} y={178} w={34} h={48} />
      <rect x="100" y="170" width="40" height="82" fill="#fff1e0" />
      <rect x="104" y="174" width="32" height="78" fill="#2d6a5a" />
      <rect className="glass" x="109" y="179" width="22" height="18" />
      <MiniWreath x={120} y={213} />
      <path d="M22 132H212V150H8Z" fill="#7d8f96" />
      {range(12).map((i) => <path key={i} d={`M${30 + i * 16} 132L${20 + i * 16.8} 150`} stroke="#627279" strokeWidth="2" />)}
      {[18, 92, 148, 204].map((x) => <rect key={x} x={x} y="150" width="6" height="104" fill="#fff1e0" />)}
      {[24, 98, 154].map((x, i) => {
        const w = [68, 50, 50][i]
        return <path key={x} d={`M${x} 152H${x + w}V172Q${x + w / 2} 150 ${x} 172Z`} fill="#fff1e0" />
      })}
      <rect x="10" y="250" width="320" height="12" fill="#d9b48e" />
      <rect x="92" y="262" width="58" height="9" fill="#e7c6a2" />
      <rect x="86" y="271" width="70" height="9" fill="#d9b48e" />
      {[10, 34, 58, 168, 192].map((x) => <ellipse key={x} cx={x + 14} cy="272" rx="17" ry="12" fill="#3f7a5a" />)}
      {[222, 250, 278, 306].map((x) => <ellipse key={x} cx={x + 10} cy="266" rx="20" ry="18" fill="#4b8a63" />)}
      <Lights points={[[18, 134], [92, 58], [184, 58], [268, 58], [344, 148]]} sag={3} />
      <Lights points={[[12, 151], [108, 151], [208, 151]]} sag={5} />
    </svg>
  )
}

function Queenslander() {
  return (
    <svg viewBox="0 0 370 300">
      <defs>
        <pattern id="iron" width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="9" height="9" fill="#c7d3d2" />
          <rect width="3.500" height="9" fill="#a3b4b6" />
        </pattern>
        <pattern id="board" width="10" height="9" patternUnits="userSpaceOnUse">
          <rect width="10" height="9" fill="#f3e4ce" />
          <rect y="7.500" width="10" height="1.500" fill="#cfb8a0" />
        </pattern>
        <pattern id="lattice" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 0L12 12M12 0L0 12" stroke="#e9d5bd" strokeWidth="2" />
        </pattern>
      </defs>
      <path d="M52 92L128 16H242L318 92Z" fill="url(#iron)" />
      <path d="M128 16H242" stroke="#e7efec" strokeWidth="6" strokeLinecap="round" />
      <rect x="46" y="96" width="278" height="112" fill="url(#board)" />
      <rect x="46" y="96" width="278" height="26" fill="#6e4a5a" opacity=".4" />
      <Window x={66} y={134} w={42} h={56} />
      <Window x={262} y={134} w={42} h={56} />
      <Window x={122} y={134} w={28} h={56} panes={1} />
      <Window x={220} y={134} w={28} h={56} panes={1} />
      <rect x="164" y="122" width="42" height="86" fill="#fff6ea" />
      <rect x="169" y="127" width="32" height="81" fill="#cf4a52" />
      <rect className="glass" x="174" y="132" width="22" height="22" />
      <MiniWreath x={185} y={172} />
      <path d="M46 88H324L366 116H4Z" fill="url(#iron)" />
      <path d="M4 116H366" stroke="#8b9da2" strokeWidth="4" />
      {/* Hanging star lanterns */}
      <g className="reveal">
        {[[52, 146], [118, 154], [252, 154], [318, 146]].map(([x, y], i) => (
          <g key={x} className="sway" style={{ transformOrigin: `${x}px 118px`, animationDelay: `${i * -0.7}s` }}>
            <path d={`M${x} 118V${y - 12}`} stroke="#fff6ea" strokeWidth="1.500" />
            <circle cx={x} cy={y} r="22" fill="#ffd66b" opacity=".25" />
            <path transform={`translate(${x} ${y})`} d="M0 -14L4 -4L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -4Z" fill="#ffe08a" />
          </g>
        ))}
      </g>
      {[10, 84, 154, 212, 282, 354].map((x) => (
        <g key={x}>
          <rect x={x} y="118" width="6" height="92" fill="#fff6ea" />
          <path d={`M${x - 9} 118H${x + 15}L${x + 3} 134Z`} fill="#fff6ea" />
        </g>
      ))}
      {range(13).map((i) => <rect key={i} x={16 + i * 11} y="180" width="3" height="28" fill="#fff6ea" />)}
      {range(13).map((i) => <rect key={i} x={219 + i * 11} y="180" width="3" height="28" fill="#fff6ea" />)}
      <path d="M10 178H157M215 178H360" stroke="#fff6ea" strokeWidth="5" />
      <rect x="2" y="206" width="366" height="12" fill="#e2c9ab" />
      {/* Stilts and lattice */}
      <rect x="10" y="218" width="350" height="72" fill="#3a2038" opacity=".75" />
      <rect x="10" y="218" width="350" height="72" fill="url(#lattice)" />
      {[10, 80, 280, 352].map((x) => <rect key={x} x={x} y="218" width="9" height="74" fill="#fff6ea" />)}
      <path d="M156 214H214L232 294H138Z" fill="#d9bd9d" />
      {range(7).map((i) => <path key={i} d={`M${154 - i * 2.4} ${222 + i * 11}H${216 + i * 2.4}`} stroke="#a98a70" strokeWidth="3" />)}
      <path d="M156 180V212L136 292M214 180V212L234 292" stroke="#fff6ea" strokeWidth="5" fill="none" strokeLinejoin="round" />
      {[34, 62, 96, 122, 248, 274, 306, 334].map((x, i) => <ellipse key={x} cx={x} cy="292" rx="22" ry={i % 2 ? 13 : 18} fill={i % 2 ? '#4b8a63' : '#3f7a5a'} />)}
      <Lights points={[[4, 117], [64, 117], [124, 117], [185, 117], [246, 117], [306, 117], [366, 117]]} sag={6} />
      <Lights points={[[52, 92], [128, 16], [242, 16], [318, 92]]} sag={2} />
    </svg>
  )
}

const Caroller = ({ x, coat, skin, hair, bob, delay }: { x: number; coat: string; skin: string; hair: string; bob?: boolean; delay: number }) => (
  <g transform={`translate(${x} 208)`}>
    <g className="bob" style={{ animationDelay: `${delay}s` }}>
      <path d="M-13 6V-14Q-13 -24 0 -24Q13 -24 13 -14V6Z" fill={coat} />
      {bob && <path d="M-12 -20V-34Q-12 -44 0 -44Q12 -44 12 -34V-20Z" fill={hair} />}
      <circle cy="-32" r="10" fill={hair} />
      <ellipse cy="-31" rx="8.600" ry="9.600" fill={skin} />
      <path d="M-3 -28.500Q0 -29.500 3 -28.500Q2.500 -24.500 0 -24.500Q-2.500 -24.500 -3 -28.500Z" fill="#a83248" />
      <path d="M-5 -33Q-3.500 -34.800 -2 -33M2 -33Q3.500 -34.800 5 -33" stroke="#2a1830" strokeWidth="1.200" fill="none" strokeLinecap="round" />
      <SantaHat x={0} y={-39} s={0.75} />
      <rect x="-9" y="-16" width="18" height="12" rx="1" fill="#fff6ea" />
    </g>
  </g>
)

function Terrace() {
  const lace = (y: number) => (
    <g>
      <rect x="14" y={y} width="202" height="4" fill="#fff1e0" />
      {range(12).map((i) => <path key={i} d={`M${16 + i * 16.7} ${y + 4}q8.300 16 16.600 0`} fill="none" stroke="#fff1e0" strokeWidth="3" />)}
      {range(12).map((i) => <circle key={i} cx={24.3 + i * 16.7} cy={y + 5} r="2.600" fill="#fff1e0" />)}
    </g>
  )
  const rail = (y: number) => (
    <g>
      <rect x="14" y={y} width="202" height="4" fill="#fff1e0" />
      <rect x="14" y={y + 28} width="202" height="4" fill="#fff1e0" />
      {range(12).map((i) => <g key={i}><circle cx={24.3 + i * 16.7} cy={y + 16} r="7" fill="none" stroke="#fff1e0" strokeWidth="2.200" /><path d={`M${16 + i * 16.7} ${y}V${y + 30}`} stroke="#fff1e0" strokeWidth="2.200" /></g>)}
    </g>
  )
  const awning = (y: number) => (
    <g>
      {range(12).map((i) => <path key={i} d={`M${26 + i * 14.8} ${y}h14.900L${10 + (i + 1) * 17.5} ${y + 20}h-17.600Z`} fill={i % 2 ? '#fff1e0' : '#c4365f'} />)}
    </g>
  )
  return (
    <svg viewBox="0 0 230 370">
      <rect x="20" y="58" width="190" height="300" fill="#f0a08a" />
      <path d="M58 40Q115 -14 172 40Z" fill="#fbd9bd" />
      <circle cx="115" cy="27" r="8" fill="#f0a08a" />
      <rect x="12" y="38" width="206" height="12" rx="1" fill="#fff1e0" />
      <rect x="18" y="50" width="194" height="16" fill="#fbd9bd" />
      {range(11).map((i) => <rect key={i} x={24 + i * 17.3} y="52" width="8" height="12" fill="#dd8a76" />)}
      <rect x="12" y="66" width="206" height="5" fill="#fff1e0" />
      {[20, 210].map((x) => <g key={x} fill="#fff1e0"><rect x={x - 6} y="28" width="12" height="10" /><ellipse cx={x} cy="21" rx="8" ry="8" /><rect x={x - 2} y="8" width="4" height="8" /></g>)}
      <Window x={42} y={118} w={50} h={90} />
      <Window x={138} y={118} w={50} h={90} />
      {awning(76)}
      {lace(97)}
      {[12, 212].map((x) => <rect key={x} x={x} y="96" width="6" height="262" fill="#fff1e0" />)}
      <g className="reveal"><Caroller x={72} coat="#2d6a5a" skin="#f6cfae" hair="#a3522c" bob delay={0} /><Caroller x={115} coat="#b21e4e" skin="#9a5f3f" hair="#2a1830" delay={-0.35} /><Caroller x={158} coat="#5b4aa0" skin="#e3ab80" hair="#3b2430" bob delay={-0.7} /></g>
      {rail(186)}
      <rect x="8" y="218" width="214" height="8" fill="#fbd9bd" />
      {lace(226)}
      <Window x={36} y={258} w={64} h={68} panes={3} />
      <path d="M128 262Q155 232 182 262V350H128Z" fill="#fff1e0" />
      <path className="glass" d="M134 262Q155 240 176 262Z" />
      <rect x="134" y="266" width="42" height="84" fill="#5b4aa0" />
      <MiniWreath x={155} y={294} s={1.3} />
      <circle cx="169" cy="312" r="2.500" fill="#ffd66b" />
      <rect x="10" y="348" width="210" height="14" fill="#d9b48e" />
      {range(8).map((i) => <path key={i} d={`M${14 + i * 14} 366V336l3 -6l3 6V366Z`} fill="#40264a" />)}
      {range(3).map((i) => <path key={i} d={`M${186 + i * 14} 366V336l3 -6l3 6V366Z`} fill="#40264a" />)}
      <path d="M10 344H122M182 344H222" stroke="#40264a" strokeWidth="3" />
      <Lights points={[[12, 100], [80, 100], [150, 100], [218, 100]]} sag={7} />
      <Lights points={[[14, 226], [64, 226], [115, 226], [166, 226], [218, 226]]} sag={7} />
      <Lights points={[[12, 38], [58, 38], [115, 12], [172, 38], [218, 38]]} sag={1} gap={14} />
    </svg>
  )
}

/** Which windows light up to draw a Christmas tree on the apartment block. */
const TREE = ['..s..', '..g..', '.ggg.', '.ggg.', 'ggggg', 'ggggg', '..t..']

function Apartments() {
  return (
    <svg viewBox="0 0 260 460">
      <rect x="176" y="8" width="46" height="34" fill="#6a5b8f" />
      <path d="M50 40V10M40 16H60M43 22H57" stroke="#4d406f" strokeWidth="3" />
      <rect x="20" y="40" width="220" height="412" fill="#8f7fb8" />
      <rect x="20" y="40" width="16" height="412" fill="#a596cc" />
      <rect x="12" y="34" width="236" height="12" fill="#c3b6e2" />
      {TREE.map((row, j) =>
        [...row].map((cell, i) => {
          const x = 45 + i * 38
          const y = 62 + j * 48
          return (
            <g key={`${i}${j}`}>
              <rect x={x - 3} y={y - 3} width="30" height="34" fill="#c3b6e2" />
              <rect
                className={`flat flat-${cell === '.' ? ((i * 3 + j) % 4 === 0 ? 'dim' : 'dark') : cell}`}
                style={{ transitionDelay: `${(TREE.length - j) * 90 + i * 30}ms` }}
                x={x} y={y} width="24" height="28"
              />
              <path d={`M${x + 12} ${y}V${y + 28}`} stroke="#c3b6e2" strokeWidth="2" />
              <path d={`M${x - 5} ${y + 33}H${x + 29}M${x - 4} ${y + 22}H${x + 28}`} stroke="#5d4f86" strokeWidth="2.500" />
            </g>
          )
        }),
      )}
      <rect x="20" y="400" width="220" height="52" fill="#5d4f86" />
      <rect className="glass" x="104" y="406" width="52" height="46" />
      <path d="M130 406V452" stroke="#c3b6e2" strokeWidth="3" />
      <path d="M92 400H168L176 410H84Z" fill="#c4365f" />
      <MiniWreath x={117} y={426} s={0.7} /><MiniWreath x={143} y={426} s={0.7} />
      {[40, 66, 194, 220].map((x) => <ellipse key={x} cx={x} cy="448" rx="18" ry="14" fill="#4b8a63" />)}
      <Lights points={[[12, 46], [71, 46], [130, 46], [189, 46], [248, 46]]} sag={6} />
      <Lights points={[[20, 400], [84, 400]]} sag={7} /><Lights points={[[176, 400], [240, 400]]} sag={7} />
    </svg>
  )
}

function Modern() {
  return (
    <svg viewBox="0 0 330 290">
      <rect x="18" y="164" width="294" height="114" fill="#f6e6d4" />
      <rect x="78" y="44" width="236" height="122" fill="#463a63" />
      <rect x="68" y="34" width="256" height="13" fill="#fff1e0" />
      {range(11).map((i) => <rect key={i} x={86 + i * 8} y="52" width="5" height="112" fill="#d58a55" />)}
      <rect x="184" y="60" width="116" height="86" fill="#fff1e0" />
      <rect className="glass" x="188" y="64" width="108" height="78" />
      {/* Tree in the big window */}
      <g className="reveal">
        <path d="M242 70L266 104H256L276 138H208L228 104H218Z" fill="#2f7a58" />
        <path d="M242 62l2.500 6h6l-5 4l2 6l-5.500 -3.500l-5.500 3.500l2 -6l-5 -4h6Z" fill="#fff" />
        {[[236, 92, '#e0355f'], [249, 98, '#ffd66b'], [228, 114, '#ffa04d'], [244, 116, '#b7a4ff'], [258, 124, '#e0355f'], [220, 130, '#ffd66b'], [240, 132, '#e0355f']].map(([x, y, c]) => <circle key={`${x}`} cx={x} cy={y} r="4" fill={c as string} />)}
      </g>
      <path d="M242 64V142" stroke="#fff1e0" strokeWidth="2.500" />
      <rect x="8" y="158" width="306" height="11" fill="#fff1e0" />
      {/* Garage */}
      <rect x="36" y="192" width="112" height="84" fill="#5a4b7c" />
      {range(5).map((i) => <path key={i} d={`M36 ${206 + i * 14}H148`} stroke="#46395f" strokeWidth="2" />)}
      <g className="reveal twinkle" fill="#fff6ea">
        {[[56, 212], [92, 204], [126, 222], [72, 244], [108, 250], [134, 262], [50, 264]].map(([x, y]) => (
          <path key={x} transform={`translate(${x} ${y})`} d="M0 -8L1.800 -1.800L8 0L1.800 1.800L0 8L-1.800 1.800L-8 0L-1.800 -1.800Z" />
        ))}
      </g>
      <rect x="168" y="186" width="42" height="90" fill="#d58a55" />
      <rect className="glass" x="174" y="194" width="8" height="74" />
      <MiniWreath x={194} y={222} s={1.15} />
      <Window x={228} y={194} w={66} h={52} panes={2} />
      {/* Moving boxes, still at the front door */}
      <g><rect x="214" y="248" width="34" height="28" fill="#c99762" /><path d="M231 248V276" stroke="#efe0c0" strokeWidth="5" /><rect x="219" y="226" width="26" height="22" fill="#d9a873" /><path d="M232 226V248M219 237H245" stroke="#c4265a" strokeWidth="4" /></g>
      <rect x="156" y="274" width="66" height="8" fill="#d9b48e" />
      {[262, 286, 308].map((x) => <path key={x} d={`M${x} 282q-14 -14 -16 -30q12 8 16 20q0 -18 2 -28q8 14 4 28q6 -10 14 -16q-2 16 -14 26Z`} fill="#4b8a63" />)}
      <Lights points={[[68, 47], [132, 47], [196, 47], [260, 47], [324, 47]]} sag={6} />
      <Lights points={[[8, 169], [69, 169], [130, 169], [191, 169], [252, 169], [314, 169]]} sag={6} />
    </svg>
  )
}

function Shack() {
  return (
    <svg viewBox="0 0 300 230">
      <defs>
        <pattern id="fibro" width="24" height="10" patternUnits="userSpaceOnUse">
          <rect width="24" height="10" fill="#7fd0c8" />
          <rect width="2" height="10" fill="#5fb3ae" />
        </pattern>
      </defs>
      <rect x="28" y="84" width="236" height="128" fill="url(#fibro)" />
      <path d="M28 84L146 34L264 84Z" fill="#a8e4db" />
      <path d="M8 96L146 28L284 96" fill="none" stroke="#fff6ea" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="146" cy="66" r="12" fill="#fff6ea" /><circle className="glass" cx="146" cy="66" r="8.500" />
      <Window x={46} y={116} w={70} h={44} panes={3} />
      <Window x={202} y={116} w={42} h={44} />
      <rect x="138" y="110" width="44" height="102" fill="#fff6ea" />
      <rect x="143" y="115" width="34" height="97" fill="#f07a4e" />
      <rect className="glass" x="149" y="121" width="22" height="22" />
      <MiniWreath x={160} y={164} s={1.1} />
      <rect x="14" y="208" width="260" height="13" fill="#e0c09a" />
      <rect x="130" y="220" width="60" height="8" fill="#ecd2b0" />
      {/* Surfboards */}
      <g transform="rotate(7 268 214)"><path d="M268 214C252 180 254 130 268 104C282 130 284 180 268 214Z" fill="#fff1e0" /><path d="M268 210V108" stroke="#c4265a" strokeWidth="4" /></g>
      <g transform="rotate(-6 244 214)"><path d="M246 216C232 188 234 146 246 124C258 146 260 188 246 216Z" fill="#ffc653" /><path d="M236 176H256M237 186H255" stroke="#e0603c" strokeWidth="4" /></g>
      <g className="reveal"><SantaHat x={282} y={110} s={1.05} r={8} /></g>
      {/* Light-up flamingo */}
      <g className="flamingo">
        <path d="M66 200V226M76 200V226" stroke="#e0457a" strokeWidth="3" />
        <path d="M52 192C50 178 68 172 84 178C94 182 98 178 102 182C98 198 84 206 70 204C60 203 53 200 52 192Z" fill="#ff7fa6" />
        <path d="M56 190C42 180 60 168 54 156C50 148 38 150 38 160" fill="none" stroke="#ff7fa6" strokeWidth="7" strokeLinecap="round" />
        <path d="M34 158L30 168L38 164Z" fill="#22142f" />
        <g className="reveal"><SantaHat x={48} y={150} s={0.6} r={-14} /></g>
      </g>
      <Lights points={[[8, 98], [54, 75], [100, 53], [146, 30], [192, 53], [238, 75], [284, 98]]} sag={5} />
      <Lights points={[[14, 208], [72, 208], [130, 208]]} sag={5} />
    </svg>
  )
}

export const HOUSES: House[] = [
  { id: 'federation', name: 'Federation home', x: 36, w: 360, h: 310, Art: Federation, wish: 'May your table be full, and may someone else do the dishes.' },
  { id: 'queenslander', name: 'Queenslander', x: 552, w: 370, h: 300, Art: Queenslander, wish: 'May a cool change find your verandah right after lunch.' },
  { id: 'terrace', name: 'terrace house', x: 958, w: 230, h: 370, Art: Terrace, wish: 'May your neighbours sing loudly, and mostly in tune.' },
  { id: 'apartments', name: 'apartment block', x: 1208, w: 260, h: 460, Art: Apartments, wish: "If it's a quiet one this year, may the right person call." },
  { id: 'modern', name: 'new build', x: 1494, w: 330, h: 290, Art: Modern, wish: 'If you moved in this year, may it already feel like yours.' },
  { id: 'shack', name: 'beach shack', x: 1846, w: 300, h: 230, Art: Shack, wish: 'May the only thing you bring back to work be sand.' },
]
