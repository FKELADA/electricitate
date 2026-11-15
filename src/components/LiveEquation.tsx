// Solve a registered equation for any of its symbols, with units and prefixes.
import { useMemo, useState } from 'react'
import { content } from '../lib/content'
import { canPrefix, displayUnit, equationNames, exprToTex, formatTex, INPUT_PREFIXES, solveEquation, symbolLatex, unitLabel } from '../lib/math'
import type { EquationDef } from '../lib/types'
import { Tex } from './Tex'

function defaultValue(id: string): number {
  const [lo, hi] = content.symbol.get(id)?.sample ?? [1, 10]
  const v = lo > 0 ? Math.sqrt(lo * hi) : (lo + hi) / 2
  return Number(v.toPrecision(2))
}

export function QuantityInput({
  symbol,
  value,
  onChange,
  label,
}: {
  symbol: string
  value: number
  onChange: (v: number) => void
  label?: string
}) {
  const unit = displayUnit(symbol)
  const prefixable = canPrefix(unit)
  const [factor, setFactor] = useState(() => {
    if (!prefixable || value === 0) return 1
    const abs = Math.abs(value)
    return INPUT_PREFIXES.find((p) => abs >= p.factor * 0.9995)?.factor ?? 1
  })
  const [text, setText] = useState(() => String(Number((value / factor).toPrecision(4))))
  return (
    <label className="q-input">
      <span className="q-label">{label ? <Tex>{label}</Tex> : <Tex>{symbolLatex(symbol)}</Tex>}</span>
      <input
        type="text"
        inputMode="decimal"
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          const v = Number(e.target.value.replace(',', '.'))
          if (Number.isFinite(v)) onChange(v * factor)
        }}
      />
      {prefixable ? (
        <select
          value={factor}
          onChange={(e) => {
            const f = Number(e.target.value)
            setFactor(f)
            const v = Number(text.replace(',', '.'))
            if (Number.isFinite(v)) onChange(v * f)
          }}
        >
          {INPUT_PREFIXES.map((p) => (
            <option key={p.factor} value={p.factor}>
              {p.label}
              {unitLabel(unit)}
            </option>
          ))}
        </select>
      ) : (
        <span className="q-unit">{unitLabel(unit)}</span>
      )}
    </label>
  )
}

export function LiveEquation({ eq }: { eq: EquationDef }) {
  const solvable = Object.keys(eq.solve ?? {})
  const [unknown, setUnknown] = useState(solvable[0])
  const inputs = eq.symbols.filter((s) => s !== unknown && content.symbol.get(s)?.value === undefined)
  const [values, setValues] = useState<Record<string, number>>(() => Object.fromEntries(eq.symbols.map((s) => [s, defaultValue(s)])))

  const result = useMemo(() => {
    try {
      return solveEquation(eq, unknown, values)
    } catch {
      return NaN
    }
  }, [eq, unknown, values])

  const rearranged = `${symbolLatex(unknown)} = ${exprToTex(eq.solve![unknown], equationNames(eq))}`

  return (
    <div className="live">
      <div className="live-unknown">
        <span>Solve for</span>
        {solvable.map((s) => (
          <button key={s} className={`chip ${s === unknown ? 'on' : ''}`} onClick={() => setUnknown(s)} title={content.symbol.get(s)?.name}>
            <Tex>{symbolLatex(s)}</Tex>
          </button>
        ))}
      </div>
      <div className="live-form">
        <Tex display>{rearranged}</Tex>
      </div>
      <div className="live-inputs">
        {inputs.map((s) => (
          <QuantityInput key={`${unknown}-${s}`} symbol={s} value={values[s]} onChange={(v) => setValues((old) => ({ ...old, [s]: v }))} />
        ))}
      </div>
      <div className={`live-result ${Number.isFinite(result) ? '' : 'bad'}`}>
        {Number.isFinite(result) ? (
          <Tex>{`${symbolLatex(unknown)} = ${formatTex(result, displayUnit(unknown))}`}</Tex>
        ) : (
          <span>No real solution for these values{eq.assumptions?.length ? ' (check the assumptions)' : ''}.</span>
        )}
        <small>{content.symbol.get(unknown)?.name}</small>
      </div>
    </div>
  )
}
