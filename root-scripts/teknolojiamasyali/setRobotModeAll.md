# teknolojiamasyali.js — setRobotModeAll() (satır 1646)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function setRobotModeAll(c, s, st, mode, label)
{
    var keep = st.allBots;

    st.allBots = true;

    var msg = setRobotMode(c, s, st, mode, label);

    st.allBots = keep;

    return msg;
}
```
