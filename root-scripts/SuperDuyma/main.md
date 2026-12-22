# SuperDuyma.js — main() (satır 28)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// GIRIS
// ============================================================================
function main(c) {
    var p = oyuncuAl(c);
    if (!p) return;

    var msg = null;
    try { msg = c.getValue("message"); } catch (e0) {}

    if (msg) {
        // Chat modu: "duyma" yazarsa ac/kapa, baska her mesaj dinleyicilere iletilir
        if (normalize(String(msg)) === "duyma") {
            try { if (c.cancel) c.cancel(); } catch (e1) {}
            duymaAcKapa(p);
            return;
        }
        mesajiIlet(c, p, String(msg));
        return;
    }

    // Tus/ability ile tetiklendi: ac/kapa
    duymaAcKapa(p);
}
```
