# UIStringListComponent.background

[← UIStringListComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIStringListComponent background()
UIStringListComponent background(int background)
```

Listenin arkasına renk koyar (`0xAARRGGBB`); renk verilmezse yarı saydam siyah kullanılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.stringList(["Elma", "Armut"]).background(0xcc202030).xy(20, 20).wh(100, 60);
    c.getSubject().openUI(ui);
}
```
