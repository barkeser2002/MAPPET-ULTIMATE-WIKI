# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/9 · [önceki](sandbox-3.md) · [sonraki](sandbox-5.md)

## Sınıf filtresi: erişilebilen Java sınıfları (`MappetClassFilter`)

Varsayılan red. İzin verilen sınıflar, yalnızca Mappet API'sinin dönüş tipleri ve birkaç paket/veri sınıfıdır.

- **Temel tipler:** `java.lang.String`, `Object`, `Math`, `Integer`, `Long`, `Double`, `Float`, `Boolean`, `Character`, `Byte`, `Short`, `Number`, `StringBuilder`, `CharSequence`, `Comparable`, `Iterable`.
- **İstisnalar:** `Exception`, `RuntimeException`, `Error`, `Throwable`, `IllegalArgumentException`, `IllegalStateException`, `ClassCastException`, `ClassNotFoundException`, `NullPointerException`, `IndexOutOfBoundsException`, `NumberFormatException`, `UnsupportedOperationException`, `ArithmeticException`.
- **Önek izinleri:** `java.util.function.*`, `java.util.stream.*`, `java.math.*`, `net.minecraft.network.play.server.*`, `net.minecraftforge.fml.common.network.*`.
- **`java.util.*`:** genel olarak izinli, ama `java.util.zip.`, `jar.`, `prefs.`, `logging.`, `concurrent.`, `ServiceLoader`, `ResourceBundle` ve `PropertyResourceBundle`/`ListResourceBundle` yasak.
- **Açıkça izinli tekil sınıflar (örnek):** `java.io.File`, `java.net.URL`, `java.util.Scanner`, `java.lang.Thread`, `java.lang.Runnable`, `java.io.OutputStreamWriter`, `net.minecraft.nbt.NBTTagCompound`, `net.minecraft.potion.PotionEffect`, `mchorse.mappet.entities.EntityNpc`, `mchorse.mappet.api.npcs.Npc`, `mchorse.mappet.api.npcs.NpcState`, `mchorse.mappet.api.scripts.code.entities.ScriptNpc`.
- **Her zaman yasak (red listesi, izin listesini ezer):** `java.util.Formatter`, `java.io.FileOutputStream`, `java.io.FileWriter`, `java.io.PrintWriter`, `java.io.PrintStream`, `java.io.RandomAccessFile`, `java.io.ObjectOutputStream`, `java.io.ObjectInputStream`.
