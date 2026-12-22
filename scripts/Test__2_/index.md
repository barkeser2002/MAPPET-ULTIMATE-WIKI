# Test (2).js

[← Master](../../wiki.md) · Ham kod: [Test (2).js](../../raw/SUNUCU-SKR%C4%B0PTLER/Test%20%282%29.js)

Bakılan yere gizli kapan kurar. Yakalanan oyuncu serbest bırakılana dek yerine kilitlenir. Menüden yanına çekilir, onunla yer değiştirilir ya da bırakılır; `yok` görünmezlik verir.

**Çalıştırma:** Dosya adında boşluk var, komut onu iki kelime okur; önce adını değiştir. `main` menüyü açar; `kur`, `kaldir`, `allbreak`, `cek`, `degistir`, `coz`, `yok` doğrudan da çağrılır.

**Ayarlar:**

- `OWNER`: kullanabilen tek oyuncu
- `TRAP_RANGE` = 5: kurma menzili (blok)
- `ANNOUNCE_RANGE` = 10: kurulma iletisinin menzili

**Dikkat:**

- Yükseklik hesabı kayık görünüyor (`pos.y - 0.15`): koda göre tam blokta duran değil, zıplayan ya da düşen yakalanır.
- `yok`, morph için `Lal2` ve `Lal1` Mappet olaylarını tetikler; olaylar yoksa yalnız görünmezlik işler.

Mappet API: `get`, `set`, `createUI`, `playSound`, `getParticleType`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [defaultState()](defaultState.md)
- [loadState()](loadState.md)
- [saveState()](saveState.md)
- [main()](main.md)
- [start()](start.md)
- [openMainMenu()](openMainMenu.md) (2 parça)
- [openTargetMenu()](openTargetMenu.md)
- [handler()](handler.md)
- [kur()](kur.md)
- [kaldir()](kaldir.md)
- [allbreak()](allbreak.md)
- [yok()](yok.md)
- [cek()](cek.md)
- [degistir()](degistir.md)
- [coz()](coz.md)
- [pullByName()](pullByName.md)
- [swapByName()](swapByName.md)
- [unlockByName()](unlockByName.md)
- [lalLoop()](lalLoop.md)
- [startLoop()](startLoop.md)
- [keepLockedPlayers()](keepLockedPlayers.md)
- [renderTraps()](renderTraps.md)
- [checkTrapCatches()](checkTrapCatches.md)
- [renderLockedRings()](renderLockedRings.md)
- [announceTrap()](announceTrap.md)
- [removeSound()](removeSound.md)
- [caughtSound()](caughtSound.md)
- [blinkEffect()](blinkEffect.md)

[sonraki → index-2](index-2.md)
