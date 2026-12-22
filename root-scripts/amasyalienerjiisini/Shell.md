# amasyalienerjiisini.js — Shell() (satır 1110)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function Shell(c, p)
{
    this.c = c;
    this.p = p;
    this.ui = mappet.createUI(c, "handler").background();
    this.ui.paused(false);
    this.bg = new Pen(this.ui.graphics().id("bg").rxy(0.5, 0.5).wh(W, H).anchor(0.5));
    this.g = this.ui.graphics().id("ct").rxy(0.5, 0.5).wh(W, H).anchor(0.5);
}
```
