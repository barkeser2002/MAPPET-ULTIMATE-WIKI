# TelekinesiLal.js — releaseOnly() (satır 354)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function releaseOnly(c, p, forceRestore) {
    var s = loadState();
    var target = findEntityByUuid(c, s.target);
    if (target) unlockHard(target);

    s.active = false;
    s.mode = "idle";
    s.target = "";

    if (forceRestore) {
        restoreDue(c.getWorld(), s, true);
        p.send("\u00a7a[Kisil] Reset: hedef salindi, bloklar geri koyuldu.");
    } else {
        p.send("\u00a7a[Kisil] Hedef salindi. Kirilan bloklar 1 dakika icinde duzelecek.");
    }

    saveState(s);
    if (s.restores.length > 0) c.scheduleScript("kisilLoop", RESTORE_INTERVAL);
}
```
