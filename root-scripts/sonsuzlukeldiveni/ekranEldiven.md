# sonsuzlukeldiveni.js — ekranEldiven() (satır 1488)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ekranEldiven-2.md)

```javascript
function ekranEldiven(S, c, p, nav, ayar, seq, now)
{
    var i;
    var durum = [];

    for (i = 0; i < 6; i++) durum.push(takili(p, i));

    var tak = takiliSay(p);

    // sol: eldiven
    S.card(10, 64, 208, 250, TH.gold);

    for (i = 0; i < 34; i++) S.rect(14 + ((i * 61 + 7) % 200), 68 + ((i * 37 + 11) % 240), 1, 1, 0xffffff, 0x30 + (i % 4) * 0x18);
    S.text(SS + "lSONSUZLUK ELD\u0130VEN\u0130", 114, 70, TH.gold, 0.5);
    eldivenCiz(S, 34, 80, durum);
    S.text("Ta\u015flar: " + SS + "e" + tak + SS + "7 / 6", 114, 262, TH.dim, 0.5);

    for (i = 0; i < 6; i++) S.rect(40 + i * 28, 278, 24, 5, durum[i] ? TASLAR[i].renk : 0x2a2030);

    S.text(tak === 6 ? "T\u00dcM TA\u015eLAR TAKILI" : "Ta\u015flar\u0131 sa\u011fdan tak", 114, 292, tak === 6 ? TH.gold : TH.faint, 0.5);

    // sa\u011f: ta\u015f listesi
    S.card(228, 64, 242, 152, TH.violet);
    S.text(SS + "lTA\u015eLAR", 240, 69, TH.text);
    S.button("st:all", tak === 6 ? "Hepsini \u00c7\u0131kar" : "Hepsini Tak", 372, 66, 90, 14, "ghost", "Tek t\u0131kla hepsini tak / \u00e7\u0131kar");

    for (i = 0; i < 6; i++)
    {
        var y = 86 + i * 21;
        var on = durum[i];

        S.rect(236, y, 226, 19, TH.card);
        S.tas(250, y + 9, 5, TASLAR[i].renk, on);
        S.text(TASLAR[i].ad, 262, y + 6, on ? TH.text : TH.dim, 0);

        if (AYAR.taslarEsya[TASLAR[i].id]) S.text(esyaVarMi(p, AYAR.taslarEsya[TASLAR[i].id]) ? "\u2714 e\u015fya var" : "\u2716 e\u015fya yok", 380, y + 6, esyaVarMi(p, AYAR.taslarEsya[TASLAR[i].id]) ? TH.green : TH.red, 1);
```
