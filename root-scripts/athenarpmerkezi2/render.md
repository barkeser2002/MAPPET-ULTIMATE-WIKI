# athenarpmerkezi2.js — render() (satır 1168)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](render-2.md)

```javascript
// ---------------------------------------------------------------- ana cizim
function render(c, p)
{
    var st = states(c);
    var name = String(p.getName());
    var v = getView(name);
    var all = allTickets(st);
    var staff = isStaff(st, name);
    var admin = isAdminOf(st, name);
    var unread = unreadCount(st, name);
    var types = handledTypes(st, name);
    var queueOpen = 0;
    var i;

    for (i = 0; i < all.length; i++)
    {
        if (all[i].st === "open" && types.indexOf(all[i].ty) >= 0) queueOpen++;
    }

    if (v.nav === "queue" && !staff) v.nav = "home";
    if (v.nav === "admin" && !admin) v.nav = "home";

    var nav = [
        { id: "home", n: "Ana Sayfa" },
        { id: "new", n: "Yeni Talep" },
        { id: "mine", n: "Taleplerim" },
        { id: "inbox", n: "Bildirimler" + (unread > 0 ? " (" + unread + ")" : "") }
    ];

    if (staff) nav.push({ id: "queue", n: "Kuyruk" + (queueOpen > 0 ? " (" + queueOpen + ")" : "") });
    if (admin) nav.push({ id: "admin", n: "Y\u00f6netim" });

    var ui = mappet.createUI(c, "athenaHandler").background();

    // --- arka plan
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);
```
