# UISoundComponent.category

[← UISoundComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UISoundComponent category(String category)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sesi hangi ayar kaydırıcısının yöneteceğini seçer: `master` (olağan), `music`, `record`, `weather`, `block`, `hostile`, `neutral`, `player`, `ambient`, `voice`.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.sound("minecraft:music.menu").id("muzik").category("music");
    c.getSubject().openUI(ui);
}
```
