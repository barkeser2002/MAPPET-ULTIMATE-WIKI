# dovus.js

[← Master](../../wiki.md) · Ham kod: [dovus.js](../../raw/dovus.js)

İki oyuncu arasında yazılı, yaklaşık 44 saniyelik bir dövüş sahnesi oynatır: uçan tekme, kombo, yıldırımlı son yumruk. Script iki oyuncuyu her adımda taşır ve morph'larına poz verir. Hedef sonunda 20 saniye baygın kalır; varsayılan ayarda hasar yoktur. Ayrıntı: [analiz](_analiz.md).

**Çalıştırma:** Bir oyuncuya bakıp çalıştır: `/mp script exec @p dovus`. Durdurmak için `iptal` fonksiyonu.

**Ayarlar:**

- `sahip`: başlatabilen tek oyuncu; boşsa herkes
- `menzil` = 12 blok
- `bayilmaTick` = 200: baygınlık (adım)
- `gercekHasar` = 0: vuruş başına hasar
- `gerekliAlan` = 0.45: en az boş alan oranı

**Dikkat:**

- Hedefin onayı alınmaz, sahne boyunca hareket edemez.
- `iptal` 40 blok içindeki başka dövüşleri de bitirir.
- `java.lang.System` kapalıdır; onu kullanan `nowMs` hiç çağrılmadığı için sahne etkilenmez.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Java.type: `net.minecraft.nbt.NBTTagCompound`

Mappet API: `getLogger`, `getParticleType`, `spawnParticles`, `playSound`, `getPotion`, `createMorph`, `getBlock`, `getEntities`

Teknik notları: [teknikler/](../../teknikler/index.md)

## Parçalar
- [analiz (ne yapar, nasıl çalışır)](_analiz.md) (10 parça)
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (8 parça)
- [nowMs()](nowMs.md)
- [N()](N.md)
- [pName()](pName.md)
- [sinirla()](sinirla.md)
- [lerp()](lerp.md)
- [rnd()](rnd.md)
- [yumusat()](yumusat.md)
- [hata()](hata.md)
- [gs()](gs.md)
- [gn()](gn.md)
- [runCmd()](runCmd.md)
- [pos()](pos.md)
- [yawAl()](yawAl.md)
- [pitchAl()](pitchAl.md)
- [oyuncuAl()](oyuncuAl.md)
- [fx()](fx.md)
- [toz()](toz.md)
- [ses()](ses.md)
- [iksir()](iksir.md)

[sonraki → index-2](index-2.md)
