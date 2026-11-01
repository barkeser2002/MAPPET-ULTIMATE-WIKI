# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 29/38 · [önceki](transparentOwnerMorphNbt-28.md) · [sonraki](transparentOwnerMorphNbt-30.md)

```javascript
    target.send("\u00a7f" + message);
    target.send(BAR);

    owner.send(BAR);
    owner.send("\u00a75\u00a7lG\u00d6NDER\u0130LEN \u00d6ZEL BA\u011e");
    owner.send("\u00a78\u00bb \u00a77Hedef: \u00a7f" + target.getName());
    owner.send("\u00a7f" + message);
    owner.send(BAR);
    clearCustomBondDraft();
    bondFx(c, target);
}

function customBondHandler(c)
{
    var owner = getPlayer(c);
    if (!isOwner(owner)) return;

    var ctx = owner.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();
    if (last === "close" || last === "x")
    {
        clearCustomBondDraft();
        owner.closeUI();
        return;
    }

    if (last === "send")
    {
        var data = ctx.getData();
        sendCustomBondMessage(c, owner, getDataString(data, "bond_message", ""));
        owner.closeUI();
    }
}

function openMorphMenu(c, owner)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eOnce \u00a7fSorgula!\u00a7e ile sorgu ac.");
        return;
    }

    var saved = s.targetMorphNbt && s.targetMorphNbt.length > 0
        ? s.targetMorphNbt
        : '{Name:"blockbuster.alex"}';

    var ui = mappet.createUI(c, "morphHandler").background();

    ui.label("\u00a75\u00a7lDEGISIM")
        .rx(0.5).y(18).w(280).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xdd77ff);

    ui.label("\u00a77Hedef: \u00a7f" + s.targetName)
        .rx(0.5).y(38).w(280).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xaaaabb);

    ui.textbox(saved, 8192).id("morph_nbt")
        .rx(0.5).y(62).wh(300, 22).anchorX(0.5)
```
