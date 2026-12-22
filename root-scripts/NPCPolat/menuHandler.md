# NPCPolat.js — menuHandler() (satır 1658)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function menuHandler(c)
{
    if (!yetkiKontrol(c)) return;

    var last = c.getSubject().getUIContext().getLast();

    if (last === "olustur")
    {
        olusturEkraniAc(c);
    }
    else if (last === "komut")
    {
        komutEkraniAc(c);
    }
    else if (last === "imha")
    {
        botlariImhaEt(c);
    }
    else if (last === "yonetim")
    {
        yonetimEkraniAc(c);
    }
    else if (last === "tamyetki")
    {
        tamYetkiEkraniAc(c);
    }
}
```
