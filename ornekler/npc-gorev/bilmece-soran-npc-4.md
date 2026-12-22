# Örnek: Bilmece soran NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](bilmece-soran-npc-3.md)

## Kod (devamı)

```javascript
// "  Gölge! " -> "golge": büyük harf, Türkçe harf, noktalama ve boşluk farkı silinir
function sadelestir(metin)
{
    var kaynak = "çğıöşüâîû", hedef = "cgiosuaiu", sonuc = "";
    var s = String(metin).replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();

    for (var i = 0; i < s.length; i++)
    {
        var h = s.charAt(i), yer = kaynak.indexOf(h);

        if (yer >= 0) h = hedef.charAt(yer);
        if ((h >= "a" && h <= "z") || (h >= "0" && h <= "9")) sonuc += h;
    }

    return sonuc;
}

function oku(p)
{
    var ham = mappet.get("bilmece." + p.getName());

    return ham ? JSON.parse(String(ham)) : null;
}

function kapat(p)
{
    mappet.set("bilmece." + p.getName(), "");
}

function soyle(p, metin)
{
    p.send("§e[" + AD + "] §f" + metin);
}
```

## Ayarlar

- `BILMECELER`: soru, kabul edilen cevaplar ve ipucu.
- `HAK`, `SURE_SN`.
- `UZAKLIK`: cevap verirken NPC'ye en çok ne kadar uzak olunabileceği.

## Nasıl çalışır, nelere dikkat

- Yalnızca açık bilmecesi olan ve NPC'nin yakınındaki oyuncunun mesajı yakalanır; ötekilerin sohbeti etkilenmez.
- `I` ve `İ` elle çevrilir, çünkü `toLowerCase()` bunları sunucunun diline göre farklı çevirebilir.

## Geliştirme fikirleri

- Bilmece bitince [kapı bekçisindeki](kapi-bekcisi.md) gibi geçişe izin ver.
- Sıra yerine rastgele bilmece sor.

## İlgili sayfalar

[sohbet komutu](../../rehberler/sohbet-ve-komut/sohbet-komutu.md) · [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md) · [olay nesnesi](../../kopya-kagidi/olay-nesnesi.md)
