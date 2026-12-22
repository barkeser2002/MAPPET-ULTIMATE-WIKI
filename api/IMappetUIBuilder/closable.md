# IMappetUIBuilder.closable

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder closable(boolean closable)
```

Ekranın Esc ile kapanıp kapanmayacağını seçer (olağan: kapanır). Kapatılamaz ekranda mutlaka bir çıkış yolu bırak.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.closable(false);
    ui.button("Kapat").id("kapat").rxy(0.5, 0.5).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "kapat") c.getSubject().closeUI();
}
```

Ayrıca bak: [Kapanış ve ayarlar](../../rehberler/arayuz/kapanis-ve-ayarlar.md)
