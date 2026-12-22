# zihingucu.js — itemKind() (satır 639)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- zihin okuma: niyet analizi
function itemKind(e)
{
    try
    {
        var s = e.getMainItem();

        if (!s || s.isEmpty()) return { kind: "bos", name: "bo\u015f el" };

        var id = String(s.getItem().getId()).toLowerCase();
        var name = String(s.getDisplayName());

        if (id.indexOf("bow") >= 0 || id.indexOf("gun") >= 0 || id.indexOf("rifle") >= 0 || id.indexOf("pistol") >= 0) return { kind: "menzilli", name: name };
        if (id.indexOf("wand") >= 0 || id.indexOf("staff") >= 0 || id.indexOf("book") >= 0 || id.indexOf("spell") >= 0 || id.indexOf("scroll") >= 0) return { kind: "buyu", name: name };
        if (id.indexOf("sword") >= 0 || id.indexOf("axe") >= 0 || id.indexOf("blade") >= 0 || id.indexOf("dagger") >= 0 || id.indexOf("hammer") >= 0) return { kind: "yakin", name: name };

        return { kind: "diger", name: name };
    }
    catch (err)
    {
        return { kind: "bos", name: "?" };
    }
}
```
