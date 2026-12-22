# itaatamasyali.js — üst seviye kod

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
    this.rect(hx + 1, gy - 30, 8, 30, 0x2a1a0a);
    this.rect(hx - 10, gy - 4, 10, 4, 0x120a04);
    this.rect(hx, gy - 4, 10, 4, 0x120a04);
    this.grad(hx - 10, gy - 58, 20, 30, 0x5a1a8a, 0x2a0a4a);
    this.rect(hx - 10, gy - 58, 20, 3, TH.gold);
    this.rect(hx - 2, gy - 58, 4, 30, TH.gold, 0xa0);
    // kollar
    this.rect(hx - 15, gy - 56, 5, 24, 0x4a1a7a);
    this.rect(hx + 10, gy - 56, 5, 24, 0x4a1a7a);
    this.rect(hx - 15, gy - 34, 5, 4, 0xe0b090);
    this.rect(hx + 10, gy - 34, 5, 4, 0xe0b090);
    // kafa + tac
    this.circle(hx, gy - 66, 8, 0xe0b090);
    this.rect(hx - 8, gy - 74, 16, 5, 0x2a1a0a);
    this.rect(hx - 3, gy - 67, 2, 2, 0x1a1008);
    this.rect(hx + 2, gy - 67, 2, 2, 0x1a1008);
    // tac
    this.rect(hx - 8, gy - 80, 16, 5, TH.gold);
    this.rect(hx - 8, gy - 86, 3, 6, TH.gold);
    this.rect(hx - 1, gy - 88, 3, 8, TH.gold);
    this.rect(hx + 5, gy - 86, 3, 6, TH.gold);
    this.rect(hx - 1, gy - 78, 3, 2, TH.crimson);
};
// Egilen: govde bel noktasindan egilir (derece ayarla degisir)
Pen.prototype.egilen = function (hx, gy, aci, aktif)
{
    var th = clamp(aci, 0, 90) * Math.PI / 180 * 0.95;
    var sx = -Math.sin(th), sy = -Math.cos(th);
    var hipY = gy - 30;
    var i;
    // yerdeki altin halka
    if (aktif)
    {
        for (i = 0; i < 36; i++)
        {
            var a = i * Math.PI / 18;
            this.rect(Math.round(hx + Math.cos(a) * 26), Math.round(gy + 1 + Math.sin(a) * 4), 2, 1, TH.gold, 0xc0);
        }
        this.circle(hx, gy, 22, TH.gold, 0x14);
    }
    // bacaklar
    this.rect(hx - 8, hipY, 7, 30, 0x1a2244);
    this.rect(hx + 1, hipY, 7, 30, 0x1a2244);
    this.rect(hx - 9, gy - 4, 9, 4, 0x0a0e22);
```
