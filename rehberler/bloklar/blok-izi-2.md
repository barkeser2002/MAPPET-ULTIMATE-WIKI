# Rehber: Geçici blok izi

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](blok-izi.md) · [sonraki](blok-izi-3.md)

```javascript
function blockBreak(c)
{
    var sahipler = mappet.get("iz_sahipler");

    if (sahipler === null || sahipler === undefined) return;

    var k = anahtar(c.getWorld().getDimensionId(),
        Math.floor(Number(c.getValue("x"))),
        Math.floor(Number(c.getValue("y"))),
        Math.floor(Number(c.getValue("z"))));

    if (sahipler.get(k) != null) c.cancel();
}
```

Çökme koruması: bellekteki liste sunucu kapanınca kaybolur, bloklar dünyada kalır. [`rekaell.js`](../../root-scripts/chroma_trail/index.md) bekleyen kayıtları metne çevirip sunucu state'ine de yazar ve iki noktada geri yükler:

- Sunucu açıldıktan sonraki ilk çalıştırmada, önceki oturumdan kalan tüm izler geri konur.
- Oyuncu girişinde (`player_login` tetikleyicisi), o oyuncudan kalan izler geri konur.

Geri yüklerken "sıkı" davranır: konumda hâlâ iz bloğu duruyorsa özgününü koyar, başka bir şey varsa dokunmaz. Kayıt eski olabilir ve o arada biri oraya gerçekten bir şey koymuş olabilir.

Dikkat edilecekler:

- İz bloğu seçimini süz. Scriptin `trailError` işlevi yalnızca tam ve katı bloklara izin verir (cam, basamak, sıvı olmaz), tehlikeli blokları bir listeyle eler ve yaratıcı mod dışında yalnızca yün, beton, terakota gibi süs bloklarını kabul eder.
- Ömrü sınırla (script 2 ile 60 saniye arası kabul eder).
- Basılı tutulan sağ tık scripti saniyede birkaç kez çağırır. Son çağrı zamanını saklayıp 200 milisaniyeden yakın çağrıları yok say, bkz. [bekleme süresi](../zamanlama/bekleme-suresi.md).
- Kapatınca izi hemen silme; kuyruk kendi süresinde toplansın. Oyuncuya "kuyruk 12 sn içinde toplanır" diye söyle.
