# NPCPolat.js — metinTemizle() (satır 1202)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Küçük harfe çevirir, Türkçe karakterleri sadeleştirir, noktalama atar, tekrar eden harfleri tek yapar
function metinTemizle(m)
{
    var s = String(m);
    var harita = {
        "\u00e7": "c", "\u00c7": "c", "\u011f": "g", "\u011e": "g",
        "\u0131": "i", "\u0130": "i", "\u00f6": "o", "\u00d6": "o",
        "\u015f": "s", "\u015e": "s", "\u00fc": "u", "\u00dc": "u",
        "\u00e2": "a", "\u00c2": "a", "\u00ee": "i", "\u00ce": "i",
        "\u00fb": "u", "\u00db": "u"
    };
    var out = "";

    for (var i = 0; i < s.length; i++)
    {
        var ch = s.charAt(i);

        out += (harita[ch] !== undefined) ? harita[ch] : ch;
    }

    out = out.toLowerCase();
    out = out.replace(/[^a-z0-9]+/g, " ");
    out = out.replace(/(.)\1+/g, "$1");

    return out.replace(/\s+/g, " ").trim();
}
```
