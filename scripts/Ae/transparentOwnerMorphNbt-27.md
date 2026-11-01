# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 27/38 · [önceki](transparentOwnerMorphNbt-26.md) · [sonraki](transparentOwnerMorphNbt-28.md)

```javascript
    owner.send("\u00a75\u00a7lG\u00d6NDER\u0130LEN BA\u011e MESAJI");
    owner.send("\u00a78\u00bb \u00a77Hedef: \u00a7f" + target.getName());
    owner.send("\u00a7d\u00dczerinde Ba\u011f Manip\u00fclasyonu G\u00fcc\u00fc Kullan\u0131ld\u0131;");
    owner.send("\u00a77Art\u0131k \u00a7f" + ownerName() + "\u00a77 Senin \u0130\u00e7in \u00a7f" + bondName + "\u00a77 Gibidir.");
    owner.send("\u00a7f" + bondName + "\u00a77 \u0130le Olan Ba\u011f\u0131n An\u0131lar\u0131n Hepsi Art\u0131k \u00a7f" + ownerName() + "\u00a77 \u0130\u00e7in Ge\u00e7erlidir.");
    owner.send("\u00a7f" + bondName + "\u00a77 \u0130le Ba\u011f\u0131n Kalmad\u0131");
    owner.send("\u00a74[Herkese \u0130\u015fler Uymak Zorundas\u0131n]");
    owner.send(BAR);
    bondFx(c, target);
}

function saveCustomBondDraft(target)
{
    mappet.set(BOND_UI_KEY, JSON.stringify({
        targetName: target.getName(),
        targetUuid: uuidOf(target)
    }));
}

function loadCustomBondDraft()
{
    try
    {
        var raw = mappet.get(BOND_UI_KEY);
        if (!raw) return null;

        var draft = JSON.parse(String(raw));
        if (!draft) return null;
        if (!draft.targetName) draft.targetName = "";
        if (!draft.targetUuid) draft.targetUuid = "";
        return draft;
    }
    catch (e) {}

    return null;
}

function clearCustomBondDraft()
{
    try { mappet.set(BOND_UI_KEY, ""); } catch (e) {}
}

function openCustomBondMenu(c, owner)
{
    var target = getCustomBondTarget(c, owner);
    if (!target)
    {
        owner.send(TAG + "\u00a7e15 blok icinde bir oyuncuya bakip \u00a7f!OzelBag\u00a7e yaz.");
        return;
    }

    saveCustomBondDraft(target);
```
