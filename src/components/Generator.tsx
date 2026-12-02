import { useMemo, useState } from 'react'
import { portfolio } from '../config/portfolio'
import { HorizonMark } from './ui'

/**
 * Gerador de prévias: abre em ?gerar. Monta o link personalizado para mandar a uma clínica.
 * Só vai no link o que for preenchido; o site esconde o resto.
 */
const FIELDS: { key: string; label: string; hint?: string; required?: boolean; placeholder?: string }[] = [
  { key: 'nome', label: 'Nome da clínica', required: true, placeholder: 'Clínica Sorriso Odontologia', hint: 'A última palavra vai em itálico.' },
  { key: 'cidade', label: 'Cidade', required: true, placeholder: 'Criciúma' },
  { key: 'uf', label: 'UF', required: true, placeholder: 'SC' },
  { key: 'whatsapp', label: 'WhatsApp da clínica', placeholder: '48 99999-0000', hint: 'Com ele, os botões de agendar abrem o WhatsApp da própria clínica. Sem ele, mostram um aviso.' },
  { key: 'foco', label: 'Foco da clínica', placeholder: 'Ortodontia e estética' },
  { key: 'endereco', label: 'Endereço', placeholder: 'Rua Exemplo, 100' },
  { key: 'bairro', label: 'Bairro', placeholder: 'Centro' },
  { key: 'horario', label: 'Horário durante a semana', placeholder: 'Segunda a sexta, 8h às 18h' },
  { key: 'sabado', label: 'Horário de sábado', placeholder: 'Sábado, 8h às 12h' },
  { key: 'nota', label: 'Nota no Google', placeholder: '4,8', hint: 'Só se for a nota real, conferida no perfil.' },
  { key: 'avaliacoes', label: 'Número de avaliações', placeholder: '230' },
  { key: 'rt', label: 'Responsável técnico(a)', placeholder: 'Dra. Ana Souza' },
  { key: 'cro_rt', label: 'CRO do(a) responsável', placeholder: 'CRO-SC 12345' },
  { key: 'cro', label: 'Inscrição da clínica no CRO', placeholder: 'CRO-SC EPAO 1234' },
]

export function Generator() {
  const [values, setValues] = useState<Record<string, string>>({ uf: 'SC' })
  const [accent, setAccent] = useState<'bronze' | 'aurora'>('bronze')
  const [copied, setCopied] = useState(false)

  const link = useMemo(() => {
    const p = new URLSearchParams()
    FIELDS.forEach((f) => values[f.key]?.trim() && p.set(f.key, values[f.key].trim()))
    if (accent === 'aurora') p.set('cor', 'aurora')
    return `${location.origin}${location.pathname}?${p.toString()}`
  }, [values, accent])
  const ready = FIELDS.filter((f) => f.required).every((f) => values[f.key]?.trim())

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="gen">
      <header className="gen__head">
        <p className="gen__brand"><HorizonMark size={22} /> {portfolio.brand}</p>
        <h1 className="h2">Gerar prévia para uma clínica</h1>
        <p className="lead">
          Preencha o que você sabe da clínica e mande o link. Ela abre o site com o próprio nome. O que ficar em branco não
          aparece: o site nunca mostra dado inventado.
        </p>
      </header>

      <form className="gen__form" onSubmit={(e) => e.preventDefault()}>
        {FIELDS.map((f) => (
          <label key={f.key} className={`field${f.key === 'nome' ? ' field--wide' : ''}`}>
            <span className="field__label">
              {f.label}
              {f.required && <span aria-hidden="true"> *</span>}
            </span>
            <input
              className="field__input"
              value={values[f.key] ?? ''}
              placeholder={f.placeholder}
              required={f.required}
              onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
              inputMode={f.key === 'whatsapp' || f.key === 'avaliacoes' ? 'numeric' : undefined}
            />
            {f.hint && <span className="field__hint">{f.hint}</span>}
          </label>
        ))}
        <fieldset className="field field--wide">
          <legend className="field__label">Cor de destaque</legend>
          <div className="swatches">
            {(['bronze', 'aurora'] as const).map((a) => (
              <label key={a} className={`swatch${accent === a ? ' is-on' : ''}`}>
                <input type="radio" name="cor" value={a} checked={accent === a} onChange={() => setAccent(a)} />
                <span className="swatch__dot" style={{ background: a === 'bronze' ? '#8A6A43' : '#A8714F' }} />
                {a === 'bronze' ? 'Bronze' : 'Amanhecer'}
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      <section className="gen__out" aria-live="polite">
        <p className="field__label">Link da prévia</p>
        <output className="gen__link">{ready ? link : 'Preencha nome, cidade e UF.'}</output>
        <div className="actions">
          <button type="button" className="btn btn--primary" disabled={!ready} onClick={copy}>
            <span className="btn__inner">{copied ? 'Copiado' : 'Copiar link'}</span>
          </button>
          <a className={`btn btn--secondary${ready ? '' : ' is-disabled'}`} href={ready ? link : undefined} target="_blank" rel="noopener" aria-disabled={!ready}>
            <span className="btn__inner">Abrir prévia</span>
          </a>
        </div>
      </section>
    </main>
  )
}
