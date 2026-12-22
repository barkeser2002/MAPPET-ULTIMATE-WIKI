# teknolojiamasyali.js — title() (satır 141)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function title(e, text, sub, color)
{
    e.executeCommand("title @s times 6 30 10");
    e.executeCommand('title @s subtitle {"text":"' + sub + '","color":"gray","italic":true}');
    e.executeCommand('title @s title {"text":"' + text + '","color":"' + color + '","bold":true}');
}
```
