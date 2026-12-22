# athenarpmerkezi2.js — detailView() (satır 1474)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](detailView-2.md) · [sonraki](detailView-4.md)

```javascript
    if (handler && !closed)
    {
        var tpls = TEMPLATES[ty.dept] || TEMPLATES.admin;
        var ti = clamp(Math.floor(Number(v.tpl) || 0), 0, tpls.length - 1);
        var tr = col.row(4);

        tr.getCurrent().h(16);
        tr.button("\u015eablon: " + tpls[ti].n).id("t.tplnext").h(16).background(0x1a2447);
        tr.button("\u015eablonu Yaz").id("t.tplfill").w(78).h(16).background(0x0f766e);
    }

    if (!closed && canWrite)
    {
        var rr = col.row(4);

        rr.getCurrent().h(20);
        rr.button("Yan\u0131tla").id("t.reply").h(20).background(0x00a152);

        if (handler) rr.button("Dahili Not").id("t.note").w(80).h(20).background(0x6d28d9);
    }

    // isleyici eylemleri
    if (handler && !closed)
    {
        var staff = deptStaff(st, ty.dept);
        var ai = clamp(Math.floor(Number(v.asg) || 0), 0, Math.max(0, staff.length - 1));
        var r1 = col.row(4);

        r1.getCurrent().h(18);

        if (!t.as || (lower(t.as) !== lower(name))) r1.button("\u00dcstlen").id("t.claim").h(18).background(0x1d4ed8);

        r1.button("Beklet").id("t.wait").h(18).background(0x7c3aed);
        r1.button("\u00c7\u00f6z").id("t.done").h(18).background(0x16a34a);
        r1.button("Reddet").id("t.rej").h(18).background(0xdc2626);

        var r2 = col.row(4);

        r2.getCurrent().h(18);
        r2.button("\u00d6ncelik: " + PRIO_INFO[t.pr].name).id("t.prio").h(18).background(0x37474f);

        if (staff.length > 0)
        {
            r2.button("Devret: " + clip(staff[ai], 12)).id("t.asgnext").h(18).background(0x1a2447);
            r2.button("Devret").id("t.asgdo").w(52).h(18).background(0x1d4ed8);
        }
```
