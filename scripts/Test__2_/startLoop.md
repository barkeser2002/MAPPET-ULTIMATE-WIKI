# Test (2).js — startLoop() (satır 446)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function startLoop(c) {
    var runId = nowMs();
    mappet.set(RUN_KEY, runId);
    c.setValue("lal_run_id", runId);
    c.scheduleScript("lalLoop", 1);
}
```
