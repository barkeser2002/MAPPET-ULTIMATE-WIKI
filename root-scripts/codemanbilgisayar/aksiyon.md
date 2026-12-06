# codemanbilgisayar.js — aksiyon() (satır 3243)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function aksiyon(c, p, st, act, ctx) {
    var once = st.ovl + "|" + (st.modal ? st.modal.tur : "") + "|" + st.app;
    aksiyonIc(c, p, st, act, ctx);
    // overlay / modal / uygulama degistiyse ilgili katmanlari da ciz
    if (once !== st.ovl + "|" + (st.modal ? st.modal.tur : "") + "|" + st.app) kat(ctx, "ovl", "ust");
}
```
