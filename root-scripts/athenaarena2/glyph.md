# athenaarena2.js — glyph() (satır 272)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// 10 satirlik harf: 2 ust (aksan) + 7 govde + 1 alt
function glyph(ch)
{
    var base = FONT[ch], t = null, u = null;

    if (!base && ACCENT[ch]) { base = FONT[ACCENT[ch].b]; t = ACCENT[ch].t; u = ACCENT[ch].u; }

    if (!base) return null;

    return { top: t || [BLANK, BLANK], body: base, bot: u || BLANK };
}
```
