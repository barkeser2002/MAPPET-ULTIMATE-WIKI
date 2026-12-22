# IAthenaUIBuilder.slider

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement slider(String id, int x, int y, int w, double min, double max, double value)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Kaydırıcı ekler. Değeri sürüklenirken ve bırakılınca handler'a gelir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI(c, "handler");

    ui.slider("hiz", 60, 60, 200, 1, 10, 5).step(1).text("Hız");
    c.getSubject().openAthenaUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getAthenaUI();

    if (String(ctx.getLast()) === "hiz") c.getSubject().getStates().setNumber("hiz", ctx.getValue());
}
```

Ayrıca bak: [Kaydırıcı](../../rehberler/athena-arayuz/kaydirici.md) · [IAthenaUIElement](../IAthenaUIElement/index.md)
