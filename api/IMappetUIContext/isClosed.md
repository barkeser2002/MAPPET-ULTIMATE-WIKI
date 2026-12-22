# IMappetUIContext.isClosed

[← IMappetUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isClosed()
```

Ekran az önce kapandı mı, söyler. Kapanış da handler'ı çağırır; kayıt gibi son işleri burada yap.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.textarea(c.getSubject().getStates().getString("not")).id("not").rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (ctx.isClosed() && ctx.getData().has("not"))
    {
        c.getSubject().getStates().setString("not", ctx.getData().getString("not"));
    }
}
```

Ayrıca bak: [Kapanış ve ayarlar](../../rehberler/arayuz/kapanis-ve-ayarlar.md)
