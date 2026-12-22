# IMappetUIContext.getData

[← IMappetUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound getData()
```

Bileşen değerlerini tutan bileşiği ([INBTCompound](../INBTCompound/index.md)) döndürür; anahtarlar bileşen `id` değerleridir.

Oyuncu ilk kez bir bileşeni değiştirene ya da düğmeye basana kadar boş olabilir. Kısayol, sağ tık menüsü ve kapanış değer getirmez; değerler baştan bulunsun istiyorsan `openUI(ui, true)` kullan.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.textbox("Steve").id("ad").xy(20, 20).wh(120, 20);
    ui.button("Gönder").id("gonder").xy(20, 50).wh(60, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "gonder") c.getSubject().send("Merhaba " + ctx.getData().getString("ad"));
}
```
