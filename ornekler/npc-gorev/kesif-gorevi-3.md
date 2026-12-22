# Örnek: Keşif defteri

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](kesif-gorevi-2.md)

## Kod (devamı)

```javascript
function liste(c)
{
    var p = c.getPlayer();

    if (!p) return;

    p.send("§b§lKeşif defteri §r§7(" + bulunan(p) + "/" + YERLER.length + ")");

    for (var i = 0; i < YERLER.length; i++)
    {
        var n = YERLER[i];

        p.send(p.getStates().has("kesif." + n.id) ? "§a✔ §f" + n.ad + " §8" + n.not : "§8✘ ??? §7" + n.not);
    }
}
```

## Ayarlar

- `YERLER`: ad, not, merkez, yarıçap ve deneyim.
- `HEPSI`: bütün yerler bulununca verilen ödül.

## Nasıl çalışır, nelere dikkat

- Bulunan yer `kesif.<id>` state'idir. Bir yeri yeniden keşfettirmek için `/mp state clear <oyuncu> kesif.*` kullan.
- İzleyici modundaki oyuncu ve ana dünya dışı sayılmaz.

## Geliştirme fikirleri

- Yer adını yalnızca ilkinde değil, her girişte küçük yazıyla göster.
- Bulunan yerlere ışınlanma menüsü ekle.

## İlgili sayfalar

[bölge tablosu](../../rehberler/sistemler/bolge-tablosu.md) · [state temelleri](../../rehberler/veri-saklama/state-temelleri.md) · [ışınlanma](../../rehberler/hareket/isinlanma.md)
