# Kopya kâğıdı: Komutlar

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](komutlar.md) · [sonraki](komutlar-3.md)

## Yeni komutlar (Mappet 1.3.38)

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

| Komut | İş |
| --- | --- |
| `/mp video show <hedef> <ad>` | Videolar sekmesinde kayıtlı videoyu oyuncunun ekranında oynatır. |
| `/mp video close <hedef> [ad]` | Oyuncunun ekranındaki videoyu kapatır. |
| `/mp video <x> <y> <z> play <link ya da ad>` | Video ekranı bloğunda oynatır. |
| `/mp video <x> <y> <z> stop`, `pause`, `resume` | Ekranı durdurur, duraklatır, sürdürür. |
| `/mp video <x> <y> <z> seek <saniye>` | Ekranda o saniyeye atlar. |
| `/mp cinema [oyuncu] [leave]` | [Sinemanın](../rehberler/video/sinema.md) lobisine götürür. Çıkarmak için `/mp cinema <oyuncu> leave`. |
| `/cinema`, `/sinema` | Aynısı, `/mp` yetkisi olmayan oyuncu için. Çıkış: `/cinema leave`, `/sinema çık`. |
| `/mp dimension create <id> [void, flat, overworld, layered]` | Yeni boyut kurar. Tür yazılmazsa `void`. Boyutlar izni ister. |
| `/mp dimension init <id>` | Kayıtlı boyutu başlatır. |
| `/mp dimension tp <oyuncu> <id>` | Oyuncuyu boyuta ışınlar. |
| `/mp dimension overworld [oyuncu]` | Ana dünyanın doğma noktasına ışınlar. |
| `/mp dimension back [oyuncu]` | Boyuta gitmeden önceki yere döndürür. |
| `/alan`, `/ozelalan` | Oyuncunun özel alanını açar. `/alan calistir <ad> [fonksiyon]` kendi scriptini çalıştırır. |

`/cinema`, `/sinema` yalnız oyuncu sohbete yazınca çalışır; scriptten ve konsoldan `/mp cinema <oyuncu>` kullan. Anlatımları: [ekranda video](../rehberler/video/ekranda-video.md), [video ekranı](../rehberler/video/video-ekrani-ve-sinema.md), [yeni boyut](../rehberler/bloklar/yeni-boyut.md), [özel alan](../ozel-alan/index.md).
