# Kod okuma K7: Kaybolma (spectator-auto20s.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](kaybolma-2.md)

8. Kayıt yokken `getNumber` 0 verir; `d < MIN_DUR` bunu yakalayıp varsayılana çeviriyor. Yuvarlansaydı hiç ayar yapmamış oyuncuda 20 değil 5 saniye çalışırdı. Menü 5'in altını zaten kaydetmediği için bu denetim yalnızca "kayıt yok" durumudur; `has` ile sormak niyeti daha açık yazardı.

## Bu scriptten alınacaklar

- Etkiyi başlatan her satır için "bunu kim, ne zaman geri alır" diye sor: kip, konum, bayrak.
- Bayrak yazmak yetmez; okunmadığı sürece süs olarak durur.
- `try` içinde sürekli hata veren satır, çalışan satırı gizler. Hangisinin işlediğini bir kez denetle ve ötekini sil.
- Efektleri küçük bir yardımcıya (`spawnFx`) almak iyi bir alışkanlık: bilinmeyen parçacık adı scripti çökertmez.

## Değiştir

1. Başlangıçta kipi ve konumu state'e yaz, bitişte ikisini de geri ver.
2. `player_login` tetikleyicisine bir `kurtar` fonksiyonu yaz: `spec_timer_active` hâlâ 1 ise oyuncuyu eski kipine döndür. Bayrak böylece gerçekten işe yarar.
3. Süreyi beklemeden döndüren bir `bitir` fonksiyonu ekle. Jeton kullan ([H5](../hata-avi/cift-dongu.md)).
