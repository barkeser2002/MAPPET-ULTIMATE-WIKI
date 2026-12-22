# amasyalienerjiisini.js — üst seviye kod

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](_ust-seviye-5.md)

```javascript
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};
Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
    this.grad(x, y, w, 18, on ? 0x1c7a58 : TH.card2, on ? 0x105a3e : TH.card);
    this.text((on ? "\u2714 " : "\u25cb ") + label, x + w / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
    this.click(id, x, y, w, 18, tip);
};
var TABLAR = [{ id: "ctl", label: "Kontrol" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];
```
