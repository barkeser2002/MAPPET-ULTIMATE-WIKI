# Kendini yeniden zamanlayan tick döngüsü

[← Teknikler](index.md) · [← Master](../wiki.md)

Birkaç saniye süren ve her tick güncellenmesi gereken sahne ve efektler için. Fonksiyon işini yapar, sayacı artırır ve kendini sonraki tick'e yeniden zamanlar.

```javascript
var S = { t: 0, ad: String(p.getName()) };   // tüm durum tek nesnede
c.scheduleScript(1, function dongu(ctx) {
    try {
        var pl = ctx.getServer().getPlayer(S.ad);   // her tick yeniden bul
        if (!pl) { bitir(ctx, S); return; }
        // ... S.t anına göre iş ...
        S.t++;
        if (S.t > BITIS) { bitir(ctx, S); return; }
        ctx.scheduleScript(0, dongu);               // 0 = sonraki tick
    } catch (e) { bitir(ctx, S); }
});
```

## Kurallar
- Durum, kapanıştaki (closure) `S` nesnesinde yaşar; state'e yalnızca kilit ve jeton yazılır.
- Eski oyuncu nesnesine güvenilmez, her tick adıyla yeniden alınır; oyuncu çıkmışsa sahne toparlanır.
- Dünya da her tick `ctx.getWorld()` ile tazelenir.
- Döngünün tamamı try/catch içindedir; hata olursa da toparlama fonksiyonu çalışır.
- Döngünün içinden `1` yazılırsa iş 2 tick'te bir çalışır ve sahne iki kat uzar ([nedeni](../ornekler/guc-efekt/dongu-suresi.md)). dovus.js böyledir: 440 adımı yaklaşık 44 saniye sürer.
- Sonraki tick yalnızca en sonda zamanlanır; erken `return` döngüyü bitirir.

Örnek: dovus.js [dovusBaslat()](../root-scripts/dovus/dovusBaslat-2.md), toparlama [dovusBitir()](../root-scripts/dovus/dovusBitir.md). API: [`IScriptEvent.scheduleScript`](../api/IScriptEvent/scheduleScript.md), [`IScriptServer.getPlayer`](../api/IScriptServer/getPlayer.md). Dışarıdan durdurma: [jetonla iptal](iptal-jetonu.md).
