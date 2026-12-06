# Rehber: Sekmeli ve çok sayfalı panel

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sekmeli-panel-2.md)

Mappet arayüzünde hazır sekme bileşeni yok. Arşivdeki bütün büyük paneller aynı yolu izler: hangi sekmede olunduğunu sakla, menüyü o sekmeye göre baştan kur, sekme butonuna basılınca yeniden aç.

```javascript
var SEKMELER = ["Genel", "Ayarlar", "Kayıtlar"];

function ac(c, p)
{
    var sekme = Math.floor(p.getStates().getNumber("pnl_sekme"));
    var ui = mappet.createUI(c, "handler").background();

    for (var i = 0; i < SEKMELER.length; i++)
    {
        var b = ui.button(SEKMELER[i]).id("tab_" + i);

        b.rx(0.5, -150 + i * 102).ry(0.5, -100).wh(98, 18);
        b.background(i === sekme ? 0x2e7d32 : 0x37474f);
    }

    if (sekme === 0) genelSekmesi(ui, p);
    else if (sekme === 1) ayarSekmesi(ui, p);
    else kayitSekmesi(ui, p);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son.indexOf("tab_") === 0)
    {
        p.getStates().setNumber("pnl_sekme", Number(son.substring(4)));
        ac(c, p);

        return;
    }

    // ... sekmeye özel butonlar
}
```

Notlar:

- `openUI` açık bir menünün üstüne çağrılabilir; eski menü yenisiyle değişir.
- Sayfalama da aynı kalıptır: `pnl_sayfa` sayısını sakla, "önceki" ve "sonraki" butonlarında değiştir, sınırdaki butonu `enabled(false)` yap (`amasyalikoordinat.js`).
- Sekmeye özel her çizim ve bileşen kendi fonksiyonunda dursun (`buildMainTab`, `buildSettingsTab`). Handler tek kalır ve kimlik önekine göre dallanır.
- Yeniden açmak yazı kutularındaki yarım metni siler. Önce `ctx.getData()` içinden o metni oku ve yeni menüyü kurarken geri koy; `athenarpmerkezi.js` buna "taslak" der.
