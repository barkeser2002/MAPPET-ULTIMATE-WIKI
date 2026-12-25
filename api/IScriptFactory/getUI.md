# IScriptFactory.getUI

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder getUI(String id)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Mappet panelindeki UI editöründe kaydedilmiş arayüzü yükler; bu kimlikte arayüz yoksa `null` döner. Her çağrı yeni bir kopya verir, kopyada yapılan değişiklik kayıtlı arayüzü bozmaz.

Girdiler, editörde o arayüze yazılmış tetikleyicilere ve kodlara gider. Mappet 1.3.38 ve üstünde `getUIs().set(...)` ile kaydedilen arayüzün girdileri, arayüzle birlikte saklanan scriptin fonksiyonuna gider.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.getUI("menu");

    if (ui) c.getSubject().openUI(ui, true);
    else c.getSubject().send("Arayüz bulunamadı.");
}
```

Ayrıca bak: [Yeni sürüm: UI editörü](../../yenilikler/script/ui-editoru.md) · [Rehber: kayıtlı arayüz](../../rehberler/arayuz/kayitli-arayuz.md) · [IMappetUIBuilder](../IMappetUIBuilder/index.md)
