# athenarpmerkezi2.js — ticketAct() (satır 636)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](ticketAct-4.md) · [sonraki](ticketAct-6.md)

```javascript
        msg = "Talep iptal edildi.";
    }
    else if (act === "reopen")
    {
        if (!creator) return fail("Sadece talebi a\u00e7an yeniden a\u00e7abilir.");
        if (t.st !== "done" && t.st !== "rej") return fail("Sadece \u00e7\u00f6z\u00fclen veya reddedilen talepler yeniden a\u00e7\u0131l\u0131r.");
        if (nowMs() - t.dn > CFG.reopenHours * HOUR) return fail("Yeniden a\u00e7ma s\u00fcresi (" + CFG.reopenHours + " saat) dolmu\u015f. Yeni talep a\u00e7.");
        if (t.ro >= CFG.maxReopen) return fail("Bu talep en fazla " + CFG.maxReopen + " kez yeniden a\u00e7\u0131labilir.");
        if (text.length < 2) return fail("Yeniden a\u00e7ma sebebini yan\u0131t kutusuna yaz.");

        addMsg(t, name, "pub", text, "Oyuncu");
        addMsg(t, "Sistem", "sys", name + " talebi yeniden a\u00e7t\u0131.");
        t.st = "open";
        t.ro++;
        t.dn = 0;
        t.rate = 0;

        if (t.as) notify(c, t.as, ref + "yeniden a\u00e7\u0131ld\u0131: " + clip(text, 50), t.id);
        else alertDept(c, TYPES[t.ty].dept, ref + "yeniden a\u00e7\u0131ld\u0131 (" + name + ")");

        msg = "Talep yeniden a\u00e7\u0131ld\u0131.";
    }
    else if (act === "rate")
    {
        if (!creator) return fail("Sadece talebi a\u00e7an puan verebilir.");
        if (t.st !== "done") return fail("Sadece \u00e7\u00f6z\u00fclen talepler puanlan\u0131r.");
        if (t.rate) return fail("Bu talebi zaten puanlad\u0131n.");

        var n = Math.floor(Number(arg.n) || 0);

        if (n < 1 || n > 5) return fail("Puan 1 ile 5 aras\u0131nda olmal\u0131.");

        t.rate = n;
        addMsg(t, "Sistem", "sys", "Memnuniyet puan\u0131: " + n + " / 5");
```
