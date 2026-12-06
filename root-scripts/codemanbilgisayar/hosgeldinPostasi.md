# codemanbilgisayar.js — hosgeldinPostasi() (satır 866)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function hosgeldinPostasi(p) {
    return {
        id: "mail_hosgeldin", kim: "AthenaOS", kimL: "athenaos", kime: pName(p), ts: nowMs(), okundu: false, kutu: "gelen",
        yildiz: true, sys: true, konu: "AthenaOS 3'e hos geldin",
        icerik: "Kisisel bilgisayarin hazir!\n\nYENI POSTA OZELLIKLERI\n- Birden fazla aliciya yaz: Ali, Veli\n" +
            "- Dosya eki: belge veya cizimlerini gonder\n- Kargo: elindeki esyayi postayla yolla\n" +
            "- Okundu bilgisi: Giden kutusunda tik isareti\n- Rehber: oyunculari bul, favorile, engelle\n" +
            "- Otomatik yanit ve imza: Ayarlar > Posta\n\nIyi rol yapmalar!"
    };
}
```
