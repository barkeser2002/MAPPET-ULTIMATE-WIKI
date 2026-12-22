# uzaytasi.js — ekranYet() (satır 1815)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranYet.md)

```javascript
    kart(B, CX + 244, 36, 114, 112, "UZAY KAFESİ", C_TURUNCU);
    etiket(B, "Yarıçap", CX + 254, 50, 100, C_SOLUK);
    trackpad("t_kafes_r", Math.max(3, Math.min(20, ayarSayi(p, "uz_kafes_r", 8))), 3, 20, CX + 252, 61, 98);
    etiket(B, "Süre (sn)", CX + 254, 78, 100, C_SOLUK);
    trackpad("t_kafes_sn", Math.max(3, Math.min(60, ayarSayi(p, "uz_kafes_sn", 15))), 3, 60, CX + 252, 89, 98);
    dugme(B, "Mod: " + (mod === 0 ? "HAPSET" : "KALKAN"), "a_kafes_mod", CX + 252, 110, 98, 16, mod === 0 ? 0xa8323a : 0x1f8c5e, "Hapset: içeridekiler çıkamaz. Kalkan: kimse giremez");

    kart(B, CX, 154, CW, 60, "YETENEKLER", C_ALTIN);
    yazi(B, "§bIşınlan §8(8) §7baktığın yere atlar  §bUzay Çek §8(15) §7bakılanı önüne çeker\n§bYer Değiştir §8(15) §7bakılanla yer değiştirir  §bPortal §8(30) §7iki noktayı bağlar\n§bKuyu §8(35) §7girdap: yakındakileri döndürüp çeker  §bKafes §8(40) §7küre içine hapseder", CX + 10, 168, CW - 16, 44);

    dugme(B, "Ayarları Kaydet", "a_yet_kaydet", CX, 220, CW, 20, 0x1a5fb5);
}
```
