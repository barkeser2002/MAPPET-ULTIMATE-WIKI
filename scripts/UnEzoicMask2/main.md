# UnEzoicMask2.js — main() (satır 101)

[← UnEzoicMask2.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var state = mappet.get(STATE_KEY);
    if (state == null || !state.aktif)
    {
        c.getSubject().send("Zaten KAPALI");
        return;
    }

    var astro = c.getServer().getPlayer("Amasyali");
    if (astro)
    {
        var maskliler = state.maskliler || {};
        for (var uuid in maskliler)
        {
            var target = c.getServer().getEntity(String(uuid));
            if (target && target.isPlayer()) restoreTarget(astro, target);
        }
    }

    mappet.set(STATE_KEY, null);
    c.getSubject().send("KAPATILDI");
}
```
