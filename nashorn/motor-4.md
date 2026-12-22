# Script motoru: Nashorn'a giriş

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 4/5 · [önceki](motor-3.md) · [sonraki](motor-5.md)

## ES5 sınırları ve `Java.type`

- Scriptler ES5 tarzında yazılmalıdır: `var`, `function`. Ok fonksiyonu, şablon dizesi ve sınıf sözdizimi kullanılmamalıdır.
- Not: motor `--language=es6` ve `-scripting` seçenekleriyle açılır (`ScriptSanitizer.java`). Bu sayede `let` ve `const` çalışır (Mappet'in `ScriptSanitizerTest` testi bunu dener). ES6'nın kalanı Java 8'in Nashorn'unda tam değildir. Bu wiki'deki örnekler ES5 kalır.
- `Java.type('sinif')` ile Java sınıfına erişim vardır, ama `MappetClassFilter` varsayılan olarak yasaklar:
  - Yalnız izin listesindeki sınıflar açılır (`String`, `Math`, sayı tipleri, bazı istisnalar, `java.io.File`, belirli oyun paketi sınıfları ve `java.util.*` bölümü).
  - Liste dışı bir sınıf denenirse hata verir ve sunucu konsoluna `[Mappet-Guard] BLOCKED Java.type: <sınıf>` satırı yazılır.
  - Mappet'in kendi API'si (`mappet`, `c`) binding olarak verildiği için bu filtreden etkilenmez.
- Shell benzeri globaller (`load`, `exit`, `$EXEC`, `readFully` gibi) motordan kaldırılır (`ScriptSanitizer.sanitize`).
- Her çalıştırma `MappetSecurityJail` ile sarılır. Kaydetme, başlatma, REPL ve inline kodda zararlı imza taraması yapılır (`MappetScriptGuard.scan`).

```js
function main(c)
{
    // Doğru: ES5 ve izin verilen sınıf
    var sayi = Java.type('java.lang.Math').random();
    c.getPlayer().send("Rastgele: " + sayi);
}
```
