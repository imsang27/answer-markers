import { expect, test } from 'claude-code/testing'

import { split } from './register'

const MSG = (text: string) =>
  ({
    plugin: 'answer-markers',
    component: 'AssistantMessage',
    requestId: 'm1',
    surface: 'desktop',
    props: { text, isFirstOfReply: true },
  }) as const

const REPLY = [
  '> 📌 **결론:** 백업은 주 1회 돌린다.',
  '',
  '본문 문단입니다.',
  '',
  '> ⚠️ **꼭 읽기:** 첫 실행은 덮어쓴다.',
  '> 둘째 줄',
  '',
  '> 그냥 인용문',
  '',
  '```',
  '> 📌 **결론:** 코드 안이라 그대로',
  '```',
  '',
  '> 🤔 **AI가 정해둔 것:**',
  '> - 새벽 3시',
  '',
  '> 🙋 **직접 정하기:** 몇 개 남길까요?',
].join('\n')

test('split finds the four markers and leaves the rest', () => {
  const s = split(REPLY)
  const callouts = s.filter(x => x.type === 'callout')

  expect(callouts.map(c => (c.type === 'callout' ? c.kind : ''))).toEqual([
    'conclusion',
    'mustRead',
    'assumed',
    'decide',
  ])
  expect(callouts[1]?.text).toBe('첫 실행은 덮어쓴다.\n둘째 줄')
  expect(callouts[2]?.text).toBe('- 새벽 3시')

  const plain = s.filter(x => x.type === 'text').map(x => x.text).join('\n')
  expect(plain).toContain('> 그냥 인용문')
  expect(plain).toContain('> 📌 **결론:** 코드 안이라 그대로')
})

test('a reply with markers draws labelled callouts', async ($, on) => {
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>engine</Text>
  })

  const ui = await $.ui.mount(MSG(REPLY))
  expect(await ui.find({ type: 'Text', text: /결론/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /직접 정하기/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /engine/ })).toBeUndefined()
  await ui.unmount()
})

test('English markers work and keep their own title', async ($, on) => {
  const s = split(
    [
      '> 📌 **Conclusion:** Back up weekly.',
      '',
      '> ⚠️ **Must read:** The first run overwrites.',
      '',
      '> 🤔 **Assumed:** 3 a.m.',
      '',
      '> 🙋 **Your call:** Keep how many?',
    ].join('\n'),
  )
  expect(s.map(x => (x.type === 'callout' ? `${x.kind}:${x.name}` : 'text'))).toEqual([
    'conclusion:Conclusion',
    'mustRead:Must read',
    'assumed:Assumed',
    'decide:Your call',
  ])

  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>engine</Text>
  })
  const ui = await $.ui.mount(MSG('> 📌 **Conclusion:** Back up weekly.'))
  expect((await ui.find({ type: 'Text', text: /Conclusion/ }))?.text).toBe('📌 Conclusion')
  await ui.unmount()
})

test('a reply without markers is left to the engine', async ($, on) => {
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>engine</Text>
  })

  const ui = await $.ui.mount(MSG('그냥 답변\n\n> 평범한 인용'))
  expect((await ui.find({ type: 'Text' }))?.text).toBe('engine')
  await ui.unmount()
})
