# Örnek: İtibar sistemi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](itibar-sistemi-3.md)

## Nasıl çalışır, nelere dikkat

- Puan `factions.<id>` state'idir. NPC'nin saldırıp saldırmayacağına Mappet bu puana bakarak karar verir, script ayrıca bir şey yapmaz.
- Varsayılan eşikler: 100 altı saldırgan, 200 altı pasif, 1000 altı dost. Dost olduğun fraksiyona vuramazsın; bu yüzden başlangıç puanları 200'ün altındadır.

## Geliştirme fikirleri

- Görev bitince de puan ver: `degistir(p, "sehir", 25)`.
- Düşman kademesindeki oyuncuya şehir girişinde muhafız çağır.

## İlgili sayfalar

[state temelleri](../../rehberler/veri-saklama/state-temelleri.md) · [ölüm ve doğma](../../rehberler/hasar/olum-ve-dogma.md) · [komutlar](../../kopya-kagidi/komutlar.md)
