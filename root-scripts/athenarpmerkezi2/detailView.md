# athenarpmerkezi2.js — detailView() (satır 1474)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](detailView-2.md)

```javascript
// ---------------------------------------------------------------- talep detayi
function detailView(col, c, v, all, name)
{
    var st = states(c);
    var t = findTicket(all, v.tid);
    var i;

    if (!t) { v.tid = 0; emptyNote(col, "Talep bulunamad\u0131."); return; }

    // yetki kontrolu arayuzde de yapilir (asil kontrol ticketAct icindedir)
    if (!canView(st, name, t))
    {
        v.tid = 0;
        emptyNote(col, "Bu talebe eri\u015fimin yok.");

        return;
    }

    var handler = canHandle(st, name, t);
    var creator = isCreator(name, t);
    var closed = isClosedT(t);
    var ty = TYPES[t.ty];
    var top = col.row(4);

    top.getCurrent().h(18);
    top.button("Geri").id("back").w(44).h(18).background(0x3a3a4a);
    top.label(clip(safe(ticketTitle(t)), 34)).h(18).color(TH.gold).labelAnchor(0, 0.5);
    chip(top, STATUS[t.st].name, STATUS[t.st].color, 70);

    var meta = col.row(4);

    meta.getCurrent().h(12);
    meta.label("#" + t.id + " \u2022 " + ty.short + " \u2022 " + safe(t.by) + " \u2022 " + ago(t.c)).h(12).color(TH.mute).labelAnchor(0, 0.5);
    chip(meta, PRIO_INFO[t.pr].name, PRIO_INFO[t.pr].color, 54);

    col.label(ty.name + (t.as ? " \u2022 Atanan: " + safe(t.as) : " \u2022 Hen\u00fcz atanmad\u0131")).h(10).color(TH.mute);

    // alanlar
    var ft = "";

    for (i = 0; i < ty.fields.length; i++)
    {
        var fd = ty.fields[i];
        var fv = t.f[fd.k];

        if (fv === undefined || fv === "") continue;

        ft += fd.l + ": " + safe(fv) + "\n";
    }

    ft = ft.replace(/\n$/, "");
    col.text(ft).h(textHeight(ft, 330)).color(TH.text, false);
```
