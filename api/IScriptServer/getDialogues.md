# IScriptServer.getDialogues

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetContent getDialogues()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Kayıtlı diyalogları yöneten nesneyi ([IMappetContent](../IMappetContent/index.md)) döndürür. Diyalogları kopyalamak, taşımak ve silmek için kullanılır.

Diyalog için kurucu yoktur; yenisini panelde hazırla ya da var olanı `get` ile alıp değiştir.

## Örnek

```javascript
function main(c)
{
    var diyaloglar = c.getServer().getDialogues();

    diyaloglar.createFolder("yedek");

    if (diyaloglar.has("koylu") && !diyaloglar.has("yedek/koylu"))
    {
        diyaloglar.copy("koylu", "yedek/koylu");
    }
}
```
