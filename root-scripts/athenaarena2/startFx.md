# athenaarena2.js — startFx() (satır 972)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// canli efekt dongusu: her acilista yeni token, eskisi kendiliginden olur
function startFx(c, p)
{
    var name = nm(p);
    var L = jget("as.fx." + name) || { tok: 0, ph: 0 };

    L.tok = (L.tok || 0) + 1;
    L.ph = 0;
    L.tr = 12;
    L.tm = 12;
    L.kind = "intro";
    jset("as.fx." + name, L);

    c.setValue("asName", name);
    c.setValue("asTok", String(L.tok));
    c.scheduleScript("athenaFx", 2);
}
```
