# gojo_purple.js

[← Master](../../wiki.md) · Ham kod: [gojo_purple.js](../../raw/SUNUCU-SKR%C4%B0PTLER/gojo_purple.js)

4 saniye şarj olup 30 blok ilerleyen, sonunda içine çöken mor küre. 3 blok yakındakini öldürür, 8 bloğa kadar her adımda 50 hasar uygular. 3 blokluk tünel açar; her blok 4 saniye sonra geri gelir, sandıklara dokunmaz.

**Çalıştırma:** Eşyanın sağ tık, varlığa tıklama ya da saldırı olayına bağlanır; elle: `/mp script exec @p gojo_purple`. Tıklanan hedef kürenin önüne çekilir.

**Ayarlar:**

- `maxDistance` = 30: menzil
- `killRadius` = 8: etki yarıçapı
- `chargeDuration` = 40: şarj (adım)

**Dikkat:**

- Hiç çağrılmayan `checkAndInstallVoicePack` içinde `java.io.FileOutputStream` ve `java.net.URL` geçtiği için bu sunucunun Mappet'i scripti kaydetmez ve çalıştırmaz ([kod taraması](../../guvenlik/index-2.md)). O fonksiyonu sil.
- `gojo:` ve `jujutsucraft:` sesleri ek paket ister.
- Dolu zeminde `scripts.max_scheduled` sınırı aşılıp küre yarıda kalabilir.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `createMorph`, `createBlockState`, `getPotion`, `getParticleType`, `spawnParticles`, `displayMorph`, `playSound`, `getBlock`, `getTileEntity`, `setBlock`, `summonFallingBlock`, `getEntities`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [main()](main.md) (14 parça)
- [checkAndInstallVoicePack()](checkAndInstallVoicePack.md)
- [downloadFile()](downloadFile.md)
