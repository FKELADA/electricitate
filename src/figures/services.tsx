// Part III, second batch: circuit drawings (boost converter, FACTS on a line). The charts of the same
// batch are in services-charts.tsx.
import { Capacitor, DcSource, Diode, Inductor, L, Resistor, Svg, Switch, T, Wire } from './kit'

function Box({ x, y, w, h, text, sub }: { x: number; y: number; w: number; h: number; text: string; sub?: string }) {
  return (
    <g>
      <rect className="fig-element" x={x} y={y} width={w} height={h} rx={8} />
      <T x={x + w / 2} y={y + h / 2 + (sub ? -2 : 5)}>
        {text}
      </T>
      {sub && (
        <T x={x + w / 2} y={y + h / 2 + 15} cls="fig-small">
          {sub}
        </T>
      )}
    </g>
  )
}

/** Boost converter: the switch to the return rail, the diode towards the output. */
export function BoostConverter() {
  return (
    <Svg w={600} h={240} label="A boost converter: a DC source, an inductor, a switch from the inductor's end to the return rail, a diode from there to the output, and a capacitor in parallel with the load">
      <DcSource x1={50} y1={190} x2={50} y2={60} />
      <Wire d="M50 60 H90" />
      <Inductor x1={90} y1={60} x2={210} y2={60} />
      <Wire d="M210 60 H250" />
      {/* the switch closes the inductor onto the return rail: the inductor charges from the input */}
      <Switch x1={250} y1={190} x2={250} y2={60} />
      {/* when the switch opens, the inductor's current can only continue through the diode into the output */}
      <Diode x1={250} y1={60} x2={360} y2={60} />
      <Wire d="M360 60 H520 M410 60 V100 M410 150 V190 M520 60 V95 M520 155 V190 M50 190 H520" />
      <Capacitor x1={410} y1={100} x2={410} y2={150} />
      <Resistor x1={520} y1={95} x2={520} y2={155} />
      <circle className="fig-node" cx={250} cy={60} r={4} />
      <circle className="fig-node" cx={250} cy={190} r={4} />
      <circle className="fig-node" cx={410} cy={60} r={4} />
      <circle className="fig-node" cx={410} cy={190} r={4} />
      <L x={28} y={130} sym="voltageRms" sub="1" anchor="end" />
      <L x={560} y={130} sym="voltageRms" sub="2" anchor="start" />
      <L x={150} y={36} sym="inductance" />
      <L x={274} y={130} sym="dutyCycle" anchor="start" />
      <L x={432} y={126} sym="capacitance" anchor="start" />
      <T x={300} y={224} cls="fig-small">
        switch closed: the inductor stores energy; open: it pushes its current through the diode, adding to the input
      </T>
    </Svg>
  )
}

/** Where the main FACTS devices sit on a line between two buses. */
export function FactsPlacement() {
  return (
    <Svg w={640} h={290} label="A line between two buses. A shunt device (SVC or STATCOM) hangs from the middle of the line through a transformer; a series device (series capacitor, TCSC or SSSC) is inserted in the line; a UPFC combines a shunt and a series converter sharing a DC link.">
      <line className="fig-rail" x1={40} y1={50} x2={40} y2={130} />
      <line className="fig-rail" x1={600} y1={50} x2={600} y2={130} />
      <L x={40} y={34} sym="voltageRms" sub="1" />
      <L x={600} y={34} sym="voltageRms" sub="2" />
      <Wire d="M40 90 H90" />
      <Inductor x1={90} y1={90} x2={190} y2={90} />
      <L x={140} y={70} sym="inductiveReactance" />
      <Wire d="M190 90 H260" />
      {/* series capacitor: cancels part of the line's reactance */}
      <Capacitor x1={260} y1={90} x2={320} y2={90} />
      <L x={290} y={66} sym="capacitiveReactance" />
      <Wire d="M320 90 H420" />
      <Inductor x1={420} y1={90} x2={520} y2={90} />
      <Wire d="M520 90 H600" />
      <circle className="fig-node" cx={370} cy={90} r={4} />
      <Wire d="M370 90 V170" />
      <Box x={300} y={170} w={140} h={50} text="SVC or STATCOM" sub="shunt: holds the voltage" />
      <T x={290} y={122} cls="fig-small">
        series: capacitor,
      </T>
      <T x={290} y={137} cls="fig-small">
        TCSC or SSSC
      </T>
      {/* the UPFC is the series and the shunt parts together, sharing one DC link: drawn as a dashed outline around both */}
      <rect x={236} y={52} width={218} height={180} rx={10} fill="none" stroke="var(--fig-ink)" strokeWidth={1.4} strokeDasharray="6 4" />
      <T x={345} y={252}>UPFC = series + shunt, one DC link</T>
      <T x={345} y={272} cls="fig-small">
        it can act on all three: voltage, reactance and angle
      </T>
      <T x={560} y={170} cls="fig-small">
        phase shifter:
      </T>
      <T x={560} y={186} cls="fig-small">
        acts on the angle
      </T>
      <T x={150} y={170} cls="fig-small">
        line reactance:
      </T>
      <T x={150} y={186} cls="fig-small">
        sets the limit
      </T>
    </Svg>
  )
}

