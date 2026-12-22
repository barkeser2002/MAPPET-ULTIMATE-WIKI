# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 5/17 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
// yeni bir canlı katman (id ile sonradan ctx.get(id) ile güncellenebilir)
Shell.prototype.layer = function (id)
{
    return this.ui.graphics().id(id).rxy(0.5, 0.5).wh(W, H).anchor(0.5);
};
Shell.prototype.key = function (code, id, label)
{
    this.root.keybind(code, id, label);
};
Shell.prototype.click = function (id, x, y, w, h, tip)
{
    var k = this.ui.click().id(id);
    k.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);
    if (tip) k.tooltip(tip);
};
Shell.prototype.button = function (id, label, x, y, w, h, style, tip, disabled)
{
    this.face(label, x, y, w, h, style, disabled);
    if (!disabled && id) this.click(id, x, y, w, h, tip);
};
Shell.prototype.input = function (id, maxLen, x, y, w, h)
{
    var val = this.nav.d[id];
    var t = this.ui.textbox(val === undefined ? "" : String(val), maxLen).id(id);
    t.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);
    this.fields.push(id);
};
Shell.prototype.field = function (id, label, maxLen, x, y, w)
{
    this.text(label, x, y, TH.dim);
    this.input(id, maxLen, x, y + 10, w, 18);
};
Shell.prototype.pager = function (page, total, x, y, w)
{
    if (total <= 1) return;
    var mid = x + w / 2;
    this.button(page > 0 ? "pg:" + (page - 1) : "", "\u25c0", mid - 50, y, 30, 16, "secondary", "\u00d6nceki sayfa", page <= 0);
    this.text((page + 1) + " / " + total, mid, y + 4, TH.dim, 0.5);
    this.button(page < total - 1 ? "pg:" + (page + 1) : "", "\u25b6", mid + 20, y, 30, 16, "secondary", "Sonraki sayfa", page >= total - 1);
};
Shell.prototype.empty = function (msg, y, cx)
{
    var x = cx === undefined ? W / 2 : cx;
    this.text("\u2726", x, y || 130, TH.faint, 0.5);
```
