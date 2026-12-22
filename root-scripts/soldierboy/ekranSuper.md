# soldierboy.js — ekranSuper() (satır 1752)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranSuper-2.md)

```javascript
function ekranSuper(S, c, p, now)
{
    var i;
    var ps = oyuncular(c);
    var liste2 = [];
    var yon = yonetici(p);
    var log = dget(c, "cv.log", []);

    for (i = 0; i < ps.length; i++) if (ps[i] !== p) liste2.push(ps[i]);

    S.card(10, 64, 276, 256, TH.vial);
    S.text(SS + "lOYUNCULAR \u2022 B\u0130LE\u015e\u0130K V DURUMU", 22, 70, TH.text);

    if (liste2.length === 0) S.text("\u00c7evrimi\u00e7i ba\u015fka oyuncu yok.", 148, 170, TH.faint, 0.5);

    for (i = 0; i < Math.min(9, liste2.length); i++)
    {
        var h = liste2[i];
        var y = 86 + i * 25;
        var d = cvDurum(h);
        var ad = String(h.getName());

        S.rect(18, y, 262, 22, TH.card);
        S.rect(18, y, 3, 22, d === "super" ? TH.vial : (d === "yok" ? TH.red : TH.border));
        S.sise2(26, y + 3, d === "super");
        S.text(trunc(ad, 12), 46, y + 7, TH.text, 0);

        var etk = d === "super" ? "S\u00dcPER (V)" : (d === "yok" ? "V YOK ED\u0130LD\u0130" : "SIRADAN");

        S.pill(158, y + 5, etk, d === "super" ? TH.vial : (d === "yok" ? TH.red : TH.dim));

        if (d === "yok") S.button("cv:geri:" + lc(ad), "Geri", 238, y + 3, 38, 16, "success", "Bile\u015fik V'yi geri ver", !yon);
        else S.button("cv:sup:" + lc(ad), d === "super" ? "Ç\u0131kar" : "S\u00fcper", 238, y + 3, 38, 16, "ghost", d === "super" ? "S\u00fcper i\u015faretini kald\u0131r" : "S\u00fcper olarak i\u015faretle", !yon);
    }

    if (liste2.length > 9) S.text("+" + (liste2.length - 9) + " oyuncu daha", 148, 312, TH.faint, 0.5);

    // kay\u0131t defteri
    S.card(296, 64, 174, 256, TH.red);
    S.text(SS + "lG\u00dcC S\u0130L\u0130NENLER", 308, 70, TH.text);
```
