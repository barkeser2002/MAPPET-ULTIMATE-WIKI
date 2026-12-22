# lokipaket.js — animasyonZorla() (satır 408)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// ANIM_ZORLA icin: Animates:1b, Interp, Fn dayatir, Animation'daki diger anahtarlari korur
function animasyonZorla(snbt, kayit)
{
    var k = kokBol(snbt);

    if (k === null) return String(snbt);

    var ayar = "Animates:1b,Interp:" + ANIM_INTERP + (ANIM_FN !== "" ? ",Fn:\"" + ANIM_FN + "\"" : "");
    var kalan = "";

    if (kayit !== "")
    {
        var ic = kayit.substring(kayit.indexOf("{") + 1, kayit.lastIndexOf("}"));

        kalan = ic.replace(/(^|,)(Animates|Interp|Fn):("[^"]*"|[^,}]*)/g, "$1").replace(/^,+|,+$/g, "").replace(/,,+/g, ",");
    }

    return animasyonKoru(snbt, "Animation:{" + ayar + (kalan !== "" ? "," + kalan : "") + "}");
}
```
