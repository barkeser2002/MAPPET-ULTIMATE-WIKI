# Örnek: Tuzak rünü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](tuzak-runesi-3.md)

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `tekTik`, `uzaklik`, `hedefMi`, `canlilar`, `doluMu`, `fx`, `toz`, `nokta`, `cizgi`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Rünler dünyaya blok koymaz, yalnızca bellekteki kayıtlardır. Sunucu kapanınca kaybolurlar ve haritada iz kalmaz.
- Silme işi iki adımdır: `bitti` bayrağı o rünün döngüsünü durdurur, `filter` kaydı listeden çıkarır. Yalnızca listeden silinseydi eski rünün döngüsü çalışmaya devam ederdi.
- `lockPosition` yerine yavaşlık etkisi kullanıldı: kilit kalıcı veriye yazılır ve sunucu kapanırsa oyuncu kilitli kalabilir, iksir etkisi kendi kendine biter.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- `CustomData` ile rün türü seç: patlayan rün, zıplatan rün, sahibine haber veren alarm rünü.
- Dost geçişi: takım arkadaşlarını `canlilar` sonucundan ele.
- Rünü bozma: başka biri aynı bloğa eğilerek tıklarsa rünü söksün.

## İlgili sayfalar

- [Tetikleyici değerleri](../../rehberler/esya-tetikleyici/tetikleyici-degerleri.md)
- [Dondurma](../../rehberler/hareket/dondurma.md)
- [Şifa çemberi](sifa-cemberi.md)
