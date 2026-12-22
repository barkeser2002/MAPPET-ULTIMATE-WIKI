# KaranlikPortalPolat.js — hedefleriAl() (satır 190)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun menüde göreceği tüm butonlar: hazır + genel + KENDİ kişisel butonları
function hedefleriAl(c, p)
{
    var l = VARSAYILAN.concat(ozelButonlar(c));

    if (p)
    {
        var k = kisiselButonlar(p);

        for (var i = 0; i < k.length; i++) l.push({ ad: k[i].ad, komut: k[i].komut, kisisel: true });
    }

    return l.slice(0, MAKS_BUTON);
}
```
