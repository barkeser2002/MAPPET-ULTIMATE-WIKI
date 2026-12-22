# sonsuzlukeldiveni.js — ekranEldiven() (satır 1488)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ekranEldiven-2.md)

```javascript
    if (seq !== null)
    {
        S.button("", "\u015eAKLATMA S\u00dcR\u00dcYOR...", 228, 266, 242, 30, "ghost", "", true);
    }
    else if (nav.conf === 1)
    {
        S.rect(228, 266, 242, 32, TH.red, 0x30);
        S.rect(228, 266, 242, 1, TH.red);
        S.text("EVREN\u0130N YARISI YOK OLACAK. Emin misin?", 349, 270, TH.red, 0.5);
        S.button("sn:yes", "EVET, \u015eAKLAT", 232, 281, 150, 15, "danger", "Geri d\u00f6n\u00fc\u015f\u00fc zor: dikkat!");
        S.button("sn:no", "Vazge\u00e7", 388, 281, 78, 15, "ghost");
    }
    else
    {
        S.button("sn:ask", "\u2620 PARMAK \u015eAKLAT", 228, 266, 242, 30, "danger", izin ? "Alt\u0131 ta\u015f tak\u0131l\u0131ysa evrenin yar\u0131s\u0131n\u0131 yok eder" : "", tak < 6 || !izin);
    }

    S.button("gb:all", "\u21ba Geri Getir (t\u00fcm toz olanlar)", 228, 300, 242, 14, "secondary", "Hulk'\u0131n \u015faklamas\u0131: tozlar\u0131 toparlar", false);
}
```
