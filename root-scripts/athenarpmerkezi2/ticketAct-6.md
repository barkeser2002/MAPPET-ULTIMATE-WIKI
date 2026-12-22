# athenarpmerkezi2.js — ticketAct() (satır 636)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](ticketAct-5.md)

```javascript
        if (t.dby) notify(c, t.dby, ref + "memnuniyet puan\u0131 ald\u0131n: " + n + " / 5", t.id);

        msg = "Te\u015fekk\u00fcrler! Puan\u0131n kaydedildi.";
    }
    else
    {
        return fail("Bilinmeyen i\u015flem.");
    }

    t.u = nowMs();
    putTicket(st, t);
    audit(st, name, "Talep #" + t.id + ": " + act);

    return okay(msg, { id: t.id });
}
```
