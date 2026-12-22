# itemcal.js — main() (satır 1)

[← itemcal.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var subject = c.getSubject(); // Fonksiyonu tetikleyen oyuncu (hırsız)

    if (!subject) return;

    var trace = subject.rayTrace(50); // 50 block'a kadar bak

    if (!trace || trace.isMissed() || !trace.isEntity()) return;

    var target = trace.getEntity();

    if (!target || !target.isPlayer()) return;
    if (target.isSame(subject)) return;

    var heldItem = target.getMainItem();
    if (!heldItem || heldItem.isEmpty()) {
        subject.send("§e[Hırsızlık] Baktığın kişinin elinde eşya yok.");
        return;
    }

    var stolen = heldItem.copy();

    target.setMainItem(c.createItem ? c.createItem("minecraft:air") : null);
    subject.giveItem(stolen, false, false);

    subject.send("§a[Hırsızlık] " + target.getName() + " oyuncusundan eşya çaldın!");
    target.send("§c[Hırsızlık] Elindeki eşya çalındı!");
}
```
