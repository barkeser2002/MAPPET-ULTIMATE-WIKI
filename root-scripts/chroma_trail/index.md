# chroma_trail.js

[← Master](../../wiki.md) · Ham kod: [chroma_trail.js](../../raw/chroma_trail.js)

Yürüyen oyuncunun bastığı tam blokları seçilen blokla değiştirir. Her blok 12 saniye sonra eski haline döner (2-60 saniye ayarlanır). Havada, yarım blokta, sandıkta ve üstü dolu blokta iz bırakmaz.

**Çalıştırma:** Eşyanın üç sağ tık olayına `main` bağlanır; eğilince menü açılır. Elle: `/mp script exec @p chroma_trail`. Giriş olayına `recover`, blok kırma olayına `blockBreak` eklenebilir.

**Ayarlar:**

- `DEFAULT_BLOCK` = `blockbuster:green`, `DEFAULT_META` = 6: iz bloğu
- `DEFAULT_LIFE` = 12: süre (sn)

**Dikkat:**

- Sunucu kapanırsa kalan izler `recover` bağlıysa girişte, değilse eşya ilk kullanıldığında geri konur.
- `blockBreak` bağlanmazsa hayatta kalma modunda iz blokları toplanabilir.

Java.type: `java.util.HashMap`

Mappet API: `get`, `set`, `createBlockState`, `getLogger`, `createUI`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (6 parça)
- [now()](now.md)
- [worldTick()](worldTick.md)
- [sessionId()](sessionId.md)
- [trim()](trim.md)
- [keyOf()](keyOf.md)
- [getClaims()](getClaims.md)
- [makeState()](makeState.md)
- [trailError()](trailError.md)
- [clampLife()](clampLife.md)
- [getLife()](getLife.md)
- [getSpec()](getSpec.md)
- [isLoopAlive()](isLoopAlive.md)
- [isOn()](isOn.md)
- [writeList()](writeList.md)
- [loadChunk()](loadChunk.md)
- [putBack()](putBack.md)
- [restoreFromString()](restoreFromString.md)
- [recoverAfterBoot()](recoverAfterBoot.md)
- [recoverPlayer()](recoverPlayer.md)
- [main()](main.md)
- [recover()](recover.md)
- [blockBreak()](blockBreak.md)
- [toggleTrail()](toggleTrail.md)
- [clearAll()](clearAll.md)
- [startLoop()](startLoop.md) (8 parça)
- [at()](at.md)
- [lifeText()](lifeText.md)
- [statusText()](statusText.md)
- [toggleText()](toggleText.md)
- [openMenu()](openMenu.md) (2 parça)

[sonraki → index-2](index-2.md)
