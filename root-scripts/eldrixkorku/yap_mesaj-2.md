# eldrixkorku.js — yap_mesaj() (satır 1459)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yap_mesaj.md)

```javascript
    if (tur === MT_SOHBET)
    {
        h.send("<" + isim + "> " + metin);
    }
    else if (tur === MT_FISILTI)
    {
        h.send(S + "7" + S + "o" + isim + T(" sana fısıldıyor: ", " whispers to you: ") + metin);
    }
    else if (tur === MT_GIRDI)
    {
        h.send(S + "e" + isim + " " + T("oyuna katıldı", "joined the game"));
    }
    else if (tur === MT_CIKTI)
    {
        h.send(S + "e" + isim + " " + T("oyundan ayrıldı", "left the game"));
    }
    else if (tur === MT_OLUM)
    {
        var o = OLUMLER[Math.round(sinirla(say(p.olum, 0), 0, OLUMLER.length - 1))];

        h.send(T(o[1], o[2]).replace("{p}", isim));
    }
    else if (tur === MT_SISTEM)
    {
        h.send(S + "d[" + isim + "] " + S + "f" + metin);
    }
    else if (tur === MT_BASLIK)
    {
        h.sendTitleDurations(10, sure, 20);
        h.sendSubtitle(alt);
        h.sendTitle(metin);
    }
    else if (tur === MT_ACTIONBAR)
    {
        h.sendActionBar(metin);
    }
    else
    {
        h.send(S + "c" + S + "l" + metin);
    }

    return "Mesaj (" + TURLER[tur] + ") → " + ad;
}
```
