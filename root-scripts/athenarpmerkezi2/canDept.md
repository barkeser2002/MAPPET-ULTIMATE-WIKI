# athenarpmerkezi2.js — canDept() (satır 283)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bir departmandaki talepleri isleyebilir mi? (yonetici her seyi isler)
function canDept(st, name, dept)
{
    var r = rolesOf(st, name);

    return r.indexOf("admin") >= 0 || r.indexOf(dept) >= 0;
}
```
