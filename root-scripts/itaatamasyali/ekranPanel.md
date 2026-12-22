# itaatamasyali.js — ekranPanel() (satır 1032)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranPanel-2.md)

```javascript
function ekranPanel(S, c, p, ayar, liste, now)
{
    var i;
    var anahtar = Object.keys(liste);

    // ---- sol: sahne
    S.card(10, 64, 236, 256, TH.gold);

    for (i = 0; i < 26; i++) S.rect(16 + ((i * 53 + 9) % 224), 68 + ((i * 29 + 5) % 150), 1, 1, 0xffffff, 0x20 + (i % 4) * 0x10);

    S.text(SS + "lSAYGI SAHNES\u0130", 128, 70, TH.gold, 0.5);

    var gy = 214;

    S.rect(18, gy, 220, 2, TH.deep);
    S.rect(18, gy + 2, 220, 8, 0x140c20);
    S.ayakta(76, gy);
    S.egilen(180, gy, ayar.pitch, anahtar.length > 0);
    S.text(ayar.pitch + "\u00b0", 180, gy - 100, TH.gold, 0.5);
    S.text("e\u011filme", 180, gy - 90, TH.faint, 0.5);

    // ---- bakilan hedef
    var hd = null;

    try
    {
        var r = p.rayTrace(ayar.menzil);

        if (r.isEntity() && r.getEntity() !== null && r.getEntity() !== undefined && r.getEntity().isPlayer()) hd = r.getEntity();
    }
    catch (err) { hd = null; }

    S.rect(18, 232, 220, 26, TH.card);
    S.rect(18, 232, 3, 26, hd ? TH.gold : TH.border);

    if (hd)
    {
        var egikMi = liste[lc(hd.getName())] !== undefined;

        S.text(SS + "l" + trunc(String(hd.getName()), 16), 28, 237, TH.text, 0);
        S.text(egikMi ? "E\u011e\u0130K \u2014 kald\u0131r\u0131lacak" : "Ayakta \u2014 e\u011fdirilecek", 28, 248, egikMi ? TH.gold : TH.dim, 0);
    }
    else
    {
        S.text("Bir oyuncuya bakarak paneli a\u00e7", 128, 241, TH.faint, 0.5);
    }
```
