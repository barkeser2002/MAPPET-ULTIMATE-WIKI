# simbiyort.js — intro() (satır 512)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  SIZMA ANİMASYONU
// ---------------------------------------------------------------------
function intro(sym, host, t)
{
    if (t === 1)
    {
        title(host, "BİR ŞEY İÇİNE SIZIYOR", "Soğuk... çok soğuk...", "dark_purple");
        snd(host, "entity.elder_guardian.curse", 0.6, 0.5, 20);
        host.executeCommand("effect @s slowness 3 3 true");
        host.executeCommand("effect @s blindness 2 0 true");
        host.executeCommand("effect @s nausea 4 0 true");
    }

    if (t % 2 !== 0) return;

    var prog = t / INTRO;
    var sp = sym.getPosition();
    var hp = host.getPosition();
    var dx = sp.x - hp.x, dy = sp.y - hp.y, dz = sp.z - hp.z;

    // simbiyot dumana dönüşüp konağa akıyor
    for (var q = 0; q < 3; q++)
    {
        fx(sym, "largesmoke", (Math.random() - 0.5) * 0.8, Math.random() * 1.8, (Math.random() - 0.5) * 0.8, 0, 0.03, 0, 0.02, 1);
    }

    for (var k = 0; k < 6; k++)
    {
        var f = ((t * 0.035) + k / 6) % 1;
        var wob = Math.sin(t * 0.4 + k * 1.7) * 0.25;

        cfx(host, dx * (1 - f) + wob, dy * (1 - f) + 1.0 + Math.abs(wob), dz * (1 - f) - wob, C_DARK);
    }

    // konağın etrafında toplanan spiral
    var r = 3.2 * (1 - prog) + 0.3;

    for (var arm = 0; arm < 3; arm++)
    {
        var a = t * 0.28 + arm * 2.094;
        var h = 0.2 + prog * 1.4;

        fx(host, "largesmoke", Math.cos(a) * r, h, Math.sin(a) * r, 0, 0, 0, 0, 1);
        cfx(host, Math.cos(a + 0.5) * r, h + 0.3, Math.sin(a + 0.5) * r, C_BASE);
    }

    if (t === INTRO)
    {
        title(host, "SİMBİYOT", "Artık ikiniz birsiniz.", "dark_purple");
        snd(host, "entity.wither.spawn", 0.35, 0.6, 24);
        burst(host, 1.0, 28);
        burst(sym, 0.7, 14);
    }
}
```
