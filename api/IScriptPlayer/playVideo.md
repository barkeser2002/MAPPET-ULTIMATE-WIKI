# IScriptPlayer.playVideo

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean playVideo(String id)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Paneldeki Videolar sekmesinde kayıtlı videoyu oyuncunun ekranında oynatır. Ekranda başka bir video varsa onun yerini alır.

- Bu adda video yoksa ya da linki oynatılamıyorsa `false` döner
- Videonun `Global` alanı açıksa video herkese gösterilir, oynarken oyuna girenlere de
- Videoyu scriptle kaydetmek için [`server.getVideos()`](../IScriptServer/getVideos.md) kullan
- Komutla karşılığı: `/mp video show <hedef> <ad>`

## Örnek

```javascript
function main(c)
{
    var p = c.getPlayer();

    if (!p.playVideo("tanitim")) p.send("Video açılamadı.");
}
```

Ayrıca bak: [Ekranda video](../../rehberler/video/ekranda-video.md)
