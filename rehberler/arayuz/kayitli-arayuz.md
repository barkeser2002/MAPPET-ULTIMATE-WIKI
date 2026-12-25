# Rehber: Arayüzü kaydet, adıyla aç

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](kayitli-arayuz-2.md)

`mappet.createUI` ile kurduğun menüyü bir adla kaydedebilirsin. Sonra başka bir scriptten yalnız adını yazarak açarsın; düğmeleri çalışmaya devam eder. Kaydedilen menü **Arayüzler** panelinde görünür ve orada düzenlenir.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

## Kaydet

Dosyanın adı `market` olmalıdır, çünkü menüyü bu scriptin `tikla` fonksiyonu yönetir.

```javascript
function main(c)
{
    var ui = mappet.createUI("market", "tikla").background();

    ui.button("Satın al").id("al").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);
    c.getServer().getUIs().set("market", ui);
}

function tikla(c)
{
    var p = c.getSubject();
    var ui = p.getUIContext();

    if (ui.isClosed())
    {
        p.send("Güle güle");
        return;
    }

    if (ui.getLast() == "al") p.send("Satın aldın");
}
```

- `createUI(script, fonksiyon)` menüyü yöneten scripti ve fonksiyonu belirler; `set` bunu menüyle birlikte saklar. Adlar kaydederken denetlenmez: script adı yanlışsa menü açılır ama düğmeler bir şey yapmaz.
- `mappet.createUI(c, "tikla")` yazarsan yöneten script, o an çalışan script olur.
- `set` menü değişmediyse dosyaya dokunmaz. Kurulum scriptinde her açılışta çağrılabilir. Menüyü sonradan panelde düzenlediysen `set` üstüne yazar ve koddaki hali geri gelir.
- Klasör kullanacaksan önce `getUIs().createFolder("klasor")` çağır, sonra `klasor/market` diye kaydet.

## Adıyla aç

```javascript
function main(c)
{
    var ui = mappet.getUI("market");

    if (!ui)
    {
        c.send("§cMarket menüsü kayıtlı değil");
        return;
    }

    c.getSubject().openUI(ui);
}
```
