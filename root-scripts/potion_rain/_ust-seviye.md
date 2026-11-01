# potion_rain.js — üst seviye kod

[← potion_rain.js](index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  TROL YAGMURU — gokten iksir, Pepsi, ors, tavuk, skin... (Mappet 1.12.2)
// =====================================================================
//  Sag tik          : Secili turu yagdir
//  Egilerek sag tik : Menu (Tur / Iksir / Alan & Sayilar / Skin)
//
//  KURULUM (script adi: potion_rain; dosya adi DEGISMEMELI, gorsel turler
//  yere degince "mp script exec @s potion_rain impact" ile buraya doner):
//    • Scripted item triggerlari, UCUNE de: Script potion_rain, Entry main
//        - "Player: On air interaction"    (bosluga bakarken sag tik)
//        - "Player: On block interaction"  (bloga bakarken sag tik)
//        - "Player: On entity interaction" (mob/NPC'ye bakarken sag tik)
//    • Gorsel turler Blockbuster mermisi olarak duser (Blockbuster yuklu).
//
//  NOTLAR:
//    • Gercek turler (iksir, kar topu, yumurta, ok) vanilla entity'dir.
//    • TNT yere degince gercekten patlar (canlilara hasar), blok KIRMAZ.
//      Esya cercevesi, tablo ve zirh standi da entity oldugu icin zarar gorur.
//    • Ors ve oklar yere saplanir, "Kalma (sn)" kadar durup silinir;
//      dunyaya gercek blok konmaz.
//    • Gorsel turler yere degince kendi efektini yapar; "Carpinca iksir"
//      aciksa ya da tur Skin/Ozel Morph ise secili iksir de patlar.
//    • Dagilim: alan hucrelere bolunur, her hucreye sirayla duser (esit
//      ve sik, kumelenme/bosluk yok).
//    • "Etrafim" + zarar veren tur/iksirde oyuncunun cevresi 5 blok bos.
//    • Bir yagmur bitmeden yenisi baslamaz ("Durdur" keser), sonra 3 sn.
```
