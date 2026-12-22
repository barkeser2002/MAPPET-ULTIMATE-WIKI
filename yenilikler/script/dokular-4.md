# Doku kütüphanesi ve script doku API'si

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](dokular-3.md) · [sonraki](dokular-5.md)

### `IScriptTextureInfo` — `IScriptTextureInfo` nesnesi (`getTextureInfo`'dan döner)

| Metot | Dönüş | Açıklama |
|---|---|---|
| `getWidth()` | `int` | Genişlik, piksel |
| `getHeight()` | `int` | Bir karenin yüksekliği, piksel. Animasyonlu dokuda kareler alt alta durur, resmin toplam yüksekliği `getFrames()` kat fazladır |
| `getFrames()` | `int` | Kare sayısı. Durağan resimde 1 (en az 1 olarak sınırlanır) |
| `getFrameTime()` | `int` | Bir karenin süresi, milisaniye. Durağan resimde 0 |
| `isAnimated()` | `boolean` | `getFrames() > 1` |

```js
function main(c) {
    var info = mappet.getTextureInfo("doom/fire.png");
    if (info != null && info.isAnimated()) {
        c.send(info.getFrames() + " kare, bir kare " + info.getFrameTime() + " ms, boyut " + info.getWidth() + " x " + info.getHeight());
    }
}
```

GIF dosyası kendi kareleri ve süresiyle gelir. Kareleri alt alta dizili PNG ya da JPEG için kare sayısı bir `.json` yan dosyasına yazılır: `doom/fire.png` için `doom/fire.png.json` içinde `{"frames": 16, "frameTime": 50}` (`TextureSidecar`). `frameTime` yazılmazsa 50 ms kullanılır; değer 10 ile 60000 ms arasına sıkıştırılır ve GIF'te GIF'in kendi süresinin yerine geçer. `"preload": true` olan dokuyu oyuncular girince önce indirir.

## Adres nasıl kullanılır (UI, morph, HUD)

- Script'in verdiği `mp.tex:...` adresi bir Minecraft `ResourceLocation` olarak kullanılır: alan adı `mp.tex`, yol id'dir (`ClientTextures.location`).
- İstemci tarafında `ClientTextures` bu alan adını karşılar. Dosya sunucudan oyuncuya aktarılır, istemci önbelleğinde tutulur ve kullanıldığında (`MappetTexture.request`) yüklenir.
