# Örnek: Şifa çemberi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](sifa-cemberi-2.md)

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `govde`, `doluMu`, `zeminBul`, `fx`, `toz`, `nokta`, `halka`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- `Math.sqrt(Math.random()) * r` noktaları dairenin içine eşit dağıtır. Karekök olmazsa noktalar merkezde yığılır.
- Can saniyede bir verilir (`tick % 20`), çizim 4 tick'te bir yenilenir. İki iş aynı döngüde durur, sıklıkları ayrıdır.
- Çember sahibinden bağımsızdır: sahip uzaklaşsa da çember durur. Mobların hasarı sahibin adına yazılır, bu yüzden sahip oyundan çıkınca yalnızca o hasar kesilir.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Yalnızca arkadaşları iyileştir: ortak bir state değeri (takım adı) aynı olanları seç.
- Çemberin merkezine totem gibi bir NPC koy, vurulup ölünce çember bitsin.
- Can tam olanlara `resistance` etkisi ver, çemberde beklemenin anlamı olsun.

## İlgili sayfalar

- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
- [Çalışma İ4: Tek döngü, çok bölge](../../calismalar/ileri/tek-dongu.md)
- [Tuzak rünü](tuzak-runesi.md)
