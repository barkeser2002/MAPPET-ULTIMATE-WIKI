# Örnek: Boss sunağı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](boss-sunagi-3.md)

## Nasıl çalışır, nelere dikkat

- Boss'un kimliği sunucu state'inde durur. Boss'un olduğu bölge boşalıp bellekten atılırsa `getEntity` onu bulamaz ve sunak yeniden yakılabilir; sunağı arenanın içine koy.
- `c.cancel()` sunak bloğunun kendi işini (sandık, kapı) durdurur.

## Geliştirme fikirleri

- Dört ayrı sunağa dört ayrı eşya iste.
- Sayım sırasında çevreye yıldırım düşür.

## İlgili sayfalar

[NPC çağırma](../../rehberler/npc/npc-cagirma.md) · [parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md) · [bekleme süresi](../../rehberler/zamanlama/bekleme-suresi.md)
