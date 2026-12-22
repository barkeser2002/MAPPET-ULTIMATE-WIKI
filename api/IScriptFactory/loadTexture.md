# IScriptFactory.loadTexture

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String loadTexture(String id, String url)
String loadTexture(String url)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Resmi internetten sunucuya indirtir ve adresini hemen döndürür; indirme arka planda sürer.

- `id`: kütüphanedeki ad, örneğin `"doom/portal.png"`; verilmezse adresten üretilir
- `url`: `http` ya da `https`; PNG, JPEG ya da GIF

Başarısız istekte de adres döner; hazır olduğunu [`isTextureReady`](isTextureReady.md) ile denetle.

## Örnek

```javascript
function main(c)
{
    var adres = mappet.loadTexture("doom/portal.png", "https://example.com/portal.png");

    print("Doku adresi: " + adres);
}
```

Ayrıca bak: [Yeni sürüm: dokular](../../yenilikler/script/dokular-2.md)
