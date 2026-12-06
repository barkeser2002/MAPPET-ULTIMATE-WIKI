# codemanmarketyonetimpaneli.js — yetkiliMi() (satır 82)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
// OP kontrolu: Mappet'te isOperator yok; Minecraft oyuncusunun komut yetkisine bakilir.
function yetkiliMi(p) {
    var a = ad(p).toLowerCase();
    for (var i = 0; i < YETKILILER.length; i++) if (String(YETKILILER[i]).toLowerCase() === a) return true;
    try {
        var mp = p.getMinecraftPlayer();
        if (typeof mp.canUseCommand === "function") return !!mp.canUseCommand(2, "mp"); // gelistirme ortami
        return !!mp.func_70003_b(2, "mp"); // normal oyun (obfuscated isim)
    } catch (e) {}
    return false;
}
```
