# soldierboy.js — üst seviye kod

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 9/9 · [önceki](_ust-seviye-8.md)

```javascript
    this.text((on ? "\u2714 " : "\u25cb ") + label, x + w / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
    this.click(id, x, y, w, 18, tip);
};
var TABLAR = [{ id: "rek", label: "Reakt\u00f6r" }, { id: "sup", label: "S\u00fcperler" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];
var GUC_ADI = ["", "Taktik", "Standart", "N\u00fckleer"];
Pen.prototype.sise2 = function (x, y, parla)
{
    this.rect(x, y, 8, 14, 0x1a1f30);
    this.grad(x + 1, y + 4, 6, 9, parla ? 0x9ad4ff : 0x3a4a62, parla ? 0x1e5aff : 0x1a2434);
    this.rect(x + 2, y - 2, 4, 3, 0x6a6e84);
};
```
