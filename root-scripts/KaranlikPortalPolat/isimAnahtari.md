# KaranlikPortalPolat.js — isimAnahtari() (satır 934)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// İsmi karşılaştırmak için sadeleştirir: küçük harf, Türkçe karakter yok, boşluk/noktalama yok
function isimAnahtari(metin)
{
    var harita = {
        "\u00e7": "c", "\u00c7": "c", "\u011f": "g", "\u011e": "g",
        "\u0131": "i", "\u0130": "i", "\u00f6": "o", "\u00d6": "o",
        "\u015f": "s", "\u015e": "s", "\u00fc": "u", "\u00dc": "u"
    };
    var s = String(metin);
    var out = "";

    for (var i = 0; i < s.length; i++)
    {
        var ch = s.charAt(i);

        out += (harita[ch] !== undefined) ? harita[ch] : ch;
    }

    return out.toLowerCase().replace(/[^a-z0-9]/g, "");
}
```
