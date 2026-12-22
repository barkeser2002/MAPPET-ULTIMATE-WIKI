# Rehber: Dosyaya yazma ve şematik

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dosya-ve-sematik.md)

```javascript
var Files = Java.type("java.nio.file.Files");
var Paths = Java.type("java.nio.file.Paths");
```

Bu kısım bu sunucuda çalışmaz: `java.nio.file.*` [sınıf süzgecinde](../../guvenlik/index.md) kapalıdır ve `Java.type` çağrısı `ClassNotFoundException` verir. Script hatayı yakalayıp `false` döndürdüğü için menü çökmeden devam eder, ama ek bilgi yalnızca bellekte kalır ve sunucu kapanınca silinir.

Süzgeçle uyumlu yol: ek bilgiyi dosyaya değil sunucu state'ine JSON olarak yaz (anahtar: `"sematik_" + ad`). Şematiğin kendisi Mappet API'si üzerinden kaydedildiği için süzgeçten etkilenmez.

Kaynak scriptler: `amasyalilokasyon.js`
