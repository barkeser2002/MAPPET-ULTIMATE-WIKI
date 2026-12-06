# dovus.js — iptal() (satır 1103)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function iptal(c) {
    var p = c.getSubject();
    if (!p) return;
    try { p.getStates().setNumber("dv_tok", 0); p.getStates().setNumber("dv_aktif", 0); } catch (e) {}
    try { p.send("§e[Dövüş] İptal komutu gönderildi, bir sonraki tick'te herkes serbest kalır."); } catch (e2) {}
    // Yakındaki oyuncuların da kilidini aç
    try {
        var q = pos(p), L = c.getWorld().getEntities(q.x, q.y, q.z, 40);
        for (var i = 0; i < L.size(); i++) { var e = L.get(i); if (e && e.isPlayer()) { e.getStates().setNumber("dv_tok", 0); e.getStates().setNumber("dv_aktif", 0); } }
    } catch (e3) {}
}
```
