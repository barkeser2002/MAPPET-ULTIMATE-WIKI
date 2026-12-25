# Özel alan: İlk script

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](ilk-script.md) · [sonraki](ilk-script-3.md)

## Dünyaya ve başkalarına dokunan örnek

Başka oyuncular, varlıklar ve dünya için ek bir şey gerekmez:

```javascript
function main(c)
{
    var s = c.getSubject();
    var yer = s.getPosition();
    var domuz = c.getWorld().spawnEntity('minecraft:pig', yer.x + 1, yer.y, yer.z + 3);

    domuz.setName('Benim domuzum');

    c.getServer().getAllPlayers().forEach(function (oyuncu)
    {
        oyuncu.giveItem(mappet.createItem('minecraft:diamond', 3));
        oyuncu.send(s.getName() + ' sana 3 elmas verdi');
    });
}
```

Bu script gerçekten herkese elmas verir. Denemeyi kendi dünyanda yap.

Özel alanın ayrı bir API'si yoktur. Metotlar için [API sınıfları](../api/index.md) ve [rehberler](../rehberler/index.md) burada da geçerlidir.
