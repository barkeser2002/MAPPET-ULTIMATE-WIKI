# UIIconButtonComponent.icon

[← UIIconButtonComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIIconButtonComponent icon(String icon)
```

Simgeyi değiştirir. Bütün simge adları McLib `IconRegistry` sınıfından listelenebilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.icon("play").id("oynat").rxy(0.5, 0.5).wh(20, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) !== "oynat") return;

    var st = c.getSubject().getStates();
    var caliyor = st.getNumber("caliyor") === 1;

    st.setNumber("caliyor", caliyor ? 0 : 1);
    ctx.get("oynat").icon(caliyor ? "play" : "pause");
}
```
