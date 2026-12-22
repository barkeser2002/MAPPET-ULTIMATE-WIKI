# Çalışma O12: Şifreli kapı menüsü

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sifre-menusu.md) · [sonraki](sifre-menusu-3.md)

## Çözüm

```javascript
var SIFRE = "4812", HAK = 3, KILIT_MS = 60000;
var KAPI = { a: [10, 64, 20], b: [11, 66, 20], blok: "minecraft:iron_block" };

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var kalan = p.getStates().getNumber("sifre_kilit") - Date.now();

    if (kalan > 0) { p.sendActionBar("§cKilitli, " + Math.ceil(kalan / 1000) + " sn"); return; }

    var ui = mappet.createUI(c, "handler").background();

    ui.label("Şifre").id("bilgi").rx(0.5, -60).ry(0.5, -34).wh(120, 14).labelAnchor(0.5, 0.5);
    ui.textbox("", 8).id("sifre").rx(0.5, -60).ry(0.5, -14).wh(120, 20);
    ui.button("Aç").id("ac").rx(0.5, -60).ry(0.5, 12).wh(120, 20);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || String(ctx.getLast()) !== "ac") return;

    var st = p.getStates();

    if (String(ctx.getData().getString("sifre")).trim() === SIFRE)
    {
        st.setNumber("sifre_yanlis", 0);
        p.closeUI();
        kapiAc(c);
        return;
    }

    var yanlis = st.add("sifre_yanlis", 1);

    if (yanlis >= HAK)
    {
        st.setNumber("sifre_yanlis", 0);
        st.setNumber("sifre_kilit", Date.now() + KILIT_MS);
        p.closeUI();
        p.sendActionBar("§cÇok fazla deneme, " + (KILIT_MS / 1000) + " sn bekle.");
        return;
    }

    ctx.get("bilgi").label("§cYanlış, kalan hak: " + (HAK - yanlis));
}

function kapiYaz(c, blok)
{
    c.getWorld().fill(mappet.createBlockState(blok, 0),
        KAPI.a[0], KAPI.a[1], KAPI.a[2], KAPI.b[0], KAPI.b[1], KAPI.b[2]);
}
```
