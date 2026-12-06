# test.js — appMail() (satır 1636)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](appMail-2.md)

```javascript
function appMail(G, p, st) {
    var t = st.tema;
    var navX = 22, navY = 66, navW = 132, navH = 336;
    var listX = 162, listY = 66, listW = 228, listH = 336;

    G.rect(navX, navY, navW, navH, t.cam2);
    G.rect(navX, navY, navW, 1, t.cizgi);
    G.text("POSTA", navX + 10, navY + 7, t.yazi, 0, 0);
    G.text("EzoicMail", navX + 10, navY + 20, t.soluk, 0, 0);
    G.rect(navX + 8, navY + 34, navW - 16, 1, t.cizgi);

    var gelen = mailSay(p, "gelen");
    var giden = mailSay(p, "giden");
    var cop = mailSay(p, "cop");

    mailNavItem(G, navX + 8, navY + 42, navW - 16, 28, "Gelen Kutusu", gelen, st.mailTab === "gelen", "mail_tab:gelen", t);
    mailNavItem(G, navX + 8, navY + 74, navW - 16, 28, "Giden Kutusu", giden, st.mailTab === "giden", "mail_tab:giden", t);
    mailNavItem(G, navX + 8, navY + 106, navW - 16, 28, "Cop Kutusu", cop, st.mailTab === "cop", "mail_tab:cop", t);
    G.btn(navX + 8, navY + 144, navW - 16, 26, "mail_tab:yeni", st.mailTab === "yeni" ? t.vurgu : t.secim, "+ Yeni Mail", t.yazi, t.cizgi);

    G.rect(navX + 8, navY + navH - 58, navW - 16, 1, t.cizgi);
    G.text("DEPOLAMA", navX + 10, navY + navH - 48, t.soluk, 0, 0);
    var toplam = gelen + giden + cop;
    G.text(String(toplam) + " / " + CONFIG.maxMail, navX + navW - 10, navY + navH - 48, t.yazi, 1, 0);
    G.rect(navX + 10, navY + navH - 34, navW - 20, 5, t.cam);
    G.rect(navX + 10, navY + navH - 34, Math.max(1, Math.floor((navW - 20) * Math.min(1, toplam / CONFIG.maxMail))), 5, t.vurgu);
    G.text("Okunmamis: " + okunmamisMailSayisi(p), navX + 10, navY + navH - 22, t.soluk, 0, 0);

    if (st.mailTab === "yeni") {
        mailCompose(G, p, st);
        return;
    }

    var liste = mailListe(p, st);
    var per = 6;
    var maxSayfa = Math.max(0, Math.ceil(liste.length / per) - 1);
```
