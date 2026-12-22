# athenaarena.js — page_guide() (satır 1876)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](page_guide-2.md)

```javascript
function page_guide(X, col)
{
    var sections = [
        ["Nas\u0131l \u00e7al\u0131\u015f\u0131r?", "Ma\u00e7lar s\u0131ra tabanl\u0131d\u0131r. \u0130kiniz de zar atars\u0131n\u0131z, sunucu sonucu hesaplar; kimse kimseyi 'vurdum' diyerek yenemez. \u0130lk hamleyi H\u0131z + zar belirler."],
        ["De\u011ferlerin", "HP, Sald\u0131r\u0131, Savunma ve H\u0131z; efsanenin g\u00fcc\u00fcnden (1-5) ve RP seviyenden hesaplan\u0131r. Yani Athena'da seviye atlad\u0131k\u00e7a Arena'da da g\u00fc\u00e7lenirsin."],
        ["Hamleler", "Sald\u0131r: bedava. G\u00fc\u00e7l\u00fc Sald\u0131r\u0131: 25 enerji, daha \u00e7ok hasar ama daha zor isabet. \u00d6zel: 40 enerji, \u00e7ift hasar, savunman\u0131n yar\u0131s\u0131n\u0131 yok sayar, 3 tur bekleme. Savun: +20 enerji ve savunma artar. Odaklan: +30 enerji, sonraki sald\u0131r\u0131 g\u00fc\u00e7lenir. Teslim Ol: ma\u00e7\u0131 b\u0131rak\u0131r."],
        ["Zar kural\u0131", "Her sald\u0131r\u0131da 20 y\u00fczl\u00fc zar at\u0131l\u0131r: 20 = kritik vuru\u015f, 1 = \u0131ska. Di\u011fer de\u011ferlerde Sald\u0131r\u0131 bonusu rakibin ka\u00e7\u0131nma de\u011ferini ge\u00e7erse isabet olur."],
        ["Modlar", "Dostluk puan vermez. Dereceli reyting ve RP puan\u0131 verir. Sava\u015f modu, sava\u015fta olan birliklerin \u00fcyeleri aras\u0131nda oynan\u0131r; ek olarak cephe skoruna yaz\u0131l\u0131r."],
        ["Adalet", "Ayn\u0131 rakiple g\u00fcnde " + CFG.pairDailyCap + " dereceli ma\u00e7a kadar puan al\u0131n\u0131r, g\u00fcnl\u00fck Arena RP limiti " + CFG.dailyRpCap + "'tir. Rakibin " + CFG.turnSeconds + " sn boyunca hamle yapmazsa zaman a\u015f\u0131m\u0131 ilan edebilirsin."],
```
