# eldrixkorku.js — kontrolKur() (satır 3081)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function kontrolKur(ui, tab, sp, kt, d)
{
    var al = alanBul(sp);
    var n = kt.n || 1, s = kt.s || 0;
    var kw = kolonGenislik(sp, kt);
    var kx = al.ax + s * (kw + 4);
    var ky = BY + kt.y * SATIR;
    var id = "c_" + kt.k;
    var v = d[kt.k];

    if (kt.t === "sayi")
    {
        var lw = kt.lw || (n === 1 ? 66 : 48);
        var aralik = kt.max - kt.min;

        etiket(ui, null, kt.e, kx, ky, lw, CH, 0xCFC6EA);

        var tp = ui.trackpad(say(v, kt.v)).id(id);

        if (kt.tam) tp.limit(kt.min, kt.max, true);
        else tp.limit(kt.min, kt.max);

        tp.updateDelay(100);
        tp.amplitudes(Math.max(0.02, aralik / 160));
        tp.increment(kt.tam ? 1 : (aralik <= 5 ? 0.1 : (aralik <= 60 ? 0.5 : 1)));
        yer(tp, kx + lw, ky, kw - lw, CH);
    }
    else if (kt.t === "sec")
    {
        var idx = sinirla(Math.round(say(v, kt.v)), 0, kt.o.length - 1);
        var b = ui.button(secimMetni(sp, kt, idx)).id(id);

        b.background(0xFF2B1A47);
        yer(b, kx, ky, kw, CH);

        if (kt.ip) b.tooltip(kt.ip, 0);
    }
    else if (kt.t === "ack")
    {
        var tg = ui.toggle(kt.e, v === true).id(id);

        yer(tg, kx, ky, kw, CH);

        if (kt.ip) tg.tooltip(kt.ip, 0);
    }
    else
    {
        var lw2 = kt.lw || 62;

        etiket(ui, null, kt.e, kx, ky, lw2, CH, 0xCFC6EA);

        var tb = ui.textbox(String(v === undefined ? "" : v), kt.max || 100).id(id);

        tb.updateDelay(100);
        yer(tb, kx + lw2, ky, kw - lw2, CH);
    }
}
```
