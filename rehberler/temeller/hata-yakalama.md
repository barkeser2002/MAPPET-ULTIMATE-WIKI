# Rehber: Hata yakalama ve log

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Script içinde yakalanmayan hata o çalıştırmayı keser; döngü kuran scriptte bu, döngünün sessizce ölmesi demektir. Riskli kısımları `try/catch` içine al ve hatayı sunucu loguna yaz:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    try
    {
        gucuUygula(c, p);
    }
    catch (err)
    {
        mappet.getLogger().error("guc_scripti hata: " + err);
        p.send("§cBir hata oluştu (sunucu loguna bakın).");
    }
}
```

`mappet.getLogger()` dört seviye sunar: `error`, `warning`, `info`, `debug`. Kayıtlar Mappet loglarına düşer.

Arşivde işe yarayan alışkanlıklar:

- Log satırının başına script adını yaz (`"envanter_cal main (rayTrace) hata: "`). Onlarca script aynı loga yazarken hangisinin patladığı anlaşılır.
- Döngü fonksiyonunda hatayı yakala ve döngüyü yeniden zamanlamadan çık. `Tetris.js` içindeki `tick` hata olursa log yazar ve durur; bozuk durumla sonsuza kadar dönmez.
- Görsel süsleri (parçacık, ses) ayrı `try` içine al. Bir ses adı yanlışsa asıl mekanik çalışmaya devam etsin.
- Geliştirirken `var DEBUG = true;` bayrağı ve `if (DEBUG) p.send(...)` satırları kullan; iş bitince `false` yap (`YaziStiliByPolat.js`).

Her satırı `try` içine almak hatayı gizler ve sorunu bulmayı zorlaştırır. Hangi çağrının ne zaman sarılacağı [savunmacı API çağrıları](../../teknikler/savunmaci-cagri.md) sayfasında anlatılıyor.

Kaynak scriptler: `EnventerCalByPolat.js`, `arkayatp.js`, `Tetris.js`, `enerjikalkanibypolat.js`
