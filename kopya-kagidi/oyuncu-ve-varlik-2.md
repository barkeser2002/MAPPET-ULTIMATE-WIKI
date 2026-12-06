# Kopya kâğıdı: Oyuncu ve varlık

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](oyuncu-ve-varlik.md)

| Çağrı | Not |
| --- | --- |
| `e.lockPosition(x, y, z)`, `e.unlockPosition()` | Yerinde tutar, bırakır. |
| `e.getMorph()`, `e.setMorph(morph)` | Görünüm. Oyuncu ve NPC'de çalışır. |
| `e.executeCommand("...")` | Komutu o varlık adına çalıştırır. |

## Yalnızca oyuncuda

| Çağrı | Not |
| --- | --- |
| `p.send("...")` | Sohbete, yalnızca ona. |
| `p.sendActionBar("...")` | Envanter çubuğunun üstüne, kısa süreli. |
| `p.sendTitle("...")`, `p.sendSubtitle("...")` | Ekran ortasına. |
| `p.sendTitleDurations(giris, bekleme, cikis)` | Başlık süreleri (tick); başlıktan önce çağrılır. |
| `p.playSound(ad, x, y, z, ses, perde)` | Sesi yalnızca o duyar. |
| `p.playStaticSound(ad, ses, perde)` | Konumsuz ses; oyuncu yürüse de aynı duyulur. |
| `p.openUI(ui, true)`, `p.closeUI()` | Menü açar, kapatır. |
| `p.getUIContext()` | Açık menünün verisi; menü yoksa `null`. |
| `p.getInventory()` | Envanter: `size()`, `getStack(i)`, `setStack(i, esya)`. |
| `p.getGameMode()`, `p.setGameMode(n)` | 0 hayatta kalma, 1 yaratıcı, 2 macera, 3 izleyici. |
| `p.getXpLevel()`, `p.addXp(puan)` | Deneyim. |
| `p.getHunger()`, `p.setHunger(n)` | Açlık, 0 ile 20 arası. |
| `p.setupHUD("ad")`, `p.closeHUD("ad")` | HUD sahnesini açar, kapatır. |
| `p.getHotbarIndex()` | Seçili hızlı erişim yuvası, 0 ile 8 arası. |

Oyuncuyu bulma: `c.getServer().getPlayer("ad")` çevrimiçi değilse `null` verir; `c.getServer().getAllPlayers()` Java listesidir.
