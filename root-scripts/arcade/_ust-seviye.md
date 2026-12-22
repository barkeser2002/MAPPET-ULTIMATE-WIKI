# arcade.js — üst seviye kod

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ARCADE  -  Tek scriptte 5 oyun:  Breakout, Tetris, 2048, Satranc
//  Script adi: arcade   (Mappet panelinde sonuna .js yazma)
//
//  main(c)       -> Arcade menusunu acar   (trigger / item / komut / tus)
//  Ek giris noktalari (istersen dogrudan baslat):
//     breakout(c)  tetris(c)  oyun2048(c)  satranc(c)
//
//  Her oyunda  M = Arcade menusu,  ESC = kapat.
//  Oyunlar kapatilinca duraklar, tekrar acinca kaldigin yerden devam eder.
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
//  Script Nashorn (ES5) uyumludur: let / const / => / `` kullanilmaz.
// =====================================================================
// ---------------------------------------------------------------- oyun dongusu yoneticisi
// Her oyuncu icin tek bir "token"li dongu calisir. Duraklat/devam hizli yapilsa bile
// dongu asla donmaz ve asla cift calismaz.
var Loop = {
    ensure: function (c, p, game, period)
    {
        var name = nm(p);
        var now = worldTime(p);
        var L = jget("arc.loop." + name) || { tok: 0, g: "", t: -9999 };
        if (L.g === game && now - L.t <= period * 4 + 10) return;
        L.tok = (L.tok || 0) + 1;
        L.g = game;
        L.t = now;
        jset("arc.loop." + name, L);
        c.setValue("arcName", name);
        c.setValue("arcGame", game);
        c.setValue("arcTok", String(L.tok));
        c.scheduleScript("tick", period);
    }
};
// =====================================================================
//  OYUN KAYIT DEFTERI + GIRIS NOKTALARI
// =====================================================================
var G = { hub: Hub, br: Breakout, tt: Tetris, g48: Game2048, ch: Chess };
```
