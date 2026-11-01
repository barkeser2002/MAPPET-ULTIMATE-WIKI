# chroma_trail.js — main() (satır 341)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getPlayer();
    if (!p) return;
    var server = c.getServer();
    recoverAfterBoot(server);

    // Kayan pencere: basili tutulan sag tik her 200 ms'de tekrar gelir,
    // hepsi tek tik sayilir
    var name = p.getName();
    var t = now();
    var lastClick = mappet.get(G_CLICK + name);
    mappet.set(G_CLICK + name, t);
    if (lastClick !== null && lastClick !== undefined && t - Number(lastClick) < CLICK_DEBOUNCE_MS) return;

    recoverPlayer(server, p);

    if (p.isSneaking()) {
        openMenu(c, p);
        return;
    }
    toggleTrail(c, p);
}
```
