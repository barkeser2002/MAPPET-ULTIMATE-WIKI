# teknolojiamasyali.js — robotTargets() (satır 769)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ROBOT AĞI
// ---------------------------------------------------------------------
function robotTargets(st)
{
    if (st.allBots || st.selRobot < 0) return st.robots.slice();

    return st.robots[st.selRobot] ? [st.robots[st.selRobot]] : [];
}
```
