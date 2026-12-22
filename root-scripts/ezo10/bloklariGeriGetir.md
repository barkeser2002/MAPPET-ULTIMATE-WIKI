# ezo10.js — bloklariGeriGetir() (satır 499)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

```javascript
function bloklariGeriGetir(ctx, bloklar) {
    if (!bloklar || bloklar.length === 0) return;
    ctx.scheduleScript(CONFIG.geriGelmeTick, function geriCtx(c2) {
        try {
            var ww = c2.getWorld();
            if (!ww) return;
            var ref = bloklar[0];
            snd(ww, SES.geri, ref.x + 0.5, ref.y + 0.5, ref.z + 0.5, 1.8, 0.9);
            for (var i = 0; i < bloklar.length; i++) {
                var b = bloklar[i];
                blokKur(ww, b.x, b.y, b.z, b.id, b.meta);
                if (i % 6 === 0) {
                    yesilNokta(ww, b.x + 0.5, b.y + 0.5, b.z + 0.5, 0.25);
                }
            }
        } catch (err) {}
    });
}
```
