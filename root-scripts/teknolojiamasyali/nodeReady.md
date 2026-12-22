# teknolojiamasyali.js — nodeReady() (satır 646)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function nodeReady(c, s, st, node)
{
    if (!node) return "Listeden bir sistem seç.";
    if (node.dim !== s.getDimension()) return "Sistem farklı bir boyutta.";
    if (!nodeOnline(s.getWorld(), node)) return node.name + " çevrimdışı (yüklü olmayan alan veya yok edildi).";

    return "";
}
```
