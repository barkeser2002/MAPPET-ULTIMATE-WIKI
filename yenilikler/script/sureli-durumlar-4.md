# Süreli durumlar (timed states)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](sureli-durumlar-3.md)

- `reset`, `clear` (ve `resetMasked("*")`), `copy` süreleri de temizler / kopyalar. `resetMasked("ad.*")` yalnızca eşleşen durumların süresini siler.
- Süre dolumu `state_changed` tetikleyicisi olarak görünür (`current` = `null`). Bu olay, süresi dolan durumu dinleyen tetikleyicileri de çalıştırır.
- Faction puanları `factions.` önekli normal durumlardır (`States.FACTIONS_PREFIX`). `setExpiry("factions.<id>", n)` çalışır ve süre dolunca puan silinir (`clearFactionScore` ile aynı). Bu kullanım kodda ayrıca test edilmemiştir.
- Görev (`quests.`) ve diyalog (`dialogue.`) sayaçları da normal durumdur. Süresi dolarsa sayaç sıfırlanır. Bu, "bir kez tamamlandı" kaydını geri alabilir; dikkatli kullan.
- Oyuncu süreleri yalnızca oyuncu çevrimiçiyken kontrol edilir. Süre çevrimdışıyken dolduysa giriş sonrası ilk kontrolde silinir.
- Kontrol saniyede bir olduğu için süre tam saniyesinde silinmeyebilir (en fazla ~1 sn gecikme).
