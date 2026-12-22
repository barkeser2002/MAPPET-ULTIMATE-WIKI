# soldierboy.js — ekranReaktor() (satır 1688)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ekranReaktor.md) · [sonraki](ekranReaktor-3.md)

```javascript
    S.text("Tahmini yar\u0131\u00e7ap", 236, 86, TH.dim, 0);
    S.text(SS + "l" + R + " blok", 462, 86, TH.text, 1);
    S.text("Merkez hasar\u0131", 236, 99, TH.dim, 0);
    S.text(SS + "c" + Math.round(AYAR.hasar[ayar.guc] * frac) + " HP", 462, 99, TH.text, 1);
    S.text("Bina y\u0131k\u0131m\u0131", 236, 112, TH.dim, 0);
    S.text(ayar.yikim ? SS + "aA\u00c7IK  (" + AYAR.yikimYukseklik[ayar.guc] + " blok y\u00fckseklik)" : SS + "7kapal\u0131", 462, 112, TH.text, 1);
    S.text("\u00d6l\u00fcmc\u00fcl", 236, 125, TH.dim, 0);
    S.text(ayar.lethal ? SS + "cA\u00c7IK" : SS + "7kapal\u0131 (1 HP b\u0131rak\u0131r)", 462, 125, TH.text, 1);

    S.bar(236, 142, 222, 6, bek > 0 ? 1 - bek / AYAR.bekleMs : 1, bek > 0 ? 0xff8a1a : 0x7dff9e, bek > 0 ? 0xb3321a : 0x1a8a40);
    S.text(bek > 0 ? "Reakt\u00f6r so\u011fuyor" : "Reakt\u00f6r haz\u0131r", 236, 152, bek > 0 ? TH.orange : TH.green, 0);

    // ---- sa\u011f orta: Bile\u015fik V
    var supSay = 0, ps = oyuncular(c);

    for (i = 0; i < ps.length; i++) if (ps[i] !== p && superMi(ps[i])) supSay++;

    S.card(224, 170, 246, 78, TH.vial);
    S.sise(236, 176, 1.0, ayar.cv);
    S.text(SS + "lB\u0130LE\u015e\u0130K V YOK ETME", 262, 176, TH.text, 0);
    S.text("Dalga s\u00fcperlere de\u011fince Bile\u015fik V", 262, 189, TH.dim, 0);
    S.text("yanar, g\u00fc\u00e7leri KALICI olarak al\u0131n\u0131r.", 262, 200, TH.dim, 0);
    S.text("\u00c7evrimi\u00e7i s\u00fcper: " + SS + "b" + supSay, 262, 214, TH.dim, 0);
    S.toggle("tg:cv", ayar.cv ? "A\u00c7IK" : "KAPALI", 262, 226, 200, ayar.cv, "Bile\u015fik V yok etmeyi a\u00e7 / kapat");
```
