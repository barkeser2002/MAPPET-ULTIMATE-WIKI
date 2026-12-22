# sonsuzlukeldiveni.js — ekranAyar() (satır 1574)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 250, TH.gold);

    S.text(SS + "lTozla\u015fma modu", 24, 74, TH.text);
    S.chips("set:mod", [{ v: 0, label: "Tozla\u015f (Spectator \u2022 geri getirilebilir)" }, { v: 1, label: "\u00d6ld\u00fcr (ger\u00e7ek \u00f6l\u00fcm)" }], 24, 88, 432, 4, ayar.mod);

    S.text(SS + "lSe\u00e7im y\u00f6ntemi", 24, 116, TH.text);
    S.chips("set:sec", [{ v: 0, label: "Dengeli (tam yar\u0131, tekte yaz\u0131-tura)" }, { v: 1, label: "Her ki\u015fi i\u00e7in %50 \u015fans" }], 24, 130, 432, 4, ayar.sec);

    S.text(SS + "lSinematik uzunlu\u011fu", 24, 158, TH.text);
    S.chips("set:cin", [{ v: 0, label: "K\u0131sa (~15 sn)" }, { v: 1, label: "Normal (~25 sn)" }, { v: 2, label: "Uzun (~38 sn)" }], 24, 172, 432, 4, ayar.cin);

    S.text(SS + "lKendili\u011finden geri gelme", 24, 200, TH.text);
    S.chips("set:auto", [{ v: 0, label: "Kapal\u0131" }, { v: 5, label: "5 dk" }, { v: 15, label: "15 dk" }, { v: 60, label: "60 dk" }], 24, 214, 432, 4, ayar.auto);

    S.toggle("tg:mob", "Moblar\u0131n yar\u0131s\u0131 da yok olsun", 24, 244, 210, ayar.mob, "Oyuncular\u0131n \u00e7evresindeki canl\u0131lar");
    S.toggle("tg:npc", "NPC'ler dahil", 246, 244, 210, ayar.npc, "Mappet NPC'leri de etkilensin");
    S.toggle("tg:sky", "G\u00f6ky\u00fcz\u00fc efekti", 24, 270, 210, ayar.sky, "G\u00fcn bat\u0131m\u0131 + f\u0131rt\u0131na (sonra eski hale d\u00f6ner)");
    S.toggle("tg:yar", "Creative/Spectator da se\u00e7ilsin", 246, 270, 210, ayar.yar, "Normalde y\u00f6neticiler korunur");
    S.toggle("tg:pro", "PROVA: kimse etkilenmez (sadece sinematik)", 24, 294, 432, ayar.pro, "Sinematik sadece sende oynar; sonunda toz olacaklara \u00f6rnek g\u00f6sterir");
}
```
