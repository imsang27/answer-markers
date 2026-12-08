# answer-markers: Claude 답변을 훑어보기 쉽게 만드는 Claude Code 플러그인

**answer-markers는 Claude 답변 속 네 가지 표시(📌 결론, ⚠️ 꼭 읽기, 🤔 AI가 정해둔 것, 🙋 직접 정하기)를 색과 테두리가 다른 상자(콜아웃)로 그려 주는 Claude Code 플러그인(모드)입니다.** 긴 AI 답변을 끝까지 읽지 않아도 결론, 놓치면 안 되는 경고, AI가 몰래 정한 가정, 내가 내려야 할 결정이 한눈에 보입니다.

> English: **answer-markers is a Claude Code plugin that renders four markers in Claude's replies (conclusion, must-read, assumption, decision) as colored callout boxes, so you can skim long AI answers and still catch what matters.** [Jump to English](#english)

## 왜 만들었나

사람들은 AI 답변을 다 읽지 않고 훑어봅니다. 그러다 보면 AI에게 다 맡겨 버려서 무엇이 정해졌는지 모르는 '외주 상태'가 됩니다. 특히 위험한 건 읽지 않은 부분보다 **AI가 묻지 않고 대신 정해 버린 부분**입니다. answer-markers는 이런 부분을 눈에 띄는 상자로 끌어내서, 훑어보기만 해도 결론과 결정할 일이 보이게 합니다.

## 네 가지 표시

| 표시 (답변에 쓰는 글자) | 뜻 | 화면에 그려지는 모양 |
|---|---|---|
| `> 📌 **결론:**` | 이것만 읽어도 되는 한두 문장 | 굵은 테두리, 큰 제목, 파랑 계열 |
| `> ⚠️ **꼭 읽기:**` | 놓치면 손해 보거나 일이 틀어지는 것 | 얇은 둥근 테두리, 노랑 |
| `> 🤔 **AI가 정해둔 것:**` | AI가 묻지 않고 가정하거나 고른 것 | 얇은 테두리, 회색 |
| `> 🙋 **직접 정하기:**` | 사용자가 답해야 다음으로 넘어가는 선택 | 이중 테두리 |

- 표시가 없는 답변, 평범한 인용문, 코드 블록 안의 글자는 건드리지 않습니다.
- 바뀌는 건 화면에 그리는 방식뿐입니다. 저장된 답변, 복사, 내보내기에는 원래 글이 그대로 남습니다.

## 설치

터미널에서 연 Claude Code 세션의 프롬프트에 입력합니다.

```
/plugin install answer-markers --marketplace imsang27/answer-markers
```

`Add marketplace?`에는 `y`로 답하고, 설치 범위를 고르면 끝입니다.

셸에서 설치할 때는 이렇게 입력합니다.

```
claude plugin install answer-markers --marketplace imsang27/answer-markers
```

데스크톱 앱에서는 `/plugin`이 실행되지 않습니다. 프롬프트 상자 옆의 **+** 버튼을 누르고 **Plugins**로 가서, **Add marketplace**에 `imsang27/answer-markers`를 넣은 뒤 **Add plugin**을 누르세요.

## 꼭 함께 설정할 것: CLAUDE.md 규칙

**이 플러그인만 설치하면 아무 변화도 없습니다.** 플러그인은 표시를 상자로 그리기만 하고, 답변에 표시를 쓰는 건 Claude가 규칙을 따를 때입니다. 아래 규칙을 `~/.claude/CLAUDE.md`(모든 프로젝트에 적용) 또는 프로젝트의 `CLAUDE.md`에 붙여 넣으세요. 새로 시작하는 세션부터 적용됩니다.

````markdown
# 답변 표시 규칙

사람들은 답변을 다 읽지 않고 훑어본다. 훑어보기만 해도 결론, 놓치면 안 될 것, 내가 정해야 할 것, AI가 대신 정한 것이 눈에 들어오게 한다.

## 표시 네 가지

| 표시 | 뜻 | 개수 |
|---|---|---|
| `📌 **결론:**` | 이것만 읽어도 되는 한두 문장 | 1개 |
| `⚠️ **꼭 읽기:**` | 놓치면 손해 보거나 일이 틀어지는 것 (데이터 손실, 되돌릴 수 없는 일, 비용, 흔한 함정) | 0~2개 |
| `🤔 **AI가 정해둔 것:**` | 묻지 않고 임의로 가정하거나 선택한 것 중 결과를 바꾸는 것 | 필요할 때만 |
| `🙋 **직접 정하기:**` | 내가 답해야 다음으로 넘어가는 선택 | 필요할 때만, 0~1개 |

## 쓰는 법

- 표시는 인용 블록(`> `)의 첫 줄에서 위 글자 그대로 시작한다.
  ```
  > 📌 **결론:** 백업은 주 1회 자동으로 돌리고, 원본은 그대로 둔다.
  ```
