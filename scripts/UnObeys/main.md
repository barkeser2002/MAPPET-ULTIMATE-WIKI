# UnObeys.js — main() (satır 1)

[← UnObeys.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var s = c.getSubject();
    s.unlockPosition();
    s.unlockRotation();
    s.getStates().setString("obey_pitch", "0");
    c.executeCommand("mp event trigger " + s.getName() + " obeys");
}
```
