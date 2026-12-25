# Rehber: Yeni boyut oluştur

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](yeni-boyut-2.md) · [sonraki](yeni-boyut-4.md)

## Scriptten

Işınlamanın kendi yöntemleri vardır, komut yazman gerekmez:

| Yöntem | İş |
| --- | --- |
| [`teleportToDimension(id)`](../../api/IScriptPlayer/teleportToDimension.md) | Boyuta ışınlar, olmazsa `false` döner |
| [`teleportBack()`](../../api/IScriptPlayer/teleportBack.md) | Geldiği yere döndürür |
| [`hasDimensionReturnPoint()`](../../api/IScriptPlayer/hasDimensionReturnPoint.md) | Dönüş yeri kayıtlı mı |
| [`teleportToOverworld()`](../../api/IScriptPlayer/teleportToOverworld.md) | Ana dünyaya ışınlar |
| [`hasMappetDimension(id)`](../../api/IScriptServer/hasMappetDimension.md) | Bu adda boyut var mı |
| [`getMappetDimensionIds()`](../../api/IScriptServer/getMappetDimensionIds.md) | Bütün boyut adları |
| [`initializeDimension(id)`](../../api/IScriptServer/initializeDimension.md) | Boyutu önceden yükler |
| [`getWorld(id)`](../../api/IScriptServer/getWorld.md) | Boyutun dünyası: blok koymak, varlık çağırmak için |

Boyut kuran bir script yöntemi yoktur, onun için komutu çalıştırırsın. Bu script arenayı yoksa kurar, sonra aynı tuş ya da eşyayla oyuncuyu gönderip geri getirir:

```javascript
function main(c)
{
    var oyuncu = c.getPlayer();

    if (!c.getServer().hasMappetDimension("arena"))
    {
        c.executeCommand("/mp dimension create arena flat");
    }

    if (oyuncu.getWorld().getMappetDimensionId() === "arena")
    {
        if (!oyuncu.teleportBack())
        {
            oyuncu.teleportToOverworld();
        }

        return;
    }

    if (!oyuncu.teleportToDimension("arena"))
    {
        oyuncu.send("Arenaya gidemezsin.");
    }
}
```
