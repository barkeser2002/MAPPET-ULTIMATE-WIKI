# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 8/8 · [önceki](hata-mesajlari-7.md)

- Hata veren satırdan önce yazılanlar kayıtlı kalır. Düzeltip scripti yeniden çalıştırman yeter; `set` ve `key` sayesinde hiçbir şey çoğalmaz.
- Alanların tam listesi: [tetik adımları](../kopya-kagidi/tetik-adimlari.md). Kuralların tamamı: [scriptten event, arayüz ve tetik oluşturma](../yenilikler/script/icerik-api.md).
- `mappet.getUI("x")` hata vermez, kayıt yoksa `null` döner. Menü sessizce açılmıyorsa önce adı denetle.

## Okuma alışkanlığı

- Önce satır numarasına git. Hata çoğu zaman o satırın solundaki değerdedir, çağrılan yöntemde değil.
- "null" görürsen bir önceki adıma bak: o değeri veren çağrı hangi durumda boş döner?
- Script kütüphane kullanıyorsa mesajdaki script adına da bak: hata kütüphanenin içinde olabilir.
- Birden çok hata varsa yalnızca **ilkini** düzelt ve yeniden çalıştır. Ötekiler çoğu zaman onun sonucudur.
