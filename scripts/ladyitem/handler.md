# ladyitem.js — handler() (satır 60)

[← ladyitem.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](handler-2.md)

```javascript
function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    if (!uiContext || uiContext.isClosed()) return;

    var last = uiContext.getLast();
    var source = c.getSubject();
    var states = source.getStates();

    if (last === "kapat") { source.closeUI(); return; }

    if (last === "click")
    {
        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        if (my >= 34 && my <= 170)
        {
            var col = Math.floor((mx - 10) / 36);
            var row = Math.floor((my - 34) / 36);

            if (col >= 0 && col < 9 && row >= 0 && row < 4)
            {
                var slot = row * 9 + col;
                var hedefAdi = states.getString("hedef_oyuncu");
                var target = c.getServer().getPlayer(hedefAdi);

                if (target)
                {
                    var item = target.getInventory().getStack(slot);
                    if (item && !item.isEmpty())
                    {
                        states.setString("secili_slot", "" + slot);

                        // seçili slotu vurgula
                        var panel = uiContext.get("panel");
                        panel.removeAll();
                        panel.rect(0, 0, 340, 220, 0xff111118);
                        panel.rect(0, 0, 340, 28, 0xff1e1e28);
                        panel.rect(0, 27, 340, 1, 0xff3a3a4a);
                        panel.text(target.getName() + " - Envanter", 170, 8, 0xfff0f0f8, 0.5, 0.0);

                        var inv = target.getInventory();
```
