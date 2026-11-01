# main.js — üst seviye kod

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================
//  Athena AI Chat - CustomNPCs 1.12.2 Script
//  Kullanım: Oyuncu chat'e !ai yazar -> sadece kendisine özel
//  bir GUI açılır, AI ile konuşur. Mesajlar sadece o oyuncuda
//  görünür (kimse göremez).
//
//  KURULUM:
//  1) Dosyayı şuraya koy:
//     .minecraft/customnpcs/scripts/ecmascript/main.js
//  2) Oyunda: /noppes scripts -> Forge Scripts (Global Script)
//     veya Player Scripts -> file: main.js
//     Eventler: init, chat, customGuiButton, customGuiClosed
//  3) Oyuncu chat'e yazar:  !ai
//     Açılan pencereden API Key girer (sadece bir kez) ve sohbete başlar.
// ============================================================

var API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";
var MAX_HISTORY = 12;

// Bellekte tutulan oyuncu state'i (player UUID -> { history, apiKey, mode, lastInput })
var STATE = {};

// Global ayarlar (worldData içinde saklanır)







// ============================================================
// EVENTS
// ============================================================




// CustomNPCs 1.12.2 bazı sürümlerde event ismi farklı olabilir:
// playerChat -> aynı handler'a delegelersin.






// ============================================================
// GUI
// ============================================================








// ============================================================
// AI ÇAĞRISI (async thread, sadece o oyuncuya cevap)
// ============================================================
```
