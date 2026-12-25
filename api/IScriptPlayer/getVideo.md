# IScriptPlayer.getVideo

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getVideo()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Oyuncunun ekranında oynayan videonun adını döndürür; video yoksa boş metin gelir.

## Örnek

```javascript
function main(c)
{
    var p = c.getPlayer();
    var ad = p.getVideo();

    p.send(ad == "" ? "Oynayan video yok." : "Oynayan video: " + ad);
}
```

Ayrıca bak: [Ekranda video](../../rehberler/video/ekranda-video.md)
