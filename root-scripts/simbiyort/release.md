# simbiyort.js — release() (satır 262)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function release(c, s)
{
    var name = s.getName();
    var b = bonds[name];

    if (!b) return "[cBağlı bir konağın yok.";

    var host = find(c, b.host);

    if (b.mode === 1) c.executeCommand("gamemode " + NORMAL_MODE + " " + name);

    if (host !== null)
    {
        var hp = host.getPosition();

        cleanHost(host);
        burst(host, 1.2, 24);
        snd(host, "entity.ghast.scream", 0.4, 0.5, 20);
        title(host, "BAĞ KOPTU", "Soğukluk çekiliyor...", "gray");
        s.setPosition(hp.x + 1.5, hp.y, hp.z);
    }

    delete bonds[name];

    return "[7Konaktan ayrıldın.";
}
```
