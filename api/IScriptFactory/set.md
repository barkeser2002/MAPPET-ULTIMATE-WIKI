# IScriptFactory.set

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void set(String key, Object object)
```

Scriptler arası ortak belleğe değer yazar. Her türde nesne (fonksiyon, dizi, Java nesnesi) konabilir.

Sunucu kapanınca **silinir**. Kalıcı veri için state ya da JSON dosyası kullan.

## Örnek

```javascript
function main(c)
{
    mappet.set("acilis_sayaci", (mappet.get("acilis_sayaci") || 0) + 1);
}
```

Ayrıca bak: [Veri saklama](../../rehberler/veri-saklama/index.md)
