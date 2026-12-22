# NPCPolat.js — botKelimesiMi() (satır 1282)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bu kelime "bot" diye hitap mı? (bot, botlar, botv1, bt, bpt ...)
function botKelimesiMi(t)
{
    if (t === "bt") return true;
    if (t.indexOf("bot") === 0 && t.length <= 8) return true;

    return t.length >= 3 && t.charAt(0) === "b" && kelimeMesafe(t, "bot") <= 1;
}
```
