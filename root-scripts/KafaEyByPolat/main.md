# KafaEyByPolat.js — main() (satır 100)

[← KafaEyByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
// ---------------------------------------------------
//  AÇ / KAPAT: ilk çalıştırma eğdirir, ikincisi kaldırır
// ---------------------------------------------------
function main(c)
{
    var player = c.getSubject();

    if (!yetkiliMi(player))
    {
        player.send("§c[HATA] Bu scripti kullanma yetkin yok!");

        return;
    }

    var sonuc = player.rayTrace(MENZIL);

    if (!sonuc.isEntity())
    {
        player.send("§cBir oyuncuya bakmalısın! (en fazla " + MENZIL + " blok)");

        return;
    }

    var hedef = sonuc.getEntity();

    if (hedef === null || hedef === undefined || !hedef.isPlayer())
    {
        player.send("§cBaktığın şey bir oyuncu değil!");

        return;
    }

    var states = hedef.getStates();
    var simdi = new Date().getTime();

    if (simdi - Number(states.getNumber(K_SON)) < BEKLEME_MS) return;

    states.setNumber(K_SON, simdi);
    states.add(K_LOOP, 1); // eski animasyon varsa iptal olur

    c.setValue("loop", states.getNumber(K_LOOP));
    c.setValue("ad", String(hedef.getName()));
    c.setValue("adim", 0);
```
