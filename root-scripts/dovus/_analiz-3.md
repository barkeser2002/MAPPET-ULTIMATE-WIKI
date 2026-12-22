# dovus.js — analiz

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 3/10 · [önceki](_analiz-2.md) · [sonraki](_analiz-4.md)

## Senaryo
E = başlatan, T = hedef. Sayılar adımdır (`S.t`); bir adım 2 tick, yani 10 adım 1 saniye sürer.

| Adım | Olan |
|---|---|
| 0–40 | Gerilim: `guard` pozu, başlık "⚔ DÖVÜŞ ⚔" |
| 47–51 | T yumruk atar, E kolunu yakalar (`grab`) |
| 62–71 | E iter (`shoveOut`), T geri savrulur |
| 100–117 | T koşar, uçan tekme atar; 114'te isabet |
| 121–125 | E havada geri savrulur, yere serilir (`knockdown`) |
| 142–174 | T tehditkâr yürür ve 174'te ezmeye iner; E 172–176 arasında yana yuvarlanır |
| 182–190 | E sıçrayıp ayağa kalkar (`springUp`) |
| 204, 212, 222, 234 | Kombo: karın yumruğu, kroşe, aparkat, havada 360° dönen tekme |
| 246 | T yere çakılır |
| 252–306 | E sakin yürür; T doğrulmaya çalışır |
| 310–342 | Son yumruk şarjı; 330'da ışık sütunu |
| 343 | K.O. yumruğu; T 363'te yere düşer, `blindness` ve `slowness` alır |
| 384–440 | Zafer pozu, havai fişek, "… KAZANDI" başlığı |
| 441 | E serbest kalır |
| 440 + faint | T uyanır (varsayılan 640); 44 adım sonra döngü biter |

## Sayılar
45 poz, 20 modülatör, E için 50 ve T için 52 anahtar kare, 43 tek seferlik olay, 26 pencere, 18 parçacık türü (`reddust` dahil), 36 farklı ses.
