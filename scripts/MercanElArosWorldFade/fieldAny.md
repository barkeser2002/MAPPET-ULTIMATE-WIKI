# MercanElArosWorldFade.js — fieldAny() (satır 68)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function fieldAny(object, names)
{
    for (var i = 0; i < names.length; i++)
    {
        try
        {
            var value = object[names[i]];

            if (value != null)
            {
                return value;
            }
        }
        catch (e)
        {}
    }

    var cls = object.getClass();

    while (cls != null)
    {
        for (var n = 0; n < names.length; n++)
        {
            try
            {
                var field = cls.getDeclaredField(names[n]);

                field.setAccessible(true);
                return field.get(object);
            }
            catch (e)
            {}
        }

        cls = cls.getSuperclass();
    }

    throw "Field bulunamadi: " + names.join("/");
}
```
