# codemanskilltree.js — üst seviye kod

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 10/11 · [önceki](_ust-seviye-9.md) · [sonraki](_ust-seviye-11.md)

```javascript
    ok:    [0xfff3d489, "star",  "MUHUR UYANDI"],
    hata:  [0xffe62832, "skull", "OLMADI"],
    bilgi: [0xff54c6e8, "eye",   "KANLI AYIN"],
    puan:  [0xffd8a84e, "drop",  "KAN PUANI"]
};
var ISLEYICI = false, BILDIRIM_BEKLIYOR = null;
// =====================================================================
//  VERI  (okuma hic state yazmaz; yazma sadece degisiklikte)
// =====================================================================
var ST = { puan: "st_puan", acik: "st_acik", sec: "st_sec", sekme: "st_sekme", ekran: "st_ekran",
    surum: "st_v3", epoch: "st_epoch", mTaban: "st_morph_taban", mEk: "st_morph_ek" };
var SS_EPOCH = "ka_epoch", SS_YEDEK = "ka_y_";
var IKSIRLER = [["haste", "kaz"], ["resistance", "dir"], ["regeneration", "reg"], ["night_vision", "gece"]];
var MODLAR = ["generic.maxHealth", "generic.attackDamage", "generic.movementSpeed"];
// ---------------------------------------------------------------------
//  Tek global bakim dongusu: her 2 sn'de cevrimici herkesi gezer.
//  Eski oyuncu nesnesine bagli kalmaz; ikinci bir dongu kendini kapatir.
// ---------------------------------------------------------------------
// Script her guncellendiginde degistir: eski surumun dongusu (eski kodla)
// sunucu acik kaldikca calismaya devam eder; surum farkliysa yenisi onu devralir.
var DONGU_SURUM = "4.10";
// Gorunumdeki dugumlerin panel konumlari (cizim ve tiklama ayni fonksiyonu kullanir)
var GOR_ONBELLEK = {};
// =====================================================================
//  METIN
// =====================================================================
var HARF = {
    " ": 4, "!": 2, "\"": 5, "'": 2, "(": 5, ")": 5, "*": 5, ",": 2, ".": 2, ":": 2, ";": 2,
```
