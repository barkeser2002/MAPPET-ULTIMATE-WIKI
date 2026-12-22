# thevoidalan.js — komut() (satır 32)

[← thevoidalan.js](index.md) · [← Master](../../wiki.md)

```javascript
// Komutu çalıştırır (hangi yöntem varsa onu kullanır)
function komut(c, cmd)
{
    try { c.executeCommand(cmd); return; } catch (e1) {}
    try { c.getServer().executeCommand(cmd); return; } catch (e2) {}

    mappet.getLogger().error("regional_invader komut calistirilamadi: " + cmd);
}
```
