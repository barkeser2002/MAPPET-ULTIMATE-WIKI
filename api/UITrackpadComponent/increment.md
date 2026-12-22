# UITrackpadComponent.increment

[← UITrackpadComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITrackpadComponent increment(double increment)
```

Yandaki `<` ve `>` düğmelerinin bir tıklamada ne kadar değiştireceğini ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.trackpad(5).id("n").increment(0.5).rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}
```
