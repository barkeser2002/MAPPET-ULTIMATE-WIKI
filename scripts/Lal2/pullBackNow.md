# Lal2.js — pullBackNow() (satır 427)

[← Lal2.js](index.md) · [← Master](../../wiki.md)

```javascript
function pullBackNow(c, p) {
    if (String(mappet.get(STATE_KEY)) !== "1") {
        p.send("\u00a7e[Kapla] Aktif yayilim yok.");
        return;
    }

    var phase = String(mappet.get(PHASE_KEY) || "idle");
    if (phase === "restoring") {
        p.send("\u00a7e[Kapla] Zaten geri cekiliyor.");
        return;
    }

    mappet.set(PULL_KEY, "1");
    p.send("\u00a7e[Kapla] Geri cekme istegi verildi. Aktif dalga kendi kaydiyla topluyor.");
}
```
