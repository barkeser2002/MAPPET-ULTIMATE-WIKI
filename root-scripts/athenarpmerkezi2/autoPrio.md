# athenarpmerkezi2.js — autoPrio() (satır 546)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function autoPrio(type, f)
{
    if (type === "report" && f.ihlal === "Taciz / Troll") return "high";
    if (type === "item" && f.kat === "\u00d6zel (\u00fccretli)") return "high";
    if (type === "support" && f.konu === "\u00d6deme / sat\u0131n alma") return "high";

    return "normal";
}
```
