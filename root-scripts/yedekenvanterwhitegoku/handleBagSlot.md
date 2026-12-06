# yedekenvanterwhitegoku.js — handleBagSlot() (satır 186)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleBagSlot(player, view, slot) {
    var bag = readBag(player);
    var inv = player.getInventory();
    var stack = stackAt(inv, bag, slot);

    if (!view.source || view.source.area === slot.area) {
        view.fingerprint = fingerprint(stack);
        view.source = view.fingerprint ? slot : null;
        view.message = view.source ? "Diğer envanterden hedef slotu seç."
            : "Bu slottan alınabilecek eşya yok.";
        return;
    }

    var source = stackAt(inv, bag, view.source);
    if (!source || !view.fingerprint || fingerprint(source) !== view.fingerprint) {
        view.message = "Kaynak eşya değişti. Tekrar seç.";
    } else {
        view.message = transferBag(inv, bag, view.source, slot, source, stack, view.amount);
    }
    view.source = null;
    view.fingerprint = "";
}
```
