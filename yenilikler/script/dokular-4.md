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

Animasyon bilgisi bir `.json` yan dosyasından gelir: `doom/fire.png.json` içinde `{"frames": 16, "frameTime": 50}` (`TextureSidecar`). `frameTime` 10 ile 60000 ms arasına sıkıştırılır. `preload: true` ise yükleme sırasını öne alır.

## Adres nasıl kullanılır (UI, morph, HUD)

- Script'in verdiği `mp.tex:...` adresi bir Minecraft `ResourceLocation` olarak kullanılır: alan adı `mp.tex`, yol id'dir (`ClientTextures.location`).
- İstemci tarafında `ClientTextures` bu alan adını karşılar. Dosya sunucudan oyuncuya aktarılır, istemci önbelleğinde tutulur ve kullanıldığında (`MappetTexture.request`) yüklenir.
- Morph ve diğer McLib yerleri web adreslerini (`http(s)://...`) ayrıca `UrlTextureHook` ile yakalar. Bu adresler sunucuya `loadForPlayer` üzerinden bildirilir ve sunucu kütüphaneye alır. Oyuncu bağlantı başına en çok `UrlAsks.MAX_URLS` adres bildirebilir.
