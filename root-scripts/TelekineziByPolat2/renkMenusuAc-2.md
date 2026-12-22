# TelekineziByPolat2.js — renkMenusuAc() (satır 498)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](renkMenusuAc.md)

```javascript
        ortala(b, -112 + sutun * 32, -20 + satir * 24, 28, 20);
        b.background(0xff000000 | PALET[i][1]);
        b.tooltip(PALET[i][0], 0);
    }

    // Ozel renk (HEX)
    yazi(ui, "§7Ozel HEX:", -100, 52, 70, 20);

    var hex = ui.textbox(hexYaz(secRenk), 7).id("hex");

    ortala(hex, -30, 52, 70, 20);
    hex.tooltip("6 haneli renk kodu, ornek: FF8800", 0);

    // Uygula: secili rengin rengiyle boyanir, yazi beyaz
    var uygula = ui.button(" ").id("hex_uygula");

    ortala(uygula, 62, 52, 70, 20);
    uygula.background(0xff000000 | secRenk);
    butonEtiketi(ui, "Uygula", 62, 52, 70, 20, secRenk);

    // Durum mesaji
    yazi(ui, mesaj, 0, 74, 270, 12);

    // Renk Sifirla: beyaz zemin, yazi yine beyaz (koyu zemin uzerinde okunur)
    var sifirla = ui.button(" ").id("sifirla");

    ortala(sifirla, -70, 96, 130, 20);
    sifirla.background(0xffffffff);
    butonEtiketi(ui, "Renk Sifirla", -70, 96, 130, 20);

    // Kapat
    var kapat = ui.button(" ").id("kapat");

    ortala(kapat, 70, 96, 130, 20);
    kapat.background(0xff555555);
    butonEtiketi(ui, "Kapat", 70, 96, 130, 20);

    p.openUI(ui, true);
}
```
