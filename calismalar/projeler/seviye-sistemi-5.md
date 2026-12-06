# Proje P4: Seviye sistemi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](seviye-sistemi-4.md)

## Denetim listesi

- Bir zombi öldür: aksiyon çubuğunda `+5 XP` görünmeli.
- Kendine bir kerede 1000 XP ver: birden çok seviye atlamalı ve aradaki ödüllerin hepsi gelmeli.
- Paneli iki farklı seviyede aç: çubuğun doluluğu değişmeli.
- Profil anahtarına elle bozuk bir metin yaz: panel seviye 1 ile açılmalı, script çökmemeli.

## Geliştirme fikirleri

1. Seviyeye göre güç ver: her 10 seviyede en yüksek can 2 artsın. Bunu nerede uygularsın ki oyuncu yeniden girince de geçerli olsun?
2. Aynı yaratığı üst üste öldürmenin XP'si azalsın (tarla kurmayı önlemek için). Son öldürmeleri nerede tutarsın?
3. XP'yi [yetenek ağacı](../../rehberler/sistemler/yetenek-agaci.md) puanına çevir: her seviye 1 puan.
4. Bozuk profili sessizce sıfırlamak yerine yedekle: [İ6](../ileri/veri-gocu.md).

Kaynak scriptler: [`codemanskilltree.js`](../../root-scripts/codemanskilltree/index.md), `athenaarena.js`, [`codemanmarket.js`](../../root-scripts/codemanmarket/index.md)
