# Örnek: Oynama süresi ödülleri

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](oynama-suresi.md) · [sonraki](oynama-suresi-3.md)

## Kod (devam)

```javascript
function odulBak(p, st)
{
    var sira = Math.floor(st.getNumber("rp_sure_odul")), e = ESIKLER[sira];

    if (!e || st.getNumber("rp_sure") < e.dakika) return;

    st.setNumber("rp_sure_odul", sira + 1);
    st.setNumber(PARA, st.getNumber(PARA) + e.para);
    p.sendTitleDurations(10, 50, 10);
    p.sendSubtitle("§a+" + e.para + " TL");
    p.sendTitle("§6" + e.ad);
}

function sureYaz(dk)
{
    return Math.floor(dk / 60) + " saat " + Math.floor(dk % 60) + " dakika";
}

function komut(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (["!sure", "!süre"].indexOf(String(c.getValue("message") || "").trim().toLowerCase()) < 0) return;

    c.cancel();

    var st = p.getStates(), dk = st.getNumber("rp_sure"), sonraki = ESIKLER[Math.floor(st.getNumber("rp_sure_odul"))];

    p.send("§7Oynadığın süre: §f" + sureYaz(dk));
    p.send(sonraki ? "§7Sıradaki ödül: §6" + sonraki.ad + " §7(" + sureYaz(Math.max(0, sonraki.dakika - dk)) + " sonra)" : "§7Bütün ödülleri aldın.");
}
```

## Ayarlar

- `ESIKLER`: `dakika` toplam süre, `para` ödül, `ad` başlıkta görünen unvan. Satırlar küçükten büyüğe dizilmelidir.

## Nasıl çalışır

- Süreyi script değil `Frequency` belirler: 1200 tick bir dakikadır. Sunucu kasarsa 1200 tick bir dakikadan uzun sürer ve sayaç biraz geri kalır.
- `rp_sure_odul` kaç ödülün alındığını tutar. Listeye yeni ödülü sona ekle; araya satır koyarsan sıra kayar.
- [AFK durumu](afk-durumu.md) kuruluysa `rp_afk` 1 olan oyuncunun süresi sayılmaz.
