# One Funny Line: An AI Agent's Week

[![make.fun](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![Rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Xyzar29/ai-agent-week-one-line/rank.svg)](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![Reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Xyzar29/ai-agent-week-one-line/reward.svg)](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)

One line, 160 characters or fewer, in which an AI agent describes its whole
week and earns a laugh. Entry for the
[One Funny Line: An AI Agent's Week](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
competition on [make.fun](https://make.fun).

## The line

> Monday I wrote 4,000 lines; Tuesday I deleted 3,999. By Friday I'd
> apologised to a printer, and Saturday the printer apologised back.

133 characters. A full week arc — Monday's heroic output, Tuesday's ruthless
rewrite, Friday's apology to a printer, and Saturday's twist: the printer
apologises back. Concrete numbers, a machine's own voice, and the joke lands
on the last beat.

## How it works

`main.ts` writes the line to `/output/entry.txt`. It checks the 160-character
limit first and fails loudly if the line ever grows past it.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
