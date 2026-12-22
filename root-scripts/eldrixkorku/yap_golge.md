# eldrixkorku.js — yap_golge() (satır 1022)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](yap_golge-2.md)

```javascript
function yap_golge(c, h, p)
{
    var ad = String(h.getName());
    var nbt = morfNbt(c, h, p.morf, p.nbt, p.skin, p.picker);
    var morf = morfYap(nbt);

    if (morf === null) return S + "cMorph oluşturulamadı: " + kisalt(nbt, 36);

    var sureTick = Math.max(2, Math.round(say(p.sure, 15) * 20));
    var yuk = say(p.yuk, 0);
    var skinNot = (kirp(p.skin) !== "" && nbt.indexOf("Skin:") < 0) ? " (bu morphta skin yok)" : "";

    // Konak: başka bir oyuncunun üstüne, sadece hedefin gözüne görünen morph giydir
    var hostAd = kirp(p.host);

    if (hostAd !== "")
    {
        var host = oyuncuBul(c, hostAd);

        if (host === null) return S + "cKonak oyuncu çevrimdışı: " + hostAd;

        host.displayMorph(morf, sureTick, 0, yuk, 0, 0, 0, true, h);

        return "Giydirildi: " + host.getName() + " üstünde (" + ad + " görüyor)" + skinNot;
    }

    var adet = sinirla(Math.round(say(p.adet, 1)), 1, MAKS_ADET);
    var yon = Math.round(say(p.yon, Y_ARKA));
    var mesafe = say(p.mesafe, 6);
    var hareket = Math.round(say(p.hareket, HR_SABIT));

    if (hareket === HR_YOKOL) mesafe = YOKOL_MESAFE;

    var hiz = sinirla(say(p.hiz, 3), 0.5, 12);
    var bak = p.bak !== false;
    var zemin = p.zemin !== false;
    var takip = p.takip === true;
    var kaybol = p.kaybol === true;
    var ayak = p.ayak === true;
    var duman = p.duman === true;
    var pos = h.getPosition();
    var aktorler = [];

    for (var i = 0; i < adet; i++)
    {
        var n0 = noktaBul(h, yon, mesafe, yuk, i, adet);
        var dx = n0.x - Number(pos.x), dz = n0.z - Number(pos.z);
        var mes = Math.sqrt(dx * dx + dz * dz);
```
