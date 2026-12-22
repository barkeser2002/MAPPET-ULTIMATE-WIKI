# Titanpoweramasyali.js — page_guide() (satır 790)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function page_guide(X, col)
{
    head(col, "Rehber");

    textBlock(col, "Titan Power a\u00e7\u0131kken OyuncuAdi her yumruk att\u0131\u011f\u0131nda /mp event trigger @p ChosenOneAtesParcala komutu \u00e7al\u0131\u015f\u0131r. Kapal\u0131yken yumruk normaldir.", 0xffe0b2, C(0x55, 0x6a2308));

    head(col, "Kurulum");
    textBlock(col, "1) 'main' fonksiyonunu bir TU\u015eA ba\u011fla: her bas\u0131\u015fta Titan Power a\u00e7\u0131l\u0131r / kapan\u0131r. \u0130stersen 'ac' ve 'kapat' fonksiyonlar\u0131n\u0131 ayr\u0131 tu\u015flara ba\u011flayabilirsin.", 0xcfd8dc);
    textBlock(col, "2) 'yumruk' fonksiyonunu Mappet'te oyuncunun sald\u0131r\u0131 / hasar olay\u0131na ba\u011fla. Komut bu olayla tetiklenir.", 0xcfd8dc);
    textBlock(col, "3) Olaylar sekmesinden Kalibrasyonu ba\u015flat, 60 sn i\u00e7inde bir mob'a yumruk at. Script sald\u0131ran taraf\u0131 kendisi \u00f6\u011frenir.", 0xcfd8dc);

    head(col, "Komut nas\u0131l \u00e7al\u0131\u015f\u0131r?");
    textBlock(col, "Varsay\u0131lan olarak komut 'execute OyuncuAdi ~ ~ ~ ...' ile OyuncuAdi'nin konumundan \u00e7al\u0131\u015f\u0131r; b\u00f6ylece @p (en yak\u0131n oyuncu) OyuncuAdi'nin kendisi olur. Ayarlar'dan kapatabilir ya da komutu de\u011fi\u015ftirebilirsin.", 0xcfd8dc);

    head(col, "Sorun giderme");
    textBlock(col, "Hi\u00e7 olay gelmiyorsa 'yumruk' do\u011fru olaya ba\u011fl\u0131 de\u011fildir. Olaylar sekmesi bo\u015fsa Mappet olay\u0131 script'e g\u00f6ndermiyor demektir.", 0xcfd8dc);
    textBlock(col, "'KOMUT HATASI' g\u00f6r\u00fcyorsan komut yaz\u0131m\u0131n\u0131 ya da yetkini kontrol et; 'Komutu \u015eimdi Dene' ile hatay\u0131 hemen g\u00f6rebilirsin.", 0xcfd8dc);
    textBlock(col, "Titan Power'\u0131 sadece Ayarlar > Yetkililer listesindeki oyuncular a\u00e7\u0131p kapatabilir. Yetki hatas\u0131nda ad\u0131n mesajda yazar.", 0xcfd8dc);
}
```
