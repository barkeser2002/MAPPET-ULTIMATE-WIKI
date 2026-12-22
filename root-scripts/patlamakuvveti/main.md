# patlamakuvveti.js — main() (satır 36)

[← patlamakuvveti.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var subject = c.getSubject();

    if (!subject)
    {
        c.send("§cSonic clap: scripti bir entity/oyuncu tetiklemeli (c.getSubject() boş).");
        return;
    }

    var pos = subject.getPosition();

    // Patlama noktasını (tetikleyenin o anki konumu) context'e kaydediyoruz,
    // çünkü 2 saniye içinde oyuncu hareket edebilir ve biz "cast" anındaki
    // konumu kullanmak istiyoruz.
    c.setValue("clapX", pos.x);
    c.setValue("clapY", pos.y);
    c.setValue("clapZ", pos.z);

    c.send("§7*gerilim* ... 2 saniye sonra sonic clap patlayacak!");

    // 2 saniye (40 tick) sonra patlamayı çalıştır
    c.scheduleScript(CLAP_DELAY, function (ctx)
    {
        doSonicClap(ctx);
    });
}
```
