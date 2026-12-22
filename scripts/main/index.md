# main.js

[← Master](../../wiki.md) · Ham kod: [main.js](../../raw/SUNUCU-SKR%C4%B0PTLER/main.js)

Mappet değil, CustomNPCs 1.12.2 scriptidir. Sohbete `!ai` yazan oyuncuya özel bir pencere açar; yazılan soru dış bir yapay zekâ servisine gider, yanıt yalnız o oyuncuya görünür.

**Çalıştırma:** CustomNPCs'in ecmascript klasörüne konup Forge ya da oyuncu scripti olarak eklenir. `init`, `chat`, `customGuiButton`, `customGuiClosed` olaylarını kullanır.

**Ayarlar:**

- `MAX_HISTORY` = 12: servise gönderilen son mesaj sayısı

**Dikkat:**

- Mappet'te çalışmaz: `main` fonksiyonu yok, pencere CustomNPCs API'siyle kurulur.
- CustomNPCs modu, sunucudan internete çıkış ve her oyuncunun kendi servis anahtarı gerekir. Anahtar dünya verisine düz metin yazılır.
- Yanıt ayrı bir iş parçacığında gelir ve pencere oradan yenilenir; oyun iş parçacığı dışında olduğu için hataya açıktır.

Java.type: `noppes.npcs.api.NpcAPI`, `noppes.npcs.api.gui.ICustomGui`, `java.lang.Thread`, `java.lang.Runnable`, `java.net.URL`, `java.util.Scanner`, `java.io.OutputStreamWriter`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [getWorld()](getWorld.md)
- [loadKey()](loadKey.md)
- [saveKey()](saveKey.md)
- [deleteKey()](deleteKey.md)
- [getState()](getState.md)
- [init()](init.md)
- [chat()](chat.md)
- [playerChat()](playerChat.md)
- [customGuiButton()](customGuiButton.md)
- [customGuiClosed()](customGuiClosed.md)
- [openGui()](openGui.md)
- [readInput()](readInput.md)
- [refreshGui()](refreshGui.md)
- [addLine()](addLine.md)
- [askAI()](askAI.md) (2 parça)
- [pushReply()](pushReply.md)
- [shorten()](shorten.md)
