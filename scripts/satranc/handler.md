# satranc.js — handler() (satır 411)

[← satranc.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](handler-2.md)

```javascript
function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    if (!uiContext || uiContext.isClosed()) return;

    var last = uiContext.getLast();
    var states = c.getSubject().getStates();

    if (last === "kapat") { c.getSubject().closeUI(); return; }

    if (last === "yeni")
    {
        var tahta = yeniTahta();
        states.setString("tahta", tahtaToString(tahta));
        states.setString("sira", "B");
        states.setString("secili", "-1");
        states.setString("enPasant", "-1");
        states.setString("durum", "oyun");
        tahtaCiz(uiContext, tahta, -1, [], "");
        statusCiz(uiContext, "B", "oyun");
        return;
    }

    if (last === "click")
    {
        var durum = states.getString("durum");
        if (durum !== "oyun") return;

        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        var c2 = Math.floor((mx - 10) / CELL);
        var r = Math.floor((my - 10) / CELL);
        if (c2 < 0 || c2 >= 8 || r < 0 || r >= 8) return;

        var tikPos = idx(r, c2);
        var tahta = stringToTahta(states.getString("tahta"));
        var sira = states.getString("sira");
        var secili = parseInt(states.getString("secili"));
        var enPasant = parseInt(states.getString("enPasant"));

        if (sira !== "B") return; // sadece beyaz oynayabilir

        if (secili === -1)
        {
            if (tahta[tikPos] !== "" && tahta[tikPos].charAt(0) === "B")
            {
                states.setString("secili", "" + tikPos);
```
