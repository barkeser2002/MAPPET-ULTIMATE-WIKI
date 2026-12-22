# athenarpmerkezi2.js — ticketCommand() (satır 2076)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ticketCommand.md)

```javascript
        r = ticketAct(c, p, t.id, "prio", { prio: PRIO_KEYS[(pi + 1) % PRIO_KEYS.length] });
    }
    else if (act === "asgdo")
    {
        r = ticketAct(c, p, t.id, "assign", { to: staff[clamp(Math.floor(Number(v.asg) || 0), 0, Math.max(0, staff.length - 1))] });
    }
    else if (act === "reply" || act === "note" || act === "claim" || act === "wait" || act === "done" || act === "rej" || act === "cancel" || act === "reopen")
    {
        r = ticketAct(c, p, t.id, act, { text: v.rep });

        // yazilan metin kullanildiysa kutuyu temizle
        if (r.ok && (act === "reply" || act === "note" || act === "wait" || act === "done" || act === "rej" || act === "reopen")) v.rep = "";
    }
    else
    {
        return;
    }

    if (r.ok) good(p, r.msg);
    else bad(p, r.msg);
}
```
