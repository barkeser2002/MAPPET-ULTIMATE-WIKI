# Rehber: Dosyaya yazma ve şematik

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dosya-ve-sematik.md)

```javascript
var Files = Java.type("java.nio.file.Files");
var Paths = Java.type("java.nio.file.Paths");
```

Bu kısım [güvenlik yaması](../../guvenlik/index.md) açıkken çalışmaz: `java.nio.file.*` engelli sınıflar arasındadır ve `Java.type` çağrısı `ClassNotFoundException` verir. Script hatayı yakalayıp `false` döndürdüğü için menü çökmeden devam eder, ama ek bilgi yalnızca bellekte kalır ve sunucu kapanınca silinir.

Yamayla uyumlu yol: ek bilgiyi dosyaya değil sunucu state'ine JSON olarak yaz (anahtar: `"sematik_" + ad`). Şematiğin kendisi Mappet API'si üzerinden kaydedildiği için yamadan etkilenmez.

Kaynak scriptler: `amasyalilokasyon.js`
