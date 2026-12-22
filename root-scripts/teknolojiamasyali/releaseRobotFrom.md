# teknolojiamasyali.js — releaseRobotFrom() (satır 537)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function releaseRobotFrom(st, uid)
{
    for (var i = st.robots.length - 1; i >= 0; i--)
    {
        if (st.robots[i].uid === uid) st.robots.splice(i, 1);
    }
}
```
