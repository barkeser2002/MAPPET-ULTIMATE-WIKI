# IMappetContent.copy

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void copy(String id, String newId)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

İçeriği yeni adla kopyalar. Kaynak yoksa ya da yeni ad doluysa hata verir.

## Örnek

```javascript
function main(c)
{
    var diyaloglar = c.getServer().getDialogues();

    if (diyaloglar.has("koylu") && !diyaloglar.has("koylu_yedek"))
    {
        diyaloglar.copy("koylu", "koylu_yedek");
    }
}
```
