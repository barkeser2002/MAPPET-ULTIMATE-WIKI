# keyroom.js — handler() (satır 79)

[← keyroom.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handler-2.md)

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
        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        var girilen = states.getString("girilen");
        var yanlis = parseInt(states.getString("yanlis"));

        var tuslar = ["1","2","3","4","5","6","7","8","9","*","0","#"];
        var tiklananTus = "";

        if (my >= 110 && my <= 270)
        {
            var row = Math.floor((my - 110) / 40);
            var col = Math.floor((mx - 20) / 55);
            if (row >= 0 && row < 4 && col >= 0 && col < 3)
            {
                var idx = row * 3 + col;
                if (idx < 12) tiklananTus = tuslar[idx];
            }
        }

        // OK butonu
        if (my >= 270 && my <= 298 && mx >= 20 && mx <= 90)
        {
            if (girilen === "9121")
            {
                c.executeCommand("mp event trigger " + c.getSubject().getName() + " keyroom");
                c.getSubject().closeUI();
            }
            else
            {
                yanlis++;
                states.setString("yanlis", "" + yanlis);
                states.setString("girilen", "");

                if (yanlis >= 3)
                {
                    c.executeCommand("mp event trigger " + c.getSubject().getName() + " keyroomalarm");
```
