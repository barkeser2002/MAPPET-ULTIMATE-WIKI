# evren.js — Shell() (satır 1037)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KABUK
// ---------------------------------------------------------------------
function Shell(c, p, nav)
{
    this.c = c;
    this.p = p;
    this.nav = nav;
    this.ui = mappet.createUI(c, "handler").background();
    this.ui.paused(false);
    this.bg = new Pen(this.ui.graphics().id("bg").rxy(0.5, 0.5).wh(W, H).anchor(0.5));
    this.g = this.ui.graphics().id("ct").rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    this.root = this.ui.getCurrent();
    this.fields = [];
}
```
