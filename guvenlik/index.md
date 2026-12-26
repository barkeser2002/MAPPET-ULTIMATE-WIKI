# Güvenlik: scripte açık ve kapalı olanlar

[← Master](../wiki.md)

Parça 1/3 · [sonraki](index-2.md)

Bu sunucunun Mappet'i scriptleri dört yerde sınırlar: `Java.type` ile alınan sınıflar, kodda geçen yasak ifadeler, dosya ve süreç işlemleri, scriptin çalıştırdığı komutlar. `mappet`, `c` ve oradan gelen nesneler bu sınırlardan etkilenmez; `Java.type` kullanmayan bir script çoğu zaman hiçbirine takılmaz.

Bu sayfa özettir ve Mappet 1.3.41 kaynağıyla karşılaştırıldı. Tam başvuru: [script sınırları](../yenilikler/script/sandbox.md). Genel Mappet'te bu süzgeçler yoktur.

## Java sınıfları

Süzgeç izin listesiyle çalışır: listede olmayan sınıf kapalıdır.

| Durum | Sınıflar |
|---|---|
| Açık | `java.util.*` koleksiyonları, `UUID`, `Random`, `Timer`, `Scanner`; `java.util.function.*`, `java.util.stream.*`, `java.math.*` |
| Açık | `java.lang` içinden `String`, `Math`, `Object`, sayı türleri, `StringBuilder`, `Thread`, `Runnable` ve sık istisnalar |
| Açık | `NBTTagCompound`, `PotionEffect`, `EntityEquipmentSlot`, sunucudan istemciye giden paketler (`net.minecraft.network.play.server.*`), Forge ağ sınıfları |
| Açık | `java.io.File`, `OutputStreamWriter` |
| Kapalı | `java.lang.System`, `Runtime`, `ProcessBuilder`, `Class`, `ClassLoader` ve yansıma (`getClass()`, `getDeclaredField`) |
| Kapalı | `java.net.URL` (internet için [`c.httpGet`](../yenilikler/script/http.md)), dosyaya yazan sınıflar (`FileOutputStream`, `FileWriter`, `PrintWriter`), `java.nio.file.*`, `java.util.zip.*`, `java.util.concurrent.*` |
| Kapalı | `org.bukkit.*`, `net.minecraft.server.*`, `net.minecraft.util.*` (`BlockPos` gibi) ve listede olmayan bütün oyun ve Mappet sınıfları |

Kapalı sınıfta `Java.type` hata fırlatır ve sunucu günlüğüne `[Mappet-Guard] BLOCKED Java.type: <sınıf>` satırı düşer. Tam liste: [sınıf filtresi](../yenilikler/script/sandbox-5.md).
