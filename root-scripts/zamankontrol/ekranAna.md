# zamankontrol.js — ekranAna() (satır 1719)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranAna-2.md)

```javascript
function ekranAna(B)
{
    var p = B.p;
    var durdu = donduMu();
    var bitis = ctlGet("dondu_bitis", 0);
    var kayit = kayitAktifMi();
    var kademe = hizKademesi();
    var g = geriAyarlari(p);
    var calisan = depo().get("geri").size();
    var gec = Math.floor(gecmisSaniye(String(p.getUniqueId())));
    var sure = DURDUR_SURELERI[Math.min(ayarSayi(p, "zs_sure", 0), DURDUR_SURELERI.length - 1)];

    // --- durum satırı ---
    var zamanYazi = durdu ? "§c§lDURDU" + (bitis > 0 ? " §7(" + saatYaz(bitis - simdi()) + ")" : "") : "§a§lAKIŞTA";

    etiket(B, "§7Zaman: " + zamanYazi + "   §7Hız: §f§l" + HIZ_KADEMELERI[kademe].ad + (kayit ? "   §7Geçmiş: §b" + gec + " sn" : ""), 10, 37, 310, C_YAZI);
    dugme(B, kayit ? "Zamangaç: AÇIK" : "Zamangaç: KAPALI", "a_kayit", W - 130, 33, 120, 16, kayit ? 0x1f6f8c : 0x7a2a30, "Geri sarmak için Zamangaç açık olmalı (hareket geçmişini kaydeder)");

    // --- durdur / aç ---
    dugme(B, "ZAMANI DURDUR", "a_durdur", 10, 54, 215, 36, 0xa8323a, "Yarıçaptaki herkesi dondurur. Süre: " + sure[0] + " (Ayarlar'dan değişir)");
    dugme(B, "ZAMANI AÇ", "a_ac", 235, 54, 215, 36, 0x1f8c5e, "Dondurulanları serbest bırakır");

    // --- geri sar ---
    kart(B, 10, 98, 215, 66, "GERİ SAR", C_MOR);
    kutu(B, "f_miktar", 20, 118, 70, 8, "10");
    etiket(B, g.mod === 0 ? "saniye geriye" : "blok geriye", 96, 120, 125, C_SOLUK);
    dugme(B, calisan > 0 ? "SARILIYOR... (durdur)" : "GERİ SAR", "a_geri_sar", 20, 140, 195, 20, calisan > 0 ? 0xa8323a : 0x5a3fd1, calisan > 0 ? "Sarma sürüyor: tekrar tıklarsan durdurur" : "Yarıçaptaki herkesi geri sarar");
```
