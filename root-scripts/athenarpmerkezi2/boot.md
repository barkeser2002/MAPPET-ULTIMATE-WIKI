# athenarpmerkezi2.js — boot() (satır 2323)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function boot(c)
{
    var p = who(c);

    if (!p) return;

    var st = states(c);
    var name = String(p.getName());
    var unread = unreadCount(st, name);

    if (unread > 0) say(p, "yellow", "Okunmam\u0131\u015f " + unread + " bildirimin var. Athena RP Merkezi'ni a\u00e7.");

    if (isStaff(st, name))
    {
        var sum = deptSummary(allTickets(st), st, name);
        var open = 0, overdue = 0;

        for (var i = 0; i < sum.length; i++)
        {
            open += sum[i].open;
            overdue += sum[i].overdue;
        }

        if (open > 0) say(p, "aqua", "Kuyrukta " + open + " a\u00e7\u0131k talep bekliyor" + (overdue > 0 ? " (" + overdue + " tanesi SLA'y\u0131 a\u015ft\u0131)." : "."));
    }
}
```
