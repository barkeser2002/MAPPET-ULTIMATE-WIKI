# ezoic_radyasyon.js

[← Master](../../wiki.md) · Ham kod: [ezoic_radyasyon.js](../../raw/SUNUCU-SKR%C4%B0PTLER/ezoic_radyasyon.js)

Yedi lanetli güç: sahte klon, 15 blok içindeki en yakın oyuncunun bakışını 20 saniye kilitleme, bakılan bloğu ya da mobu kaldırma, kaldırılanı oyuncuya fırlatma (5 hasar), mobları hedefe baktırma, mermi dondurma, klon bırakıp 10-20 blok öteye kaçma.

**Çalıştırma:** Her güç ayrı fonksiyondur: `/mp script exec @p ezoic_radyasyon boyun_kir`; listeyi `yardim` gösterir. `main` sohbet tetikleyicisine bağlanır: `klon`, `yüksel`, `saldır`, `yardım`.

**Ayarlar:**

- `AllowedPlayer`: güçleri kullanabilen tek oyuncu

**Dikkat:**

- `mermi_dondurma` yeni Mappet'te kapalı olan `getClass()` yansımasını kullanır; hata yutulur, mermiler donmaz.
- `lanetli_moblar` oyun nesnesinde `getName()` arar; sunucuda adlar karışık olduğundan büyük olasılıkla hata verir.
- Kaldırılan blok geri konmaz; `kacis_klonu` oyuncunun bütün state'lerini siler.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `spawnNpc`, `createMorph`, `spawnParticles`, `getBlockState`, `setBlock`, `createBlockState`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [checkPermission()](checkPermission.md)
- [yardim()](yardim.md)
- [sahte_klon()](sahte_klon.md)
- [boyun_kir()](boyun_kir.md)
- [lanetli_yuksel()](lanetli_yuksel.md) (2 parça)
- [lanetli_saldir()](lanetli_saldir.md)
- [startHoming()](startHoming.md)
- [lanetli_moblar()](lanetli_moblar.md)
- [mermi_dondurma()](mermi_dondurma.md) (2 parça)
- [kacis_klonu()](kacis_klonu.md) (2 parça)
- [main()](main.md)
