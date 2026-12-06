# Kopya kâğıdı: En çok kullanılan çağrılar

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](en-cok-kullanilanlar.md) · [sonraki](en-cok-kullanilanlar-3.md)

## Üçte birinde

| Çağrı | Script | Konu |
| --- | --- | --- |
| `getEntities(...)` | 77 | [Yarıçap taraması](../rehberler/hedefleme/yaricap-taramasi.md) |
| `spawnParticles`, `getParticleType` | 76, 75 | [Parçacık](../rehberler/efektler/parcacik-temelleri.md) |
| `c.executeCommand(...)` | 73 | [Komut](komutlar.md) |
| `closeUI()`, `isClosed()` | 69, 65 | Menüyü kapatma, kapandığını anlama |
| `rect(...)` | 65 | [Grafik katmanı](../rehberler/grafik/panel-cizimi.md) |
| `c.getValue(...)` | 60 | [Tetikleyici değerleri](../rehberler/temeller/tetikleyiciler.md) |
| `getBlock(...)` | 56 | [Blok okuma](../rehberler/bloklar/blok-okuma-ve-koyma.md) |
| `sendActionBar(...)` | 45 | Aksiyon çubuğu |

En çok yazılan çağrı `rect`: 65 scriptte 1.168 kez geçiyor, yani özel çizimli bir panelin kodunda ortalama 18 `rect` satırı var. Çizimi sarmalayan kısa yardımcılar yazmak bu yüzden karşılığını verir ([renk yardımcıları](../rehberler/grafik/renk-yardimcilari.md)).

## Komutla yapılan, API'de karşılığı olan işler

Scriptlerde 297 `executeCommand` çağrısı var. En sık çalıştırılan komutların çoğu doğrudan API ile yapılabilir. Yanlış yazılmış komut sessizce başarısız olur; API çağrısında yanlış ad çoğu zaman hata verir ve fark edilir.

| Komut | Kaç kez | API karşılığı |
| --- | --- | --- |
| `effect` | 92 | `e.applyPotion(mappet.getPotion("ad"), tick, seviye, false)` |
| `title` | 35 | `p.sendTitle`, `p.sendSubtitle`, `p.sendActionBar` |
| `particle` | 22 | `dunya.spawnParticles(...)` |
| `gamemode` | 19 | `p.setGameMode(n)` |
| `playsound` | 14 | `dunya.playSound(...)`, `p.playSound(...)` |
| `tp` | 11 | `e.setPosition(x, y, z)` |
