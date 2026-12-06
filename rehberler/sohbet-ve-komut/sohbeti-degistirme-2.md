# Rehber: Sohbeti değiştirme: yakın sohbet, stil, dinleme

[← Sohbet ve komutlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sohbeti-degistirme.md) · [sonraki](sohbeti-degistirme-3.md)

`jsonKacis` şarttır: oyuncunun yazdığı metin JSON'un içine girer. Tırnak ve ters bölü kaçırılmazsa komut bozulur ya da oyuncu kendi JSON'unu araya sokar. Ayrıntı [komut çalıştırma](komut-calistirma.md) sayfasında.

Dinleme (`SuperDuyma.js`): mesajı iptal etmeden, uzaktaki bir dinleyiciye mesafe ve yön bilgisiyle kopyasını gönderir.

```javascript
function yonAdi(dx, dz)        // dx, dz = konuşan - dinleyen
{
    var aci = Math.atan2(dx, -dz) * 180 / Math.PI;      // kuzeyden saat yönünde

    if (aci < 0) aci += 360;

    var adlar = ["kuzey", "kuzeydoğu", "doğu", "güneydoğu", "güney", "güneybatı", "batı", "kuzeybatı"];

    return adlar[Math.round(aci / 45) % 8];
}

function dinleyenlereIlet(c, konusan, msg)
{
    var kp = konusan.getPosition();
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i];

        if (e.isSame(konusan) || e.getStates().getNumber("duyma_acik") !== 1) continue;

        var ep = e.getPosition();
        var dx = kp.x - ep.x, dz = kp.z - ep.z;
        var mesafe = Math.sqrt(dx * dx + dz * dz);

        if (mesafe > 248) continue;

        e.send("§7[§e" + konusan.getName() + "§7 | " + Math.round(mesafe) + " blok | " + yonAdi(dx, dz) + "] §f" + msg);
    }
}
```

Dikkat edilecekler:

- Sohbeti iptal eden birden çok script aynı tetikleyicideyse sıra önem kazanır: ilki iptal edip dağıttıktan sonra ikincisi de aynı mesajı görür. Komut scriptleri önekle, stil scriptleri "önek yoksa" koşuluyla ayrılmalı.
- İptal edilen mesaj sunucu günlüğüne sohbet olarak düşmez. Kayıt gerekiyorsa kendin yaz: `mappet.getLogger().info(ad + ": " + msg)`.
