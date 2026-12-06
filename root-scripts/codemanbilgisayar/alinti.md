# codemanbilgisayar.js — alinti() (satır 3337)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function alinti(m) {
    var govde = str(m.icerik);
    if (govde.length > 600) govde = govde.substring(0, 600) + " ...";
    var satir = govde.split("\n"), out = [];
    for (var i = 0; i < satir.length && i < 14; i++) out.push("> " + satir[i]);
    return "\n\n--- " + m.kim + ", " + tsTarih(m.ts) + " " + tsSaat(m.ts, true) + " ---\n" + out.join("\n");
}
```
