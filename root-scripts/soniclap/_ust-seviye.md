# soniclap.js — üst seviye kod

[← soniclap.js](index.md) · [← Master](../../wiki.md)

```javascript
/**
 * SONIC CLAP - Superman / Omni-Man tarzı şok dalgası
 * Mappet (Nashorn / JavaScript) - Minecraft 1.12.2
 *
 * ZAMAN ÇİZELGESİ (scripti çalıştırdığın andan itibaren):
 *   t = 0.0 sn  -> Script tetiklenir, 2 saniyelik "güç toplama" efekti başlar
 *   t = 2.0 sn  -> Şok dalgası patlar:
 *                   - önündeki bloklar küçük, rastgele patlamalarla kırılır
 *                   - sadece önündeki moblar 120 hasar alır ve geriye itilir
 *                   - önünde dev bir parçacık/duman dalgası zinciri oluşur
 *                   - altındaki/ayağının bastığı bloklara dokunulmaz
 *   t = 10.0 sn -> Kırılan bloklar olduğu gibi (orijinal blok+meta) geri gelir
 *
 * Nasıl çalışır:
 *   - c.scheduleScript(tick, function(c){...}) ile Mappet'in kendi
 *     zamanlayıcısı kullanılır (20 tick = 1 saniye).
 *   - Kırılan her blok, konumu ve ORİJİNAL blok durumuyla (IScriptBlockState)
 *     birlikte bir diziye kaydedilir, 10. saniyede aynı state world.setBlock()
 *     ile geri basılır -> kayıpsız, %100 orijinaline sadık geri gelme.
 *   - Yön hesaplaması oyuncunun o anki yaw'ına göre YENİDEN hesaplanır (hem
 *     2sn hem 10sn sonra), yani oyuncu çağırdığı anda değil, patlama anında
 *     baktığı yöne göre dalga fırlar -> daha gerçekçi.
 *
 * Nereye koyulur / nasıl tetiklenir:
 *   Bu dosyayı Mappet'in "scripts" klasörüne at (örn. sonic_clap.js).
 *   Varsayılan giriş fonksiyonu main(c)'dir. İstediğin tetikleyiciye bağla:
 *   örn. scriptlenmiş bir eşyanın "Player: on right click" tetikleyicisi,
 *   bir komut bloğu ("/mp script run sonic_clap main") ya da bir NPC
 *   etkileşimi. Tetikleyicinin SUBJECT ya da OBJECT'i oyuncu olmalı ki
 *   c.getPlayer() dolu gelsin.
 */
```
