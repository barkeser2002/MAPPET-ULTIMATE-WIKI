# knullarmy.js — panel() (satır 289)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function panel(c)
{
    var s = c.getSubject();
    var a = getArmy(s.getName());
    var last = s.getUIContext().getLast();
    var msg = "";

    if (last === "call6") msg = callArmy(c, s, a, 6);
    else if (last === "call12") msg = callArmy(c, s, a, 12);
    else if (last === "call20") msg = callArmy(c, s, a, 20);
    else if (last === "dragon") msg = startDragon(c, s, a);
    else if (last === "follow") msg = setMode(a, "follow", "[7Ordu seni takip ediyor.");
    else if (last === "hold") msg = setMode(a, "hold", "[7Ordu pozisyonunu tutuyor.");
    else if (last === "charge") msg = setMode(a, "charge", "[4Ordu saldırıyor!");
    else if (last === "focus") msg = focusTarget(c, s, a);
    else if (last === "ally") msg = toggleAlly(c, s, a);
    else if (last === "dark") msg = darkness(c, s, a);
    else if (last === "disband") msg = disband(c, s, a);

    s.getUIContext().get("info").label(info(c, s));
    if (msg !== "") s.getUIContext().get("status").label(msg);
}
```
