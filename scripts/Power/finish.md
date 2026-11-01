# Power.js — finish() (satır 109)

[← Power.js](index.md) · [← Master](../../wiki.md)

```javascript
function finish(c)
{
    var p = c.getSubject();

    if (p.getName() !== "Ezoic") return;

    var s = p.getStates();

    var clicks = parseInt(s.getString("cps_clicks"));
    var vurusGucu = clicks / 10;

    s.setString("cps_active", "0");

    p.closeUI();

    p.sendTitleDurations(10, 60, 20);
    p.sendTitle("§aGÜÇ TESTİ BİTTİ");
    p.sendSubtitle("§7Vuruş: " + clicks + " §f| §aVuruş Gücü: " + vurusGucu.toFixed(2));
}
```
