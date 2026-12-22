# athenaarena.js — rolesOf() (satır 228)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- roller / profil
function rolesOf(st, uid, name)
{
    var raw = st.getString(ATH + "r." + uid);
    var arr = (raw === null || raw === undefined || String(raw).length === 0) ? [] : String(raw).split(",");
    var low = String(name).toLowerCase();

    for (var i = 0; i < CFG.owners.length; i++)
    {
        if (String(CFG.owners[i]).toLowerCase() === low && !contains(arr, "admin")) arr.push("admin");
    }

    return arr;
}
```
