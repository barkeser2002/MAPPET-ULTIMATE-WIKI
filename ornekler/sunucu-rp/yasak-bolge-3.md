# Örnek: Yasak bölge

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](yasak-bolge-2.md)

## Ayarlar

- `x1`, `y1`, `z1`, `x2`, `y2`, `z2`: iki köşe, sınır blokları dahil. 1 ile biten küçük, 2 ile biten büyük değerdir.
- `izin`: state adı ve kabul edilen değerler. `{ rp_meslek: ["polis", "doktor"] }` iki mesleğe de açar.
- `cikis`: ışınlanılacak blok. Bölgenin dışında olmalı, yoksa oyuncu sürekli ışınlanır.
- `ISRAR`: ışınlanmadan önceki uyarı sayısı. `Frequency` 10 iken 6 uyarı üç saniyedir.

## Nasıl çalışır

- `izin` içindeki koşullardan biri yeter. İç içe iki bölgede ise ikisinin de izni gerekir: polis karakola girer ama içindeki kasaya giremez.
- `izinli`, state değerini metin olarak okur. Sayı tutan bir state (`rp_ehliyet` gibi) `getString` ile boş döner, onun için `getNumber` kullanan ayrı bir koşul yaz.
- Uyarı sayacı oyuncu dışarı çıkınca sıfırlanır.

## Geliştirme fikirleri

- Polisin yalnız mesaideyken girmesini iste: `rp_mesai` 1 değilse izin verme.
- İzinsiz girişi görevdeki polislere `send` ile bildir.

## İlgili sayfalar

- [Bölge karşılama yazısı](bolge-karsilama.md)
- [Meslek menüsü](meslek-menusu.md)
- [Atılma ve fırlatma](../../rehberler/hareket/atilma-ve-firlatma.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
