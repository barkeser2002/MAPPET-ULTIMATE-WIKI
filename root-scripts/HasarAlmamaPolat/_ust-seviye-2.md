# HasarAlmamaPolat.js — üst seviye kod

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
var ERISIM = 4.0;          // Bu mesafe içinde seni nişan alan oyuncunun arkasına geçilir (survival vuruş menzili ~3, creative ~5)
var MESAFE = 1.5;          // Saldırganın kaç blok arkasına geçilsin
var BEKLEME_MS = 1000;     // Art arda ışınlanma arasındaki en kısa süre (ms)
var DEBUG = false;         // true: ne olduğunu sohbete yazar (sorun giderme)
// --- KORUMA: arkasına geçince sen vurursun, o vuramaz ---
var KORUMA_ARKAYA = true;     // true: birinin arkasına geçince kısa süre hasar almazsın (sen vurmaya devam edersin)
var KORUMA_MERMI = false;     // true: mermiden yana kaçınca da aynı koruma verilir
var KORUMA_SURE_TICK = 60;    // koruma kaç tick sürsün (20 tick = 1 sn; 60 = 3 sn)
var KORUMA_SEVIYE = 4;        // Direnç seviyesi (amplifier): 4 = Direnç V = %100 hasar engeli. Daha düşük = kısmi koruma
// --- MERMİDEN KAÇMA ---
var MERMI_KAC = true;         // true: sana doğru gelen ok / atılan şeyden otomatik yana kaçar
var MERMI_MESAFE = 2.0;       // yana kaç blok kaçsın
var MERMI_ISABET = 1.2;       // mermi seni bu kadar yaklaşarak geçecekse "isabet edecek" sayılır (blok)
var MERMI_UFUK_TICK = 8;      // mermi en fazla kaç tick içinde sana ulaşacaksa kaçılsın
var MERMI_TARAMA = 24;        // mermiler bu yarıçapta (blok) taranır; ok saniyede ~60 blok gider, geniş tut
var MERMI_MIN_HIZ = 0.4;      // bundan yavaş giden şeyler mermi sayılmaz (blok/tick)
var MERMI_BEKLEME_MS = 250;   // art arda kaçmalar arasındaki en kısa süre (ms)
var MERMI_EFEKT = true;       // true: kaçarken eski ve yeni yerinde küçük duman efekti
// Mermi sayılmayacak varlıkların kimliğinde geçen kelimeler (araçlar, düşen blok, eşya vb.)
```
