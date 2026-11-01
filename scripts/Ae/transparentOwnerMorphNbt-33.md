# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 33/38 · [önceki](transparentOwnerMorphNbt-32.md) · [sonraki](transparentOwnerMorphNbt-34.md)

```javascript
        .tooltip("Hedef gibi alana kilitlenir; spectator ve morph kacisi engellenir.");

    ui.button("\u00a77Kapat").id("close")
        .rx(0.5).y(184).wh(118, 22).anchorX(0.5);

    ui.label("\u00a78Benim taraf: koruma.  Karsi taraf: hedef kurallari.")
        .rx(0.5).y(216).w(310).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0x888899);

    ui.icon("close").id("x").rx(1, -26).y(6).wh(20, 20);

    owner.openUI(ui, true);
}

function callPlayerToSide(c, owner, playerName, side)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eAktif sorgu yok.");
        return;
    }

    playerName = trim(playerName);
    if (playerName.length === 0)
    {
        owner.send(TAG + "\u00a7eBir oyuncu sec.");
        return;
    }

    var p = findPlayer(c, playerName);
    if (!p)
    {
        owner.send(TAG + "\u00a7cOyuncu bulunamadi: \u00a7f" + playerName);
        return;
    }

    if (playerName === OWNER || playerName === s.targetName)
    {
        owner.send(TAG + "\u00a7eBu oyuncu zaten sorgunun ana tarafinda.");
        return;
    }

    if (isSpectator(p))
    {
        owner.send(TAG + "\u00a7eSpectator modundaki oyuncular sorguya cagrilamaz.");
        return;
    }

    if (!isNearCallRange(p, s))
    {
        owner.send(TAG + "\u00a7e" + playerName + " \u00a77alanin 15 blok yakininda degil.");
        return;
    }

    var target = findPlayer(c, s.targetName);

    if (side === "ally")
    {
        if (isEnemyName(playerName, s))
        {
            restoreSideOriginalMorph(p, s, "enemy");
            forgetSideOriginalMorph(playerName, s, "enemy");
        }
```
