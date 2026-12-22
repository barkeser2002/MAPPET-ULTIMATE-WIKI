# teknolojiamasyali.js — doReleaseRobots() (satır 834)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doReleaseRobots(c, s, st)
{
    var list = robotTargets(st);

    if (list.length === 0) return "Serbest bırakılacak robot yok.";

    for (var i = 0; i < list.length; i++)
    {
        releaseRobot(list[i]);
        st.robots.splice(st.robots.indexOf(list[i]), 1);
    }

    st.selRobot = -1;

    return list.length + " robot serbest bırakıldı.";
}
```
