# IScriptTextureInfo

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Hazır bir dokunun boyutu ve kare bilgisi. Resmi doğru oranda çizmek için kullanılır.

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu sınıf yoktur.

- Nasıl alınır: `mappet.getTextureInfo("klasor/resim.png")`; doku hazır değilse `null`
- Ayrıca bak: [Yeni sürüm: dokular](../../yenilikler/script/dokular-3.md)

## Boyut

- [`getWidth`](getWidth.md): Dokunun genişliğini piksel olarak döndürür
- [`getHeight`](getHeight.md): **Tek karenin** yüksekliğini piksel olarak döndürür

## Animasyon

- [`isAnimated`](isAnimated.md): Dokunun birden çok karesi var mı, söyler
- [`getFrames`](getFrames.md): Kare sayısını döndürür; durağan resimde 1
- [`getFrameTime`](getFrameTime.md): Bir karenin ekranda kalma süresini milisaniye olarak döndürür; durağan resimde 0
