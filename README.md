# answer-markers: make Claude's answers easy to skim

**English** | [한국어](README.ko.md)

**answer-markers is a Claude Code plugin (mod) that draws four markers in Claude's replies as colored callout boxes: conclusion, must-read, assumption, and decision.** You can skim a long AI answer and still catch the conclusion, the warning you can't miss, the assumptions the AI made for you, and the choice that's yours to make.

## Why

People skim AI answers. Skimming slides into outsourcing: you hand everything to the AI and lose track of what was decided. The bigger risk isn't the part you didn't read. It's **what the AI quietly decided for you without asking**. answer-markers pulls those parts out into boxes, so a quick look is enough to see the conclusion and the decisions.

## The four markers

| Marker | Meaning | Drawn as |
|---|---|---|
| 📌 **Conclusion:** | The one or two sentences worth reading | Bold border, large title, blue |
| ⚠️ **Must read:** | What costs you or breaks things if missed | Thin rounded border, yellow |
| 🤔 **Assumed:** | What the AI assumed or chose without asking | Thin border, gray |
| 🙋 **Your call:** | A choice you have to answer before work goes on | Double border |

A marker is a blockquote whose first line starts with the emoji and the bold name, for example `> 📌 **Conclusion:** ...`. The Korean names (결론, 꼭 읽기, AI가 정해둔 것, 직접 정하기) work too, and the box title shows the name as written.

- Replies without markers, ordinary quotes, and text inside code blocks are left alone.
- Only the drawing changes. Stored messages, copy, and export keep the original markdown.

## What it looks like

Here's a reply with markers. GitHub can't run the plugin, so this preview uses GitHub's own callouts, which come close to how the plugin draws them in Claude Code.

> [!NOTE]
> **📌 Conclusion**
>
> Put your Obsidian vault in a git repository and auto-commit once a day.

Install the Git plugin for Obsidian, connect the vault to a private GitHub repository, and set the auto-commit interval to 1440 minutes.

> [!WARNING]
> **⚠️ Must read**
>
> Make the repository private. A public one shows your notes to everyone.

> [!IMPORTANT]
> **🙋 Your call**
>
> If attachments pass 1 GB, keep them in git or move them to cloud storage?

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

```markdown
# Answer markers

People skim answers instead of reading them in full. Make the conclusion, what
must not be missed, what I have to decide, and what you decided for me visible
at a glance.

## The four markers

Start each marker on the first line of a blockquote, written exactly like this:

- `> 📌 **Conclusion:**` one or two sentences that are enough on their own. Exactly 1.
- `> ⚠️ **Must read:**` what costs me or breaks things if missed (data loss,
  irreversible actions, cost, common traps). 0 to 2.
- `> 🤔 **Assumed:**` anything you assumed or chose without asking that changes
  the outcome. Only when needed.
- `> 🙋 **Your call:**` a choice I must answer before work can continue.
  Only when needed, at most 1.

## Where they go

- Put Conclusion first.
- Put Must read right next to what it's about, or right after Conclusion if it
  affects the whole answer.
- Gather Assumed near the end.
- Put Your call on the last line, as one short question.

## Rules

- No marker is information too: no Must read means it's safe to skip. Don't
  exceed the limits.
- Use these four emoji for markers only, never for decoration.
- Use Your call only when a decision is genuinely mine, and name the options.
  If convention settles it, note it under Assumed and go on.
- Under Assumed, list only assumptions that change the result.
- Don't use markers in short answers (three lines or fewer) or simple factual
  answers.
- Use them in chat replies only, never in files, documents, code, commit
  messages, or PR descriptions.
```

## FAQ

### What is answer-markers?
A Claude Code plugin (mod) that draws blockquotes starting with 📌 Conclusion, ⚠️ Must read, 🤔 Assumed, or 🙋 Your call in Claude's replies as callout boxes with different colors and borders.

### I installed it and nothing changed.
Claude has to write the markers before any box is drawn. Add the CLAUDE.md rules above and start a new session.

### Can I use Korean markers?
Yes. `결론`, `꼭 읽기`, `AI가 정해둔 것`, and `직접 정하기` work the same way. See the [Korean README](README.ko.md).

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
