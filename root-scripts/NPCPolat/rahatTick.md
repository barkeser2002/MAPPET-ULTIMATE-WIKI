# NPCPolat.js — rahatTick() (satır 3419)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](rahatTick-2.md)

```javascript
// Her döngüde botlar kendi yerlerine YÜRÜR; hepsi yerine geçince cevap verirler
function rahatTick(c)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var states = player.getStates();

    // Başka bir komut verildiyse (takip!, dur!, saldir! ...) bu döngü biter
    if (Number(c.getValue("rloop")) !== Number(states.getNumber(KEY_LOOP))) return;

    var n = Number(c.getValue("rn"));

    if (isNaN(n)) n = 0;

    c.setValue("rn", n + 1);

    var bots = getBots(c);

    if (bots.length === 0) return;

    var ax = Number(c.getValue("rax"));
    var ay = Number(c.getValue("ray"));
    var az = Number(c.getValue("raz"));
    var fx = Number(c.getValue("rfx"));
    var fz = Number(c.getValue("rfz"));
    var yx = -fz; // yan yön (bakış yönüne dik)
    var yz = fx;

    // Hepsi komutana dönük dursun (komutan dizilimin tam karşısında)
    var yaw = Math.atan2(fx, -fz) * 180 / Math.PI;

    var hepsiYerinde = true;
    var pozlar = [];

    for (var i = 0; i < bots.length; i++)
    {
        var bot = bots[i];
        var bp = bot.getPosition();
        var s = rahatDizilim(i, bots.length);
        var ileri = RAHAT_ONU + s.satir * RAHAT_SATIR_ARALIK;
        var sx = ax + fx * ileri + yx * s.lat;
        var sz = az + fz * ileri + yz * s.lat;
        var dk = Math.sqrt((bp.x - sx) * (bp.x - sx) + (bp.z - sz) * (bp.z - sz));

        pozlar.push(bp);

        if (dk > RAHAT_YAKIN)
        {
            hepsiYerinde = false;

            var hiz = YURUME_HIZ;

            if (dk > 6) hiz = YURUME_HIZ * 1.4;
            if (dk > 15) hiz = YURUME_HIZ * 1.8;
```
