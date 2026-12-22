# Darklord.js

[← Master](../../wiki.md) · Ham kod: [Darklord.js](../../raw/Darklord.js)

Üç kişilik bir ekibin kan gücü sistemi: göz eşyasıyla telepati, çevreye blok yayma, ekip arkadaşına ışınlanma, oyuncu mühürleyip izleme, zırh, görünmez toz formu ve 18 blokluk kapalı alan.

**Çalıştırma:** `main`'i sohbet tetikleyicisine ve göz eşyasının sağ tıkına bağla. Komutlar: `!telepati`, `!kan_yay`, `!kan_gecis`, `!muhur`, `!iz`, `!muhur_gecis`, `!zirh`, `!toz`, `!alan`, `!alan_kapan`.

**Ayarlar:**

- `MEMBERS`, `ADMIN`: ekip ve yetkili
- `DOMAIN_RADIUS` = 18: alan yarıçapı

**Dikkat:**

- Ünlem şart değil: `durum`, `iz`, `alan` gibi bir sözle başlayan her sohbet mesajı komut sayılır ve sohbete düşmez, ekip dışından yazılsa da.
- Yayılmanın yarıçapına üst sınır yok; eski bloklar yalnız bellekte durur.
- Toz formu yansıma kullanır; yeni Mappet'te kapalı olduğundan eksik çalışabilir.

Java.type: `net.minecraft.nbt.NBTTagCompound`

Mappet API: `get`, `set`, `createUI`, `createBlockState`, `getBlock`, `hasTileEntity`, `getTileEntity`, `setTileEntity`, `createCompound`, `setBlock`, `getParticleType`, `spawnParticles`, `getPotion`, `getPlayers`, `toNBT`, `playSound`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [defaultState()](defaultState.md)
- [loadState()](loadState.md)
- [saveState()](saveState.md)
- [normalizeState()](normalizeState.md)
- [getPlayer()](getPlayer.md)
- [main()](main.md)
- [handler()](handler.md) (2 parça)
- [handleMenuClick()](handleMenuClick.md)
- [handleMessageClick()](handleMessageClick.md)
- [handleAdminCommand()](handleAdminCommand.md)
- [saveEyeCommand()](saveEyeCommand.md)
- [handleEyeRightClick()](handleEyeRightClick.md)
- [openTelepathyMenu()](openTelepathyMenu.md)
- [openMessageMenu()](openMessageMenu.md)
- [sendTelepathy()](sendTelepathy.md)
- [drawUiButton()](drawUiButton.md)

[sonraki → index-2](index-2.md)
