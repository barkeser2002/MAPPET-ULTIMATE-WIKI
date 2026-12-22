# athenarpmerkezi2.js — addMsg() (satır 518)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function addMsg(t, author, kind, text, role)
{
    t.m.push({ a: String(author), k: kind, t: nowMs(), x: String(text), r: role || "" });

    // sinir asilirsa ilk (olusturma) mesaji koruyup en eskileri at
    if (t.m.length > CFG.maxMessages) t.m.splice(1, t.m.length - CFG.maxMessages);
}
```
