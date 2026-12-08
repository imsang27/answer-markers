# answer-markers

Claude Code 모드(mod)입니다. Claude 답변의 인용 블록이 아래 네 표시 중 하나로 시작하면, 표시마다 색과 테두리가 다른 상자(콜아웃)로 다시 그립니다. 바뀌는 건 화면에 그리는 방식뿐이라 저장된 답변, 복사, 내보내기에는 원래 글이 그대로 남습니다.

| 표시 | 뜻 | 상자 |
|---|---|---|
| `> 📌 **결론:**` | 이것만 읽어도 되는 한두 문장 | 굵은 테두리, 큰 제목, 파랑 계열 |
| `> ⚠️ **꼭 읽기:**` | 놓치면 손해 보는 것 | 얇은 둥근 테두리, 노랑 |
| `> 🤔 **AI가 정해둔 것:**` | AI가 묻지 않고 가정한 것 | 얇은 테두리, 회색 |
| `> 🙋 **직접 정하기:**` | 사용자가 답해야 하는 선택 | 이중 테두리 |

표시가 없는 답변, 평범한 인용문, 코드 블록 안의 글자는 건드리지 않습니다.

## 설치

터미널 세션의 프롬프트에서:

```
/plugin install answer-markers --marketplace imsang27/answer-markers
```

`Add marketplace?`에는 `y`로 답하고, 설치 범위를 고르면 됩니다.

셸에서:

```
claude plugin install answer-markers --marketplace imsang27/answer-markers
```

데스크톱 앱에서는 `/plugin`이 실행되지 않습니다. 프롬프트 상자 옆의 + 버튼을 누른 뒤 Plugins로 가서 Add marketplace에 `imsang27/answer-markers`를 넣고, Add plugin을 누르세요.

## Claude가 표시를 쓰게 하기

이 모드는 표시를 그리기만 합니다. Claude가 답변에 표시를 쓰게 하려면 `~/.claude/CLAUDE.md`에 규칙을 넣으세요. 예를 들어 결론은 맨 앞에 한 개, 꼭 읽기는 0~2개, 직접 정하기는 맨 마지막 줄에 두게 하는 식입니다.

## 라이선스

MIT
