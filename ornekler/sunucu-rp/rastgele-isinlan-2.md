# Örnek: Rastgele ışınlanma

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](rastgele-isinlan.md) · [sonraki](rastgele-isinlan-3.md)

## Kod (devam)

```javascript
function isinla(c, p, st)
{
    var ad = String(p.getName());

    // Ad komut metnine giriyor: korsan sunucuda "@a" gibi bir ad herkesi ışınlardı
    if (!/^\w{1,16}$/.test(ad)) { p.send("§cAdındaki karakterler bu komuta uygun değil."); return; }

    p.dismount();                                  // binekteyken oyun oyuncuyu bineğe geri çeker

    // Oyunun kendi komutu en üstteki katı bloğu bulur; suya ve lavaya bırakmaz
    var sonuc = c.executeCommand("spreadplayers " + MERKEZ_X + " " + MERKEZ_Z + " 0 " + YARICAP + " false " + ad);

    if (sonuc < 1) { p.send("§cUygun yer bulunamadı, yeniden dene."); return; }

    st.setNumber("rp_para", st.getNumber("rp_para") - UCRET);
    st.setNumber("rp_rastgele_an", Date.now());

    var pos = p.getPosition();

    p.setFallDistance(0);
    p.send("§aYeni yerin: §f" + Math.floor(pos.x) + ", " + Math.floor(pos.y) + ", " + Math.floor(pos.z) + " §7(-" + UCRET + " TL)");
}
```

## Ayarlar

- `MERKEZ_X`, `MERKEZ_Z`: rastgele alanın ortası.
- `YARICAP`: merkezden x ve z yönünde en çok kaç blok uzağa gidilir. Alan bir karedir.
- `UCRET` ve `ARA_MS`: ücret ve iki kullanım arasındaki süre (milisaniye).

## Nasıl çalışır

- Yer seçme işini oyunun `spreadplayers` komutu yapar. Komut üstü su, lav ya da ateş olan yeri seçmez.
- `c.executeCommand` başarılı komut sayısını döndürür. 0 gelirse yer bulunamamıştır; ücret alınmaz, bekleme de başlamaz.
- Oyuncu adı komuta eklenmeden önce denetlenir. Korsan girişe açık sunucuda biri `@a` adıyla girip herkesi ışınlayabilirdi.
- Hedef daha önce gezilmemişse sunucu orada yeni arazi üretir ve kısa bir takılma olabilir. `YARICAP` ne kadar büyükse bu o kadar sık olur.
