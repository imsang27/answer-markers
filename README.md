# answer-markers: make Claude's answers easy to skim

**English** | [한국어](README.ko.md)

**answer-markers is a Claude Code plugin (mod) that draws four markers in Claude's replies (conclusion, must-read, assumption, and decision) as colored callout boxes.** You can skim a long AI answer and still catch the conclusion, the warning you can't miss, the assumptions the AI made for you, and the choice that's yours to make.

## Why

People skim AI answers. Skimming slides into outsourcing: you hand everything to the AI and lose track of what was decided. The bigger risk isn't the part you didn't read. It's **what the AI quietly decided for you without asking**. answer-markers pulls those parts out into boxes, so a quick look is enough to see the conclusion and the decisions.

## The four markers

| Marker (as written in the reply) | Meaning | Drawn as |
|---|---|---|
| `> 📌 **결론:**` | Conclusion: the one or two sentences worth reading | Bold border, large title, blue |
| `> ⚠️ **꼭 읽기:**` | Must-read: what costs you or breaks things if missed | Thin rounded border, yellow |
| `> 🤔 **AI가 정해둔 것:**` | Assumption: what the AI assumed or chose without asking | Thin border, gray |
| `> 🙋 **직접 정하기:**` | Decision: a choice you have to answer before work goes on | Double border |

- The marker text is Korean, and the plugin matches it exactly. The box titles are drawn in Korean too.
- Replies without markers, ordinary quotes, and text inside code blocks are left alone.
- Only the drawing changes. Stored messages, copy, and export keep the original markdown.

## Install

At the prompt of a Claude Code session started in a terminal:

```
/plugin install answer-markers --marketplace imsang27/answer-markers
```

Answer `y` to `Add marketplace?`, then pick a scope.

From a shell:

```
claude plugin install answer-markers --marketplace imsang27/answer-markers
```

In the desktop app, `/plugin` doesn't run. Click **+** next to the prompt box, go to **Plugins**, enter `imsang27/answer-markers` under **Add marketplace**, then click **Add plugin**.

## Required: add the rules to CLAUDE.md

**Installing the plugin alone changes nothing.** The plugin only draws the markers; Claude writes them when it follows a rule. Paste the rules below into `~/.claude/CLAUDE.md` (all projects) or a project's `CLAUDE.md`. They apply from the next session you start.

````markdown
# Answer markers

People skim answers instead of reading them in full. Make the conclusion, what must not be missed, what I have to decide, and what you decided for me visible at a glance.

## The four markers

Write the markers exactly as shown, in Korean, even when answering in another language.

| Marker | Meaning | How many |
|---|---|---|
| `📌 **결론:**` | Conclusion: one or two sentences that are enough on their own | 1 |
| `⚠️ **꼭 읽기:**` | Must-read: what costs me or breaks things if missed (data loss, irreversible actions, cost, common traps) | 0–2 |
| `🤔 **AI가 정해둔 것:**` | Assumption: anything you assumed or chose without asking that changes the outcome | Only when needed |
| `🙋 **직접 정하기:**` | Decision: a choice I must answer before work can continue | Only when needed, 0–1 |

## How to use them

- Start each marker on the first line of a blockquote (`> `), exactly as written above.
  ```
  > 📌 **결론:** Run the backup weekly and leave the originals untouched.
  ```
- Put 📌 first. Put ⚠️ right next to what it's about, or right after 📌 if it affects the whole answer. Gather 🤔 near the end. Put 🙋 on the last line, as one short question.
- No marker is information too: no ⚠️ means it's safe to skip. Don't exceed the limits.
- Use these four emoji for markers only, never for decoration.
- Use 🙋 only when a decision is genuinely mine, and name the options. If convention settles it, note it under 🤔 and go on.
- Under 🤔, list only assumptions that change the result.
- Don't use markers in short answers (three lines or fewer) or simple factual answers.
- Use them in chat replies only, never in files, documents, code, commit messages, or PR descriptions.
````

## What it looks like

When Claude replies like this:

```markdown
> 📌 **결론:** Put your Obsidian vault in a git repository and auto-commit once a day.

Setup steps...

> ⚠️ **꼭 읽기:** Make the repository private.

> 🙋 **직접 정하기:** If attachments pass 1 GB, keep them in git or move them to cloud storage?
```

the three marked blocks are drawn as a blue box, a yellow box, and a double-bordered box, and the paragraph in between stays as usual.

## FAQ

### What is answer-markers?
A Claude Code plugin (mod) that draws blockquotes starting with 📌 결론 (conclusion), ⚠️ 꼭 읽기 (must-read), 🤔 AI가 정해둔 것 (assumption), or 🙋 직접 정하기 (decision) in Claude's replies as callout boxes with different colors and borders.

### I installed it and nothing changed.
Claude has to write the markers before any box is drawn. Add the CLAUDE.md rules above and start a new session.

### Why are the markers in Korean?
The plugin was made for Korean users and matches the Korean marker text exactly. The rules above tell Claude to write the markers in Korean even when the rest of the answer is in English.

### Does it change my stored conversations?
No. It only changes how replies are drawn. History, copy, and export keep the original markdown.

### Where does it work?
It was checked in the Claude Code desktop app (Code tab). The plugin asks the terminal, VS Code, and mobile to draw the same way, but how it looks there hasn't been checked.

### Can I use the markers without the plugin?
Yes. The markers are just emoji, bold text, and blockquotes, so they read fine without the plugin, in copied text, and in Obsidian. The plugin adds the colors and boxes on top.

### Can I change the colors or borders?
Yes. Edit `STYLES` in `hooks/register.tsx` to change each marker's color (`color`), border (`borderStyle`), and padding. Colors use the app's theme color names, so they follow dark mode.

### Does it send data anywhere?
No. It makes no network requests, reads no files, and stores nothing. It only takes the reply text and draws it.

## License

MIT
