# athenarpmerkezi2.js — ticketAct() (satır 636)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](ticketAct-2.md) · [sonraki](ticketAct-4.md)

```javascript
        addMsg(t, "Sistem", "sys", name + " talebi " + shown + " ki\u015fisine devretti.");

        if (to !== lower(name)) notify(c, shown, ref + "sana devredildi: " + title, t.id);

        msg = "Talep " + shown + " ki\u015fisine devredildi.";
    }
    else if (act === "wait")
    {
        if (!handler) return fail("Bu i\u015flem i\u00e7in yetkin yok.");
        if (closed) return fail("Talep kapal\u0131.");
        if (text.length < 2) return fail("Bekletme sebebini yan\u0131t kutusuna yaz.");

        addMsg(t, name, "pub", text, role);

        if (!t.fr) t.fr = nowMs();
        if (!t.as) t.as = name;

        t.st = "wait";
        notify(c, t.by, ref + "bilgi bekleniyor: " + clip(text, 60), t.id);
        msg = "Talep beklemeye al\u0131nd\u0131.";
    }
    else if (act === "done" || act === "rej")
    {
        if (!handler) return fail("Bu i\u015flem i\u00e7in yetkin yok.");
        if (closed) return fail("Talep zaten kapal\u0131.");
        if (act === "rej" && text.length < 2) return fail("Reddetme sebebini yan\u0131t kutusuna yaz.");

        if (text.length >= 2)
        {
            addMsg(t, name, "pub", text, role);

            if (!t.fr) t.fr = nowMs();
        }

        if (!t.as) t.as = name;
```
