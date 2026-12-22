# teknolojiamasyali.js — releaseRobot() (satır 827)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function releaseRobot(r)
{
    r.e.executeCommand("tag @s remove tech_hacked");
    r.e.setAIEnabled(true);
    r.e.clearEntityPatrols();
}
```
