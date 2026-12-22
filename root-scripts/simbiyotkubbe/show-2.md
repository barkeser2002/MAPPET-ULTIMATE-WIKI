# simbiyotkubbe.js — show() (satır 1045)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](show.md) · [sonraki](show-3.md)

```javascript
    if (nav.conf === 1 && faz === 0)
    {
        S.rect(12, 224, 214, 66, TH.red, 0x30);
        S.rect(12, 224, 214, 1, TH.red);
        S.text("T\u00dcM SUNUCU HASAR ALACAK!", 119, 230, TH.red, 0.5);
        S.text("G\u00fcne\u015f kararacak, evren donacak.", 119, 241, TH.dim, 0.5);
        S.button("kb:yes", "EVET, KARART", 18, 256, 124, 26, "danger", "Kubbeyi ger\u00e7ekten a\u00e7");
        S.button("kb:no", "Vazge\u00e7", 148, 256, 72, 26, "ghost");
    }
    else if (faz === 0)
    {
        S.button("kb:toggle", "\u2620 KUBBEY\u0130 A\u00c7", 12, 226, 214, 32, "danger", izin ? "T\u00fcm sunucuyu karanl\u0131\u011fa g\u00f6m\u00fc" : "", !izin);
        S.text(izin ? "A\u00e7mak i\u00e7in onay istenecek." : "Bu g\u00fcc\u00fc kullanma yetkin yok.", 119, 264, TH.faint, 0.5);
    }
    else if (faz === 2)
    {
        S.button("kb:toggle", "\u2600 KUBBEY\u0130 KAPAT", 12, 226, 214, 32, "success", izin ? "G\u00fcne\u015fi geri getir" : "", !izin);
        S.text("Kapatman\u0131n ard\u0131ndan 6 sn'de eski haline d\u00f6ner.", 119, 264, TH.faint, 0.5);
    }
    else
    {
        S.button("", faz === 1 ? "KARARIYOR..." : "\u00c7\u00d6Z\u00dcL\u00dcYOR...", 12, 226, 214, 32, "ghost", "", true);
        S.button("kb:refresh", "\u27f3 Yenile", 12, 264, 214, 20, "secondary");
    }

    // --- sa\u011f: durum kart\u0131
    var gecen = faz === 0 ? 0 : (now - num(st, "kb.t0", now)) / 1000;
    var bitis = num(st, "kb.bitis", 0);
    var sure = faz === 0 ? "\u2014" : (bitis > 0 ? mmss((bitis - now) / 1000) + " kald\u0131" : mmss(gecen) + " (s\u0131n\u0131rs\u0131z)");

    S.card(238, 50, 210, 84, renk);
    S.text("DURUM", 250, 56, TH.dim, 0);
```
