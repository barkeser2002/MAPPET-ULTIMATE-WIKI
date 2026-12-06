# Rehber: Ses çalma

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ses-calma.md)

Kategori verilen biçimde çalıp aynı kategoriyle durdur; kategori tutmazsa ses kesilmez. Kategoriler oyunun ses ayarlarındaki başlıklardır: `master`, `music`, `record`, `weather`, `block`, `hostile`, `neutral`, `player`, `ambient`, `voice`.

Dikkat edilecekler:

- Ses adı `minecraft:` önekiyle tam yazılır. Adları `/playsound` komutunun tamamlamasından bulabilirsin.
- Yanlış ad hata vermez, yalnızca ses çıkmaz.
- Döngüde her tick ses çalma; aynı ses üst üste binip kulak tırmalar. 10 ya da 20 tick'te bir çal.
- Kaynak paketiyle eklenen özel sesler de aynı yolla çalınır (`modadi:ses.adi`).
- Komutla çalmak (`/playsound`) seçiciyle birçok oyuncuya aynı anda ses yollamak için pratiktir, bkz. [komut çalıştırma](../sohbet-ve-komut/komut-calistirma.md).

Kaynak scriptler: `bifrost.js`, `pentagram.js`, [`codemanbilgisayar.js`](../../root-scripts/codemanbilgisayar/index.md), [`codemanskilltree.js`](../../root-scripts/codemanskilltree/index.md), [`rekaell.js`](../../root-scripts/chroma_trail/index.md), [`spectator-auto20s.js`](../../scripts/spectator-auto20s/index.md)
