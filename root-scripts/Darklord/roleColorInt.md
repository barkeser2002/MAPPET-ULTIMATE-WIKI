# Darklord.js — roleColorInt() (satır 650)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function roleColorInt(role)
{
    if (!role) return C_TEXT;
    if (role.id === "bloodbound") return C_RED;
    if (role.id === "crimsonshade") return 0xFFFF3A3A;
    if (role.id === "bloodbearer") return C_PURPLE;
    if (role.id === GENERAL_TARGET_ID) return C_RED;
    return C_TEXT;
}
```
