# Kopya kâğıdı: Oyuncu ve varlık

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](oyuncu-ve-varlik-2.md)

Her varlıkta çalışanlar [IScriptEntity](../api/IScriptEntity/index.md), yalnızca oyuncuda çalışanlar [IScriptPlayer](../api/IScriptPlayer/index.md) sayfasındadır. Oyuncu olmayan varlıkta oyuncu çağrısı hata verir; önce `isPlayer()` ile sına.

## Her varlıkta

| Çağrı | Not |
| --- | --- |
| `e.getName()` | Ad. Karşılaştırmadan önce `String(...)` ile çevir. |
| `e.getUniqueId()` | Değişmeyen kimlik; komutta seçici yerine yazılabilir. |
| `e.isPlayer()`, `e.isNPC()`, `e.isLivingBase()` | Tür sınaması. Yerdeki eşya ve ok canlı değildir. |
| `e.isSame(baska)` | İki nesne aynı varlık mı. `===` ile karşılaştırma. |
| `e.getPosition()` | Ayak konumu: `.x`, `.y`, `.z`. |
| `e.setPosition(x, y, z)` | Işınlar. |
| `e.getLook()` | Bakış yönü, uzunluğu 1 olan vektör. |
| `e.getYaw()`, `e.getPitch()` | Yatay ve dikey bakış açısı (derece). |
| `e.getEyeHeight()` | Göz yüksekliği; ışın başlangıcı `pos.y + getEyeHeight()`. |
| `e.setMotion(x, y, z)`, `e.addMotion(x, y, z)` | Hız verir, hıza ekler. Blok/tick. |
| `e.getHp()`, `e.setHp(n)`, `e.getMaxHp()` | Can. 2 can bir kalptir. |
| `e.damage(n)`, `e.damageAs(kim, n)` | Hasar; ikincisi saldıranı da bildirir. |
| `e.kill()`, `e.remove()` | Öldürür (ölüm efektli), iz bırakmadan siler. |
| `e.isSneaking()`, `e.isSprinting()`, `e.isOnGround()` | Anlık durum. |
| `e.rayTrace(mesafe)`, `e.rayTraceBlock(mesafe)` | Bakılan varlık ya da blok. |
| `e.getMainItem()`, `e.giveItem(esya)` | Eldeki eşya, eşya verme. |
| `e.applyPotion(tur, tick, seviye, parcacik)` | İksir etkisi; tür `mappet.getPotion("speed")`. |
| `e.hasPotion(tur)`, `e.removePotion(tur)` | Etki var mı, kaldır. |
| `e.getStates()` | State'ler. Yalnızca oyuncu ve NPC'de vardır. |
