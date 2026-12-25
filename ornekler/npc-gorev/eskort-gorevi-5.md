# Örnek: Eskort görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](eskort-gorevi-4.md) · [sonraki](eskort-gorevi-6.md)

## Kod (devamı)

```javascript
// Her çıkış yolu buradan geçer
function bitir(c, npc, p, basarili, soz)
{
    haydutlariSil(c, npc);
    npc.getEntityData().setString("eskort", "");
    yerineDon(npc);

    if (!p) return;

    soyle(p, soz);

    if (!basarili) { p.sendActionBar("§cEskort başarısız"); return; }

    p.getStates().add("eskort.kervanci", 1);                // Mappet görevinde: state("eskort.kervanci", subject) >= 1
    p.giveItem(mappet.createItem(ODUL.esya, ODUL.adet), true, true);
    p.sendTitle("§aEskort tamamlandı");
    p.playStaticSound("minecraft:ui.toast.challenge_complete", 0.7, 1);
}

function uzaklik(a, b)
{
    var dx = a.x - b.x, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dz * dz);
}

function soyle(p, metin)
{
    p.send("§6[" + AD + "] §f" + metin);
}
```

## Ayarlar

- `BASLANGIC`: kervancının beklediği yer. `HEDEF`: varış noktası.
- `PUSULAR`: konum, NPC kimliği, adet, söz. Yol sırasıyla yaz.
- `KOPMA`, `KOPMA_SN`, `SURE_DK`, `ODUL`.

## Nasıl çalışır, nelere dikkat

- Mappet 1.3.21'den eski sürümlerde `follow(ad)` tek başına yetmez: takip görevi, NPC takip hedefi dolu olan bir duruma geçerken kurulur. Script bu yüzden önce `setNpcState("takip")` çağırır; yeni sürümde de çalışır.
- Bütün çıkışlar `bitir` fonksiyonundan geçer; NPC yarı yolda kalmaz, sağ kalan haydutlar silinir.
- Mappet görevine bağlamak için Durum hedefi: `state("eskort.kervanci", subject) >= 1`. Görev kabul edilince state'i sıfırla.

## Geliştirme fikirleri

- Kervancının canı azalınca durup iyileşmesini bekle.
- Ödülü kalan cana göre hesapla.
