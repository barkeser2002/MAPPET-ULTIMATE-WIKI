# IScriptInventory

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Envanter: oyuncunun envanteri, ender sandığı ya da dünyadaki bir sandık.

- Nasıl alınır: `oyuncu.getInventory()`, `oyuncu.getEnderChest()`, `world.getInventory(x, y, z)`
- [Tam örnek](_giris.md)
- Ayrıca bak: [Envanter okuma](../../rehberler/envanter/envanter-okuma.md)
- Özgün İngilizce Javadoc: [ai/api/IScriptInventory.txt](../../ai/api/IScriptInventory.txt)

## Yuvalar

- [`size`](size.md): Yuva sayısını döndürür
- [`getStack`](getStack.md): Yuvadaki eşya yığınını döndürür; yuva boşsa boş yığın gelir (`null` değil)
- [`setStack`](setStack.md): Yuvadaki yığını değiştirir; `null` ya da boş yığın yuvayı boşaltır
- [`removeStack`](removeStack.md): Yuvadaki yığını çıkarır ve döndürür
- [`clear`](clear.md): Bütün yuvaları boşaltır; eşyalar kaybolur
- [`isEmpty`](isEmpty.md): Envanter tümüyle boş mu, söyler

## Ad ve ham nesne

- [`getName`](getName.md): Envanterin adını döndürür
- [`setName`](setName.md): Adlandırılabilen envanterin (sandık gibi) adını değiştirir; diğerlerinde etkisizdir
- [`hasCustomName`](hasCustomName.md): Envantere özel ad verilmiş mi, söyler
- [`getMinecraftInventory`](getMinecraftInventory.md): Ham Minecraft envanter nesnesini döndürür
