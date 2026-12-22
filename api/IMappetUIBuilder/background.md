# IMappetUIBuilder.background

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder background()
```

Ekranın arkasına oyunun olağan koyu geçişini koyar. Çağrılmazsa arkada dünya olduğu gibi görünür.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.label("Merhaba").rxy(0.5, 0.5).wh(100, 20).anchor(0.5).labelAnchor(0.5);
    c.getSubject().openUI(ui);
}
```
