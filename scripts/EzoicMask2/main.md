# EzoicMask2.js — main() (satır 171)

[← EzoicMask2.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var state = mappet.get(STATE_KEY);
    if (state != null && state.aktif)
    {
        c.getSubject().send("Zaten AKTIF");
        return;
    }

    var runId = new Date().getTime();
    mappet.set(STATE_KEY, { aktif: true, runId: runId, maskliler: {} });
    loop(c, runId);
    c.getSubject().send("AKTIF");
}
```
