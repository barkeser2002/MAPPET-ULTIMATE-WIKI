# sez.js — sifirla() (satır 821)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function sifirla(c) {
    setStr("final_tok", "0");
    setStr("final_ts", "0");
    try { var s = c.getSubject(); if (s) mesajGonder(s, "§e[Sezon Finali] Kilit sıfırlandı."); } catch (e) {}
}
```
