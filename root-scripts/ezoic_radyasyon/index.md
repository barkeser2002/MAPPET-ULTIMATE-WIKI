# ezoic_radyasyon.js

[← Master](../../wiki.md) · Ham kod: [ezoic_radyasyon.js](../../raw/ezoic_radyasyon.js)

Beş radyasyon gücü; hepsi 6 saniyelik şarjla başlar: 30 blok etkili patlama, 30 blok giden ve çarpınca patlayan ışın, 30 bloğa yayılan yer dalgası, 20 saniyelik mermi çeviren kalkan, 10 saniyelik hız. Kırılan bloklar 4 saniyede döner.

**Çalıştırma:** Güçler `ability1` ile `ability5` arasındaki fonksiyonlardır, ayrı eşyaların sağ tıkına bağlanır. Örnek: `/mp script exec @p ezoic_radyasyon ability3`.

**Ayarlar:**

- `CHARGE_TICKS` = 60: şarj süresi (adım)
- `OUTER_RADIUS` = 30: etki yarıçapı (blok)

**Dikkat:**

- Script hasar vermez, yalnız iter. Hasar `ezodm` ve `ezodm2` olaylarına bırakılmıştır; bunlar vurulan oyuncunun yetkisiyle tetiklenir, yetkisiz oyuncuda çalışmaz.
- Kalkan `ezo_shield` state'ini 1 yapar; hasarı yansıtmak ayrı bir olay ister.
- Yetki ve bekleme süresi denetimi yok.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `getParticleType`, `spawnParticles`, `createCompound`, `createBlockState`, `createMorph`, `displayMorph`, `playSound`, `getPotion`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (3 parça)
- [ability1()](ability1.md)
- [ability2()](ability2.md)
- [ability3()](ability3.md)
- [ability4()](ability4.md)
- [ability5()](ability5.md)
- [main()](main.md)
- [spawnFx()](spawnFx.md)
- [isEzoic()](isEzoic.md)
- [scheduleRestore()](scheduleRestore.md)
- [spawnSafeFallingBlock()](spawnSafeFallingBlock.md)
- [destroySphere()](destroySphere.md) (2 parça)
- [beginCharge()](beginCharge.md) (2 parça)
- [runBlast()](runBlast.md) (2 parça)
- [runBeam()](runBeam.md) (4 parça)
- [runSlam()](runSlam.md) (3 parça)
- [runShield()](runShield.md) (3 parça)

[sonraki → index-2](index-2.md)
