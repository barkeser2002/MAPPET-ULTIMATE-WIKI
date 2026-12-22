# IAthenaUIBuilder.id

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIBuilder id(String id)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ekranın kimliğini ayarlar (yoksa `main`). En çok 32 karakter: İngilizce harf (Türkçe harf olmaz), rakam ve `_ . : -`; uymayan kimlik sessizce yok sayılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI(c, "handler").id("dukkan").title("Dükkân");

    ui.button("kapat", "Kapat", 110, 104, 100, 18);
    c.getSubject().openAthenaUI(ui);
}

function handler(c)
{
    if (String(c.getValue("id")) === "kapat") c.getSubject().closeAthenaUI();
}
```
