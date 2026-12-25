# Rehber: Sunucu ayarını scriptle kur

[← İçeriği scriptle kurma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](sunucu-ayari.md) · [sonraki](sunucu-ayari-3.md)

## Kurulumu kendiliğinden çalıştırma

Kurulum scriptini panelde **Sunucu: yüklendi** (`server_load`) tetiğine elle bir kez ekle. Bundan sonra kodu değiştirip kaydettiğinde, yeni düzen sonraki açılışta uygulanır. `server_load` içinde `c.getSubject()` ve `c.getWorld()` boştur; `c.getServer()` vardır.

Bu şart değildir. Adımlar sunucu ayarlarına kaydedilir; scripti yalnız bir kez elle çalıştırmak da yeterlidir.

## key: adımın adı

Her adım bir `key` ister. Aynı tetikte aynı `key` yeniden eklenirse:

- içerik aynıysa hiçbir şey yazılmaz,
- içerik değiştiyse yeni adım eskisinin yerine geçer.

`key` yalnız o tetik içinde tek olmalıdır. İki script aynı tetikte aynı `key` adını kullanırsa birbirinin adımını değiştirir; bu yüzden script adıyla başla: `market_giris`, `market_sohbet`.

`key` adını değiştirirsen eski adım yerinde kalır ve iki adım birden çalışır. Eskisini `remove` ile sil.

## Değiştirme, silme, bakma

```javascript
function main(c)
{
    var giris = c.getServer().getSettings().getTrigger("player_login");

    if (giris.has("selam"))
    {
        giris.update("selam", {frequency: 3});    // öteki alanlar aynı kalır
    }

    giris.remove("eski_selam");                   // yoksa false döner
    c.send("Scriptlerin adımları: " + giris.keys());
}
```
