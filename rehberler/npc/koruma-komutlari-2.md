# Rehber: Koruma NPC'lerini sohbetten yönetme

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](koruma-komutlari.md)

Koruma scripti her turda bayrağa bakar:

```javascript
if (mappet.get("koruma_aktif") === false) return;      // "bırak" denmiş, saldırma
```

Bayrak [geçici bellekte](../veri-saklama/gecici-bellek.md) durur; sunucu yeniden başlayınca silinir ve koruma varsayılan haline (açık) döner. Kalıcı olması gerekiyorsa sunucu state'ine yaz.

Dikkat edilecekler:

- Mappet 1.3.21'den eski sürümlerde `follow` hemen işlesin diye korumaların şablonunda takip hedefi baştan dolu olmalı, bkz. [NPC davranışı](npc-davranis.md).
- Kaynak script komut olmayan mesajları da iptal ediyor; yukarıdaki sürüm önce komutu tanır, sonra iptal eder, bkz. [sohbet komutu](../sohbet-ve-komut/sohbet-komutu.md).
- Komutu yalnızca korunan oyuncu verebilmeli. Başa bir ad ya da yetki kontrolü ekle, bkz. [yetki kontrolü](../temeller/yetki-kontrolu.md).
- Bayrak sunucu genelidir: bir oyuncunun "bırak" demesi herkesin korumasını durdurur. Kişiye özel olması için anahtara oyuncunun adını ekle (`"koruma_aktif." + ad`).

Kaynak scriptler: `birak.js`
