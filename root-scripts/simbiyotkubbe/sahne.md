# simbiyotkubbe.js — sahne() (satır 933)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sahne-2.md)

```javascript
// ---- ana sahne: kubbe tasviri (durumu g\u00f6sterir)
function sahne(pen, x0, y0, w, h, kapsama, faz)
{
    var i, k;
    var gece = kapsama;

    // g\u00f6ky\u00fcz\u00fc
    pen.rect(x0 - 1, y0 - 1, w + 2, h + 2, TH.border);
    pen.grad(x0, y0, w, h, mixc(0x3b8be0, 0x03000a, gece), mixc(0xbfe6ff, 0x1a0a30, gece));

    // y\u0131ld\u0131zlar
    if (kapsama > 0.45)
    {
        for (i = 0; i < 34; i++)
        {
            var sx = x0 + ((i * 53 + 17) % (w - 4)) + 2, sy = y0 + ((i * 31 + 7) % Math.floor(h * 0.55));

            pen.rect(sx, sy, 1, 1, 0xffffff, Math.round(60 + 120 * ((i * 7) % 5) / 5 * kapsama));
        }
    }

    var cx = x0 + Math.floor(w / 2), cy = y0 + Math.floor(h * 0.4);

    // g\u00fcne\u015f
    pen.circle(cx, cy, 30, 0xfff3b0, 0x30);
    pen.circle(cx, cy, 24, 0xffe27a, 0x60);
    pen.circle(cx, cy, 18, 0xfff7c9, 0xff);

    // g\u00fcne\u015f \u0131\u015f\u0131nlar\u0131 (kaplanma azald\u0131k\u00e7a)
    if (kapsama < 0.6)
    {
        for (i = 0; i < 12; i++)
        {
            var an = i * Math.PI / 6;

            pen.rect(cx + Math.round(Math.cos(an) * 34), cy + Math.round(Math.sin(an) * 34), 3, 3, 0xffe27a, Math.round(200 * (1 - kapsama)));
        }
    }

    // simbiyot k\u00fctlesi g\u00fcne\u015fi yutar
    if (kapsama > 0.05)
    {
        var rr = Math.round(8 + 28 * kapsama);

        pen.circle(cx, cy, rr + 2, 0x7c3aed, Math.round(0x90 * kapsama));
        pen.circle(cx, cy, rr, 0x05020a, 0xff);

        // korona
        if (kapsama > 0.7)
        {
            for (i = 0; i < 20; i++)
            {
                var a2 = i * Math.PI / 10;
```
