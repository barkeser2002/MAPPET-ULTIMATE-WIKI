# UITrackpadComponent.amplitudes

[← UITrackpadComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITrackpadComponent amplitudes(double normal)
UITrackpadComponent amplitudes(double normal, double weak, double strong)
```

Fareyle sürüklerken piksel başına değişimi ayarlar: `normal` olağan, `weak` Alt basılı, `strong` Shift basılıyken.

Tek sayı verilirse Alt 5 kat yavaş, Shift 5 kat hızlı olur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.trackpad(5).id("n").amplitudes(0.1, 0.01, 1).rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}
```
