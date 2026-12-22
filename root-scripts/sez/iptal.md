# sez.js — iptal() (satır 814)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function iptal(c) {
    setStr("final_tok", "0");
    try {
        var s = c.getSubject();
        if (s) mesajGonder(s, "§e[Sezon Finali] İptal edildi. Oyuncular bir sonraki tick'te eski yerlerine döner.");
    } catch (e) {}
}
```
