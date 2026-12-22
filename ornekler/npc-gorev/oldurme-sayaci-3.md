# Örnek: Takımla paylaşılan öldürme sayacı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](oldurme-sayaci-2.md)

## Kod (devamı)

```javascript
function temizle(c)
{
    var p = c.getPlayer();

    if (!p) return;

    for (var i = 0; i < SAYACLAR.length; i++)
    {
        if (!p.getQuests().has(SAYACLAR[i].gorev)) p.getStates().reset(SAYACLAR[i].state);
    }
}
```

## Ayarlar

- `SAYACLAR`: görev, sayılacak varlıklar (`varlik`) ya da NPC kimlikleri (`npc`), state adı ve hedef.
- `PAYLASIM`: paylaşma uzaklığı.

## Nasıl çalışır, nelere dikkat

- İfadedeki `subject` önemlidir. Yazılmazsa Mappet sunucu state'ine bakar ve hedef hiç dolmaz.
- Sayaç yalnızca görev alınmışken artar, bitince silinir.

## Geliştirme fikirleri

- Son vurana 2, yakındakilere 1 say.
- Belirli bir bölgedeki öldürmeleri say: [bölge tablosu](../../rehberler/sistemler/bolge-tablosu.md).

## İlgili sayfalar

[ölüm ve doğma](../../rehberler/hasar/olum-ve-dogma.md) · [olay nesnesi](../../kopya-kagidi/olay-nesnesi.md) · [state temelleri](../../rehberler/veri-saklama/state-temelleri.md)
