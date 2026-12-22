# Sesi atlatma, duraklatma ve konumunu okuma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ses-konum.md)

## Örnek: müzik çalar

```javascript
// Dosya: muzik.js
var ANAHTAR = "muzik.tutamak";

function cal(c)
{
    var p = c.getPlayer();
    var d = p.getStates();
    var eski = d.getString(ANAHTAR);

    if (eski) c.getWorld().stopAudio(eski);

    var tutamak = p.playStaticAudio("boss_muzigi");

    if (!tutamak)
    {
        p.send("§cSes bulunamadı.");
        return;
    }

    d.setString(ANAHTAR, tutamak);
}

function duraklat(c)
{
    var w = c.getWorld();
    var t = c.getPlayer().getStates().getString(ANAHTAR);

    if (w.isAudioPaused(t)) w.resumeAudio(t);
    else w.pauseAudio(t);
}

function ileri(c)
{
    var w = c.getWorld();
    var t = c.getPlayer().getStates().getString(ANAHTAR);
    var konum = w.getAudioPosition(t);

    if (konum >= 0) w.seekAudio(t, konum + 10000);   // 10 saniye ileri
}
```

Geçen süreyi yazdırmak:

```javascript
function sure(ms)
{
    var sn = Math.floor(ms / 1000);
    var kalan = sn % 60;

    return Math.floor(sn / 60) + ":" + (kalan < 10 ? "0" : "") + kalan;
}

function goster(c)
{
    var w = c.getWorld();
    var p = c.getPlayer();
    var t = p.getStates().getString(ANAHTAR);
    var uzunluk = w.getAudioDuration(t);

    if (uzunluk < 0)
    {
        p.sendActionBar("Ses hazırlanıyor...");
        return;
    }

    p.sendActionBar(sure(w.getAudioPosition(t)) + " / " + sure(uzunluk));
}
```

## Dikkat

- Konum sunucu tikiyle sayılır. Sunucu yavaşlarsa okunan konum gerçekte duyulanın biraz gerisinde kalabilir.
- Biten ya da durdurulan sesin tutamağı unutulur: metotlar `false` ya da −1 döndürür, hata vermez.
- Tutamak sunucu yeniden başlayınca geçersizdir. Oyuncu verisinde eski bir tutamak kalabilir; −1 dönüşünü denetle.
