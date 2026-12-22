# IAthenaUIBuilder.key

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement key(String key, int x, int y)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Klavye tuşu görünümlü kutu ekler (18x18). Oklar ve özel tuşlar simgeyle çizilir. Yanması için `value(1)` verilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.key("W", 40, 20);
    ui.key("space", 20, 60).wh(60, 18).value(1);
    c.getSubject().openAthenaUI(ui);
}
```

Ayrıca bak: [Tuş rehberi](../../rehberler/athena-arayuz/tus-rehberi.md) · [IAthenaUIElement](../IAthenaUIElement/index.md)
