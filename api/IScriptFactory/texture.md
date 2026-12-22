# IScriptFactory.texture

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String texture(String id)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sunucunun doku kütüphanesindeki resmin adresini (`mp.tex:...`) döndürür. Adres arayüz resminde, morph skin'inde ve HUD'da kullanılır. Geçersiz kimlikte `mp.tex:invalid.png` döner.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();
    var resim = ui.graphics().rx(0.5, -64).ry(0.5, -64).wh(128, 128);

    resim.image(mappet.texture("doom/maske.png"), 0, 0, 128, 128);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: dokular](../../yenilikler/script/dokular-2.md)
