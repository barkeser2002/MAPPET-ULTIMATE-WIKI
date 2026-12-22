# IScriptPlayer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](index.md) · [sonraki](index-3.md)

## Arayüz ve HUD

- [`openUI`](openUI.md): `mappet.createUI` ile kurulan arayüzü oyuncuya açar
- [`closeUI`](closeUI.md): Oyuncunun açık ekranını kapatır: script arayüzü, sandık, envanter, Mappet paneli
- [`getUIContext`](getUIContext.md): Açık script arayüzünün bağlamını döndürür; açık arayüz yoksa `null`
- [`setupHUD`](setupHUD.md): Mappet panelinde hazırlanmış HUD sahnesini oyuncunun ekranına koyar
- [`changeHUDMorph`](changeHUDMorph.md): Açık HUD sahnesindeki tek bir morph'u değiştirir; sahnenin tamamını yeniden göndermez
- [`closeHUD`](closeHUD.md): Tek bir HUD sahnesini kapatır
- [`closeAllHUD`](closeAllHUD.md): Oyuncunun bütün HUD sahnelerini kapatır
- [`getDisplayedHUDs`](getDisplayedHUDs.md): Oyuncuda görünen bütün HUD sahnelerini (genel olanlar dahil) NBT olarak döndürür
- [`getGlobalDisplayedHUDs`](getGlobalDisplayedHUDs.md): Oyuncuda kayıtlı olan ve başka oyunculara da gösterilen genel HUD sahnelerini NBT olarak döndürür

## Envanter ve eşya

- [`getInventory`](getInventory.md): Oyuncunun envanterini döndürür
- [`getEnderChest`](getEnderChest.md): Oyuncunun ender sandığı envanterini döndürür (27 yuva)
- [`getHotbarIndex`](getHotbarIndex.md): Seçili hızlı erişim yuvasını döndürür (0-8)
- [`setHotbarIndex`](setHotbarIndex.md): Seçili hızlı erişim yuvasını değiştirir. 0-8 dışındaki değer yok sayılır
- [`getCooldown`](getCooldown.md): Eşyanın kalan beklemesini **oran** olarak döndürür: 1 yeni başladı, 0 hazır
- [`setCooldown`](setCooldown.md): Eşyaya bekleme koyar; yuvada beyaz perde görünür
- [`resetCooldown`](resetCooldown.md): Eşyanın beklemesini kaldırır
