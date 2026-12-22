# athenarpmerkezi2.js — ticketCommand() (satır 2076)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ticketCommand-2.md)

```javascript
// ---------------------------------------------------------------- talep komutlari
function ticketCommand(c, p, st, name, v, act)
{
    var t = getTicket(st, v.tid);

    if (!t)
    {
        bad(p, "Talep bulunamad\u0131.");
        v.tid = 0;

        return;
    }

    var dept = TYPES[t.ty].dept;
    var tpls = TEMPLATES[dept] || TEMPLATES.admin;
    var staff = deptStaff(st, dept);
    var r;

    if (act === "tplnext")
    {
        v.tpl = ((Math.floor(Number(v.tpl) || 0)) + 1) % tpls.length;

        return;
    }

    if (act === "tplfill")
    {
        if (canHandle(st, name, t)) v.rep = tpls[clamp(Math.floor(Number(v.tpl) || 0), 0, tpls.length - 1)].x;

        return;
    }

    if (act === "asgnext")
    {
        if (staff.length > 0) v.asg = ((Math.floor(Number(v.asg) || 0)) + 1) % staff.length;

        return;
    }

    if (act === "tp")
    {
        var cs = t.f.konum ? normCoords(t.f.konum) : null;

        if (!canHandle(st, name, t) || t.ty !== "build") bad(p, "Bu i\u015flem i\u00e7in yetkin yok.");
        else if (cs === null) bad(p, "Talepte ge\u00e7erli koordinat yok.");
        else
        {
            var xyz = cs.split(" ");

            p.setPosition(parseFloat(xyz[0]), parseFloat(xyz[1]), parseFloat(xyz[2]));
            good(p, "I\u015f\u0131nland\u0131n: " + cs);
        }

        return;
    }

    if (act.indexOf("rate.") === 0)
    {
        r = ticketAct(c, p, t.id, "rate", { n: parseInt(act.substring(5), 10) });
    }
    else if (act === "prio")
    {
        var pi = PRIO_KEYS.indexOf(t.pr);
```
