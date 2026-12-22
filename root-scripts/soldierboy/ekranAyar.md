# soldierboy.js — ekranAyar() (satır 1814)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 256, TH.yellow);

    S.text(SS + "lPatlama g\u00fcc\u00fc", 24, 72, TH.text);
    S.chips("set:guc", [1, 2, 3].map(function (v) { return { v: v, label: GUC_ADI[v] + " (" + AYAR.yaricap[v] + " blok, " + AYAR.hasar[v] + " HP)" }; }), 24, 86, 432, 4, ayar.guc);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 24, 114, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 24, 128, 432, 4, ayar.fx);

    S.toggle("tg:yikim", "Bina y\u0131k\u0131m\u0131 (ger\u00e7ek bloklar silinir!)", 24, 160, 432, ayar.yikim, "Overworld'de silindirik y\u0131k\u0131m + krater; korumaBolgeleri hari\u00e7");
    S.toggle("tg:cv", "Bile\u015fik V yok etme (g\u00fc\u00e7 s\u0131f\u0131rlama)", 24, 186, 432, ayar.cv, "S\u00fcperlerin g\u00fcc\u00fc kal\u0131c\u0131 olarak al\u0131n\u0131r");
    S.toggle("tg:radz", "Radyasyon zehirlenmesi", 24, 212, 210, ayar.radz, "Bulant\u0131, a\u00e7l\u0131k, zay\u0131fl\u0131k, yava\u015flama");
    S.toggle("tg:lethal", "\u00d6l\u00fcmc\u00fcl hasar", 246, 212, 210, ayar.lethal, "Kapal\u0131yken hedefler 1 HP'de kal\u0131r");
    S.toggle("tg:notify", "Ekran mesajlar\u0131 / ba\u015fl\u0131klar", 24, 238, 432, ayar.notify, "G\u00fcc\u00fc yananlara ba\u015fl\u0131k g\u00f6ster");

    S.text("Y\u0131k\u0131m sadece Overworld'de \u00e7al\u0131\u015f\u0131r; y\u00fcklenmemi\u015f chunk'lar etkilenmez.", 24, 272, TH.faint, 0);
    S.text("Dikkat: silinen bloklar geri gelmez. D\u00fcnyan\u0131n yede\u011fini al!", 24, 286, TH.orange, 0);
}
```
