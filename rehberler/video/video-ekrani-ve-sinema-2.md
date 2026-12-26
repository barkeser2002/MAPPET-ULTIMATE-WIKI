# Rehber: Video ekranı ve sinema

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](video-ekrani-ve-sinema.md) · [sonraki](video-ekrani-ve-sinema-3.md)

| Sınır | Değer |
| --- | --- |
| Genişlik ve yükseklik | 1 ile 12 blok; üst sınır `video.max_size` |
| Ses mesafesi | en çok 32 blok; üst sınır `video.max_radius` |
| Kalite | en çok 480p |
| Aynı anda oynayan film | Oyuncu başına en yakın 2 ekran. Oyuncunun kendi ekranında video varsa o da birini doldurur. |

Ses, mesafenin ilk üçte birinde tamdır, sonra azalarak biter. Sunucu yeniden başlayınca film kaldığı yerden sürer.

## Bloğu kim kullanabilir

Mappet 1.3.41'den beri video ekranı bloğu yalnız kuruculara açıktır. Daha eski sürümde **Tetikleyici ve blok düzenleyicileri** izni yeterliydi.

- Bloğu yalnız kurucular alabilir, koyabilir, kırabilir ve ayarlayabilir.
- Başka bir oyuncunun envanterindeki ya da ender sandığındaki blok silinir. Oyuncu "Video ekranı bloğu yalnız kuruculara açık, envanterinden kaldırıldı" yazısını görür.
- Dünyaya önceden konmuş ekranlar yerinde durur ve oynamaya devam eder.
- WorldEdit, `/setblock` ve scriptler ekranı dünyaya yine koyup kaldırabilir. Kurucu olmayan birine `/give` ya da scriptle verilen blok ise envanterinden silinir.
- `/mp video` komutu eskisi gibi çalışır.

Harita ekibin ekran istiyorsa bloğu bir kurucu koysun. Konduktan sonra filmi `/mp video` ile değiştirmek için kurucu olmak gerekmez, `/mp` yetkisi yeter.

## Bloğu komutla yönet

| Komut | İş |
| --- | --- |
| `/mp video <x> <y> <z> play <link ya da ad>` | Linki ya da Videolar sekmesindeki kaydı oynatır. |
| `/mp video <x> <y> <z> stop` | Durdurur. |
| `/mp video <x> <y> <z> pause`, `resume` | Duraklatır, sürdürür. |
| `/mp video <x> <y> <z> seek <saniye>` | O saniyeye atlar. |
