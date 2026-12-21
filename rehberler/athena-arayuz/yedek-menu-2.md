# Rehber: Yedek menü (2)

[← Athena UI çizim ekranı](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yedek-menu.md)

```javascript
function acMappet(c, p)
{
    var ui = mappet.createUI(c, "uiHandler").background();

    ui.button("Kapat").id("kapat")
        .rxy(0.5, 0.5).ry(0.5, 30).wh(180, 20).anchor(0.5, 0.5);

    p.openUI(ui, true);
}

function athenaHandler(c)
{
    if (String(c.getValue("id")) === "kapat") c.getSubject().closeAthenaUI();
}

function uiHandler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "kapat") c.getSubject().closeUI();
}
```

Nasıl çalışır:

- İki handler'ın adları ayrıdır (`athenaHandler`, `uiHandler`). Athena ve createUI olayları farklı alanlarla gelir, tek fonksiyonda karıştırma.
- Giriş tetikleyicisinde (`player_login`) menüyü hemen açarsan `hasAthenaUI()` henüz false olabilir. Açmayı `c.scheduleScript(60, ...)` ile 3 saniye sonraya bırak.
