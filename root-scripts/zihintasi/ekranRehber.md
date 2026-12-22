# zihintasi.js — ekranRehber() (satır 1502)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranRehber(S)
{
    S.card(10, 64, 460, 258, TH.gold);

    var satir = [
        [TH.gold, "\u25ce ZİHİN KONTROLÜ", "Bak ve kullan: kukla modunda sen yürüdükçe o da yürür, bakışın onun bakışı olur."],
        [TH.cyan, "\u2726 TELEPATİ", "Zihnini okur: can, açlık, eli, zırhı, konumu ve düşünceleri sohbete düşer."],
        [TH.orange, "\u26a1 PSİŞİK IŞIN", "Alnından sarı ışın: hasar + bulantı, körlük ve savrulma."],
        [TH.violet, "\u25b2 TELEKİNEZİ", "Havaya kaldırır ve taşırsın. Tekrar kullanırsan FIRLATIR."],
        [TH.red, "\u2601 YANILSAMA", "Hedef sahte sesler, patlamalar ve gölgeler görür. Kimse zarar görmez."],
        [TH.green, "\u2709 ZİHİN SESİ", "Hedefe telepatik mesaj fısıldar. Mesajı panelden yazarsın."],
        [0x4fc3f7, "\u25c6 ZİHİN KALKANI", "Zihnini korur; başkalarının zihin güçleri sana işlemez."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 72 + i * 24, satir[i][0], 0);
        S.text(satir[i][2], 24, 84 + i * 24, TH.dim, 0);
    }

    S.rect(24, 244, 432, 1, TH.border);
    S.text(SS + "lEşya / tuş bağlantıları", 24, 252, TH.text);
    S.text("kullan → sağ tık     sonrakiGuc → sol tık     birak → shift + sağ tık     main → panel", 24, 266, TH.gold, 0);
    S.text("Enerji: kontrol 3/sn, telekinezi 2/sn, kalkan 1.5/sn harcar; saniyede " + AYAR.yenilenmeSn + " dolar.", 24, 282, TH.faint, 0);
}
```
