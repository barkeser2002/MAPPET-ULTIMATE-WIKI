# Rehber: Izgara oyunu: tahta, hücreler, vurgu

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](izgara-oyunu-2.md)

Buradaki üç ayrıntı her zamanlanmış arayüz güncellemesinde gerekir: özne kaybolmuşsa oyuncuyu adından bul, menü kapanmışsa hiçbir şey yapma, işleyici dışında olduğun için `ctx.sendToPlayer()` çağır, bkz. [canlı güncelleme](../arayuz/canli-guncelleme.md).

Oyun bitti kontrolü: boş hücre var mı, yoksa yan yana ya da alt alta eşit iki hücre var mı diye bak. Her hücre için yalnızca sağ ve alt komşuya bakmak yeter.

Dikkat edilecekler:

- Sayıları ve harfleri hücreye sığdırmak için etiket yerine piksel yazı kullanılır; ölçek, basamak sayısına göre küçültülür, bkz. [piksel yazı](../grafik/piksel-yazi.md).
- Değere göre renk için tablo kullan (`RENKLER[Math.log(v) / Math.LN2]` gibi), `if` zinciri yerine.
- Her hamlede bütün arayüzü yeniden kurma; yalnızca hücre katmanını boşaltıp doldur.

Kaynak scriptler: `2048.js`, `arcade.js`
