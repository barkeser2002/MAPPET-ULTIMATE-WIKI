# MercanRey1.js — hasTag() (satır 458)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function hasTag(tags, tag)
{
    for (var i = 0; i < tags.length; i++)
    {
        if (tags[i] === tag)
        {
            return true;
        }
    }

    return false;
}
```
