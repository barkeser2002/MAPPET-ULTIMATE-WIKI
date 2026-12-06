# Rehber: Renk ve çizim yardımcıları

[← Grafik katmanları ve tuşlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](renk-yardimcilari-2.md)

Çizim yöntemleri rengi `0xAARRGGBB` biçiminde tam sayı olarak ister. İlk bayt saydamlıktır: `0xff` tam opak, `0x80` yarı saydam, `0x00` görünmez.

```javascript
function C(alpha, rgb) { return (alpha << 24) | (rgb & 0xffffff); }

function mix(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16)
         | (Math.round(ag + (bg - ag) * t) << 8)
         | Math.round(ab + (bb - ab) * t);
}
```

- `C(0xff, 0xedc22e)` opak sarı, `C(0x50, renk)` aynı rengin hafif gölgesi.
- `mix(renk, 0xffffff, 0.22)` rengi yüzde 22 açar, `mix(renk, 0x000000, 0.1)` koyulaştırır. `2048.js` her karoyu bu ikisi arasında renk geçişiyle çizer; düz renge göre hacimli görünür.

Çizim yöntemleri Java tarafında `int` bekler. Bölme ve çarpmadan çıkan ondalık koordinat hata verebilir. `arcade.js` bütün çağrıları yuvarlayan sarmalayıcılardan geçirir:

```javascript
function R(g, x, y, w, h, col)
{
    var iw = Math.round(w), ih = Math.round(h);

    if (iw <= 0 || ih <= 0) return;

    g.rect(Math.round(x), Math.round(y), iw, ih, col);
}

function GR(g, x, y, w, h, c1, c2, yatay)
{
    var iw = Math.round(w), ih = Math.round(h);

    if (iw <= 0 || ih <= 0) return;

    if (yatay) g.gradient(Math.round(x), Math.round(y), iw, ih, c1, c2, true);
    else g.gradient(Math.round(x), Math.round(y), iw, ih, c1, c2);
}

function TX(g, str, x, y, col, ax, ay)
{
    if (ax === undefined) g.text(String(str), Math.round(x), Math.round(y), col);
    else g.text(String(str), Math.round(x), Math.round(y), col, ax, ay);
}
```
