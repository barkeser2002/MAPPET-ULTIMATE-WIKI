# athenarpmerkezi2.js — getView() (satır 1055)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function getView(name)
{
    var v = {
        nav: "home", page: 0, fq: "act", ft: "all", search: "", sort: "prio", tid: 0,
        ntype: "", form: {}, rep: "", tpl: 0, asg: 0, atab: "roles", rolename: "", roleidx: 0, apage: 0
    };
    var raw = mappet.get("ath.v." + name);

    if (raw !== null && raw !== undefined)
    {
        try
        {
            var o = JSON.parse(String(raw));

            for (var k in o) v[k] = o[k];
        }
        catch (e) {}
    }

    return v;
}
```
