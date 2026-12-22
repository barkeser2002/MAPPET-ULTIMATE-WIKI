# athenarpmerkezi2.js — newView() (satır 1330)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](newView-2.md)

```javascript
// ---------------------------------------------------------------- yeni talep
function newView(col, c, p, st, v, name)
{
    var i;

    if (!v.ntype || !TYPES[v.ntype])
    {
        head(col, "Yeni Talep", "Ne t\u00fcr bir talep a\u00e7mak istiyorsun?");

        for (i = 0; i < TYPE_KEYS.length; i++)
        {
            var ty = TYPES[TYPE_KEYS[i]];
            var row = col.row(6);

            row.getCurrent().h(40);

            var info = row.column(1);

            info.label(ty.name).h(12).color(ty.color);
            info.text(ty.desc).h(26).color(TH.mute, false);

            row.button("Se\u00e7").id("ntype." + TYPE_KEYS[i]).w(48).h(40).background(0x1d4ed8);
        }

        return;
    }

    var tdef = TYPES[v.ntype];
    var top = col.row(4);

    top.getCurrent().h(18);
    top.button("Geri").id("nback").w(44).h(18).background(0x3a3a4a);
    top.label(tdef.name).h(18).color(tdef.color).labelAnchor(0, 0.5);

    var cd = Math.ceil((CFG.cooldownSec * 1000 - (nowMs() - st.getNumber("athena.cd." + lower(name)))) / 1000);

    if (cd > 0) col.label("Bekleme s\u00fcresi: " + cd + " sn sonra g\u00f6nderebilirsin.").h(10).color(TH.warn);

    for (i = 0; i < tdef.fields.length; i++)
    {
        var fd = tdef.fields[i];
        var val = v.form[fd.k];

        col.label(fd.l + (fd.req ? " *" : "")).h(10).color(TH.mute);
```
