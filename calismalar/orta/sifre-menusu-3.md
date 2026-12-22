# Çalışma O12: Şifreli kapı menüsü

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](sifre-menusu-2.md)

```javascript
function kapiAc(c)
{
    var jeton = c.getServer().getStates().add("kapi_jeton", 1);

    kapiYaz(c, "minecraft:air");

    c.scheduleScript(100, function (e)
    {
        if (e.getServer().getStates().getNumber("kapi_jeton") !== jeton) return;

        kapiYaz(e, KAPI.blok);
    });
}
```

## Neden böyle

- Şifre yalnızca sunucudaki scriptte durur; menüye hiç gönderilmez. Menüye yazılan her şey oyuncunun bilgisayarına gider.
- Kilit denetimi menüyü açarken yapılıyor ve üçüncü yanlışta menü kapanıyor. Kilitliyken menüye ulaşmanın yolu kalmaz.
- Jeton kapıya aittir: kapı açıkken ikinci kişi doğru şifreyi girerse eski kapanış geçersiz olur ve 5 saniye yeniden başlar ([hata avı H5](../hata-avi/cift-dongu.md)).
- `kapiYaz` hem açar hem kapatır; köşeler tek yerde yazılıdır.
- `label` handler içinde değiştirildiği için `sendToPlayer` çağrılmaz; Mappet handler bitince değişikliği kendisi yollar.

## Kendini sına

1. Sunucu kapı açıkken yeniden başlarsa zamanlanmış kapanış kaybolur ve kapı açık kalır. `server_load` tetikleyicisinde kapıyı kapatan bir fonksiyon yaz. İpucu: orada özne de dünya da yoktur; `c.getWorld()` yerine `c.getServer().getWorld(0)` gerekir.
2. Şifreyi yazmak yerine 0'dan 9'a on butonlu bir tuş takımı yap ([hafıza oyunu](../projeler/hafiza-oyunu.md) ızgarasına bak).
3. Kapanırken aralıkta duran oyuncu bloğun içinde kalır. Kapatmadan önce aralığı `getEntities` ile tara; biri varsa 1 saniye sonra yeniden dene.
