# Titanpoweramasyali.js — card() (satır 320)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function card(col, lines, bg)
{
    for (var i = 0; i < lines.length; i++)
    {
        col.label(String(lines[i][0])).h(12).color(lines[i][1] === undefined ? 0xcfd8dc : lines[i][1]).background(bg === undefined ? C(0x55, 0x14202c) : bg);
    }
}
```
