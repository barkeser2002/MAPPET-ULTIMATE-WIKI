# Örnek: Mıknatıs tılsımı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](miknatis-tilsim.md) · [sonraki](miknatis-tilsim-3.md)

```javascript
function cek(w, p)
{
    var m = govde(p), sayi = 0;
    var liste = w.getEntities(m.x, m.y, m.z, AYAR.yaricap);

    for (var i = 0; i < liste.size() && sayi < AYAR.enCok; i++)
    {
        var e = liste.get(i);

        if (!e.isItem() || !e.canPickup()) continue;        // yeni atılmış eşyayı bekle

        var pos = e.getPosition(), uz = uzaklik(pos, m);

        if (uz < 1) continue;                               // zaten toplanacak

        var k = AYAR.hiz / uz;

        hizVer(e, (m.x - pos.x) * k, (m.y - pos.y) * k + 0.08, (m.z - pos.z) * k);
        fx(w, "enchantmenttable", pos, 2, 0.1, 0.2);
        sayi++;
    }
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `tekTik`, `acKapa`, `acikOyuncu`, `govde`, `uzaklik`, `hizVer`, `fx`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- `isItem()` yerdeki eşya varlıklarını seçer. `canPickup()` toplanmaya hazır olmayan (oyuncunun az önce attığı) eşyayı eler; yoksa attığın eşya eline geri uçar.
- Dikeye eklenen 0.08 eşyayı yerden kaldırır, yoksa sürtünme çekimi yutar.
- `p.getWorld()` kullanılır, `c.getWorld()` değil: oyuncu Nether'a geçerse döngü yeni dünyada devam eder.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Yalnızca belirli eşyaları çek: `e.getItem().getItem().getId()` değerini bir listeyle karşılaştır.
- Çekilen her eşyadan sonra açlığı biraz azalt, tılsımın bedeli olsun.
- Aynı döngüyü ters işaretle kullan: eşyaları iten bir "alan süpürücü" yap.
