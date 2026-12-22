# zamantasi.js — targetList() (satır 1637)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function targetList(ui, st, x, y, w, h)
{
    var labels = [];

    for (var i = 0; i < st.targets.length; i++)
    {
        var t = st.targets[i];

        labels.push((t.player ? "[Oy] " : "") + t.name.substring(0, 10) + " " + Math.round(t.d) + "m");
    }

    st.tlabels = labels;

    var list = ui.stringList(labels.length > 0 ? labels : ["(hedef yok)"]).id("tlist");

    pos(list, x, y, w, h);
    list.background(argb(110, 0, 0, 0));
    list.tooltip("Bir hedef seç");
}
```
