# Çalışma İ4: Tek döngü, çok bölge

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](tek-dongu-3.md)

- Her bölge kendi `try` bloğunda. Bir bölgede hata çıkarsa kaydı düşülür, diğerleri ve yeniden zamanlama etkilenmez. `try` döngünün tamamını sarsaydı tek hata bütün bölgeleri o tur için atlatırdı.
- `ARALIK - 1`: döngü kendini içeriden zamanlar ve Mappet bu süreye bir tick ekler, bkz. [döngüde bir eksik yaz](../../kopya-kagidi/zamanlama-2.md).
- Liste boşalınca nabız 0 yazılır ve yeniden zamanlanmaz. Boşta dönen döngü yoktur.
- Süresi dolan bölge için ayrı bir temizlik yok: `kalan` listesine alınmaması yeter.

## Kendini sına

1. Bölgeye sahip ekle: `sahip` alanına kuranın adını yaz ve oyuncu başına en çok 2 bölgeye izin ver.
2. Sunucu yeniden başlatılırsa bölgelere ne olur? Liste state'te dursaydı ne olurdu, nabız neden yine de geçici bellekte kalmalıydı?
3. Bölgeye boyut ekle. `tur` içindeki `c.getWorld()` hangi dünyadır? Başka boyuttaki bölge için ne yapmak gerekir?
4. 20 bölge ve 50 oyuncu varken her turda kaç `getEntities` çağrısı yapılıyor? Tersini dene: oyuncuları bir kez gez, her oyuncu için bölgelere uzaklık hesapla. Hangisi ne zaman daha ucuzdur?

Kaynak scriptler: `knullarmy.js`, `zamantasi.js`, `cekim_kuyusu.js`
