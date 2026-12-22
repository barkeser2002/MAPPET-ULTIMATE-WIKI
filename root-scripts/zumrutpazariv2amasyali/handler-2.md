# zumrutpazariv2amasyali.js — handler() (satır 1108)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](handler.md) · [sonraki](handler-3.md)

```javascript
        v.page = 0;
        v.confirm = 0;
    }
    else if (last === "clear")
    {
        v.search = "";
        v.cat = "all";
        v.page = 0;
        v.confirm = 0;
    }
    else if (last === "sort")
    {
        v.sort = v.sort === "new" ? "cheap" : (v.sort === "cheap" ? "exp" : (v.sort === "exp" ? "unit" : "new"));
        v.page = 0;
    }
    else if (last === "prev") { v.page = Math.max(0, v.page - 1); v.confirm = 0; }
    else if (last === "next") { v.page = v.page + 1; v.confirm = 0; }
    else if (last.indexOf("hf.") === 0) { v.hf = last.substring(3); v.hp = 0; v.hc = 0; }
    else if (last === "hprev") { v.hp = Math.max(0, v.hp - 1); v.hc = 0; }
    else if (last === "hnext") { v.hp = v.hp + 1; v.hc = 0; }
    else if (last === "hclear") v.hc = 1;
    else if (last === "hclear_no") v.hc = 0;
    else if (last === "hclear_ok")
    {
        c.getServer().getStates().reset("market.h." + String(p.getUniqueId()));
        v.hc = 0;
        v.hp = 0;
        toast(v, p, res(true, "Ge\u00e7mi\u015f temizlendi. \u0130statistikler korundu."));
    }
    else if (last.indexOf("buy.") === 0) v.confirm = parseInt(last.substring(4), 10);
    else if (last === "no") v.confirm = 0;
    else if (last.indexOf("ok.") === 0)
    {
        toast(v, p, doBuy(c, p, parseInt(last.substring(3), 10)));
        v.confirm = 0;
    }
    else if (last.indexOf("adm.") === 0)
    {
        toast(v, p, doAdminRemove(c, p, parseInt(last.substring(4), 10)));
    }
    else if (last.indexOf("cancel.") === 0)
    {
        toast(v, p, doCancel(c, p, parseInt(last.substring(7), 10)));
    }
    else if (last.indexOf("feat.") === 0) v.fc = parseInt(last.substring(5), 10);
```
