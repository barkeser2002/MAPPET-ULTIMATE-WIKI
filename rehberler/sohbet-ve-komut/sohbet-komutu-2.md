# Rehber: Sohbet komutu yazma

[← Sohbet ve komutlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sohbet-komutu.md)

```javascript
function ver(c, p, hedefAd, miktar)
{
    if (!hedefAd || isNaN(miktar) || miktar <= 0)
    {
        p.send("§7Kullanım: §f.ver <oyuncu> <miktar>");
        return;
    }

    var hedef = c.getServer().getPlayer(hedefAd);

    if (!hedef) { p.send("§cOyuncu çevrimdışı: " + hedefAd); return; }

    // ...
}
```

Aynı tetikleyiciye birden çok script bağlanabilir; hepsi sırayla çalışır. Her script yalnızca kendi önekine ya da komut adına baksın ve tanımadığına dokunmasın.

Dikkat edilecekler:

- Yetki gereken komutlarda adı kontrol et, bkz. [yetki kontrolü](../temeller/yetki-kontrolu.md). Sohbet komutunu herkes yazabilir.
- Açma kapama türü komutlarda durumu state'te tut ve oyuncuya son durumu söyle ("Açık", "Kapalı").
- Komut sayısı arttıkça `if` zinciri yerine tablo kullan: `var KOMUTLAR = { birak: birak, koru: koru };` ve `var f = KOMUTLAR[komut]; if (f) f(c, p, parca);`.
- Mesajı tamamen yutmadan değiştirmek için bkz. [sohbeti değiştirme](sohbeti-degistirme.md).

Kaynak scriptler: `birak.js`, `SuperDuyma.js`, `YaziStiliByPolat.js`
