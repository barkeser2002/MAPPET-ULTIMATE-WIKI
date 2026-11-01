# MercanRey2.js — detectItemRules() (satır 491)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function detectItemRules(text)
{
    var result = [];

    for (var i = 0; i < ITEM_RULES.length; i++)
    {
        if (hasAny(text, ITEM_RULES[i].words))
        {
            result.push(ITEM_RULES[i].kind + ": " + ITEM_RULES[i].note);
        }
    }

    return result;
}
```
