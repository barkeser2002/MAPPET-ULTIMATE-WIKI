# Örnek: Bayılma ve ilk yardım

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](bayilma-3.md) · [sonraki](bayilma-5.md)

## Kod (devam)

```javascript
function yardimBaslat(c, p)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var q = hepsi.get(i), anahtar = "bayilma.yardim." + q.getUniqueId();

        // Süren yardımı baştan başlatma: ikinci !kaldir sayacı sıfırlardı
        if (!baygin(q) || !yakin(p, q, MENZIL) || mappet.get(anahtar)) continue;

        mappet.set(anahtar, { ad: String(p.getName()), sn: 0 });
        p.send("§7" + q.getName() + " kaldırılıyor, " + KALDIRMA_SN + " saniye yanında kal.");
        return;
    }

    p.send("§7Yakında yardım bekleyen kimse yok.");
}
```

## Ayarlar

- `SURE_SN`: bayıldıktan sonra ölüme kalan süre.
- `KALDIRMA_SN` ve `MENZIL`: yardım edenin ne kadar süre, ne kadar yakında durması gerektiği.
- `KALKINCA_CAN`: kaldırılan oyuncunun canı. 2 can bir kalptir.

## Nasıl çalışır

- `kill()` de `entity_damaged` olayı üretir ve türü `outOfWorld` olur. Script bu türü hiç engellemez, engelleseydi süresi dolan oyuncu ölemezdi. Boşluğa düşen ve `/kill` ile öldürülen oyuncu da bu sayede bayılmadan ölür.
- `lockPosition` kilidi oyuncunun kayıt dosyasına yazılır. Baygınken çıkan oyuncu, girince kilitli ve baygın kalır; süresi kaldığı yerden sürer.
- State'ler ölümden sonra da durur. Oyuncu başka bir yolla ölürse `main` ve `say` kaydı ve kilidi temizler, yoksa yeniden doğan oyuncu hâlâ baygın sayılırdı.
- Süren yardım `mappet.set` ile bellekte tutulur. Aynı kişi için ikinci `!kaldir` sayacı sıfırlamaz.