- 📌는 맨 앞에 둔다. ⚠️는 해당 내용 바로 옆에 두고, 답변 전체를 좌우하는 경고라면 📌 바로 다음에 둔다. 🤔는 끝 쪽에 모아 둔다. 🙋는 맨 마지막 줄에 두고 짧은 질문 하나로 끝낸다.
- 표시가 없다는 것도 정보다. ⚠️가 없으면 '그냥 넘겨도 된다'는 뜻이다. 개수 제한을 넘기지 않는다.
- 이 네 이모지는 표시 전용이다. 다른 용도로 쓰지 않는다.
- 🙋는 실제로 내 결정이 필요할 때만 쓰고, 고를 것을 구체적으로 적는다. 관례대로 정하면 되는 것은 🤔로 알리고 진행한다.
- 🤔에는 결과를 바꾸는 가정만 적는다.
- 짧은 답(세 줄 이하)이나 단순 사실 답에는 표시를 쓰지 않는다.
- 채팅 답변에만 쓴다. 파일, 문서, 코드, 커밋 메시지, PR 본문에는 넣지 않는다.
````

## 이렇게 보입니다

Claude가 이렇게 답하면:

```markdown
> 📌 **결론:** 옵시디언 볼트는 깃 저장소로 묶고 하루 한 번 자동 커밋하는 방식이 가장 간단해요.

설정 방법 설명...

> ⚠️ **꼭 읽기:** 저장소는 반드시 비공개로 만드세요.

> 🙋 **직접 정하기:** 첨부 파일이 1GB를 넘으면 깃에 같이 넣을까요, 클라우드로 뺄까요?
```

표시가 붙은 세 블록이 각각 파랑, 노랑, 이중 테두리 상자로 그려지고, 가운데 설명 문단은 평소대로 보입니다.

## 자주 묻는 질문

### answer-markers는 무엇인가요?
Claude 답변의 인용 블록 중 📌 결론, ⚠️ 꼭 읽기, 🤔 AI가 정해둔 것, 🙋 직접 정하기로 시작하는 블록을 색과 테두리가 다른 상자로 그려 주는 Claude Code 플러그인(모드)입니다.

### 설치했는데 아무것도 안 바뀌어요.
Claude가 답변에 표시를 써야 상자가 그려집니다. 위의 CLAUDE.md 규칙을 넣고 새 세션을 시작하세요.

### 저장된 대화 내용이 바뀌나요?
아니요. 화면에 그리는 방식만 바꿉니다. 대화 기록, 복사, 내보내기에는 원래 마크다운이 남습니다.

### 어디에서 작동하나요?
Claude Code 데스크톱 앱(Code 탭)에서 확인했습니다. 플러그인은 터미널, VS Code, 모바일에서도 같은 방식으로 그리기를 요청하지만, 그곳에서 실제 모양은 확인하지 않았습니다.

### 플러그인 없이도 쓸 수 있나요?
네. 표시는 이모지와 굵은 글씨, 인용 블록뿐이라 플러그인이 없는 화면, 복사한 글, 옵시디언에서도 그대로 읽힙니다. 플러그인은 그 위에 색과 상자를 얹어 줄 뿐입니다.

### 색이나 테두리를 바꿀 수 있나요?
`hooks/register.tsx`의 `STYLES`에서 표시마다 색(`color`), 테두리(`borderStyle`), 여백을 바꿀 수 있습니다. 색은 앱 테마의 색 이름을 써서 다크 모드에서도 테마를 따라갑니다.

### 외부로 데이터를 보내나요?
아니요. 네트워크 요청, 파일 읽기, 데이터 저장을 하지 않습니다. 답변 글을 받아 화면에 그리는 일만 합니다.

---

## English

**answer-markers** is a Claude Code plugin (mod) that makes AI answers skimmable. When a blockquote in Claude's reply starts with one of four markers, it is drawn as a colored callout box:

| Marker in the reply | Meaning | Drawn as |
|---|---|---|
| `> 📌 **결론:**` | Conclusion: the one or two sentences to read | Bold border, large title, blue |
| `> ⚠️ **꼭 읽기:**` | Must-read: what costs you if missed | Thin rounded border, yellow |
| `> 🤔 **AI가 정해둔 것:**` | Assumption: what the AI decided without asking | Thin border, gray |
| `> 🙋 **직접 정하기:**` | Decision: a choice you need to make | Double border |

Plain replies, ordinary quotes, and text inside code blocks are left untouched. Only the drawing changes; stored messages, copy, and export keep the original markdown.

### Install

At the prompt of a terminal Claude Code session:

```
/plugin install answer-markers --marketplace imsang27/answer-markers
```

From a shell:

```
claude plugin install answer-markers --marketplace imsang27/answer-markers
```

In the desktop app, click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `imsang27/answer-markers`, then **Add plugin**.

### Make Claude write the markers

The plugin only draws the markers. To have Claude write them, add the rule block above (in Korean) to `~/.claude/CLAUDE.md`. In short: start each marker on the first line of a blockquote, exactly as written; one conclusion at the top; at most two must-reads; assumptions near the end; at most one decision, as the last line; no markers in short answers or in files.

### FAQ

- **What is answer-markers?** A Claude Code plugin that renders conclusion, must-read, assumption, and decision markers in Claude's replies as colored callouts.
- **Nothing changed after installing.** Claude has to write the markers. Add the CLAUDE.md rules and start a new session.
- **Does it change stored messages?** No. It changes only how replies are drawn.
- **Does it send data anywhere?** No. It makes no network requests and stores nothing.

## 라이선스 / License

MIT
