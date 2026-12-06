# test.js — haberEkle() (satır 4299)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](haberEkle-2.md)

```javascript
function haberEkle(c) {
    try {
        sunucuHazirla(c);

        var kategori = "Sistem";
        var baslik = "Sunucu Duyurusu";
        var detay = "Sunucuda yeni bir gelisme var. Haberler uygulamasindan takip edebilirsin.";

        if (arguments.length >= 4) {
            kategori = String(arguments[1] || "");
            baslik = String(arguments[2] || "");
            detay = String(arguments[3] || "");
        } else if (arguments.length === 3) {
            kategori = String(arguments[1] || "");
            baslik = String(arguments[2] || "");
            detay = "";
        } else if (arguments.length === 2) {
            var s = String(arguments[1] || "");
            var par = s.split("|");
            if (par.length >= 3) {
                kategori = par[0];
                baslik = par[1];
                detay = par.slice(2).join("|");
            } else if (par.length === 2) {
                kategori = par[0];
                baslik = par[1];
                detay = "";
            } else {
                baslik = s;
            }
        }

        kategori = kategoriDuzelt(kategori);
        baslik = trim(baslik);
        detay = trim(detay);
        if (!baslik) baslik = "Sunucu Duyurusu";
        if (!detay) detay = "Detay girilmedi.";

        var arr = haberleriAl();
        var hb = {
            id: uid("n"),
            kategori: kategori,
            baslik: kisalt(baslik, 60),
            detay: detay,
            saat: saatStr(varsayilanAyar()),
            tarih: tarihStr(),
            ts: nowMs()
        };
        arr.unshift(hb);
        while (arr.length > CONFIG.maxHaber) arr.pop();
        saveJSON("pc_news_global", arr);

        try {
            var ps = c.getServer().getAllPlayers();
            var it = ps.iterator();
```
