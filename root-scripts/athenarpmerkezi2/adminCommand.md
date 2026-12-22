# athenarpmerkezi2.js — adminCommand() (satır 2217)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](adminCommand-2.md)

```javascript
// ---------------------------------------------------------------- yonetim komutlari
function adminCommand(c, p, st, name, v, last)
{
    if (!isAdminOf(st, name))
    {
        bad(p, "Bu i\u015flem i\u00e7in yetkin yok.");

        return;
    }

    if (last.indexOf("a.tab.") === 0)
    {
        v.atab = last.substring(6);
        v.apage = 0;
    }
    else if (last === "a.prev")
    {
        v.apage = Math.max(0, v.apage - 1);
    }
    else if (last === "a.next")
    {
        v.apage = v.apage + 1;
    }
    else if (last === "a.rolecycle")
    {
        v.roleidx = ((Math.floor(Number(v.roleidx) || 0)) + 1) % ROLE_KEYS.length;
    }
    else if (last === "a.role_add")
    {
        var target = clean(v.rolename, 24).replace(/\s+/g, "");
        var role = ROLE_KEYS[clamp(Math.floor(Number(v.roleidx) || 0), 0, ROLE_KEYS.length - 1)];

        if (target.length < 2)
        {
            bad(p, "Ge\u00e7erli bir oyuncu ad\u0131 yaz.");
        }
        else if (hasRole(st, target, role))
        {
            bad(p, target + " zaten " + ROLE_INFO[role].name + ".");
        }
        else
        {
            setRole(st, target, role, true);
            audit(st, name, "Rol verdi: " + target + " -> " + ROLE_INFO[role].name);
            notify(c, target, "Sana yeni bir rol verildi: " + ROLE_INFO[role].name, 0, "green");
            good(p, target + " art\u0131k " + ROLE_INFO[role].name + ".");
            v.rolename = "";
        }
    }
    else if (last.indexOf("a.rm.") === 0)
    {
        var rest = last.substring(5);
        var dot = rest.indexOf(".");
        var rr = rest.substring(0, dot);
        var rn = rest.substring(dot + 1);
```
