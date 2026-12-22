# Örnek: Athena ayarlar menüsü

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](athena-ayarlar-3.md)

## Kod (devam)

```javascript
/* ---- Yedek: createUI ---- */

function mappetAc(c, p)
{
    var ui = mappet.createUI(c, "mappetIsle").background();
    var kutu = ui.column(5, 10);

    kutu.getCurrent().rxy(0.5, 0.5).wh(220, 50 + AYAR.length * 21).anchor(0.5);
    kutu.label("§lAyarlar").h(14);

    for (var i = 0; i < AYAR.length; i++)
    {
        var a = AYAR[i], v = deger(p, a);

        if (a.tur === "acik") { kutu.toggle(a.ad, v === 1).id(a.id).h(16); continue; }

        var satir = kutu.row(4);

        satir.getCurrent().h(16);
        satir.label(a.ad).h(16).labelAnchor(0, 0.5);
        satir.trackpad(v).id(a.id).limit(a.alt, a.ust, true).updateDelay(100).h(16);
    }

    kutu.button("Kapat").id("kapat").h(18).background(0x2f6fde);
    p.openUI(ui, true);
}

function mappetIsle(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var id = String(ctx.getLast() || "");

    if (id === "kapat") { p.closeUI(); return; }

    var a = bul(id);

    if (!a) return;

    if (a.tur === "sayi") kaydet(p, a, ctx.getData().getInt(id));
    else { kaydet(p, a, ctx.getData().getBoolean(id) ? 1 : 0); tik(p); }
}

function tik(p) { if (deger(p, bul("ses")) === 1) p.playStaticSound("minecraft:ui.button.click", 0.4, 1.2); }
```

## Geliştirme fikirleri

- Hız ayarını yalnızca belirli rütbelere açmak.
- HUD açma kapama ayarı eklemek.

## İlgili sayfalar

- [Rehber: Athena için yedek menü](../../rehberler/athena-arayuz/yedek-menu.md)
- [Rehber: Athena kaydırıcısı](../../rehberler/athena-arayuz/kaydirici.md)
- [Rehber: hız, uçuş ve oyun modu](../../rehberler/hareket/hiz-ve-ucus.md)
- [Rehber: iksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
