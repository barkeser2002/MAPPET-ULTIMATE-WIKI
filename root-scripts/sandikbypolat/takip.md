# sandikbypolat.js — takip() (satır 146)

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function takip(c)
{
    var liste = c.getServer().getEntities(SECIM);

    if (liste.size() > 0)
    {
        var p = liste.get(0).getPosition();

        c.setValue("sx", p.x);
        c.setValue("sy", p.y);
        c.setValue("sz", p.z);

        c.executeCommand("/particle endRod " + p.x + " " + (p.y + 0.5) + " " + p.z +
            " 0.25 0.25 0.25 0.01 6");
        c.executeCommand("/particle flame " + p.x + " " + (p.y + 0.5) + " " + p.z +
            " 0.15 0.15 0.15 0.01 3");

        c.scheduleScript(4, function (ctx) { takip(ctx); });
        return;
    }

    inisEfekti(c);
}
```
