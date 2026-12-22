# athenastore.js — girisBildirimi() (satır 1042)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
// "Oyuncu girişi" tetikleyicisine bağla: satıcı girince bekleyen talepleri haber verir
function girisBildirimi(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer() || !saticiMi(p)) return;

        var n = jsonOku(sunucuState(c), K_TALEP, []).length;

        if (n > 0) p.send(S + "6" + S + "l[ATHENA STORE] " + S + "fBekleyen " + S + "e" + n + S + "f talep var. " + S + "7(talepler)");
    }
    catch (err)
    {
        hataBildir(c, "giris", err);
    }
}
```
