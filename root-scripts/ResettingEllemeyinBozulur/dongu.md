# ResettingEllemeyinBozulur.js — dongu() (satır 237)

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dongu-2.md)

```javascript
// ---------------------------------------------------
//  ANA DÖNGÜ (sahibi oyundan çıksa bile sürer)
// ---------------------------------------------------
function dongu(c, kimlik)
{
    var server = c.getServer();
    var gs = server.getStates();

    if (sayi(gs, K_AKTIF) !== 1 || sayi(gs, K_KIMLIK) !== kimlik) return;   // kapatıldı ya da yeni kayıt başladı

    gs.setNumber(K_NABIZ, Date.now());

    // ONCE bir sonraki turu planla: asagidaki kodda hata cikarsa bile dongu ASLA durmaz
    var planli = false;

    try
    {
        c.scheduleScript(KONTROL_TICK, function (ctx)
        {
            dongu(ctx, kimlik);
        });

        planli = true;
    }
    catch (ep)
    {
        mappet.getLogger().error("morph_kayit planlama hatasi: " + ep);
    }

    // Otomatik yeniden baslatma haberi: SADECE sahibe (online degilse girince gider)
    if (sayi(gs, K_HABER) === 1)
    {
        try
        {
            var kisi = server.getPlayer(String(SAHIP));

            if (kisi && yetkiliMi(kisi))
            {
                kisi.send("§a[Morph Kayıt] Kayıt kendiliğinden yeniden başladı (sunucu açıldı). Tüm oyuncular kaydediliyor.");
                gs.setNumber(K_HABER, 0);
            }
        }
        catch (eh) {}
    }

    try
    {
        // Otomatik periyodik silme
        if (SILME_DAKIKA > 0 && (Date.now() - sayi(gs, K_SILME)) >= SILME_DAKIKA * 60000)
        {
            herkesiTemizle(c);

            // Sadece kaydi acan kisiye haber (online ise)
            try
            {
                var sahip = server.getPlayer(String(gs.getString(K_SAHIP)));
```
