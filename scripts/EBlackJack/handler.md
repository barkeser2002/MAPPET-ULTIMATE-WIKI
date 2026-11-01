# EBlackJack.js — handler() (satır 215)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](handler-2.md)

```javascript
function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    if (!uiContext || uiContext.isClosed()) return;

    var last = uiContext.getLast();
    var states = c.getSubject().getStates();

    if (last === "kapat") { c.getSubject().closeUI(); return; }

    if (last === "click")
    {
        var durum = states.getString("durum");
        if (durum !== "bahis") return;

        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        if (my < 330 || my > 358) return;

        var bahis = parseInt(states.getString("bahis"));
        var bakiye = parseInt(states.getString("bakiye"));
        var ekle = 0;

        if (mx >= 15 && mx <= 85)   ekle = 10;
        else if (mx >= 92 && mx <= 162)  ekle = 25;
        else if (mx >= 169 && mx <= 239) ekle = 50;
        else if (mx >= 246 && mx <= 316) ekle = 100;
        else if (mx >= 323 && mx <= 393) ekle = bakiye - bahis;
        else if (mx >= 400 && mx <= 450)
        {
            // DEAL
            if (bahis === 0)
            {
                states.setString("mesaj", "Once bahis sec!");
                states.setString("mesaj_renk", "" + _RED);
                _ekranCiz(uiContext, states);
                return;
            }

            var deste = _karistir(_desteCraft());
            var oyuncuEl = [];
            var krupiyeEl = [];

            oyuncuEl.push(deste.pop());
            krupiyeEl.push(deste.pop());
            oyuncuEl.push(deste.pop());
            krupiyeEl.push(deste.pop());

            states.setString("deste", _ds(deste));
```
