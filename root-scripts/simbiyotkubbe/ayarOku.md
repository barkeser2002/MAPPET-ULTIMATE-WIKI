# simbiyotkubbe.js — ayarOku() (satır 167)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  AYARLAR (sunucu geneli, GUI'den de\u011fi\u015fir)
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        dark: clamp(num(st, "kb.s.dark", 3), 1, 3),     // kar\u0131\u015f\u0131kl\u0131k: 1 Kasvet, 2 Gece, 3 Mutlak
        cold: clamp(num(st, "kb.s.cold", 2), 1, 4),     // so\u011fuk \u015fiddeti
        sure: num(st, "kb.s.sure", 0),                  // dakika, 0 = s\u0131n\u0131rs\u0131z
        fx: clamp(num(st, "kb.s.fx", 2), 1, 3),         // g\u00f6rsel yo\u011funluk
        lethal: num(st, "kb.s.lethal", 0) === 1         // hasar \u00f6ld\u00fcrebilir mi
    };
}
```
