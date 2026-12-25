# Rehber: Sunucu ayarını scriptle kur

[← İçeriği scriptle kurma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](sunucu-ayari-3.md) · [sonraki](sunucu-ayari-5.md)

- `addEvent` içindeki event önceden kaydedilmiş olmalıdır. Aynı scriptte önce event'i, sonra tetiği yaz.
- `addState` için `target` yazmazsan state sunucuya yazılır. Oyuncununki için `target: "subject"` gerekir.
- `addItem` için `mode` yazmazsan adım oyuncudan eşya **alır** (`take`). Oyuncuda eşya yoksa tetik orada iptal olur: sonraki adımlar çalışmaz, iptal edilebilen olay da (blok kırma gibi) gerçekleşmez. Vermek için `mode: "give"` yaz.
- Adımlar panelde gördüğün sırayla çalışır.

Bütün türler ve alanlar: [tetik adımları kopya kâğıdı](../../kopya-kagidi/tetik-adimlari.md).

## Kısa yollar

`server.addServerSetting(tetik, {type, key, ...})` ve `server.addForgeSetting(sınıf, {type, key, ...})` tek adım eklemek içindir:

```javascript
c.getServer().addServerSetting("player_login", {type: "event", key: "hosgeldin", event: "hosgeldin"});
```

## Panelle birlikte kullanma

- Scriptin eklediği adım panelde de görünür. Seçince üstünde "Ekleyen script: ..., key: ..." yazar.
- Adımı panelden silebilirsin. Kurulum scripti yeniden çalışırsa adım geri gelir; kalıcı olarak kaldırmak için kodu da değiştir.
- Panelden ya da `update` ile yaptığın değişiklik, kurulum scripti yeniden çalışınca kodda yazana döner.
- Panel açıkken bir script adım eklerse, paneli kaydetmek o adımı silmez.
- Aynı işi hem panelden hem scriptten bağlama; iki kez çalışır. Panelden eskiden eklediğin adımı elle sil.

Giriş, sohbet, blok ve Forge zıplama tetikleri oyunda denendi. `temporary`, ses, eşya ve morph adımları yalnız kod testinden geçti. Canlı sunucuda deneme yapılmadı.
