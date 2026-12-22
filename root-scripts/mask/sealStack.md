# mask.js — sealStack() (satır 417)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- muhurleme
function sealStack(st, stack, name, byName, glint, unbreakable)
{
    var copy = stack.copy();

    copy.setCount(1);

    var d = copy.hasData() ? copy.getData() : mappet.createCompound();
    var flags = 0;

    d.setInt(TAG, 1);
    d.setString(TAG + "By", byName);

    if (glint)
    {
        try
        {
            var g = mappet.createCompound("{ench:[{id:0s,lvl:1s}]}");

            d.setList("ench", g.getList("ench"));
            flags += 1;
        }
        catch (e) {}
    }

    if (unbreakable) flags += 4;

    if (flags) d.setInt("HideFlags", flags);

    copy.setData(d);
    copy.setDisplayName(name);
    copy.addLore("");
    copy.addLore(mappet.style("dark_purple", "bold") + "Efsane G\u00fc\u00e7: Hi\u00e7bir Y\u00fcz");
    copy.addLore(mappet.style("gray") + "Bu maskeyi takan ki\u015fi GRAND MASTER'\u0131n g\u00f6z\u00fcnden kaybolur.");
    copy.addLore(mappet.style("gray") + "Takan ki\u015fi GRAND MASTER'\u0131 " + cfgGet(st).stun + " saniyeli\u011fine \u00e7arpt\u0131rabilir.");
    copy.addLore(mappet.style("dark_gray") + "Kaleyi korur, y\u00fcceli\u011fi korur.");

    if (unbreakable) copy.setUnbreakable(true);

    return copy;
}
```
