# IAthenaUIBuilder.closable

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIBuilder closable(boolean closable)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ekranın Esc ile kapanıp kapanmayacağını seçer (olağan: kapanır). `false` verdiğinde `closeAthenaUI()` çağıran bir çıkış yolu bırak.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI(c, "handler").closable(false);

    ui.button("tamam", "Tamam", 110, 110, 100, 18).primary();
    c.getSubject().openAthenaUI(ui);
}

function handler(c)
{
    if (String(c.getValue("id")) === "tamam") c.getSubject().closeAthenaUI();
}
```
