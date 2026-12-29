# CRM deduplication tool and duplicate email finder

**[Try the live demo →](https://onchainalpha.github.io/crm-deduplication-tool/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Find repeated contact emails in a spreadsheet and flag shared inboxes for manual review. The free browser demo reads pasted rows locally. It never uploads contacts or changes your CRM.

![Two repeated email addresses, one shared inbox and a row missing an email](preview.png)

## Check a contact list

Copy two columns from a spreadsheet, **Name** followed by **Email**, and paste them into the editor. Each line needs one tab between the fields. An initial header row is optional.

The sample has seven contacts and four distinct valid addresses. Rows 3 and 5 share one inbox but have different names. The tool flags that conflict and preserves both records. Turn off case folding to see which match disappears.

- Email domains are compared in lowercase. The checkbox controls the part before `@`.
- Plus tags and dots stay intact. Names alone never trigger a match.
- Missing fields or invalid row formats go into the review queue. The format check cannot tell whether an inbox exists.
- The demo shows the first twelve duplicate groups. The [JavaScript function](model.js) returns every group.

## Run the duplicate check

```js
const { findDuplicates, sampleContacts } = require("./model.js");
const report = findDuplicates(sampleContacts());
console.log(report.duplicates.length, report.invalid); // 2 groups and row [8]
```

[Download the demo](https://github.com/OnchainAlpha/crm-deduplication-tool/archive/refs/heads/main.zip), unzip it and open `index.html`. Run `node --test model.test.cjs` with Node.js 22 to check the [tests](model.test.cjs).

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20crm-deduplication-tool) to request access. Mention `crm-deduplication-tool` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain repositories in this collection](https://github.com/OnchainAlpha/onchain-bureau-demos)
