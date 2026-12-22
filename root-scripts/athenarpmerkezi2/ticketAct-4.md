# athenarpmerkezi2.js — ticketAct() (satır 636)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](ticketAct-3.md) · [sonraki](ticketAct-5.md)

```javascript
        t.st = act;
        t.dn = nowMs();
        t.dby = name;
        addMsg(t, "Sistem", "sys", "Durum: " + STATUS[act].name + " (" + name + ")");
        notify(c, t.by, ref + (act === "done" ? "\u00e7\u00f6z\u00fcld\u00fc. Memnuniyet puan\u0131 verebilirsin." : "reddedildi: " + clip(text, 50)), t.id, act === "done" ? "green" : "red");
        msg = act === "done" ? "Talep \u00e7\u00f6z\u00fcld\u00fc olarak kapat\u0131ld\u0131." : "Talep reddedildi.";
    }
    else if (act === "prio")
    {
        if (!handler) return fail("\u00d6ncelik de\u011fi\u015ftirme yetkin yok.");
        if (closed) return fail("Talep kapal\u0131.");
        if (PRIO_KEYS.indexOf(arg.prio) < 0) return fail("Ge\u00e7ersiz \u00f6ncelik.");

        t.pr = arg.prio;
        addMsg(t, "Sistem", "sys", "\u00d6ncelik: " + PRIO_INFO[t.pr].name + " (" + name + ")");
        msg = "\u00d6ncelik: " + PRIO_INFO[t.pr].name;
    }
    else if (act === "cancel")
    {
        if (!creator) return fail("Sadece talebi a\u00e7an iptal edebilir.");
        if (closed) return fail("Talep zaten kapal\u0131.");

        t.st = "cancel";
        t.dn = nowMs();
        addMsg(t, "Sistem", "sys", name + " talebi iptal etti.");

        if (t.as) notify(c, t.as, ref + "oyuncu taraf\u0131ndan iptal edildi.", t.id);
```
