# IMappetUIContext.get

[← IMappetUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent get(String id)
```

Bileşeni `id` ile bulur; yoksa `null`. Handler içinde değiştirilen bileşenler fonksiyon bitince kendiliğinden gönderilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.label("0").id("sayac").xy(20, 20).wh(60, 20);
    ui.button("+1").id("arti").xy(20, 45).wh(60, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) !== "arti") return;

    var sayi = c.getSubject().getStates().add("sayac", 1);

    ctx.get("sayac").label("Sayaç: " + sayi);
}
```

Ayrıca bak: [UIComponent](../UIComponent/index.md)
