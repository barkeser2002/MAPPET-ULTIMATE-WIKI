# Rehber: Script ayar dosyası (.js.json)

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Her `ad.js` dosyasının yanında bir `ad.js.json` durur. İçeriği NBT biçimindedir:

```
{
    "GlobalLibrary": 0b,
    "Unique": 1b,
    "Libraries": [
    ]
}
```

Anlamları (Mappet kaynağında `Script.java` ve `ScriptManager.java`):

- `Unique: 1b`: script motoru bir kez kurulur ve bellekte tutulur. Dosyanın en üstündeki `var` değişkenleri çalıştırmalar arasında yaşar. Arşivdeki 209 ayar dosyasının 207'sinde bu açık.
- `Unique: 0b`: script her çalıştırmada baştan yüklenir, üst seviye değişkenler sıfırlanır (`atraindash.js` böyle).
- `GlobalLibrary: 1b`: scriptin kodu bütün scriptlerin başına kütüphane olarak eklenir (`KafaEyByPolat.js` böyle). Ortak yardımcı fonksiyonlar için kullanılır.
- `Libraries`: bu scriptin başına eklenecek diğer scriptlerin adları.

Pratik sonuçlar:

- Oyuncuya özel veriyi üst seviye değişkende tutma. Unique açıkken değişken bütün oyuncular için ortaktır, sunucu yeniden başlayınca da silinir. Kalıcı veri için [state](../veri-saklama/state-temelleri.md) kullan.
- Üst seviye değişken ancak sabitler ve geçici kayıtlar için uygundur. `sdaw.js` çalışan zamanlayıcıları `MANA_LOOPS` adlı üst seviye nesnede tutar; bu yalnızca Unique açıkken işler.
- `GlobalLibrary` açık bir scriptte `main` adında fonksiyon tanımlarsan diğer scriptlerin `main` fonksiyonuyla çakışabilir. Kütüphane scriptinde yalnızca benzersiz adlı yardımcılar bulundur.

Scriptler dünya klasöründe `mappet/scripts/` altında durur; panelde script adı yazılırken `.js` uzantısı eklenmez.

Kaynak scriptler: `KafaEyByPolat.js`, `atraindash.js`, `sdaw.js`, [`codemanbilgisayar.js`](../../root-scripts/codemanbilgisayar/index.md)
