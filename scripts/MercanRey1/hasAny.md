# MercanRey1.js — hasAny() (satır 211)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function hasAny(text, words)
{
    for (var i = 0; i < words.length; i++)
    {
        if (text.indexOf(words[i]) >= 0)
        {
            return true;
        }
    }

    return false;
}
```
