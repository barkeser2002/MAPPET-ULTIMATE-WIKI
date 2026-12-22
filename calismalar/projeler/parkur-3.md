# Proje P6: Parkur

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](parkur-2.md) · [sonraki](parkur-4.md)

## Adım 4: bitiş ve çıkış

```javascript
function bitir(c, p, ms)
{
    var st = p.getStates(), rekor = st.getNumber("parkur_rekor");

    st.add("parkur_jeton", 1);

    if (rekor > 0 && ms >= rekor)
    {
        p.send("§aBitirdin: §f" + sureYaz(ms) + " §7(rekorun " + sureYaz(rekor) + ")");
        return;
    }

    st.setNumber("parkur_rekor", ms);
    p.sendTitle("§6Yeni rekor!");
    p.sendSubtitle("§f" + sureYaz(ms));
    c.send("§e" + p.getName() + " parkuru §6" + sureYaz(ms) + " §eile bitirdi.");
}

function birak(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.getStates().add("parkur_jeton", 1);
    p.sendActionBar("§7Parkuru bıraktın.");
}
```

`rekor > 0` denetimi ilk koşu içindir: kayıt yokken `getNumber` 0 döner ve hiçbir süre 0'dan küçük olamaz ([hata avı H20](../hata-avi/sifir-yok-sanma.md)).

## Bağlama

Başlangıca bir basınç plakası, altına şu komutlu bir komut bloğu koy: `/mp script exec @p parkur`. Bırakmak için bir düğme: `/mp script exec @p parkur birak`.

## Denetim listesi

- Ara noktayı atlayıp doğrudan bitişe uç: bitiş sayılmamalı.
- Koşarken başlangıca yeniden bas: süre sıfırlanmalı, aksiyon çubuğu titrememeli (titriyorsa iki döngü vardır).
- Düş: son ara noktaya dönmeli, başlangıca değil.
- Koşarken çıkıp gir: aksiyon çubuğunda süre görünmemeli.
