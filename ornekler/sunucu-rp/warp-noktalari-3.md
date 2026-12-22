# Örnek: Işınlanma noktaları

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](warp-noktalari-2.md) · [sonraki](warp-noktalari-4.md)

## Kod (devam)

```javascript
function git(c, p, ad)
{
    var w = oku(c), st = p.getStates(), kalan = st.getNumber("rp_warp_an") + ARA_MS - Date.now();

    if (!w.hasOwnProperty(ad)) { p.send("§cBöyle bir nokta yok. Liste: §f!warp"); return; }
    if (kalan > 0) { p.send("§c" + Math.ceil(kalan / 1000) + " saniye bekle."); return; }

    var n = w[ad];

    if (st.getNumber(PARA) < n.ucret) { p.send("§cÜcret " + n.ucret + " TL."); return; }

    st.setNumber(PARA, st.getNumber(PARA) - n.ucret);
    st.setNumber("rp_warp_an", Date.now());

    p.dismount();                      // binekteyken oyun oyuncuyu bineğe geri çeker

    if (p.getDimension() !== n.boyut) p.setDimension(n.boyut);

    p.setPosition(n.x, n.y, n.z);
    p.setRotations(0, n.yaw, n.yaw);
    p.setFallDistance(0);
    p.send("§a" + ad + (n.ucret > 0 ? " §7(-" + n.ucret + " TL)" : ""));
}
```

## Ayarlar

- `ARA_MS`: aynı oyuncunun iki ışınlanması arasındaki süre (milisaniye).
- `KAYIT`: noktaların JSON olarak tutulduğu sunucu state'i.
- `PARA`: ücretin kesildiği state.

## Nasıl çalışır

- Ad yalnız `a-z` ve `0-9` içerir. Ad hem JSON anahtarı hem tıklama komutunun parçasıdır; tırnak ya da boşluk ikisini de bozardı.
- Kayıt `w[ad]` ile değil `hasOwnProperty` ile sınanır. Yoksa `!warp constructor`, kayıtlı bir nokta sanılırdı.
- Ücret eksi ya da harf içeriyorsa nokta eklenmez, kullanım satırı yazılır.
- `setDimension` yalnız -1, 0 ve 1 numaralı boyutları kabul eder, bu yüzden özel boyutta nokta eklenmez.

## Geliştirme fikirleri

- Noktaya `meslek` alanı ekle, `git` içinde `rp_meslek` tutmuyorsa reddet.
- Listeyi [ev listesindeki](ev-listesi.md) gibi menüye taşı.
