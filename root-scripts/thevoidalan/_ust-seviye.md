# thevoidalan.js — üst seviye kod

[← thevoidalan.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================
//  REGIONAL INVADER (Mappet 1.12.2)
//  Giriş: main
//
//  Bölgeyi karanlığa gömer, içindeki herkes Void'e dönüşür.
//  Süre sınırsız: güç tekrar kullanılana kadar sürer.
//  Güç aktifken tekrar kullanılırsa her şey eski haline döner.
// =====================================================
// ---------- AYARLAR ----------
var YARICAP            = 20;      // etki alanı (blok)
var KARANLIK           = true;    // bölgedekilere Blindness verilsin mi
var KULLANANA_DA_VER   = false;    // kullanan kişiye de Blindness verilsin mi
var EFEKT_SURESI       = 1000000; // saniye (pratikte sınırsız)
var SES_ACIK           = true;    // güç açılınca korkunç ses çalsın mı
// \u00a7f = beyaz, \u00a77 = gri, \u00a7l = kalın, \u2620 = kuru kafa
var MESAJ = "\u00a7l\u00a7f\u2620 [THE VOID] \u2620 \u00a7r\u00a7l\u00a77Etraf Karanlığa Gömülüyor... Herkes VOID'e Dönüşüyor..";
// Çalacak sesler: [ses adı, pitch] (pitch düşük = daha korkunç)
var SESLER = [
    ["entity.wither.spawn", 0.6],
    ["ambient.cave", 0.5]
];
// Void morph NBT'si
```
