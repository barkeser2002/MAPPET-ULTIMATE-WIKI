# IScriptPlayer.teleportToDimension

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean teleportToDimension(String id)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Oyuncuyu kimliği verilen Mappet boyutunun doğma noktasına ışınlar. Boyut yüklü değilse önce yüklenir.

Oyuncu başka bir boyuttan geliyorsa bulunduğu yer **dönüş noktası** olarak saklanır ve eskisinin yerine geçer. Boyut yoksa, kapalıysa ya da oyuncu boyutun kara listesindeyse `false` döner.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p.teleportToDimension("ruya")) p.send("Bu boyuta gidemezsin.");
}
```

Ayrıca bak: [Yeni sürüm: boyut değiştirme tetikleyicisi](../../yenilikler/script/player-dimension-change.md)
