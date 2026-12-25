# Script'ten event, arayüz ve tetik oluşturma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 10/10 · [önceki](icerik-api-9.md)

Kaydederken denetlenmeyenler de vardır: fonksiyon adı, `createUI` içine yazılan script adı ve koşul ifadesi. Bunlardaki yazım hatası ancak çalışınca belli olur. Bozuk koşul yanlış sayılır, hatası yalnız sunucu günlüğüne düşer.

## Ne kadar denendi

- Oyunda denenenler: event'te bekleme ve koşul, fonksiyon çağırma, kayıtlı arayüz, HUD, klasör, kopyalama, taşıma, açık paneli koruma, denetim kaydı; giriş, sohbet, kap açma ve kapama, bloğa tıklama, blok kırmayı iptal etme ve Forge zıplama olayı.
- Yalnız kod testinden geçenler: diyalog, `temporary`, ses, eşya ve morph adımları.
- Denenmeyenler: canlı sunucu, Mohist ve kalabalık.

## İlgili sayfalar

- Örnek: [tek script'le sunucu kurulumu](../../ornekler/sunucu-rp/tek-scriptle-kurulum.md)
- Tetiklerin gönderdiği değerler: [tetikleyiciler](../../kopya-kagidi/tetikleyiciler.md)
- Kilitli script'ler: [script kilidi](../paket-guvenlik/script-kilidi.md)
- Bütün rehberler: [içeriği script'le kurma](../../rehberler/icerik-kurulumu/index.md)
