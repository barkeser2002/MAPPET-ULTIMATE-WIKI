# knullarmy.js — title() (satır 161)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function title(e, text, sub, color)
{
    e.executeCommand("title @s times 10 50 15");
    e.executeCommand('title @s subtitle {"text":"' + sub + '","color":"gray","italic":true}');
    e.executeCommand('title @s title {"text":"' + text + '","color":"' + color + '","bold":true}');
}
```
