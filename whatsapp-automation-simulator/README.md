# WhatsApp Automation Simulator for Support Routing

**[Try the live demo →](https://onchainalpha.github.io/whatsapp-automation-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Route a fictional WhatsApp inquiry to a workshop team. Change the arrival time, request a human or stop contact to see which rule wins.

![A Friday afternoon workshop question routed to the information desk with a human review checkpoint](preview.png)

## Try it in your browser

1. The studio opens weekdays at 09:00 and closes at 17:00. A Friday afternoon access question goes to the information desk. Try **Friday after hours** to see it wait until Monday.
2. Select **Person requested**. The human support queue takes priority over topic routing, even outside the studio’s hours.
3. Enable **Contact opted out**. That ends the simulation with no queue assignment. Changing the arrival time cannot override the opt-out.

The local clock belongs to the fictional studio. Requests use fixed topics and never rely on keyword matching. Billing cases always go to a person.

The studio has no holiday or time-zone adjustments. The timeline previews an internal review only. No queue, appointment or reply is created. This independent Wirebrain simulation uses fictional examples. It has no official affiliation with WhatsApp. It connects to no messaging account and sends no messages. Your edits stay in the page.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { routeSupport } = require("./model.js");
const route = routeSupport({day:4,hour:18,topic:"access",human:false,optOut:false});
console.log(route.next); // Monday 09:00
```

[Download the demo](https://github.com/OnchainAlpha/whatsapp-automation-simulator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20whatsapp-automation-simulator) to request access. Mention `whatsapp-automation-simulator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
