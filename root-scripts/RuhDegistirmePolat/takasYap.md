# RuhDegistirmePolat.js — takasYap() (satır 652)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function takasYap(a, b)
{
    // 1) Her şeyin kopyasını al (değişiklikten ÖNCE)
    var ea = envanterAl(a);
    var eb = envanterAl(b);
    var ma = morphAl(a);
    var mb = morphAl(b);

    try
    {
        // 2) Çapraz ver
        envanterVer(a, eb, true);
        envanterVer(b, ea, true);
        morphVer(a, mb);
        morphVer(b, ma);
    }
    catch (err)
    {
        // Bir şey ters giderse eski hâline getirmeyi dene (eşya kaybı olmasın)
        try
        {
            envanterVer(a, ea, true);
            envanterVer(b, eb, true);
            morphVer(a, ma);
            morphVer(b, mb);
        }
        catch (e2) {}

        throw err;
    }
}
```
