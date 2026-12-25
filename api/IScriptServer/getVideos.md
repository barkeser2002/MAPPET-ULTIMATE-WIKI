# IScriptServer.getVideos

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetContent getVideos()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Paneldeki Videolar sekmesinin kayıtlarını yöneten nesneyi ([IMappetContent](../IMappetContent/index.md)) döndürür. Kayıtlı video `oyuncu.playVideo(ad)` ile oynatılır.

- `Url`: YouTube, Twitch, Kick ya da video dosyasının linki; `Title`: başlık
- `Fullscreen`: varsayılan açık; kapalıysa `X`, `Y` ve `Width` kullanılır
- `X`, `Y`: görüntünün ortası, 0 ile 1 arası; `X` 0 sol, `Y` 0 üst kenardır
- `Width`: ekran genişliğine oranı, 0.1 ile 1 arası
- `Volume`: 0 ile 1 arası; `Loop`: bitince baştan başlar
- `Hide`: F1 ile arayüz gizlenince video da gizlenir; `Global`: herkese gösterilir

## Örnek

```javascript
function main(c)
{
    c.getServer().getVideos().set("tanitim", {
        Url: "https://youtu.be/VIDEO_KIMLIGI", // kendi linkini yaz
        Title: "Tanıtım",
        Fullscreen: false,
        X: 0.8,
        Y: 0.2,
        Width: 0.3
    });
    c.getPlayer().playVideo("tanitim");
}
```

Ayrıca bak: [Ekranda video](../../rehberler/video/ekranda-video.md)
