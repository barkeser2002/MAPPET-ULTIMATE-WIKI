# Örnek: Rehber kitabı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](rehber-kitabi.md) · [sonraki](rehber-kitabi-3.md)

## Kod (devam)

```javascript
// Metin satırları "\n" ile birleştirilir; § renk kodları kullanılabilir.
var SAYFALAR = [
    { baslik: "Başlangıç", metin: ["§eSunucuya hoş geldin!", "", "İlk iş olarak kuralları oku, sonra",
        "şehir merkezindeki rehber NPC ile konuş.", "", "Yardım istersen sohbete §f.yardım §7yaz."] },
    { baslik: "Kurallar", metin: ["§c1.§7 Saygılı ol, küfür etme.", "§c2.§7 Hile ve açık kullanma.",
        "§c3.§7 Rolden çıkma.", "§c4.§7 İzinsiz bina yıkma."] },
    { baslik: "Meslekler", metin: ["§aMadenci:§7 cevher çıkarır, satar.", "§aÇiftçi:§7 tarla eker, yemek yapar.",
        "§aMuhafız:§7 şehri korur, maaş alır.", "", "Meslek seçmek için belediyeye git."] },
    { baslik: "Ekonomi", metin: ["Para birimi §6altındır§7.", "", "Pazar her gün açıktır. Satış yaparken",
        "fiyatları karşılaştırmayı unutma."] }
];

function basliklar(arama)
{
    var sonuc = [], q = sade(arama);

    for (var i = 0; i < SAYFALAR.length; i++)
    {
        var havuz = sade(SAYFALAR[i].baslik + " " + SAYFALAR[i].metin.join(" "));

        if (q === "" || havuz.indexOf(q) >= 0) sonuc.push(SAYFALAR[i].baslik);
    }

    return sonuc.length > 0 ? sonuc : ["(sonuç yok)"];
}

// Türkçe harfleri sadeleştirir: "ÇİFTÇİ" araması "çiftçi" metnini de bulur
function sade(t)
{
    return String(t).replace(/İ/g, "i").replace(/I/g, "i").toLowerCase()
        .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
        .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/§./g, "").trim();
}
```
