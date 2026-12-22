# Örnek: Zaman kubbesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](zaman-kubbesi-3.md)

## Nasıl çalışıyor

- Oklar iksir etkisi almaz. Onları durdurmak için hızları okunur, `asili` tablosuna yazılır ve her tick sıfırlanır; kubbe bitince aynı sayı geri verilir.
- Toplam hızı 0.15'ten küçük nesneler atlanır. Bu sınır olmazsa tablolar, eşya çerçeveleri ve yere saplanmış oklar da listeye girerdi.
- Canlıların hızını sıfırlamak yerine yavaşlık etkisi verilir: oyuncunun hareketini istemci yönettiği için sürekli hız yazmak titreme yapar.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Donan okları sahibine geri yolla: bırakırken hızın işaretini değiştir (`-a.x, a.y, -a.z`).
- Kubbeyi oyuncuyla birlikte taşı: `m` değerini her tick oyuncunun konumundan al.
- Kubbenin içinde kendine hız ver; tezat etkisi iki kat güçlü hissettirir.

## İlgili sayfalar

- [Süreli etki ve geri alma](../../rehberler/zamanlama/sureli-etki.md)
- [Dondurma](../../rehberler/hareket/dondurma.md)
- [hollow_purple.js: büyük alan efekti](../../root-scripts/hollow_purple/index.md)
