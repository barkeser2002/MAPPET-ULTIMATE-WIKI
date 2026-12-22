# IScriptFactory.isTextureReady

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isTextureReady(String id)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Dokunun kütüphanede hazır olup olmadığını söyler. Kimlik ya da `mp.tex:` adresi verilebilir.

## Örnek

```javascript
function main(c)
{
    if (!mappet.isTextureReady("doom/portal.png")) c.getSubject().send("Resim hâlâ yükleniyor.");
}
```

Ayrıca bak: [Yeni sürüm: dokular](../../yenilikler/script/dokular-3.md)
