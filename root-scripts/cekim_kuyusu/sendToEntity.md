# cekim_kuyusu.js — sendToEntity() (satır 92)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendToEntity(entity, text)
{
    try
    {
        if (typeof entity.send === "function")
        {
            entity.send(text);
        }
    }
    catch (e) {}
}
```
