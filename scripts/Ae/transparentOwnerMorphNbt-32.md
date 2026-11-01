# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 32/38 · [önceki](transparentOwnerMorphNbt-31.md) · [sonraki](transparentOwnerMorphNbt-33.md)

```javascript
        setTargetMorphLock(c, owner, getDataString(data, "morph_nbt", ""), "NBT");
        owner.closeUI();
    }
    else if (last === "copy_owner")
    {
        var nbt = morphNbtText(owner);
        if (nbt === "")
        {
            owner.send(TAG + "\u00a7eUzerinde morph yok.");
            return;
        }

        setTargetMorphLock(c, owner, nbt, "Aeon morphu");
        owner.closeUI();
    }
    else if (last === "clear_lock")
    {
        clearTargetMorphLock(c, owner);
        owner.closeUI();
    }
}

function openCallMenu(c, owner)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eOnce \u00a7fSorgula!\u00a7e ile sorgu ac.");
        return;
    }

    var names = collectCallablePlayers(c, s);
    if (names.length === 0)
    {
        owner.send(TAG + "\u00a7eAlanin 15 blok yakininda cagrilacak oyuncu yok.");
        return;
    }

    var ui = mappet.createUI(c, "callHandler").background();

    ui.label("\u00a75\u00a7lCAGIR")
        .rx(0.5).y(18).w(280).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xdd77ff);

    ui.label("\u00a77Yakin oyuncu sec: \u00a7f" + names.length + "\u00a78 / \u00a7715 blok")
        .rx(0.5).y(38).w(300).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xaaaabb);

    ui.stringList(names, 0).id("call_name")
        .rx(0.5).y(58).wh(250, 86).anchorX(0.5);

    ui.button("\u00a7dBenim Taraf").id("ally")
        .rx(0.5, -72).y(154).wh(132, 22).anchorX(0.5)
        .tooltip("Hasar, kotu efekt ve morph denemeleri iptal edilir.");

    ui.button("\u00a7cKarsi Taraf").id("enemy")
        .rx(0.5, 72).y(154).wh(132, 22).anchorX(0.5)
```
