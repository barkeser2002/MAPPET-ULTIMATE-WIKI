# Darklord.js — getHeldItem() (satır 3508)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function getHeldItem(c, p)
{
    var keys = ["item", "stack", "item_stack", "held_item", "held", "mainhand"];
    for (var i = 0; i < keys.length; i++)
    {
        try
        {
            var value = c.getValue(keys[i]);
            if (value) return value;
        }
        catch (e1) {}
    }

    var methods = [
        "getHeldItem",
        "getMainHandItem",
        "getHeldItemMainhand",
        "getHeldItemMainHand",
        "getItemInMainHand",
        "getHeldStack"
    ];

    for (var j = 0; j < methods.length; j++)
    {
        try
        {
            if (p && p[methods[j]])
            {
                var item = p[methods[j]]();
                if (item) return item;
            }
        }
        catch (e2) {}
    }

    var mc = mcPlayerOf(p);
    var mcMethods = ["getHeldItemMainhand", "func_184614_ca"];

    for (var k = 0; k < mcMethods.length; k++)
    {
        try
        {
            if (mc && mc[mcMethods[k]])
            {
                var stack = mc[mcMethods[k]]();
                if (stack) return stack;
            }
        }
        catch (e3) {}
    }

    return null;
}
```
