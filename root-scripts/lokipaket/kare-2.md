# lokipaket.js — kare() (satır 962)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](kare.md) · [sonraki](kare-3.md)

```javascript
        if (d.testT >= TEST_SURE)
        {
            d.testT = 0;
            d.testIdx = (d.testIdx + 1) % TEST_LISTESI.length;

            try { p.sendActionBar("§b[Animasyon Testi] §f" + TEST_LISTESI[d.testIdx][3] + " §7(" + (d.testIdx + 1) + "/" + TEST_LISTESI.length + ")"); }
            catch (e1) {}
        }
    }
    else
    {
        g = gercekGirdi(p);

        // Inis / selam zamanlayicilari
        var oncekiInis = d.inisKalan;

        if (d.inisKalan > 0) d.inisKalan = Math.max(0, d.inisKalan - dt * INIS_HIZ);

        // inis bittiyse ve durduysa Loki selami
        if (oncekiInis > 0 && d.inisKalan <= 0 && g.yerde && d.vs < 0.05) d.selamKalan = SELAM_TICK;

        // inis sirasinda hizla yurumeye baslarsa inisi kes
        if (d.inisKalan > 0 && d.vs > 0.15 && (INIS_TICK - d.inisKalan) > 8) d.inisKalan = 0;

        if (d.selamKalan > 0)
        {
            if (!g.yerde || d.vs > 0.04 || g.egil) d.selamKalan = 0;
            else d.selamKalan = Math.max(0, d.selamKalan - dt * SELAM_HIZ);
        }

        // Tekrar ucmaya baslarsa ikisi de iptal
        if (g.ucuyor)
        {
            d.inisKalan = 0;
            d.selamKalan = 0;
        }

        // Havada kalma suresi ve yere inis algilama
        if (g.ucuyor || !g.yerde)
        {
            d.havaSure += dt;
            d.havadaydi = true;

            if (g.ucuyor) d.ucustu = true;
        }
        else if (d.havadaydi)
        {
            // yere yeni indi: ucustan ya da yuksekten ise kahraman inisi
            var inisYap = (d.ucustu && d.havaSure >= INIS_MIN_HAVA) || d.havaSure >= SERT_INIS_HAVA;
```
