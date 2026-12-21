# Rehber: Athena UI sık hatalar

[← Athena UI çizim ekranı](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

- **`openAthenaUI` false döndü.** Üç neden olabilir: oyuncuda athena-ui 1.6.0 ya da üstü yok; girişten hemen sonra çağrılmış (birkaç saniye bekle); ya da tuval 256 KB'tan büyük, yani öğe sayısı 200'ü geçmiş.
- **Handler hiç çağrılmıyor.** `createAthenaUI()` (handler'sız) kullanılmış ya da fonksiyon adı yanlış. Hata Mappet'in script hata kaydına düşer.
- **`ui.text(...)` ya da `ui.value(...)` bir şey yapmıyor.** Ekran kapanmış (`isClosed()`), ya da öğenin kimliği yok ya da yanlış. Bu çağrılar `false` döner.
- **Yazıda `?` çıkıyor.** Karakter oyunun yazı tipinde yok. `ui.glyph(...)` ile eşle; bkz. [kopya kâğıdı](../../kopya-kagidi/athena-ui-3.md).
- **Kimlik kabul edilmiyor.** Kimlik en çok 32 karakter olmalı; yalnızca harf, rakam, `_ . : -` kullan, boşluk bırakma.
- **Örnekler oyunda denenmedi.** Yöntem imzaları Mappet kaynağındaki `IAthenaUIBuilder`, `IAthenaUIElement` ve `IAthenaUIContext` arayüzlerinden alındı.
