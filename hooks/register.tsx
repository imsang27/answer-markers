import type { Color, Register } from 'claude-code'

type Kind = 'conclusion' | 'mustRead' | 'assumed' | 'decide'

type Style = {
  label: string
  color: Color
  borderStyle: string
  labelSize?: 'body' | 'heading'
  paddingX?: number
  paddingY?: number
}

const STYLES: Record<Kind, Style> = {
  conclusion: {
    label: '📌 결론',
    color: 'suggestion',
    borderStyle: 'bold',
    labelSize: 'heading',
    paddingX: 2,
    paddingY: 1,
  },
  mustRead: { label: '⚠️ 꼭 읽기', color: 'warning', borderStyle: 'round' },
  assumed: { label: '🤔 AI가 정해둔 것', color: 'inactive', borderStyle: 'single' },
  decide: { label: '🙋 직접 정하기', color: 'permission', borderStyle: 'double' },
}

const KINDS: Record<string, Kind> = {
  '결론': 'conclusion',
  '꼭 읽기': 'mustRead',
  'AI가 정해둔 것': 'assumed',
  '직접 정하기': 'decide',
}

const MARKER =
  /^\s*(?:📌|⚠️?|🤔|🙋)\s*\*\*\s*(결론|꼭 읽기|AI가 정해둔 것|직접 정하기)\s*:?\s*\*\*\s*:?\s*/u

export type Segment =
  | { type: 'text'; text: string }
  | { type: 'callout'; kind: Kind; text: string }

const QUOTE = /^ {0,3}>/
const FENCE = /^ {0,3}(```|~~~)/

function unquote(line: string): string {
  return line.replace(/^ {0,3}> ?/, '')
}

/** Splits a reply into plain markdown and marker callouts. */
export function split(text: string): Segment[] {
  const lines = text.split('\n')
  const out: Segment[] = []
  let plain: string[] = []
  let fence: string | null = null

  const flush = () => {
    const joined = plain.join('\n')
    if (joined.trim() !== '') out.push({ type: 'text', text: joined })
    plain = []
  }

  const at = (k: number): string => lines[k] ?? ''

  let i = 0
  while (i < lines.length) {
    const line = at(i)
    const f = line.match(FENCE)

    if (fence !== null) {
      if (f && f[1] === fence) fence = null
      plain.push(line)
      i++
      continue
    }
    if (f) {
      fence = f[1] ?? '```'
      plain.push(line)
      i++
      continue
    }

    if (QUOTE.test(line)) {
      const run: string[] = []
      let j = i
      while (j < lines.length && QUOTE.test(at(j))) {
        run.push(unquote(at(j)))
        j++
      }
      const first = run[0] ?? ''
      const m = first.match(MARKER)
      const kind = m ? KINDS[m[1] ?? ''] : undefined
      if (m && kind) {
        flush()
        const body = [first.slice(m[0].length), ...run.slice(1)].join('\n').trim()
        out.push({ type: 'callout', kind, text: body })
      } else {
        plain.push(...lines.slice(i, j))
      }
      i = j
      continue
    }

    plain.push(line)
    i++
  }
  flush()

  return out
}

export const register: Register = on => {
  on('ui.render', { component: 'AssistantMessage' }, ($, e, next) => {
    if (e.props.isSummary) return next(e)

    const segments = split(e.props.text)
    if (!segments.some(s => s.type === 'callout')) return next(e)

    const { Box, Text, Markdown } = $.ui.resolve(e)

    return (
      <Box flexDirection="column" gap={1}>
        {segments.map(s => {
          if (s.type === 'text') return <Markdown text={s.text} />

          const style = STYLES[s.kind]

          return (
            <Box
              flexDirection="column"
              borderStyle={style.borderStyle}
              borderColor={style.color}
              paddingX={style.paddingX ?? 1}
              paddingY={style.paddingY ?? 0}
            >
              <Text color={style.color} weight="bold" size={style.labelSize ?? 'body'}>
                {style.label}
              </Text>
              {s.text !== '' && <Markdown text={s.text} />}
            </Box>
          )
        })}
      </Box>
    )
  })
}
