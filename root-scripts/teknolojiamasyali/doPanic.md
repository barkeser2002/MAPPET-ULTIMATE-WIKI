# teknolojiamasyali.js — doPanic() (satır 1157)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ACİL DURUM / DOST
// ---------------------------------------------------------------------
function doPanic(c, s, st)
{
    var n = 0;
    var i;

    for (i = 0; i < st.nodes.length; i++)
    {
        if (st.nodes[i].dim === s.getDimension()) { st.nodes[i].task = null; setPower(s, st.nodes[i], false); n++; }
    }

    var tagged = toArr(c.getServer().getEntities("@e[tag=tech_hacked]"));

    for (i = 0; i < tagged.length; i++)
    {
        tagged[i].setAIEnabled(true);
        tagged[i].clearEntityPatrols();
        tagged[i].executeCommand("tag @s remove tech_hacked");
        n++;
    }

    for (i = 0; i < empLocks.length; i++) empLocks[i].e.setAIEnabled(empLocks[i].ai);

    empLocks = [];
    glitches = [];
    st.robots = [];
    st.hack = null;

    return "Acil serbest bırakma: " + n + " sistem/robot sıfırlandı.";
}
```
