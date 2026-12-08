# Süreli durumlar (timed states)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](sureli-durumlar-2.md)

Bir durumun (state) belirli saniye sonra kendiliğinden silinmesini sağlar. Soğuma süresi (cooldown), geçici ödül bayrağı veya süreli bölge bayrağı için kullanılır. Kullanan: harita yapımcısı (script yazan). Sunucu sahibi için ek bir ayar ya da komut yoktur.

## Nasıl kullanılır

- Önce durumu oluştur (`setNumber` / `setString`), sonra `setExpiry` ile süresini ver.
- Süre **gerçek zamanla** (duvar saati, `System.currentTimeMillis()`) ölçülür. Sunucu kapalıyken de süre akar.
- Süre dolunca durum `reset` ile silinir ve `state_changed` olayı tetiklenir (değeri `null`).
- Süreyi yeniden `setExpiry` ile vermek, kalan süreyi değil yeni süreyi ayarlar. `setNumber` / `setString` çağrısı süreyi değiştirmez.
- `setExpiry(id, 0)` (veya negatif) süreyi kaldırır, durum kalıcı olur.
- Kontrol sıklığı: sunucu tarafında saniyede bir (20 tick'te bir).

| Süre dolunca / ne zaman | Davranış |
|---|---|
| Sunucu (global) durumu | `Mappet.states`, `serverTick` içinde saniyede bir kontrol edilir (`EventHandler.expireTimedStates`). |
| Oyuncu durumu | Yalnızca çevrimiçi oyuncular kontrol edilir. Çevrimdışıyken süre akar, giriş yapınca bir sonraki kontrolde silinir. |
| NPC durumu | NPC yüklüyken, `ticksExisted % 20 == 0` olduğunda kontrol edilir (`EntityNpc.updateNpc`). Yüklü değilken silinmez. |
| Silme yöntemi | `States.expire` her süresi dolan kimlik için `reset(id)` çağırır. Yani `reset` ile aynı sonuç ve aynı `state_changed` tetikleyicisi. |
