# KezarAda.js — main() (satır 28)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = getPlayer(c);
    if (!p) return;

    var msg = getMessage(c);
    if (!msg) return;

    var state = loadState();

    if (state.active && state.phase === "wish" && isOwner(p) && !isCommandLike(msg))
    {
        cancelEvent(c);
        acceptWish(c, p, msg, state);
        return;
    }

    var parsed = parseAdaCommand(msg);
    if (!parsed) return;

    cancelEvent(c);

    if (!isOwner(p))
    {
        send(p, "\u00a7cBu rituel sadece " + OWNER + " tarafindan baslatilabilir.");
        return;
    }

    if (parsed.cmd === "ada")
    {
        commandAda(c, p, parsed.args);
        return;
    }

    if (parsed.cmd === "adaiptal")
    {
        commandCancel(c, p);
        return;
    }

    if (parsed.cmd === "adabitir")
    {
        commandFinish(c, p);
        return;
    }
}
```
