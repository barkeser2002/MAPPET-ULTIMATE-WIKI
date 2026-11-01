# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 30/38 · [önceki](transparentOwnerMorphNbt-29.md) · [sonraki](transparentOwnerMorphNbt-31.md)

```javascript
        .tooltip("Hedefe basilacak morph NBT. Ornek: {Name:\"blockbuster.alex\"}");

    ui.button("\u00a7dMorphu Bas").id("apply")
        .rx(0.5).y(92).wh(138, 22).anchorX(0.5);

    ui.button("\u00a7bBenim Morphum").id("copy_owner")
        .rx(0.5).y(120).wh(138, 22).anchorX(0.5)
        .tooltip("Aeon'un mevcut morphunu hedefe basar.");

    ui.button("\u00a7cKilidi Kaldir").id("clear_lock")
        .rx(0.5).y(148).wh(138, 22).anchorX(0.5)
        .tooltip("Hedefin morph kilidini kaldirir ve eski morphunu geri verir.");

    ui.button("\u00a77Kapat").id("close")
        .rx(0.5).y(176).wh(138, 22).anchorX(0.5);

    ui.label(s.targetMorphLocked ? "\u00a7cMorph kilidi aktif." : "\u00a77Morph kilidi kapali.")
        .rx(0.5).y(208).w(280).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(s.targetMorphLocked ? 0xff7777 : 0xaaaabb);

    ui.icon("close").id("x").rx(1, -26).y(6).wh(20, 20);

    owner.openUI(ui, true);
}

function setTargetMorphLock(c, owner, morphNbt, sourceLabel)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eAktif sorgu yok.");
        return;
    }

    var target = findPlayer(c, s.targetName);
    if (!target)
    {
        owner.send(TAG + "\u00a7cHedef oyunda degil.");
        return;
    }

    morphNbt = trim(morphNbt);
    if (morphNbt.length === 0)
    {
        owner.send(TAG + "\u00a7eMorph NBT bos.");
        return;
    }

    if (!applyTargetMorph(target, morphNbt))
    {
        owner.send(TAG + "\u00a7cMorph uygulanamadi. NBT formatini kontrol et.");
        return;
    }

    s.targetMorphLocked = true;
    s.targetMorphNbt = morphNbt;
```
