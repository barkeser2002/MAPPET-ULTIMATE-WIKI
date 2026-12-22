# teknolojiamasyali.js — getS() (satır 65)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function getS(name)
{
    if (!S[name])
    {
        S[name] = {
            opts: { players: true, mobs: true, energy: true, skill: 2 }, allies: {}, energy: MAX_ENERGY,
            page: "tara", scr: 8, emr: 8, emd: 6, allBots: false,
            found: [], flabels: [], selFound: -1, nodes: [], nlabels: [], selNode: -1, robots: [], rlabels: [], selRobot: -1,
            targets: [], tlabels: [], sel: null, hack: null, note: "", uiOpen: false, owner: name
        };
    }

    return S[name];
}
```
