# KezarAda.js — commandCancel() (satır 143)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function commandCancel(c, owner)
{
    var state = loadState();
    if (!state.active)
    {
        send(owner, "\u00a7eAktif bir adak yok.");
        return;
    }

    var target = findPlayer(c, state.target);
    if (target)
    {
        releaseTarget(target);
        send(target, "\u00a78[\u00a74" + RP_NAME + "\u00a78] \u00a77Ruhun bagislandi; olum bu gece adini unuttu.");
        titleTarget(c, target, "\u00a74Ruhun Bagislandi", "\u00a78Olum bu gece adini unuttu...");
    }

    collapseAt(c, state, true);
    clearState();
    send(owner, "\u00a77Adak iptal edildi.");
}
```
