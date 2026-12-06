# yedekenvanterwhitegoku.js — transferBag() (satır 216)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](transferBag-2.md)

```javascript
function transferBag(inv, bag, from, to, source, destination, amount) {
    var intoBag = to.area === "bag";
    var bagIndex = String(intoBag ? to.index : from.index);
    var invIndex = intoBag ? from.index : to.index;
    var old = inv.getStack(invIndex).copy();
    var dest = destination && !destination.isEmpty() ? destination : null;

    if (intoBag && bag.slots[bagIndex] !== undefined && !dest) {
        return "Bu slotun kayıtlı itemi yüklenemiyor.";
    }
    if (dest && fingerprint(withCount(source, 1)) !== fingerprint(withCount(dest, 1))) {
        return "Hedefte farklı bir eşya var.";
    }

    var wanted = amount === "one" ? 1
        : amount === "half" ? Math.ceil(source.getCount() / 2) : source.getCount();
    var limit = Math.min(64, Number(source.getMaxCount()));
    var count = dest ? Number(dest.getCount()) : 0;
    var moved = Math.min(wanted, limit - count);
    if (moved < 1) return "Hedef yığın dolu.";

    var nextDestination = withCount(dest || source, count + moved);
    var nextSource = withCount(source, source.getCount() - moved);
    var nextBag = intoBag ? nextDestination : nextSource;
    var nextInv = intoBag ? nextSource : nextDestination;
    var nextSlots = {};
    Object.keys(bag.slots).forEach(function (key) { nextSlots[key] = bag.slots[key]; });
    if (nextBag.isEmpty()) delete nextSlots[bagIndex];
    else nextSlots[bagIndex] = fingerprint(nextBag);

    var persisted = mappet.createCompound(String(bag.persisted.getNBTTagCompound()));
    persisted.setString(BAG.key, JSON.stringify(nextSlots));

    try {
        inv.setStack(invIndex, nextInv);
        if (fingerprint(inv.getStack(invIndex)) !== fingerprint(nextInv)) {
            throw new Error("Envanter yazımı doğrulanamadı.");
        }
```
