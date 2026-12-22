# KaranlikKollar.js — üst seviye kod

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
//  KARA KOLLAR (v3 - FIX)
// ----------------------------------------------------------------------------
//  v3 DEĞİŞİKLİKLER (bu sürümde düzeltilenler):
//    * TEK VURUŞ = TEK FIRLATMA: Her vuruş yalnızca bir kez fırlatır. Fırlatma
//      sürerken ve bittikten sonraki kısa süre (SAVURMA_KILIT) yeni vuruş algılanmaz;
//      böylece üst üste vurunca kişi zincirleme / tekrar tekrar fırlatılmaz.
//    * FIRLATILANA +50 HASAR: Fırlatılan kişiye SAVURMA_HASAR (50) kadar ek hasar
//      verilir. Zırh ya da vuruş bağışıklığı yüzünden eksik kalırsa kalan kısmı
//      doğrudan düşülür; yani net 50 hasar garantidir. HASAR_ANI ile hasarın
//      fırlatma başında mı sonunda mı verileceğini seçebilirsin.
//    * Ek hasarın kendisi yeni bir "vuruş" gibi algılanmaz (tekrar fırlatmaz).
//    * Vuruş algılama daha güvenilir: tam nişan almasan da bakış konisindeki hedef
//      sayılır (VURUS_KONI).
//
//  v2'den gelenler:
//    * Kalın siyah kollar (sarmal şeritler + kesit halkaları), dikenli omuzluk,
//      dikenli eklemler, pençeli el, duman aurası, koyu mor vurgu.
//
//  Scripti ÇALIŞTIR (fonksiyon "main"):
//    * MORPH_AC morph'una dönüşürsün.
//    * Omuzlarından İKİ siyah partikül kol çıkar, arkanda yavaşça dalgalanır.
//
//  VURDUĞUNDA (kollar animasyonlu vurur):
//    * 1. vuruşta SAĞ kol, 2. vuruşta SOL kol, 3. vuruşta yine sağ ... sırayla.
//    * Kol hedefe doğru uzanır, çarpar, hedef bakış yönünde SAVURMA_MESAFE (10) blok
//      ileri savrulur ve SAVURMA_HASAR (50) hasar alır.
//
```
