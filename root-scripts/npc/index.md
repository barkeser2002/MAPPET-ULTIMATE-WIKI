# npc.js

[← Master](../../wiki.md) · Ham kod: [npc.js](../../raw/npc.js)

Zırh askılarından muhafız çağırır. Muhafızlar kodda yazılı tek bir oyuncuyu izler, çevresinde gezinir ya da adı verilen oyuncuya 2,5 bloktan vurur. `Patla!` yaklaşık 10 saniye sayıp onları patlatır, 3 blok yarıçapta silinen bloklar 30 saniye sonra geri gelir.

**Çalıştırma:** `main`'i sohbet tetikleyicisine bağla: `Asker!` (1), `Ordu!` (5), `Takip!`, `Dur!`, `Dağıl!`, `saldır !<oyuncu>`, `Patla!`, `Sil!`, `Yardım!`.

**Ayarlar:**

- `TARGET_NAME`: izlenen oyuncu
- `FOLLOW_SPEED` = 0.18: hız
- `ATTACK_DMG` = 1: vuruş hasarı

**Dikkat:**

- Yetki denetimi yok, sohbete yazan herkes kullanır.
- Silinen bloklar bellekte tutulur; sunucu 30 saniye dolmadan kapanırsa geri gelmez.
- Askının kafa görünümü Blockbuster modunu ister.
- Geri sayım döngüsü kendini `1` ile zamanladığı için kodda yazan 5 saniyenin iki katı sürer ([neden](../../ornekler/guc-efekt/dongu-suresi.md)).

Mappet API: `set`, `get`, `getParticleType`, `createBlockState`, `explode`, `getBlock`, `hasTileEntity`, `getTileEntity`, `setBlock`, `createCompound`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (5 parça)
- [main()](main.md) (2 parça)
- [startsWith()](startsWith.md)
- [spawnGuards()](spawnGuards.md)
- [removeGuards()](removeGuards.md)
- [startExplodeCountdown()](startExplodeCountdown.md) (2 parça)
- [explodeGuards()](explodeGuards.md) (2 parça)
- [startLoop()](startLoop.md) (3 parça)
