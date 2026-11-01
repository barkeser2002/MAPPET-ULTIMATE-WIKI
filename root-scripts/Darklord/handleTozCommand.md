# Darklord.js — handleTozCommand() (satır 2769)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleTozCommand(c, p)
{
    if (!isMemberPlayer(p.getName()))
    {
        p.send(TAG + "\u00a7cBu toz formunu sadece DarkBlood kardesleri kullanabilir.");
        return;
    }

    if (isTozActive(p.getName()))
    {
        stopToz(c, p, true);
        return;
    }

    startToz(c, p);
}
```
