# IScriptServer.getUIs

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetContent getUIs()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Kayıtlı arayüzleri yöneten nesneyi ([IMappetContent](../IMappetContent/index.md)) döndürür.

`mappet.createUI(script, fonksiyon)` sonucu kaydedilince onu yöneten script ve fonksiyon da saklanır. Arayüz sonradan yalnız adıyla açılır, düğmeleri çalışmaya devam eder. `createAthenaUI` ile yapılan ekran kaydedilemez.

## Örnek

```javascript
// "market" adıyla kaydet
function main(c)
{
    var ui = mappet.createUI("market", "tikla").background();

    ui.button("Satın al").id("al").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);
    c.getServer().getUIs().set("market", ui);

    c.getPlayer().openUI(mappet.getUI("market"));
}

function tikla(c)
{
    if (c.getSubject().getUIContext().getLast() == "al") c.getSubject().send("Satın aldın");
}
```

Ayrıca bak: [Rehber: kayıtlı arayüz](../../rehberler/arayuz/kayitli-arayuz.md)
