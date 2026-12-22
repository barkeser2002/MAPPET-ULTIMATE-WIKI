# IAthenaUIBuilder.background

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIBuilder background(boolean background)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Arkadaki karartmayı ve paneli açar ya da kapatır (olağan: açık).

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI().background(false);

    ui.text("Yalnızca yazı", 160, 20).align("center").scale(2);
    c.getSubject().openAthenaUI(ui);
}
```

Ayrıca bak: [Arka plansız tuval](../../rehberler/athena-arayuz/hud-tuval.md)
