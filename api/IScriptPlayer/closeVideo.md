# IScriptPlayer.closeVideo

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void closeVideo()
void closeVideo(String id)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Oyuncunun ekranındaki videoyu kapatır. Ad verirsen yalnız o video oynuyorsa kapatır.

Komutla karşılığı: `/mp video close <hedef> [ad]`.

## Örnek

```javascript
function main(c)
{
    c.getPlayer().closeVideo("tanitim"); // başka video oynuyorsa ona dokunmaz
}
```

Ayrıca bak: [Ekranda video](../../rehberler/video/ekranda-video.md)
