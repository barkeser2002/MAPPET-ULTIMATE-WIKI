# amasyalimentalhistory.js — ekranBag() (satır 1421)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ekranBag.md) · [sonraki](ekranBag-3.md)

```javascript
        if (tamam) dugme(B, "Bağlantıyı Kes", "a_kes", CX + 88, 130, 80, 16, C_KIRMIZI);
    }
    else
    {
        yazi(B, "§7● BOŞTA\n§8Makineye bağlı denek yok.\n\n§7Derinliği seç, bir denek belirle ve bağla. Tarama bitene kadar denek hareket edemez; sohbetten direnebilir.", CX + 10, 50, 162, 74);
    }

    // bağla
    kart(B, CX, 164, 176, 80, "BAĞLA", C_MOR);

    if (ad === "")
    {
        var di = derinSecimi(p);
        var dd = AYAR.derinlikler[di];

        dugme(B, "Derinlik: " + dd[0] + " (sev " + dd[1] + ")", "a_derin", CX + 8, 178, 160, 16, C_DUGME, "Derin tarama gizli anılara ulaşır ama daha uzun sürer");
        dugme(B, "Seçili Deneği Bağla", "a_bagla_sec", CX + 8, 197, 160, 16, C_MOR);
        dugme(B, "Baktığım Kişiyi Bağla", "a_bagla_bak", CX + 8, 216, 160, 16, C_DUGME, "Panel kapanır; 3 sn içinde birine bak");
    }
    else
    {
        yazi(B, "§8Yeni bağlantı için önce mevcut bağlantıyı kes.\n§8Tarama: §f" + Math.floor(tamam ? 100 : tarama) + "%", CX + 10, 182, 160, 40);
    }

    // yakındaki denekler
    kart(B, CX + 182, 36, 180, 124, "YAKINDAKİ DENEKLER", C_CYAN);

    var ps = oyuncular(c);
    var vals = [];

    for (var i = 0; i < ps.length; i++)
    {
        if (lc(ps[i].getName()) === lc(p.getName())) continue;
        if (Number(ps[i].getDimension()) !== Number(p.getDimension())) continue;

        var u = mesafe(p, ps[i]);

        if (u <= AYAR.bagKurmaMenzil + 2) vals.push(String(ps[i].getName()) + " " + Math.floor(u) + "m");
    }

    secimListe(B, "q_denek", vals, CX + 188, 52, 168, 104);
```
