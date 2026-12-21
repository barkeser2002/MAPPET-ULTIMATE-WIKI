# Rehber: Athena UI kavramları (2)

[← Athena UI çizim ekranı](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kavramlar.md)

- Olaylar handler'a gider: düğme, kaydırıcı, bağlantı ve kapanış. `c.getValue("id")` öğenin kimliğini, `c.getValue("kind")` olay türünü (`button`, `slider`, `link`, `close`), `c.getValue("value")` kaydırıcı değerini, `c.getValue("sid")` ekran kimliğini verir.
- Aynı bilgi `c.getSubject().getAthenaUI()` üzerinden de okunur: `getLast()`, `getKind()`, `getValue()`, `getId()`. Hiç ekran açılmamışsa bu çağrı `null` döner.
- Güncelleme ekranı yeniden göndermeden yapılır: `ui.text(id, yazı)`, `ui.value(id, sayı)`, `ui.color(id, renk)`. Bunlar handler dışında, zamanlanmış fonksiyonda da çalışır.
- Bağlantı tıklanınca kodu oyuncunun sohbetine yazar. `/` ile başlıyorsa komut olarak çalışır ve handler'a ayrıca `link` olayı gelir.
- Sınırlar: en çok 200 öğe, 64 karakter eşlemesi, tuval verisi 256 KB. Kimlik en çok 32 karakter olur ve yalnızca harf, rakam, `_ . : -` içerir. Oyuncu başına 10 saniyede 120 olay gelir; fazlası düşer.
- Athena tuvali bir ekran (GUI) olarak açılır; açıkken oyuncu yürüyemez. Kalıcı bir gösterge için tuval değil, [Kalıcı HUD](../arayuz/hud.md) kullan.
