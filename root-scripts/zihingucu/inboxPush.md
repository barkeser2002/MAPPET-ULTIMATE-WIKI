# zihingucu.js — inboxPush() (satır 1229)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- sessiz iletisim
function inboxPush(name, from, text)
{
    var box = jget("mz.inbox." + name) || [];

    box.push({ f: from, t: text });

    while (box.length > 5) box.shift();

    jset("mz.inbox." + name, box);
    mappet.set("mz.last." + name, from);
}
```
