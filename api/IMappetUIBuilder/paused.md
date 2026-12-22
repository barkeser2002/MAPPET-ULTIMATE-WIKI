# IMappetUIBuilder.paused

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder paused(boolean paused)
```

Ekran açıkken oyunun duraklatılıp duraklatılmayacağını seçer (olağan: duraklatmaz). Yalnızca tek oyunculu dünyada etkilidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.paused(true);
    ui.label("Oyun duraklatıldı").xy(10, 10).wh(160, 20);
    c.getSubject().openUI(ui);
}
```
