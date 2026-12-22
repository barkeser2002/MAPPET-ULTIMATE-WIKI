# UIComponent.keybind

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent keybind(int keyCode, String action, String label)
UIComponent keybind(int keyCode, String action, String label, boolean ctrl)
UIComponent keybind(int keyCode, String action, String label, boolean ctrl, boolean shift)
UIComponent keybind(int keyCode, String action, String label, boolean ctrl, boolean shift, boolean alt)
```

Ekran açıkken çalışan klavye kısayolu ekler. Basılınca handler çağrılır ve `ctx.getHotkey()` `action` değerini verir.

- `keyCode`: tuş numarası (57 boşluk, 28 Enter)
- `label`: kısayol listesinde görünen ad
- `ctrl`, `shift`, `alt`: birlikte basılı tutulması gereken tuşlar

Her kısayola farklı bir `label` ver; aynı adlı iki kısayol tek tuşu paylaşır. Oyuncu bir kutuya yazarken kısayollar çalışmaz.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    // Ctrl + S (31)
    ui.getCurrent().keybind(31, "kaydet", "Kaydet", true);
    ui.label("Ctrl + S ile kaydet").xy(10, 10).wh(140, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getHotkey()) === "kaydet") c.getSubject().send("Kaydedildi.");
}
```
