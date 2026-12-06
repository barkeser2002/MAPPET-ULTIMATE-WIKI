# Rehber: İlk menü: buton, yazı kutusu ve handler

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ilk-menu-2.md)

Bir menü iki fonksiyondan oluşur: arayüzü kurup açan `main` ve her etkileşimde çağrılan `handler`.

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.label("Basit Menü").id("baslik")
        .rxy(0.5, 0.5).ry(0.5, -50).wh(180, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    ui.textbox("", 100).id("mesaj")
        .rxy(0.5, 0.5).ry(0.5, -20).wh(180, 20).anchor(0.5, 0.5);

    ui.button("Gönder").id("gonder")
        .rxy(0.5, 0.5).ry(0.5, 6).wh(180, 20).anchor(0.5, 0.5);

    ui.button("Kapat").id("kapat")
        .rxy(0.5, 0.5).ry(0.5, 30).wh(180, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (son === "gonder")
    {
        var m = String(ctx.getData().getString("mesaj")).trim();

        p.send(m.length > 0 ? "§7[Menü] §f" + m : "§cMesaj boş!");
    }
    else if (son === "kapat")
    {
        p.closeUI();
    }
}
```

Nasıl çalışır:

- `createUI(c, "handler")`: etkileşimlerde aynı scriptteki `handler` fonksiyonu çağrılır. `background()` ekranı karartır.
- `id("...")` verilen bileşenler veri gönderir. `ctx.getLast()` son dokunulan bileşenin kimliğidir.
- `ctx.getData()` bütün bileşenlerin güncel değerlerini taşıyan NBT'dir; yazı kutusunun metni `getString("mesaj")` ile okunur.
- `openUI(ui, true)` ikinci argümanla varsayılan değerleri veriye baştan yazar; böylece hiç dokunulmamış kutu da `getData()` içinde bulunur.
- Yazı kutusuna her tuş basışında da `handler` çağrılır; bu yüzden işlemi yalnızca buton kimliğine bağla.
