# havalinis.js — main() (satır 54)

[← havalinis.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------------
// TRIGGER GIRISI (skill menu / custom item her tetiklediginde 1 kez calisir)
// ---------------------------------------------------------------------------
function main(c) {
    var p = c.getSubject();
    if (p === null || !p.isPlayer()) return;

    // Cooldown (oyuncu state'i, ms cinsinden)
    var now = new Date().getTime();
    try {
        var until = p.getStates().getNumber("gua_tb_cd");
        if (until > now) {
            p.sendActionBar("\u00a77Toprak B\u00fckme bekleme: " + Math.ceil((until - now) / 1000) + " sn");
            return;
        }
    } catch (e) {}

    var job = toprakBuk(c.getWorld(), p);
    if (job === null) return;

    try { p.getStates().setNumber("gua_tb_cd", now + CFG.COOLDOWN_TICKS * 50); } catch (e) {}

    c.setValue("gua_job", job);
    c.scheduleScript("guaRestore", CFG.RESTORE_TICKS);
}
```
