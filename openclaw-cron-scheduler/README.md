# OpenClaw cron scheduler preview by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/openclaw-cron-scheduler/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Build a daily or weekly cron expression for an OpenClaw job. Choose the schedule and starting time to see the next five matching times in UTC.

![OpenClaw cron scheduler preview showing the sample utc preview](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20openclaw-cron-scheduler) and mention `openclaw-cron-scheduler`.

## Try the example

The preview starts on Friday, 9 January 2026 after the 09:30 slot. Weekdays skips the weekend and starts on Monday the 12th. Select Every day to include Saturday the 10th.

The preview uses standard five-field cron expressions and an explicit UTC timezone. It excludes the starting instant, local timezone conversions, jitter and delivery settings. Nothing is scheduled.

This independent example uses fictional data and runs entirely in your browser. It has no affiliation with OpenClaw and never reads a real workspace. See the [OpenClaw documentation](https://docs.openclaw.ai/automation/cron-jobs) for the full behavior.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/openclaw-cron-scheduler/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("1-5","09:30","2026-01-09T10:00").expression); // "30 9 * * 1-5"
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
