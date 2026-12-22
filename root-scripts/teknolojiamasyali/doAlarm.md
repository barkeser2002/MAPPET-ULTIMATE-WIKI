# teknolojiamasyali.js — doAlarm() (satır 1026)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doAlarm(c, s, st)
{
    var e = getTarget(c, s, st);

    if (e === null) return "Hedef yok. Listeden seç ya da hedefe bakarak paneli aç.";
    if (!spend(st, 8)) return noEnergy(8, st);

    glitches.push({ kind: "alarm", owner: s.getName(), name: e.getName(), player: e.isPlayer(), e: e, until: gt + 100, t: 0 });

    if (e.isPlayer()) title(e, "GÜVENLİK İHLALİ", "Cihazın tehlikede. Bağlantı izleniyor.", "red");

    return "Sahte alarm gönderildi: " + e.getName();
}
```
