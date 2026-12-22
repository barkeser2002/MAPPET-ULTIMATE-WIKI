# NPCPolat.js — olusturHandler() (satır 2813)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](olusturHandler-2.md)

```javascript
function olusturHandler(c)
{
    if (!yetkiKontrol(c)) return;

    var player = c.getSubject();
    var uiContext = player.getUIContext();
    var last = uiContext.getLast();

    if (last === "geri")
    {
        main(c);

        return;
    }

    if (last === "duzenle")
    {
        duzenleEkraniAc(c);

        return;
    }

    if (last !== "onayla") return;

    var data = uiContext.getData();
    var adet = parseInt(data.getString("adet"));

    if (isNaN(adet) || adet < 1)
    {
        player.send("§cLütfen geçerli bir sayı gir!");

        return;
    }

    if (adet > MAX_BOT)
    {
        player.send("§eMaksimum " + MAX_BOT + " bot üretilebilir, sayı " + MAX_BOT + " olarak ayarlandı.");
        adet = MAX_BOT;
    }

    var world = player.getWorld();
    var pos = player.getPosition();
    var look = player.getLook();
    var states = player.getStates();
    var raw = String(states.getString(KEY_BOTS));
    var olusan = 0;
    var skinYolu = String(states.getString(KEY_SKIN));
    if (skinYolu === "null" || skinYolu === "undefined") skinYolu = "";
    var morphSnbt = String(states.getString(KEY_MORPH));
    if (morphSnbt === "null" || morphSnbt === "undefined") morphSnbt = "";

    // "Bota Eşya ve Zırh Ver" ile kaydedilen eşya + zırhlar
    var kit = botKit(player);

    // Baktığın yön (yatay) ve yan yön
    var ll = Math.sqrt(look.x * look.x + look.z * look.z);
    var fx = ll > 0.01 ? look.x / ll : 0;
    var fz = ll > 0.01 ? look.z / ll : 1;
    var yx = -fz;
    var yz = fx;
    var yaw = Math.atan2(-fx, fz) * 180 / Math.PI;
```
