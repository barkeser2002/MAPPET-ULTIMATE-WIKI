# dovus.js — üst seviye kod

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  EZOIC — EPİK DÖVÜŞ ANİMASYONU  (Mappet 1.12.2 Script)
// =====================================================================
//  KULLANIM:
//   1) Bir oyuncuya BAK (veya item'in "Interact With Entity" olayına bağla)
//   2) Scripti çalıştır -> main
//
//  DÖVÜŞ SENARYOSU (~22 sn + bayılma):
//   1. Gerilim: iki taraf birbirini kolaçan eder
//   2. Hedef oyuncu Ezoic'e yumruk atar -> Ezoic kolunu yakalar, geri iter
//   3. Hedef uçan tekmeyle Ezoic'i yere serer
//   4. Hedef ezmeye gelir -> Ezoic yuvarlanıp kalkar (comeback)
//   5. Ezoic: karın yumruğu -> kroşe -> uppercut -> havada dönerek tekme
//   6. Hedef yere çakılır, kalkmaya çalışır
//   7. Ezoic şarj olur, yıldırımlı son yumruk -> K.O.
//   8. Hedef bayılır (yıldızlar), Ezoic kazanır
//
//  İPTAL: iptal fonksiyonunu çalıştır (herkes serbest kalır)
// =====================================================================

var CONFIG = {
    sahip:          "Ezoic",    // Sadece bu oyuncu başlatabilir ("" = herkes)
    menzil:         12,         // Hedef arama menzili
    bayilmaTick:    200,        // Hedef kaç tick bayılı kalsın (200 = 10 sn)
    gercekHasar:    0,          // Her vuruşta verilecek gerçek hasar (0 = yok)
    sesCarpani:     1.0,
    sarsinti:       true,       // Vuruşlarda ekran sarsıntısı
    konusma:        true,       // Dövüş sırasında repliklerle konuşsunlar
    yerPozAy:       -13.5,      // Yatma pozunda gövdeyi yere indirme (px)
    gerekliAlan:    0.45        // Boş alan oranı bunun altındaysa dövüş iptal
};

var TE = 440;   // Ezoic'in serbest kalma anı (tick)
```
