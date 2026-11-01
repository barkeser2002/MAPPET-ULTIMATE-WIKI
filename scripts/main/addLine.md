# main.js — addLine() (satır 194)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
function addLine(s, text) {
    // Uzun satırları kır (yaklaşık 60 karakter)
    var max = 60;
    while (text.length > max) {
        s.convo.push(text.substring(0, max));
        text = "  " + text.substring(max);
    }
    s.convo.push(text);
    if (s.convo.length > 200) s.convo = s.convo.slice(-200);
}
```
