# test.js — appMail() (satır 1636)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](appMail.md) · [sonraki](appMail-3.md)

```javascript
    var sayfa = Math.min(st.mailSayfa, maxSayfa);
    var bas = sayfa * per;

    G.rect(listX, listY, listW, listH, t.cam2);
    G.rect(listX, listY, listW, 1, t.cizgi);
    G.text(st.mailTab === "gelen" ? "GELEN KUTUSU" : (st.mailTab === "giden" ? "GIDEN KUTUSU" : "COP KUTUSU"), listX + 10, listY + 7, t.yazi, 0, 0);
    G.text(String(sayfa + 1) + "/" + String(maxSayfa + 1), listX + listW - 10, listY + 7, t.soluk, 1, 0);

    if (st.mailTab === "gelen") {
        G.btn(listX + listW - 108, listY + 20, 98, 16, "mail_readall", t.cam, "Tumunu Okundu", t.soluk, t.cizgi);
    } else if (st.mailTab === "cop" && cop > 0) {
        G.btn(listX + listW - 108, listY + 20, 98, 16, "mail_empty", t.kotu, "Copu Bosalt", t.yazi, t.cizgi);
    }

    var rowY = listY + 42;
    if (!liste.length) {
        G.text("Bu kutu bos.", listX + 12, rowY + 16, t.soluk, 0, 0);
    }

    for (var i = 0; i < per; i++) {
        var idx = bas + i;
        if (idx >= liste.length) break;
        var m = liste[idx];
        var y = rowY + i * 44;
        var sec = st.mailSec === m.id;
        G.rect(listX + 6, y, listW - 12, 40, sec ? t.secim : (i % 2 === 0 ? t.cam : t.cam2));
        G.rect(listX + 6, y, 3, 40, sec ? t.vurgu : (m.okundu ? t.cizgi : t.vurgu2));
        G.text(kisalt(m.kutu === "giden" ? "Kime: " + m.kime : m.kim, 24), listX + 16, y + 5, m.okundu ? t.soluk : t.yazi, 0, 0);
        G.text(kisalt(m.konu, 27), listX + 16, y + 18, m.okundu ? t.soluk : t.yazi, 0, 0);
        G.text(m.saat, listX + listW - 16, y + 5, t.soluk, 1, 0);
        if (!m.okundu && m.kutu === "gelen") G.rect(listX + listW - 20, y + 28, 5, 5, t.vurgu2);
        if (m.yildiz) G.text("*", listX + listW - 20, y + 17, t.uyari, 0.5, 0);
        G.hit(listX + 6, y, listW - 12, 40, "mail_open:" + m.id);
    }
```
