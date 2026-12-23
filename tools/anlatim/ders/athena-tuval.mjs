// 107. ders: tuvalle mini oyun. Cama çizmek (background), kapak resimdir düğme basılır, sıra ve parmak (no), tek kapıdan çıkış (bitir), kilitli kapı ve eriyen mum (closable, scheduleScript), eski saatin fişi, her turda hızlanan ama taban koyulan ip.
// 105 ve 106'nın benzetmesi sürer: Athena radyo, tuval kâğıt, haber kapı zili. Yenileri: cam, dans pisti, sekiz parçalı mum, çalar saat, zemini olan merdiven.
// Dersin oyunu balık, gösterilerin oyunu dans pistidir. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/closeAthenaUI/g, 'klouz atena yu ay'], [/\bclosable\b/g, 'klozıbıl'], [/\bbackground\b/g, 'bekgraund'], [/\bscheduleScript\b/g, 'skecıl skript'], [/Math\.max/g, 'Met maks'], [/Math\.min/g, 'Met min'], [/\bsendSubtitle\b/g, 'send sabtaytıl'], [/\bAthena\b/g, 'Atena'], [/\bHUD\b/g, 'hud'], [/\bhandler\b/g, 'hendlır'], [/\bvalue\b/g, 'velyu'], [/\bcolor\b/g, 'kalır'], [/\bgreen\b/g, 'girin'], [/\bpanel rengine\b/g, 'penıl rengine'], [/\bkey\b/g, 'kiy'], [/\bbutton\b/g, 'batın'], [/\bwh\b/g, 've he'], [/(?<!\p{L})id(?!\p{L})/gu, 'aydi'], [/\bEsc\b/g, 'eskeyp'], [/(?<!\p{L})R(?!\p{L})/gu, 're'], [/\btick/g, 'tik'], [/\bOYUN\b/g, 'oyun'], [/\bADIM\b/g, 'adım'], [/\bipKisalt\b/g, 'ip kısalt'], [/\bsiradaki\b/g, 'sıradaki'], [/\bsira\b/g, 'sıra'], [/\byeniTur\b/g, 'yeni tur'], [/\bsondur\b/g, 'söndür'], [/\bbalik\b/g, 'balık'],
  [/\bfor\b/g, 'for'], [/(?<!\p{L})i['’]/gu, 'i'], [/\breturn\b/g, 'ritörn'], [/\bmain\b/g, 'meyn'], [/\bfalse\b/g, 'fols'], [/\btrue\b/g, 'tru'], [/\bif\b/g, 'if'], [/\bdelete\b/g, 'dilit'], [/script/g, 'skript'], [/Script/g, 'Skript']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
/** Bir satırın yerine geçecek satırlar: ilki o satırın girintisini alır, ötekilere n düzey girinti eklenir */
const YERINE = (l, n = 1) => l.map((x, i) => (i && x ? '    '.repeat(n) + x : x)).join('\n'), ALTINA = (l, n = 1) => l.map((x) => (x ? '    '.repeat(n) + x : x)).join('\n');
/** Kodda bir metnin yeri: "satır:metin". k: kaçıncı geçişi */
const NO = (l, m, k = 1) => { let i = -1; while (k--) { i = l.findIndex((x, n) => n > i && x.includes(m)); if (i < 0) throw new Error('kodda yok: ' + m); } return i + 1; }, S = (l, m, k) => `${NO(l, m, k)}:${m}`;
const DEG = (l, ...cift) => l.map((x) => cift.reduce((y, [a, b]) => y.replace(a, () => b), x));
const P = 'var p = c.getSubject();', SOR = BL('if (!p.hasAthenaUI())', 'p.send("§cBu oyun Athena UI ister.");', 'return;'), DUGME = ['ui.button("W", "W", 84, 76, 32, 22);', 'ui.button("A", "A", 48, 102, 32, 22);', 'ui.button("S", "S", 84, 102, 32, 22);', 'ui.button("D", "D", 120, 102, 32, 22);'];
const DON = (...ic) => BL('for (var i = 0; i < sira.length; i++)', ...ic), IZ = 'ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);';
// 1: tuş kapakları
const UI1 = 'var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130);', CAM1 = UI1.replace(';', '.background(false);'), NOT1 = '// Dört tuş kapağı', KEY1 = 'ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i).value(i === 0 ? 1 : 0);';
const K1 = (ui, ic, son = []) => ALT(F('main(c)', P, '', ...SOR, '', 'var sira = ["W", "D", "A", "S"];', ui, '', 'ui.rect(10, 4, 180, 52).color("#99000000");', '', ...ic, '', ...DUGME, '', 'p.openAthenaUI(ui);', ...son), F('handler(c)', 'var id = String(c.getValue("id"));', '', ...BL('if (id)', 'c.getSubject().sendActionBar("Bastığın: " + id);')));
const B1 = K1(UI1, [NOT1]), C1 = K1(CAM1, DON(KEY1, IZ));
// Ortak: karıştırma ve bitiş
const KARIS = F('karistir()', 'var sira = [];', '', ...BL('while (sira.length < 4)', 'sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);'), '', 'return sira;'), BITIR = F('bitir(p, kazandi)', 'delete OYUN[p.getName()];', 'p.closeAthenaUI();', '', ...BL('if (kazandi)', 'p.getStates().add("balik", 1);'), '', 'p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");');
const TUS3 = 'ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);', OY = (ek = '') => `var oyun = { sira: karistir(), no: 0${ek} };`, KUR = (sir, ek) => [OY(ek), '', 'OYUN[p.getName()] = oyun;', 'p.openAthenaUI(ciz(c, oyun.sira));', sir];
const BIT = (b = 'bitir(p, true);') => BL('if (oyun.no >= oyun.sira.length)', ...[b].flat(), 'return;'), UIAL = 'var ui = p.getAthenaUI();', YAK = BL('for (var i = 0; i < oyun.sira.length; i++)', 'ui.value("tus" + i, i === oyun.no ? 1 : 0);');
const YANLIS = (b = 'bitir(p, false);') => BL('if (String(c.getValue("id")) !== oyun.sira[oyun.no])', b, 'return;'), BOYA = 'p.getAthenaUI().color("iz" + oyun.no, "green");', SES = 'p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);', ART = 'oyun.no++;', OYAL = 'var p = c.getSubject(), oyun = OYUN[p.getName()];';
// 3: doğru tuş
const NOT3A = '// Dördü bittiyse kazandı, bitmediyse sıradaki kapak yansın', NOT3B = '// Yanlış tuş mu, doğru tuş mu?', SR3 = 'siradaki(p, oyun);';
const K3 = (sir, han) => ALT(['var TUSLAR = ["W", "A", "S", "D"];', 'var OYUN = {};'], F('main(c)', P, '', ...SOR, '', ...KUR(SR3)), KARIS,
  F('ciz(c, sira)', CAM1, '', 'ui.rect(10, 4, 180, 52).color("#99000000");', '', ...DON(TUS3, IZ), '', ...DUGME, '', 'return ui;'), F('siradaki(p, oyun)', ...sir), F('handler(c)', OYAL, '', ...BL('if (String(c.getValue("kind")) !== "button" || !oyun)', 'return;'), '', ...han), BITIR);
const SIR3 = [...BIT(), '', UIAL, '', ...YAK], HAN3 = [...YANLIS(), '', BOYA, SES, ART, SR3], B3 = K3([NOT3A], [NOT3B]), C3 = K3(SIR3, HAN3);
// 4: ip
const NOT4 = '// ADIM tick sonra uyan, bir parça söndür', NOT4B = '// Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir', SR4 = 'siradaki(c, p, oyun);', KAPA = 'p.closeAthenaUI();';
const CIZ4 = F('ciz(c, sira)', CAM1.replace('(false);', '(false).closable(false);'), '', 'ui.rect(10, 4, 180, 64).color("#99000000");', '', ...DON(TUS3, IZ), '', ...BL('for (var k = 0; k < PARCA; k++)', 'ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");'), '', ...DUGME, '', 'return ui;'), DOLDUR = BL('for (var k = 0; k < PARCA; k++)', 'ui.color("ip" + k, "amber");');
const SIR4 = (bit) => F('siradaki(c, p, oyun)', ...bit, '', UIAL, '', ...YAK, '', ...DOLDUR, '', 'ipKisalt(c, p, oyun, oyun.no, PARCA);');
const ESKI = 'if (OYUN[p.getName()] !== oyun || oyun.no !== no)', SOLUK = 'p.getAthenaUI().color("ip" + (kalan - 1), "panel");', YENIDEN = 'ipKisalt(c2, p, oyun, no, kalan - 1);', KOP = (b = 'bitir(p, false);') => BL('if (kalan === 1)', ...[b].flat(), 'return;');
const IP = (...ic) => [...BL('c.scheduleScript(ADIM, function (c2)', ...ic).slice(0, -1), '});'], IP4 = IP(NOT4B, ...BL(ESKI, 'return;'), '', ...KOP(), '', SOLUK, YENIDEN);
const HAN4 = (yok = [KAPA], b) => F('handler(c)', OYAL, '', ...BL('if (!oyun)', ...yok, 'return;'), '', ...BL('if (String(c.getValue("kind")) !== "button")', 'return;'), '', ...YANLIS(b), '', BOYA, SES, ART, SR4);
const K4 = (ip, yok) => ALT(['var TUSLAR = ["W", "A", "S", "D"];', 'var ADIM = 5;      // ipin bir parçası kaç tickte biter', 'var PARCA = 8;', 'var OYUN = {};'], F('main(c)', P, '', ...SOR, '', ...KUR(SR4)), KARIS, CIZ4, SIR4(BIT()), F('ipKisalt(c, p, oyun, no, kalan)', ...ip), HAN4(yok), BITIR);
const B4 = K4([NOT4], []), C4 = K4(IP4, [KAPA]);
// 5: turlar
const TBAS = ['p.getStates().add("balik", 1);', 'p.sendActionBar("§a" + oyun.tur + ". balık! İp inceliyor...");'], TUR = 'yeniTur(c, p, oyun.tur + 1);', HIZ = 'Math.max(2, 6 - tur)', SON5 = ['p.sendSubtitle("§f" + (oyun.tur - 1) + " balık");', 'p.sendTitle("§cİp koptu");'], BIT5 = 'bitir(p, oyun);';
const K5 = ({hiz = HIZ, tur = [...TBAS, TUR], son = SON5, kop = BIT5, yanlis = BIT5, bek = 'oyun.adim', kur, ilk = 'yeniTur(c, p, 1);', karis = KARIS} = {}) => ALT(['var TUSLAR = ["W", "A", "S", "D"];', 'var PARCA = 8;', 'var OYUN = {};'], F('main(c)', P, '', ...SOR, '', ilk), F('yeniTur(c, p, tur)', ...(kur ?? KUR(SR4, `, tur: tur, adim: ${hiz}`))), karis, CIZ4, SIR4(BIT(tur)),
  F('ipKisalt(c, p, oyun, no, kalan)', ...DEG(IP(NOT4B, ...BL(ESKI, 'return;'), '', ...KOP(kop), '', SOLUK, YENIDEN), ['(ADIM,', `(${bek},`])), HAN4([KAPA], yanlis), F('bitir(p, oyun)', 'delete OYUN[p.getName()];', KAPA, '', ...son));
const B5 = C4, C5 = K5();
export const KONTROL = {1: [B1, C1], 3: [B3, C3], 4: [B4, C4], 5: [B5, C5]};
/** "Bana sonucu göster" için aynı oyun, yalnız harflerin sırası belli ve ip biraz uzun: anlatıcı konuşurken yetişebilsin */
const SONUC = K5({hiz: 'Math.max(2, 8 - tur)', karis: F('karistir()', 'return ["W", "D", "A", "S"];')});
// ---- Gösterilerin örnekleri: dans pisti ----
const D1 = ALT(F('main(c)', P, 'var oklar = ["sol", "yukari", "sag"];', 'var ui = mappet.createAthenaUI(c, "handler").size(190, 96);', '', 'ui.button("dans", "Dans et", 55, 66, 80, 22);', 'p.openAthenaUI(ui);'), F('handler(c)', 'c.getSubject().sendTitle("§dHop!");'));
const D3 = ALT(['var SIRA = ["sag", "sol", "sag"];', 'var no = 0;'], F('main(c)', 'var ui = mappet.createAthenaUI(c, "handler").size(180, 110).background(false);', '', 'no = 0;', ...BL('for (var i = 0; i < 3; i++)', 'ui.key(SIRA[i], 20 + i * 50, 10).wh(40, 40).id("ok" + i).value(i === 0 ? 1 : 0);', 'ui.rect(20 + i * 50, 54, 40, 5).id("iz" + i);'), 'ui.button("sol", "Sol", 20, 76, 65, 22);', 'ui.button("sag", "Sağ", 95, 76, 65, 22);', 'c.getSubject().openAthenaUI(ui);'), F('handler(c)', 'var p = c.getSubject(), ui = p.getAthenaUI();'));
const DOKUN = F('dogruBasti(ui)', '// Bastığının altını boya', '// ve sıradaki oku yak', '', 'no++;', 'ui.color("iz" + no, "green");', 'ui.value("ok" + (no - 1), 0);', 'ui.value("ok" + no, 1);');
const D4 = ALT(['var no = 0;'], F('main(c)', P, 'var ui = mappet.createAthenaUI(c, "handler").size(180, 76).background(false).closable(false);', '', 'for (var k = 0; k < 4; k++) ui.rect(20 + k * 36, 12, 32, 8).id("mum" + k).color("amber");', 'ui.button("dans", "Dans et", 50, 38, 80, 22);', 'p.openAthenaUI(ui);'), F('handler(c)', P, 'for (var k = 0; k < 4; k++) p.getAthenaUI().color("mum" + k, "amber");', 'no++;'));
const SONDUR = F('sondur(c, p, fis, kalan)', 'c.scheduleScript(20, function (c2)', '{', '    if (kalan === 1) return p.closeAthenaUI();', '    p.getAthenaUI().color("mum" + (kalan - 1), "panel");', '    sondur(c2, p, fis, kalan - 1);', '});');
/** Pist ve mumu söndürecek fonksiyonun iskeleti: gövdeyi anlatıcı yazar */
const D4A = ALT(D4, [...SONDUR.slice(0, 4), ...SONDUR.slice(7)]);
const D4B = ALT(['var no = 0;'], [...D4.slice(2, 10), '    sondur(c, p, no, 4);', '}'], [...D4.slice(12, -1), '    sondur(c, p, no, 4);', '}'], SONDUR);
const D5 = ALT(['var tur = 1;'], F('main(c)', 'tur = 1;', 'dans(c);'), F('dans(c)', 'var tempo = 6 - tur;', 'var ui = mappet.createAthenaUI(c, "handler").size(180, 84).background(false);', '', 'ui.text(tur + ". dans, tempo " + tempo, 90, 10).align("center").scale(1.5);', 'ui.button("dans", "Dans et", 50, 42, 80, 22);', 'c.getSubject().openAthenaUI(ui);'), F('handler(c)', 'tur++;', 'dans(c);'));
export const DEMO = {D1, D3, DOKUN, D4, D4A, SONDUR, D4B, D5, SONUC};
/** Bir fonksiyonun içinde geçiyor (durum aramaları) */
const ICI = (f, x) => `function ${f}\\([^)]*\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*?(?:${x})`;
// ---- Dünyalar: adımların ortam satırlarıyla aynı; dans pistinin arkasına göl ve balık eklenir ----
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const GOL = [...D_('sand', -9, 63, 7, 10, 63, 16), ...D_('water', -8, 63, 8, 9, 63, 15), ['waterlily', -4, 64, 9], ['waterlily', 5, 64, 11], ['waterlily', 1, 64, 13], ...D_('log', -7, 64, 16, -7, 66, 16), ...D_('leaves', -8, 67, 15, -6, 68, 17), ...D_('log', 8, 64, 16, 8, 67, 16), ...D_('leaves', 7, 68, 15, 9, 69, 17)];
const O1 = {athena: true, tuslar: [{tus: 'R', fonksiyon: 'main'}], kontrol: [['tus', 'R', 'Olta at']], bloklar: GOL}, O3 = {...O1, defterGoster: true}, PIST = {...O1, kontrol: [['tus', 'R', 'Dans']]};
// ---- Tahta ----
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [, z, e] = an.match(/^(.*?)([+-]\d+)?$/), t = +(e ?? 0) + k; return t ? `${z}${t > 0 ? '+' : ''}${t}` : z; };
const B = (y, yazi, r, an, son, punto = 130) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an, kes], i) => B(y, yazi, r, an, kes ?? l[i + 1]?.[2], punto));
const KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'happyVillager') => [an, ad, x, y, z, n, d, 0], KISI = (tur, x, z, ad, o) => ({tur, x, z, yon: 180, ...(ad ? {ad} : {}), ...o});
const NOTA = (l) => l.map(([an, x, y, z]) => TOP(an, x, y, z, 7, 0.35, 'note')), BOS = [...D_('air', -14, 64, -4, 14, 74, 24), ...D_('grass', -12, 63, -4, 13, 63, 18)], YAN = (x, y, z) => ['lit_redstone_lamp', x, y, z], SON_ = (x, y, z) => ['redstone_lamp', x, y, z];
/** Pencere: 8 x 4, önce kâğıt sonra cam. Kapaklar üstte, gerçek düğmeler altta */
const PENCERE = (ad, m) => D_(ad, -3, 64, 7, 4, 67, 7, m), CERCEVE = [...D_('log', -4, 64, 7, -4, 68, 7), ...D_('log', 5, 64, 7, 5, 68, 7), ...D_('planks', -3, 68, 7, 4, 68, 7)], KAPAK = [3, 1, -1, -3].map((x) => ['wool', x, 67, 7, x === 3 ? 4 : 0]), DUG = [3, 1, -1, -3].map((x) => ['noteblock', x, 64, 7]), CAM = [...PENCERE('glass'), ...D_('air', -2, 65, 7, 3, 66, 7)];
/** Dans pisti: dört lamba, önlerinde halı */
const LX = [5, 2, -1, -4], PISTI = [...D_('stonebrick', -5, 64, 10, 6, 68, 10), ...LX.map((x) => SON_(x, 67, 10)), ...D_('planks', -5, 63, 7, 6, 63, 9), ...D_('brick_block', -10, 64, 10, -6, 68, 10), ...D_('air', -9, 64, 10, -8, 65, 10), ['glowstone', -9, 66, 10], ['glowstone', -8, 66, 10]], HALI = (i, m) => ['carpet', LX[i], 64, 8, m], HALISIZ = LX.map((x) => ['air', x, 64, 8]), LAMBA = (i) => LX.map((x, k) => (k === i ? YAN : SON_)(x, 67, 10));
/** Kilitli oda: demir parmaklık, üstünde sekiz parçalı mum */
const ODA = [...D_('stonebrick', -4, 64, 10, 5, 68, 10), ...D_('stonebrick', -4, 64, 7, -4, 68, 9), ...D_('stonebrick', 5, 64, 7, 5, 68, 9), ...D_('planks', -3, 63, 7, 4, 63, 9), ['jukebox', 3, 64, 9]], PARMAK = D_('iron_bars', -3, 64, 7, 4, 66, 7), KAPI = D_('air', 0, 64, 7, 1, 65, 7), MUM = (n) => Array.from({length: 8}, (_, i) => (i < n ? YAN : SON_)(4 - i, 67, 7));
/** Merdiven: beş, dört, üç, iki, bir, sıfır; zemin iki yüksekliğinde altın */
const BASAMAK = [5, 4, 3, 2, 1].flatMap((h, i) => D_('stonebrick', 5 - i * 2, 64, 8, 6 - i * 2, 63 + h, 10)), ZEMIN = D_('gold_block', -5, 65, 8, 0, 65, 10);
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], FR = (z, yer) => [z, 'fare', yer], OY_ = (z) => FR(z, 'oyun'), GOR = (z) => FR(z, 'gorev'), BS = (z, yol) => [z, 'panelbas', yol], AT = (z, id) => BS(z, 'ath/' + id), AF = (z, id) => FR(z, 'panel:ath/' + id), CAL = (z) => [z, 'tikla', 'calistir'], RT = (z) => BS(z, 'tus/R'), IPU = [['ipucu']],
  /** Çalıştır'a basar ama kuyruk boşalsın diye beklemez: mumlar sönerken anlatım sürer */
  RUN = (z) => [FR(z, 'calistir'), [ZA(z, 16), 'sohbet']];
const GEC4 = BL(ESKI, 'return;');
/** 5. adımın "Ben göstereyim" sahnesi: satır silmek gerektiği iki yerde kod bir anda yenilenir */
const GOSTER5 = (() => {
  const ILK = 'var oyun = { sira: karistir(), no: 0 };', YENI = ['yeniTur(c, p, 1);', '}', '', 'function yeniTur(c, p, tur)', '{', `    var oyun = { sira: karistir(), no: 0, tur: tur, adim: ${HIZ} };`].join('\n');
  const uy = (k, n, a, b) => k.map((x, i) => (i === n - 1 ? x.replace(a, () => b) : x)).join('\n').split('\n');
  const n1 = NO(B5, ILK), k1 = uy(B5, n1, ILK, YENI), n2 = NO(k1, 'scheduleScript(ADIM'), k2 = uy(k1, n2, 'ADIM', 'oyun.adim'), k3 = k2.filter((x) => !x.startsWith('var ADIM')), n4 = NO(k3, 'bitir(p, true);'), k4 = uy(k3, n4, 'bitir(p, true);', YERINE([...TBAS, TUR], 2)), n5 = NO(k4, 'bitir(p, false);'), k5 = uy(k4, n5, 'p, false', 'p, oyun'), n6 = NO(k5, 'bitir(p, false);'), k6 = uy(k5, n6, 'p, false', 'p, oyun'), n7 = NO(k6, 'function bitir');
  return {gosteri: true, kod: B5, ortam: {...O3, sira: 2}, duzen: 'esit', c: [
    ['Oyunu kuran satırlar yeniTur içine geçiyor. main yalnız Athena sorusunu soruyor, sonra onu birle çağırıyor.', null, 0.2], ['Oyunun içine tur ve hız da girdi. En az iki.', null, 0.2], ['İp artık oyunun kendi hızını bekliyor. Yukarıdaki sabit gitti.', null, 0.2], ['Dört tuş bitince balığı deftere ekliyorum, ekrana da yazıyorum. Sonra bir fazlasıyla yeni tur.', null, 0.2], ['bitir artık oyunun kendisini alıyor. Tutulan balık, turun bir eksiği.', null, 0.2], ['Çalıştırıyorum. İp eriyor, oyun hazır!', null, 0.3],
  ], i: [['@0', 'degistir', n1, ILK, YENI], FR('@1', S(k1, 'tur: tur')), ['@2', 'degistir', n2, 'ADIM', 'oyun.adim'], ['@2:yukarıdaki', 'kod', k3], ['@3', 'degistir', n4, 'bitir(p, true);', YERINE([...TBAS, TUR], 2)], ['@4', 'degistir', n5, 'p, false', 'p, oyun'], ['@4', 'degistir', n6, 'p, false', 'p, oyun'], ['@4', 'degistir', n7, 'p, kazandi', 'p, oyun'], ['@4:tutulan', 'kod', C5], FR('@4:turun', S(C5, 'p.sendSubtitle')), CAL('@5'), ['@5:oyun', 'kutla', 'oyun']]};
})();

export default ders(oku({
  slug: 'athena-tuval', no: 107, seviye: 'zor', baslik: 'Tuvalle mini oyun',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: SONUC, ortam: O3, duzen: 'oyun', on: 1.4, art: 1.4, c: [
      'Balık oltaya geldi! Yanan tuşa basıyorum, sıradaki yanıyor. Bir daha, bir daha.',
      ['Yakaladım! Yeni turda sarı ip daha hızlı. Bu kez dokunmuyorum.', null, 0.3],
      ['Ve ip koptu! Bir balık tuttum. Bu oyunu birazdan sen kuracaksın.', null, 0.5],
    ], i: [RT('@0:oltaya'), AT('@0:yanan', 'W'), AT('@0:sıradaki', 'D'), AT('@0:bir', 'A'), AT('@1-6', 'S'), OY_('@1:sarı')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Tuvali çizdin, haberlerini dinledin. Bugün onu gerçek bir oyuna çeviriyorsun.',
      'Arkası görünen bir tuval çizecek, sırayı aklında tutacaksın. Süre dolunca kapı açılacak, kimse kilitli kalmayacak. Sonunda da oyun her turda hızlanacak.',
    ], perde: {gorsel: GIRIS(107, 'Zor', 'Tuvalle mini oyun', [['Arkası görünen tuval', '@1:arkası'], ['Sırayı tutan oyun', '@1:sırayı'], ['Kimseyi kilitlemeyen süre', '@1:süre'], ['Her turda hızlanan ip', '@1:oyun']])}},
    // ---- 1: cam ----
    {ad: 'cam', kisim: 'anlat', bolum: 'Kâğıt değil, cam', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Oyuncu tarifini kâğıda çiziyordu. Kâğıt güzel ama arkasını örter. Göl nerede, balık nerede?',
      'Bu kez cama çizdir. Tek ayar, background false. İşte göl, işte balık!',
      'Camın üstüne tuş kapakları geliyor. Dikkat, kapak yalnız resimdir. Üstüne bas, ses çıkmaz.',
      'Klavyeye basmak da işe yaramaz, tuval açıkken tuşlar sana ulaşmaz. Zili çalan tek şey düğmedir. Onlar da altta.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 700, 'Pencere', {bak: [[0, 1, 0, 0, 14, 3.6]], ek: [[0, [...BOS, ...GOL.map(([a, x, y, z, ...m]) => [a, x, y, z + 2, ...m]), ...CERCEVE, ...PENCERE('wool', 0)]], ['@1:cama', CAM], ['@2', KAPAK], ['@3:zili', DUG]],
        canlilar: [KISI('squid', 1.8, 10.6, '', {y: 64, bit: '@1:balık'}), KISI('squid', 1.8, 10.6, '', {y: 65.1, bas: '@1:balık', bit: '@1:balık+20'}), KISI('squid', 1.8, 10.6, '', {y: 64, bas: '@1:balık+20'}), KISI('squid', -0.8, 11.6, '', {y: 64, yon: 120}), KISI('player', 6.2, 5.8, 'Sen', {yon: 150, salla: ['@1:cama', '@2:bas', '@3:zili', '@3:altta'], unlem: '@0:göl'})],
        parcacik: [TOP('@1:cama', 1, 66, 6.6, 40, 2.4, 'cloud'), TOP('@1:balık', 1.8, 64.6, 10.4, 26, 0.7, 'cloud'), TOP('@2:bas', 3.5, 67.4, 6.6, 12, 0.3, 'cloud'), ...NOTA([['@3:zili', 3.5, 65.4, 6.6], ['@3:düğmedir', 1.5, 65.4, 6.6], ['@3:altta', -0.5, 65.4, 6.6], ['@3:altta+8', -2.5, 65.4, 6.6]])]}),
      ...ALTA(830, [['Kâğıt arkasını örter', 'mavi', 8], ['background(false): cam', 'yesil', '@1:cama'], ['key: yalnız resim', 'pembe', '@2'], ['Klavye duyulmaz', 'pembe', '@3'], ['button: basılan şey', 'yesil', '@3:zili']]),
    ]}},
    {ad: 'dans', bolum: 'Kapakları diz', gosteri: true, adim: 1, kod: D1, ortam: PIST, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Balık senin, dans pisti benim. Tuvalim açık, koyu paneli her yeri kaplıyor. Kuran satırın ucuna background ekliyorum, içine false.',
      ['Göl göründü! Yazılar okunsun diye yarı saydam siyah bir kutu seriyorum. Baştaki doksan dokuz, saydamlığı.', null, 0.2],
      ['Üç ok için bir döngü. Her ok bir öncekinden elli kare sağda. Kimliğinin sonuna da sırası geliyor.', null, 0.2],
      ['value bir olunca kapak yanar, sıfır olunca söner. Ben ortadakini yakıyorum.', null, 0.2],
      ['İşte oklar! Kapağa basıyorum, ses yok. Düğmeye basıyorum. Hop!', null, 0.3],
    ], i: [RT(4), ['@0:ucuna', 'degistir', NO(D1, 'var ui'), '96);', '96).background(false);'], CAL('@1-10'), ['@1:yazılar', 'ekle', NO(D1, 'var ui') + 1, '    ui.rect(10, 4, 170, 54).color("#99000000");'], FR('@1:doksan', '7:#99'), ['@2', 'ekle', NO(D1, 'var ui') + 2, '\n    for (var i = 0; i < 3; i++)\n    {\n        ui.key(oklar[i], 25 + i * 50, 10).wh(40, 40).id("ok" + i);\n    }\n'], FR('@2:sağda', '11:25 + i'), FR('@2:kimliğinin', '11:"ok" + i'), ['@3', 'arasina', 11, ';', '.value(i === 1 ? 1 : 0)'], CAL('@4-12'), AT('@4:kapağa', 'ok1'), AT('@4:düğmeye', 'dans')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Koyu paneli kaldır, arkası görünsün. Sonra sira dizisindeki her harf için bir kapak çiz.',
      'Kimlikler tus0 diye başlasın, kapaklar otuz sekizer kare arayla dizilsin. Yalnız ilki yansın. Düğmeler altta hazır.',
    ], i: [['@0:koyu', 'isaret', S(B1, 'var ui'), '@1'], FR('@0:dizisindeki', S(B1, 'var sira')), ['@1', 'isaret', S(B1, NOT1)], GOR('@1:otuz')]},
    {ad: 'sira2', soru: 2, duzen: 'soru', c: ['Bir soru. Tuvalin arkası artık görünüyor. O zaman can çubuğumu da tuvalle yapsam, hep açık dursa? Neden olmaz?'], i: [FR('@0:can', 'metin')]},
    // ---- 3: parmak ----
    {ad: 'parmak', bolum: 'Listedeki parmak', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Dans öğretmeni sırayı hiç unutmaz. Çünkü parmağı listenin üstündedir. Parmağın gösterdiği lamba yanar, ötekiler sönük kalır.',
      'Dansçı doğru bastı! Üç iş var. Bastığının altını boya. Parmağı bir ilerlet. Yeni lambayı yak.',
      'Sırayı bozup parmağı erken ilerletirsen ne olur? Boya, daha basılmamış lambanın altına gider.',
      'Bir de çıkış kapısı var, tek kapı. Bitiren de şaşıran da oradan çıkar. Işıkları o kapı söndürür, sen unutmazsın.',
    ], perde: {gorsel: [
      OYUN(390, 40, 860, 640, 'Dans pisti', {bak: [[0, 0.8, 1, 0, 5, 2.4], ['@3', 0.8, 1, 0, 5, 2.4], ['@3:kapısı', -2.6, 1, 0, 5, 2.4]], ek: [[0, [...BOS, ...PISTI]], ['@0:gösterdiği', LAMBA(0)], ['@1:boya', [HALI(0, 5)]], ['@1:lambayı', LAMBA(1)], ['@2:boya', [HALI(2, 14)]], ['@3', [...HALISIZ, HALI(0, 5), HALI(1, 5), HALI(2, 5), HALI(3, 5), ...LAMBA(3)]], ['@3:ışıkları', LAMBA(9)]],
        canlilar: [KISI('player', 5.5, 8.5, 'Dansçı', {yol: [[0, 5.5, 7], ['@1', 5.5, 7], ['@1:bastı', 5.5, 8.4], ['@1:yeni', 5.5, 8.4], ['@1:yak', 2.5, 7]], bit: '@2', salla: ['@1:bastı']}), KISI('player', 2.5, 7, 'Dansçı', {bas: '@2', bit: '@3', salla: ['@2:erken'], unlem: '@2:ne'}), KISI('villager', -3, 6.8, 'Öğretmen', {yon: 160, salla: ['@0:parmağı', '@0:gösterdiği', '@1:altını', '@1:ilerlet', '@1:yeni', '@2:erken'], bit: '@3'}),
          KISI('player', -3.5, 7.4, 'Bitiren', {bas: '@3', yol: [['@3', -2.5, 7.4], ['@3:bitiren', -3.5, 7.4], ['@3:çıkar', -7.6, 9], ['@3:söndürür', -7.6, 11.5]]}), KISI('player', 3.5, 6.4, 'Şaşıran', {bas: '@3', yol: [['@3', 4, 6.4], ['@3:şaşıran', 2, 6.4], ['@3:söndürür', -7.6, 8.6], ['@3!', -7.6, 11.5]]})],
        parcacik: [TOP('@1:boya', 5.5, 64.6, 8, 16, 0.5), ...NOTA([['@1:bastı', 5.5, 66, 8]]), TOP('@2:boya', -0.5, 64.6, 8, 16, 0.5, 'angryVillager'), TOP('@3:ışıkları', 0.5, 66, 9.6, 40, 4, 'cloud')]}),
      KUTU(1280, 210, 230, 'no', 'turuncu', 8, [[8, '0'], ['@1:ilerlet', '1'], ['@2:erken', '2'], ['@3', '4']]),
      ...ALTA(780, [['Sırayı kim tutuyor?', 'mavi', 8], ['Parmağın adı: no', 'mavi', '@0:parmağı'], ['1. Altını yeşile boya', 'yesil', '@1:bastığının'], ['2. Parmağı ilerlet', 'yesil', '@1:parmağı'], ['3. Yeni lambayı yak', 'yesil', '@1:yeni'], ['Erken ilerlerse yanlış iz', 'pembe', '@2'], ['Herkese tek çıkış kapısı', 'sari', '@3']]),
    ]}},
    {ad: 'dans2', bolum: 'Parmağı ilerlet', gosteri: true, adim: 3, kod: D3, ortam: PIST, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Pistin yeni sırası sağ, sol, sağ. Kapaklar çizildi, ilki yanıyor. Ama basınca hiçbir şey olmuyor, handler daha boş.',
      ['İlk soru yanlış için. Basılan düğme, parmağın gösterdiği ok değilse pisti kapat ve çık.', null, 0.2],
      ['Buraya gelen doğru basmıştır. Altını boya, kapağını söndür. Sonra parmağı ilerlet, yenisini yak.', null, 0.2],
      ['Sağ, sol, sağ! Üç yeşil çizgi.', null, 0.3],
      ['Şimdi baştan ve bilerek şaşırıyorum. Pist kapandı!', null, 0.4],
    ], i: [RT(4), OY_('@0:kapaklar'), AT('@0:basınca', 'sag'), ['@1', 'ekle', NO(D3, 'p.getAthenaUI()'), '\n    if (String(c.getValue("id")) !== SIRA[no]) return ui.close();'], FR('@1:gösterdiği', `${NO(D3, 'p.getAthenaUI()') + 2}:SIRA[no]`), ['@2', 'ekle', NO(D3, 'p.getAthenaUI()') + 2, '\n    ui.color("iz" + no, "green");\n    ui.value("ok" + no, 0);\n    no++;\n    ui.value("ok" + no, 1);'], CAL('@3-14'), AT('@3', 'sag'), AT('@3:sol', 'sol'), AT('@3:sağ#2', 'sag'), CAL('@4'), AT('@4:şaşırıyorum', 'sol')]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 3, kod: DOKUN, ortam: {...PIST, sira: 2}, duzen: 'kod', c: ['Küçük bir soru. Dansçı ilk oka doğru bastı, ama ikinci okun altı yeşil oldu. Hangi satır yanlış yerde duruyor? Üstüne dokun.'], i: [FR('@0:ikinci', S(DOKUN, 'ui.color'))],
      dokun: {dogru: [S(DOKUN, 'no++;')], yakin: [S(DOKUN, 'ui.color('), S(DOKUN, '// Bast')], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Harfler artık her seferinde rastgele. Oyunun aklı oyun kutusunda. İçinde sira dört harfi tutar, no da parmağın.',
      'siradaki, parmağın gösterdiği kapağı yaksın, dördü bittiyse oyunu kazandırsın. handler yanlışta ipi koparsın. Doğruda boyasın, ilerletsin, sıradakini çağırsın.',
      'Kazanmak da kaybetmek de bitir kapısından geçsin.',
    ], i: [FR('@0:rastgele', S(B3, 'Math.random')), FR('@0:içinde', S(B3, 'var oyun = {')), ['@1', 'isaret', S(B3, NOT3A), '@1:handler'], ['@1:handler', 'isaret', S(B3, NOT3B)], FR('@2:bitir', S(B3, 'function bitir'))]},
    // ---- 4: kilit ve mum ----
    {ad: 'kilit', bolum: 'Kilitli kapı', gosteri: true, adim: 4, kod: B4, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kurnaz oyuncu, ip koparken Esc tuşuna basıp kaçıyor. closable false kapıyı kilitler. Artık kaçamaz.',
      'Ama anahtar yalnız sende. Oyuncu hiçbir şeye basmazsa? Sonsuza kadar içeride kalır!',
      'Çaresi sekiz parçalı bir mum. Belli aralıkla bir parçası söner. Sonuncusu sönerken kapıyı açar. Hiç dokunmayan da çıkar.',
    ], perde: {gorsel: [
      OYUN(390, 40, 860, 640, 'Kilitli oda', {bak: [[0, 1, -0.4, 0, 3, 2]], ek: [[0, [...BOS, ...ODA]], ['@0:kilitler', PARMAK], ['@2:sekiz', MUM(8)], ['@2:belli', MUM(7)], ['@2:belli+10', MUM(6)], ['@2:belli+20', MUM(5)], ['@2:parçası', MUM(4)], ['@2:söner', MUM(3)], ['@2:söner+12', MUM(2)], ['@2:sonuncusu', MUM(1)], ['@2:açar', [...MUM(0), ...KAPI]]],
        canlilar: [KISI('player', 1, 8.6, 'Oyuncu', {yol: [[0, 1, 8.6], ['@0:basıp', 1, 8.4], ['@0:kaçıyor', 3, 5.4], ['@0:closable', 6.5, 4.6]], bit: '@0:kilitler', salla: ['@0:esc']}), KISI('player', 1, 8.6, 'Oyuncu', {bas: '@0:kilitler', bit: '@2:açar', salla: ['@0:artık', '@1:basmazsa', '@1:sonsuza'], unlem: '@1:sonsuza'}), KISI('player', 1, 8.6, 'Oyuncu', {bas: '@2:açar', yol: [['@2:açar', 1, 8.6], ['@2:dokunmayan', 1, 5], ['@2!', 3.4, 4.6]], salla: ['@2:çıkar']})],
        parcacik: [TOP('@0:kilitler', 1, 65.5, 6.6, 26, 2, 'cloud'), TOP('@1:sonsuza', 1, 66.4, 8, 10, 0.5, 'angryVillager'), TOP('@2:sekiz', 1, 67.5, 6.6, 26, 2.6, 'flame'), TOP('@2:açar', 1, 65.4, 6.6, 30, 0.8)]}),
      {t: 'tus', x: 1395, y: 340, boy: 220, yazi: 'Esc', gir: 4, bas: '@0:basıp', son: '@2', gizle: '@2'},
      KUTU(1280, 210, 230, 'kalan', 'turuncu', '@2:sekiz', [['@2:sekiz', '8'], ['@2:belli', '7'], ['@2:belli+10', '6'], ['@2:belli+20', '5'], ['@2:parçası', '4'], ['@2:söner', '3'], ['@2:söner+12', '2'], ['@2:sonuncusu', '1']]),
      ...ALTA(780, [['Esc ile kaçıyor', 'mavi', 8], ['closable(false): kilitli', 'sari', '@0:closable'], ['Basmazsa hep içeride!', 'pembe', '@1:oyuncu'], ['Sekiz parçalı mum', 'mavi', '@2'], ['Son parça kapıyı açar', 'yesil', '@2:sonuncusu']]),
    ]}},
    {ad: 'mum', bolum: 'Eriyen mum', gosteri: true, adim: 4, kod: D4A, ortam: PIST, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Pistimin kapısı da kilitli. Köşede yazıyor, Esc kapalı! Dört mum var ama hiçbiri sönmüyor.',
      ['Bu fonksiyon yirmi tick uyuyor. Uyanınca, son mumsa kapıyı açsın. Değilse sondakini söndürsün, kendini bir eksikle yeniden kursun.', null, 0.2],
      ['Pist açılınca dört mumla başlasın. Çalıştırıyorum, hiç dokunmuyorum.', null, 0.2],
      ['Üç mum. İki mum. Bir mum. Kapı açıldı, kimse kilitli kalmadı!', null, 0.5],
      ['Her dansta mumlar baştan yansın istiyorum. Düğmeye basınca da başlatıyorum.', null, 0.2],
      ['Pisti açıyorum. Biraz bekle. Şimdi dans! Mumlar doldu.', null, 0.2],
      ['Ama kapı erken açıldı! Daha yanan mumlar vardı.', null, 0.6],
    ], i: [RT(4), FR('@0:köşede', 'panel:ath-kapat'), ['@0:köşede', 'isaret', 'panel:ath-kapat', '@0:dört'], FR('@0:dört', 'panel:ath/dans'), FR('@1:yirmi', S(D4A, 'scheduleScript(20')), ['@1:uyanınca', 'ekle', NO(D4A, 'scheduleScript(20') + 1, SONDUR.slice(4, 7).join('\n')], ['@2', 'ekle', NO(D4, 'p.openAthenaUI(ui);'), '    sondur(c, p, no, 4);'], ...RUN('@2:çalıştırıyorum+12'), ['@4', 'ekle', NO(D4, 'no++;') + 1, '    sondur(c, p, no, 4);'], RT('@5:açıyorum+20'), AT('@5:dans', 'dans'), FR('@6:daha', 'oyun')]},
    {ad: 'saat', bolum: 'Çalan eski saat', gosteri: true, adim: 4, kod: B4, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Çünkü odada iki çalar saat var. Yenisini kurdun, ama eskisi hâlâ tıkır tıkır sayıyor. Vakti gelince o da çalar!',
      'Eski saati durduramazsın. Ama her saate bir fiş numarası verebilirsin. Çalan saat panoya baksın, sıra hâlâ benim numaramda mı?',
      'Değilse sessizce sussun. Kapıyı yalnız son kurulan saat açsın.',
    ], perde: {gorsel: [
      OYUN(390, 40, 860, 640, 'İki saat', {bak: [[0, 0.9, 2.2, 0, 5, 2.2]], ek: [[0, [...BOS, ...D_('stonebrick', -5, 64, 10, 6, 67, 10), ...D_('planks', -5, 63, 6, 6, 63, 9), ['noteblock', 3, 64, 8], ...D_('air', 0, 64, 10, 1, 65, 10), ...D_('iron_bars', 0, 64, 10, 1, 65, 10)]], ['@0:yenisini', [['noteblock', -2, 64, 8]]], ['@0:çalar', D_('air', 0, 64, 10, 1, 65, 10)], ['@1', D_('iron_bars', 0, 64, 10, 1, 65, 10)], ['@2:açsın', D_('air', 0, 64, 10, 1, 65, 10)]],
        canlilar: [KISI('villager', 4.6, 7.6, 'Eski saat', {el: 'clock', yon: 170, bit: '@1:fiş', salla: ['@0:iki', '@0:tıkır', '@0:çalar']}), KISI('villager', 4.6, 7.6, 'Fiş 4', {el: 'clock', yon: 170, bas: '@1:fiş', salla: ['@1:fiş+2', '@1:çalan', '@2:sessizce']}), KISI('villager', -2.8, 7.6, 'Yeni saat', {bas: '@0:yenisini', bit: '@1:fiş', el: 'clock', yon: 190, salla: ['@0:yenisini+4']}), KISI('villager', -2.8, 7.6, 'Fiş 5', {bas: '@1:fiş', el: 'clock', yon: 190, salla: ['@1:fiş+8', '@2:yalnız', '@2:açsın']})],
        parcacik: [...NOTA([['@0:tıkır', 3.5, 65.6, 8], ['@0:tıkır#2', 3.5, 65.6, 8], ['@0:çalar', 3.5, 65.6, 8], ['@1:çalan', 3.5, 65.6, 8], ['@2:son', -1.5, 65.6, 8], ['@2:açsın', -1.5, 65.6, 8]]), TOP('@0:çalar', 1, 65.4, 9.4, 20, 0.8, 'angryVillager'), TOP('@2:sessizce', 3.5, 65.6, 8, 16, 0.4, 'cloud'), TOP('@2:açsın', 1, 65.4, 9.4, 26, 0.8)]}),
      KUTU(1280, 210, 230, 'no', 'turuncu', 8, [[8, '4'], ['@0:yenisini', '5']]),
      ...ALTA(780, [['İki saat birden sayıyor', 'pembe', 8], ['Eski saat de çalıyor!', 'pembe', '@0:vakti'], ['Her saate bir numara', 'mavi', '@1'], ['Sıra hâlâ bende mi?', 'sari', '@1:sıra'], ['Değilse sessizce sus', 'yesil', '@2']]),
    ]}},
    {ad: 'mum2', bolum: 'Sıra bende mi?', gosteri: true, adim: 4, kod: D4B, ortam: {...PIST, sira: 2}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Kurarken yolladığım no, saatin fişidir. Uyanır uyanmaz soruyorum. Fişim son numara değilse çık.',
      ['Pisti açıyorum. Biraz bekle. Şimdi dans!', null, 0.2],
      ['Eski saat çaldı ama sustu. Mumlar tek tek, sonuna kadar söndü. İşte oldu!', null, 0.9],
    ], i: [FR('@0:yolladığım', S(D4B, 'sondur(c, p, no')), ['@0:uyanır', 'ekle', NO(D4B, 'if (kalan === 1)') - 1, '        if (fis !== no) return;'], RT('@1:açıyorum+20'), AT('@1:dans', 'dans'), OY_('@2')]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende, dersin kalbi burası. ipKisalt uyusun. Uyanınca ip eskiyse sussun, son parçaysa ipi koparsın. Değilse sondaki parçayı söndürüp kendini yeniden kursun.',
      'Eski mi sorusu burada iki parça. Kayıttaki oyun hâlâ bu oyun mu? no hâlâ benim tuşum mu?',
      'Bir de handler. Script yeniden yüklenirse kayıt silinir, ama ekran açık kalır. Kaydı olmayanın tuvalini kapat.',
    ], i: [['@0', 'isaret', S(B4, NOT4), '@2'], FR('@0:sondaki', S(B4, 'id("ip" + k)')), FR('@1:kayıttaki', S(B4, 'OYUN[p.getName()] = oyun')), ['@2', 'isaret', S(B4, 'if (!oyun)')]]},
    // ---- 5: basamak ----
    {ad: 'basamak', bolum: 'Zemini olan merdiven', gosteri: true, adim: 5, kod: B5, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Oyun her turda hızlansın. Merdivenden iner gibi, beş, dört, üç, iki. Peki sonra? Bir, sıfır, güm! Bu hıza kimse yetişemez.',
      'Merdivene bir zemin koy. Math.max iki sayıdan büyüğünü seçer. Biri iki olursa, daha aşağı hiç inmezsin.',
    ], perde: {gorsel: [
      OYUN(390, 40, 860, 640, 'Merdiven', {bak: [[0, 0.2, -2.2, 0, 6, 4]], ek: [[0, [...BOS, ...BASAMAK, ...D_('lava', -7, 63, 7, -5, 63, 11)]], ['@1:zemin', ZEMIN]],
        canlilar: [KISI('player', 6, 8.6, 'Oyuncu', {y: 69, bit: '@0:dört'}), ...[['dört', 4, 4, 'üç'], ['üç', 2, 3, 'iki'], ['iki', 0, 2, 'bir'], ['bir', -2, 1, 'sıfır'], ['sıfır', -4, 0, 'güm']].map(([a, x, y, b]) => KISI('player', x, 8.6, 'Oyuncu', {y: 64 + y, bas: '@0:' + a, bit: '@0:' + b})), KISI('player', 0, 8.6, 'Oyuncu', {y: 66, bas: '@1:zemin', yol: [['@1:zemin', 0, 8.6], ['@1:biri', 0, 8.6], ['@1:hiç', -4, 8.6]], salla: ['@1:inmezsin']})],
        parcacik: [TOP('@0:güm', -5, 64.6, 8.6, 40, 0.9, 'lava'), TOP('@0:güm', -5, 65, 8.6, 20, 0.8, 'largesmoke'), TOP('@1:zemin', -2.4, 66.4, 8, 34, 2)]}),
      KUTU(1280, 210, 230, 'adım', 'turuncu', 8, [[8, '5'], ['@0:dört', '4'], ['@0:üç', '3'], ['@0:iki', '2'], ['@0:bir', '1'], ['@0:sıfır', '0'], ['@1:zemin', '2']]),
      ...ALTA(780, [['Her turda bir basamak', 'mavi', 8], ['Zemin yoksa: güm!', 'pembe', '@0:sonra'], ['Math.max(2, 6 - tur)', 'yesil', '@1:math']]),
    ]}},
    {ad: 'tempo', bolum: 'Hızın zemini', gosteri: true, adim: 5, kod: D5, ortam: PIST, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Pistin temposu altı eksi tur. Her basışta tuvali yeniden açıyorum, yenisi eskisinin yerini alıyor.',
      ['Dört, üç, iki, bir, sıfır, eksi bir. Böyle dans olmaz!', null, 0.2],
      ['İkiyle karşılaştır, büyüğünü al. Baştan basıyorum.', null, 0.2],
      ['Dört, üç, iki. Bir daha, yine iki. Zemin tuttu!', null, 0.3],
    ], i: [RT(4), FR('@0:altı', S(D5, '6 - tur')), FR('@0:yeniden', S(D5, 'openAthenaUI(ui)')), AT('@1-8', 'dans'), AT('@1:üç', 'dans'), AT('@1:iki', 'dans'), AT('@1:bir', 'dans'), AT('@1:sıfır', 'dans'), AT('@1:eksi', 'dans'), ['@2', 'degistir', NO(D5, '6 - tur'), '6 - tur', 'Math.max(2, 6 - tur)'], CAL('@2:baştan'), AT('@3-6', 'dans'), AT('@3:üç', 'dans'), AT('@3:iki', 'dans'), AT('@3:daha', 'dans')]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, büyük final. main içinde oyunu kuran satırları yeniTur fonksiyonuna taşı. Tur numarası ve ipin hızı da oyunun içinde dursun.',
      'Dört tuş bitince balığı deftere ekle, bir sonraki turu çağır. Kapaktaki harf sonradan değişmez, o yüzden her tur tuval yeniden açılsın.',
      'İp kopunca kaç balık tutulduğunu yaz. Dikkat, üçüncü turda kopan ip iki balık demektir.',
    ], i: [['@0:oyunu', 'isaret', S(B5, 'var oyun = {'), '@1'], FR('@0:hızı', S(B5, 'var ADIM')), ['@1', 'isaret', S(B5, 'bitir(p, true);'), '@2'], ['@2', 'isaret', S(B5, 'function bitir')], GOR('@2:yaz')]},
    // ---- Kendi oyununda ----
    {ad: 'sira6', bolum: 'Kendi oyununda yap', gorev: 6, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi sunucuna geç. Scripti kaydet, R tuşuna bağla. Oyunu aç ve hiçbir şeye basma, ip kopup fareyi sana geri versin.',
      'Oyuncuların yetişemiyorsa altı yerine sekiz yaz. Sonra balıklara bir değer ver. Yaptıkça işaretle.',
    ], i: [FR('@0:scripti', 'madde-0'), FR('@0:oyunu', 'madde-1'), FR('@1:altı', 'madde-3'), FR('@1:balıklara', 'madde-4'), ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kod: C5, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Cam tuval arkasını gösterir, ama yine bir ekrandır. Kapak resimdir, basılan şey düğmedir.',
      'Kapıyı kilitlediysen her yolun sonunda sen aç. Uyanan her saat de sorsun, bu iş hâlâ benim mi?',
    ], perde: {gorsel: OZET([['background(false): cam, ama ekran', '@0:cam'], ['key resimdir, button basılır', '@0:kapak'], ['Boya, ilerlet, sonra yak', '@0:basılan'], ['Kilitlediysen her yolda sen aç', '@1:kilitlediysen'], ['Uyanınca sor: hâlâ benim mi?', '@1:uyanan']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Süreli, adil, kimseyi kilitlemeyen bir oyun kurdun. Eline sağlık! Sıradaki derste kodu bir kenara bırakıp aynı işleri kutuları birbirine bağlayarak yapacaksın.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', hicsohbet: 'eksik'},
      durum: [
        {hata: null, kod: 'value\\( *i *= *0', ad: 's1-esit', yer: '~i = 0 ?', yazi: 'Sormak için üç eşittir: i === 0'}, {hata: null, kod: 'ui\\.key[^\\n]*background', ad: 's1-panelyer', yer: '~.background'}, {hata: null, kod: '\\bui\\.(?:wh|value)\\b', ad: 's1-zincir', yer: '~ui.key'}, {hata: null, kod: 'ui\\.key\\((?:[^,()]*,){0,1}[^,()]*\\)', ad: 's1-uc', yer: '~ui.key', yazi: 'Üç şey: harf, x, y'},
        {neden: 'hiç kapak yok[\\s\\S]*Koyu panel', ad: 's1-bos', yer: '~var ui'}, {neden: 'hiç kapak yok', kod: 'ui\\.key', ad: 's1-sonra', yer: '~p.openAthenaUI'}, {neden: 'hiç kapak yok', ad: 's1-kapak', yer: '~ui.rect(10', iyi: true},
        {neden: '^Kapaklarda', kod: 'key\\( *["\']sira', ad: 's1-tirnak', yer: '~ui.key'}, {neden: '^Kapaklarda', kod: '<= *(?:sira\\.length|4)', ad: 's1-tas', yer: '~<='}, {neden: '^Kapaklarda', ad: 's1-harf', yer: '~ui.key'},
        {neden: '^1\\. kapağın id\'si ""', ad: 's1-idyok', yer: '~ui.key'}, {neden: '^1\\. kapağın id\'si "tus1"', ad: 's1-idbir', yer: '~ui.key'}, {neden: 'kapağın id\'si', ad: 's1-id', yer: '~ui.key'},
        {neden: 'noktasında ve (?!30 x 30)', ad: 's1-boy', yer: '~ui.key', iyi: true}, {neden: '^tus1 x = 28 ', ad: 's1-ustuste', yer: '~ui.key'}, {neden: 'noktasında', ad: 's1-x', yer: '~ui.key'},
        {neden: 'yananlar: tus0, tus1, tus2, tus3', ad: 's1-hepsi', yer: '~value('}, {neden: 'hiçbiri yanmıyor', ad: 's1-sonuk', yer: '~ui.key', iyi: true}, {neden: 'yananlar', ad: 's1-ters', yer: '~value('}, {neden: 'Koyu panel', ad: 's1-panel', yer: '~var ui', iyi: true},
      ],
    },
    2: {soru: ['s2-sinir', 's2-dogru', 's2-yazi', 's2-kendi'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: '\\bui is not defined', ad: 's3-ui', yer: '~ui.', yazi: 'Açık tuval: p.getAthenaUI()'}, {hata: null, neden: '"no" is not defined', ad: 's3-no', yer: '~[no]', yazi: 'Parmak oyunun içinde: oyun.no'}, {hata: null, neden: 'Cannot read property "no"', ad: 's3-cagri', yer: '~siradaki(', yazi: 'siradaki(p, oyun)'},
        {neden: 'oyuncunun kaydı yok', ad: 's3-hemen', yer: '~if (oyun.no'},
        {neden: '^Oyun açılınca[^\\n]*hiçbir', kod: 'getAthenaUI\\(\\)[\\s\\S]*value\\( *(?:oyun\\.no|i) *,', ad: 's3-kimlik', yer: '~value('}, {neden: '^Oyun açılınca[^\\n]*hiçbir[\\s\\S]*(?:Yanan tuş|İlk tuşa)', ad: 's3-bos', yer: '~function siradaki'}, {neden: '^Oyun açılınca[^\\n]*hiçbir', ad: 's3-yak', yer: '~function siradaki', iyi: true}, {neden: '^Oyun açılınca', ad: 's3-hepsi', yer: '~ui.value('},
        {neden: '^İlk tuşa[^\\n]*iz1', ad: 's3-once', yer: '~color("iz"'}, {neden: '^İlk tuşa[\\s\\S]*Yanan tuş', yok: ICI('handler', 'color\\('), ad: 's3-handler', yer: '~function handler', iyi: true}, {neden: '^İlk tuşa', yok: ICI('handler', 'color\\( *["\']iz'), ad: 's3-boya', yer: '~oyun.no++'}, {neden: '^İlk tuşa', ad: 's3-renk', yer: '~color("iz"'},
        {neden: '^Sıra ikinci[^\\n]*tus0, tus1', ad: 's3-sondur', yer: '~value("tus"', iyi: true}, {neden: '^Sıra ikinci', yok: ICI('handler', 'no *\\+\\+|\\+\\+ *oyun|no *\\+= *1|no *= *oyun\\.no *\\+'), ad: 's3-artir', yer: '~color("iz"', iyi: true}, {neden: '^Sıra ikinci', kod: 'siradaki\\(p, *oyun\\);\\s*(?:\\+\\+)?oyun\\.no', ad: 's3-cagiryeri', yer: '~oyun.no++'}, {neden: '^Sıra ikinci', kod: ICI('handler', 'siradaki\\('), ad: 's3-sabit', yer: '~ui.value('}, {neden: '^Sıra ikinci', ad: 's3-cagir', yer: '~oyun.no++', iyi: true},
        {neden: '^Ekranda açık', kod: '=== *oyun\\.sira\\[oyun\\.no\\] *\\)\\s*\\{?\\s*bitir\\(p, *false', ad: 's3-ters', yer: '~=== oyun.sira'}, {neden: '^Ekranda açık', kod: 'length *- *1', ad: 's3-erken', yer: '~length - 1'}, {neden: '^Ekranda açık', ad: 's3-okuma', yer: '~if (String(c.getValue("id")'},
        {neden: '^Dört tuşa', kod: 'oyun\\.no *> *(?:oyun\\.sira\\.length|4)', ad: 's3-sinir', yer: '~oyun.no >'}, {neden: '^Dört tuşa', ad: 's3-bitmedi', yer: '~function siradaki', iyi: true}, {neden: '^"Yakaladın', kod: ICI('siradaki', 'closeAthenaUI'), ad: 's3-tekkapi', yer: '~p.closeAthenaUI'}, {neden: '^"Yakaladın', ad: 's3-kazandi', yer: '~bitir(p'},
        {neden: '^Yanan tuş', kod: ICI('handler', 'indexOf|includes'), ad: 's3-herhangi', yer: '~indexOf'}, {neden: '^Yanan tuş', kod: ICI('handler', 'bitir\\(p, *true'), ad: 's3-odul', yer: '~if (String(c.getValue("id")'}, {neden: '^Yanan tuş', ad: 's3-yanlis', yer: '~color("iz"', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos', hicsohbet: 'eksik'},
      durum: [
        {hata: null, kod: 'setTimeout', ad: 's4-timeout', yer: '~setTimeout', yazi: 'Burada c.scheduleScript kullanılır'}, {hata: null, neden: 'StackOverflow', ad: 's4-simdi', yer: '~ipKisalt(c, p, oyun, no, kalan - 1)'}, {neden: '^Esc', ad: 's4-esc', yer: '~createAthenaUI(c, "handler")'}, {neden: '^Ekranda açık', ad: 's4-hemen', yer: '~function ipKisalt'},
        {neden: '^60 tick[\\s\\S]*OYUN kaydı silindi', yok: 'scheduleScript', ad: 's4-bos', yer: '~function ipKisalt'}, {neden: '^60 tick', yok: 'scheduleScript', ad: 's4-ip', yer: '~function ipKisalt', iyi: true}, {neden: '^60 tick[\\s\\S]*8 parça', kod: '=== *oyun *(?![.\\w])', ad: 's4-ters', yer: '~=== oyun'}, {neden: '^60 tick[\\s\\S]*8 parça', kod: 'ADIM *\\*', ad: 's4-carpim', yer: '~ADIM *'}, {neden: '^60 tick[\\s\\S]*7 parça', kod: 'ipKisalt\\([^\\n)]*, *kalan *\\);', ad: 's4-azalmadi', yer: '~no, kalan);'}, {neden: '^60 tick[\\s\\S]*7 parça', ad: 's4-birkere', yer: '~(kalan - 1)', iyi: true}, {neden: '^60 tick[\\s\\S]*[56] parça', ad: 's4-yavas', yer: '~scheduleScript'}, {neden: '^60 tick[\\s\\S]*8 parça', ad: 's4-uyan', yer: '~scheduleScript', iyi: true}, {neden: '^60 tick', ad: 's4-kapanmadi', yer: '~if (kalan', iyi: true},
        {neden: '^Süre bitti', kod: ICI('ipKisalt', 'bitir\\(p, *true'), ad: 's4-kazandi', yer: '~if (kalan'}, {neden: '^Süre bitti', ad: 's4-sessiz', yer: '~if (kalan'}, {neden: '^Oyun 25', ad: 's4-hizli', yer: '~scheduleScript'}, {neden: '^25 tick', ad: 's4-soluk', yer: '~if (kalan', iyi: true},
        {neden: '^İkinci tuş', kod: '!== *oyun *&&', ad: 's4-ve', yer: '~&& oyun.no'}, {neden: '^İkinci tuş', kod: 'scheduleScript[\\s\\S]*oyun\\.no *!==? *no', yok: 'scheduleScript[^\\n]*\\s*\\{\\s*(?://[^\\n]*\\s*)*if *\\( *(?:OYUN|oyun\\.no)', ad: 's4-gec', yer: '~!== oyun'}, {neden: '^İkinci tuş[\\s\\S]*Oyun kaydı', ad: 's4-eski', yer: '~scheduleScript', iyi: true}, {neden: '^İkinci tuş', ad: 's4-no', yer: '~!== oyun', iyi: true},
        {neden: '^OYUN kaydı silindi', ad: 's4-handler', yer: '~if (!oyun)', iyi: true}, {neden: '^Oyun kaydı', ad: 's4-kayit', yer: '~oyun.no !== no', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: '"ADIM" is not defined', ad: 's5-adim', yer: '~scheduleScript(ADIM', yazi: 'Hız artık oyunun içinde: oyun.adim'}, {hata: null, neden: 'StackOverflow', ad: 's5-dongu', yer: '~p.sendActionBar("§a"'}, {hata: null, neden: '\\btur is not defined', ad: 's5-tur', yer: '~(tur - 1)', yazi: 'Tur oyunun içinde: oyun.tur'}, {hata: null, neden: 'Cannot read property "(?:tur|no|length)"', ad: 's5-eksik', yer: '~yeniTur('},
        {hata: null, neden: 'burada bir sayı bekliyordu', kod: 'yeniTur\\(c, *p *\\)', ad: 's5-bir', yer: '~yeniTur(c, p)', yazi: 'yeniTur(c, p, 1)'}, {hata: null, neden: 'burada bir sayı bekliyordu', kod: ICI('main', 'karistir'), ad: 's5-main', yer: '~var oyun = { sira: karistir(), no: 0 }'}, {hata: null, neden: 'burada bir sayı bekliyordu', kod: 'scheduleScript\\(oyun\\.adim', yok: 'adim *: *|oyun\\.adim *=', ad: 's5-adimyok', yer: '~var oyun = {'}, {hata: null, neden: 'NaN" geldi', ad: 's5-turyok', yer: '~var oyun = {'},
        {neden: '^Dört tuşa', kod: 'function yeniTur', ad: 's5-cikis', yer: '~if (oyun.no >= oyun', iyi: true}, {neden: '^Dört tuşa', ad: 's5-bos', yer: '~var oyun = {'}, {neden: '^Ekranda açık', ad: 's5-acilmadi', yer: '~if (oyun.no >= oyun', iyi: true}, {neden: '^Yeni sıra', ad: 's5-harf', yer: '~oyun.sira = '}, {neden: '^6 balık', ad: 's5-balik', yer: '~yeniTur(c, p, oyun.tur'},
        {neden: '^İp 1\\. turda 120', ad: 's5-baslamadi', yer: '~p.openAthenaUI(ciz'}, {neden: '^İp 1\\. turda', kod: 'scheduleScript\\( *(?:ADIM|\\d)', ad: 's5-sabitbek', yer: '~scheduleScript('}, {neden: '^İp 1\\. turda', kod: 'Math\\.min', ad: 's5-min', yer: '~Math.min'}, {neden: '^İp 1\\. turda', kod: 'yeniTur\\(c, *p, *(?:oyun\\.tur|1) *\\)[\\s\\S]*function karistir|yeniTur\\(c, *p, *oyun\\.tur *\\)', yok: 'oyun\\.tur *\\+ *1|oyun\\.tur *\\+\\+|\\+\\+ *oyun\\.tur|tur *\\+= *1', ad: 's5-ayni', yer: '~yeniTur(c, p, oyun.tur)'}, {neden: '^İp 1\\. turda', ad: 's5-hiz', yer: '~adim: '}, {neden: 'tick dayandı, sekiz', kod: '(?:3, *6|2, *7) *- *(?:oyun\\.)?tur', ad: 's5-merdiven', yer: '~adim: ', iyi: true}, {neden: 'tick dayandı, sekiz', yok: 'Math\\.max|< *2|<= *2|> *4', ad: 's5-taban', yer: '~adim: ', iyi: true}, {neden: 'tick dayandı, sekiz', ad: 's5-merdiven', yer: '~adim: ', iyi: true}, {neden: 'yalnız 1 artır', ad: 's5-cokbalik', yer: '~"balik"', iyi: true}, {neden: '^12\\. turda', ad: 's5-taban', yer: '~adim: ', iyi: true},
        {neden: '^(?:3 balık|İki balık)', kod: 'bitir\\(p, *(?:false|true)', ad: 's5-bitir', yer: '~bitir(p, false)'}, {neden: '^3 balık[^\\n]*"4 balık"', ad: 's5-birfazla', yer: '~p.sendSubtitle', iyi: true}, {neden: '^3 balık[^\\n]*NaN', ad: 's5-parantez', yer: '~p.sendSubtitle'}, {neden: '^3 balık[^\\n]*hiçbir şey', ad: 's5-altyok', yer: '~function bitir', iyi: true}, {neden: '^3 balık', ad: 's5-sayi', yer: '~p.sendSubtitle'}, {neden: '^İki balık', ad: 's5-yanlis', yer: '~if (String(c.getValue("id")'},
      ],
    },
    6: {dogru: ['s6-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Buldun! Parmak boyadan önce ilerliyor. Bu satır boyamanın altına insin, iz doğru yere düşsün.'], i: [['@0', 'isaret', S(DOKUN, 'no++;')]]},
    'dokun-yakin': {c: ['Bu satır işini doğru yapıyor, no kaçsa orayı boyuyor. Peki no o sırada kaç? Onu kim değiştirdi?'], i: [['@0:değiştirdi', 'odak', [NO(DOKUN, 'no++;'), NO(DOKUN, 'ui.color(')]]]},
    'dokun-uzak': {c: ['Orası değil. Parmağı düşün. Boya sürülmeden önce hangi satır onu ilerletiyor?'], i: [['@0:boya', 'odak', [6, 7, 8, 9]]]},
    // ---- 1. Tuş kapakları ----
    's1-dogru': {c: ['Arkası göründü, ilk kapak yanıyor! Yanan W, ben de W düğmesine basıyorum.', ['Haber geldi! Kapak gösterir, düğme söyler.', null, 0.3]], i: [KUT, AT('@0:basıyorum+6', 'W'), OY_('@1')]},
    's1-bos': {c: ['Tuval hâlâ ilk haliyle duruyor. İlk iş, onu kuran satırın ucuna background ekle, içine false yaz.'], i: YER('@0:kuran')},
    's1-kapak': {c: ['Arkası göründü, güzel! Kapaklar daha yok. Notun yerine, sira dizisini gezen bir döngü yaz.'], i: [['@0:notun', 'isaret', '$yer']]},
    's1-sonra': {c: ['Kapaklar tuval gittikten sonra çiziliyor, oyuncuya ulaşmıyor. Döngüyü, tuvali açan satırın üstüne taşı.'], i: YER('@0:üstüne')},
    's1-esit': {c: ['Tek eşittir sormaz, değiştirir. i hep sıfıra dönüyor, döngü hiç bitmiyor. Üç eşittir yaz.'], i: YER('@0:üç')},
    's1-zincir': {c: ['Boy, kimlik ve ışık tuvalin değil, kapağın ayarı. Onları kapağı çizen satırın ucuna noktayla ekle.'], i: YER('@0:ucuna')},
    's1-panelyer': {c: ['background kapağın değil, tuvalin ayarı. Onu tuvali kuran satırın ucuna taşı.'], i: YER('@0:onu')},
    's1-uc': {c: ['key üç şey ister. Harf, sağa kaç kare, aşağı kaç kare. Biri eksik kalmış.'], i: YER('@0:biri')},
    's1-tirnak': {c: ['Kapakta harf yerine dizinin adı yazıyor. Tırnakları sil, içindeki harf gelsin.'], i: YER('@0:tırnakları')},
    's1-tas': {c: ['Döngü bir tur fazla dönüyor, beşinci kapağın harfi yok. Küçük eşit yerine yalnız küçük yaz.'], i: YER('@0:küçük')},
    's1-harf': {c: ['Kapakların harfi sırayla gelmiyor. key içinde ilk yere sira yaz, köşeli parantezine de i koy.'], i: YER('@0:ilk')},
    's1-idyok': {c: ['Kapaklar çizildi ama adları yok. Satırın ucuna id ekle, tırnakla tus yaz, i harfini topla.'], i: YER('@0:ucuna')},
    's1-idbir': {c: ['Adlar birden başlıyor. Dizi sıfırdan sayar. i harfine bir ekleme, ilki tus0 olsun.'], i: YER('@0:ekleme')},
    's1-id': {c: ['Adlar tutmuyor. Her kapak tus yazısını ve kendi sırasını alsın, tus0, tus1 diye gitsin.'], i: YER('@0:kendi')},
    's1-boy': {c: ['Kapaklar sırada, ama boyları farklı. Satırın ucuna wh ekle, içine otuz ve otuz yaz.'], i: YER('@0:ucuna')},
    's1-ustuste': {c: ['Dört kapak aynı karede, üst üste duruyor. Her biri sırası kadar otuz sekiz kare sağa kaysın.'], i: YER('@0:her')},
    's1-x': {c: ['Aralık tutmuyor. İlki yirmi sekizden başlasın, her turda otuz sekiz kare eklensin.'], i: YER('@0:ilki')},
    's1-hepsi': {c: ['Dördü birden yanıyor. value içine kısa bir soru koy. i sıfırsa bir, değilse sıfır.'], i: YER('@0:kısa')},
    's1-sonuk': {c: ['Kapaklar dizildi, süper! Yalnız hiçbiri yanmıyor. Ucuna value ekle, i sıfırsa bir, değilse sıfır versin.'], i: YER('@0:ucuna')},
    's1-ters': {c: ['Yanlış kapak yanıyor. Dizide ilk sıra sıfırdır. Yalnız i sıfırken bir ver, ötekilere sıfır.'], i: YER('@0:yalnız')},
    's1-panel': {c: ['Kapaklar tamam! Geriye koyu panel kaldı. Tuvali kuran satırın ucuna background ekle, içine tırnaksız false yaz.'], i: YER('@0:tuvali')},
    's1-ipucu': {c: ['İki yer var. Biri tuvali kuran satırın ucu, öteki not satırı. Notun yerine kısa bir döngü gelecek.'], i: [['@0:tuvali', 'isaret', S(B1, 'var ui')], ['@0:notun', 'fare', S(B1, 'ui.rect(10')]]},
    's1-ipucu2': {c: ['Döngüde key ile başla. Sıranın i harfi, yeri ve on. Ucuna otuza otuz boyunu, kimliğini, en sona ışığını ekle.'], i: [GOR('@0:yeri')]},
    's1-goster': {gosteri: true, kod: B1, ortam: {...O1, sira: 2}, duzen: 'esit', c: [
      ['Kuran satıra background false. Kâğıt cam oluyor.', null, 0.2], ['Notun yerine dizinin boyu kadar dönen bir döngü. Her turda bir kapak çiziyor, boyunu, adını, ışığını veriyorum.', null, 0.2], ['Altına ince bir çizgi. Adı iz, sonraki adımda yeşerecek.', null, 0.2], ['Çalıştırıyorum. İlk kapak yanıyor!', null, 0.3],
    ], i: [['@0', 'degistir', NO(B1, 'var ui'), '130);', '130).background(false);'], ['@1', 'degistir', NO(B1, NOT1), NOT1, YERINE(DON(KEY1))], ['@2', 'ekle', NO(B1, NOT1) + 2, '        ' + IZ], CAL('@3'), ['@3:ilk', 'kutla', 'oyun']]},
    // ---- 2. Bu tuval hep dursa? ----
    's2-dogru': {c: ['Evet! Arkası görünse de o bir ekrandır, vitrin camı gibi. Arkasını görürsün, içinden yürüyemezsin. Koşarken bakılacak bilgi için kol saatin var, yani HUD.']},
    's2-sinir': {c: ['Can çubuğu birkaç kutudur, iki yüze yaklaşmaz bile. Tuval açıkken klavyeyi kim tutuyordu, onu düşün.']},
    's2-yazi': {c: ['Yazı da renk de açıkken değişir. Az önce okları value ile yaktık. Sorun oyuncunun kendisinde. O sırada ne yapamaz?']},
    's2-kendi': {c: ['Tuvalin süresi yoktur, biri kapatana kadar durur. Peki açık durduğu sürece oyuncu ne yapamaz?']},
    's2-ipucu': {c: ['Bir pencere açıkken yürümeyi dene. Tuşlar kime gidiyor?']},
    // ---- 3. Doğru tuş yeşil yansın ----
    's3-dogru': {c: ['İz yeşil, sıradaki yandı, sonunda balık geldi! Bir de ben oynuyorum, rastgele birine basıyorum.', ['Ya yeşerdi ya ip koptu. İkisini de sen yazdın!', null, 0.4]], i: [KUT, RT('@0:ben'), AT('@0:basıyorum', 'A'), OY_('@1')]},
    's3-bos': {c: ['İki yer de boş, hiçbir kapak yanmıyor. siradaki ile başla. Parmağın gösterdiği kapağı yak, ötekileri söndür.'], i: YER('@0:siradaki')},
    's3-ui': {c: ['Burada ui diye bir kutu yok. Açık tuvali oyuncudan iste, getAthenaUI onu verir.'], i: YER('@0:açık')},
    's3-no': {c: ['Tek başına no diye bir kutu yok. Parmak oyunun içinde duruyor. Başına oyun ve nokta koy.'], i: YER('@0:başına#2')},
    's3-cagri': {c: ['siradaki eli boş çağrılmış. Parantezine oyuncuyu ve oyunu ver.'], i: YER('@0:parantezine')},
    's3-hemen': {c: ['Oyun açılır açılmaz bitti. Soru ters. Parmak sıranın sonuna geldiyse bitsin, büyük ya da eşit yaz.'], i: YER('@0:büyük')},
    's3-yak': {c: ['handler hazır, güzel! Ama yanan kapak yok. siradaki içinde, parmağın gösterdiğine bir, ötekilere sıfır ver.'], i: YER('@0:siradaki')},
    's3-kimlik': {c: ['value kapağın adını ister, numarasını değil. Başına tırnakla tus yaz, numarayı ona ekle.'], i: YER('@0:başına')},
    's3-hepsi': {c: ['Dört kapak birden yanıyor. i ile oyunun no değeri aynıysa bir, değilse sıfır ver.'], i: YER('@0:aynıysa')},
    's3-handler': {c: ['Kapak yanıyor, güzel! Sıra handler içinde. Yanlışsa bitir. Doğruysa izi boya, parmağı ilerlet, sıradakini çağır.'], i: YER('@0:handler')},
    's3-once': {c: ['Sonraki tuşun izi yeşil oldu. Parmak erken ilerlemiş. Boyama satırını, artırmanın üstüne al.'], i: YER('@0:boyama')},
    's3-boya': {c: ['Doğru basınca iz yeşermiyor. Artırmadan önce boya. Adı tırnakla iz, arkasına oyunun no değeri.'], i: YER('@0:artırmadan')},
    's3-renk': {c: ['Boyama satırın var ama ilk iz yeşil olmuyor. Rengi tırnak içinde green olsun, adı da iz ile başlasın.'], i: YER('@0:rengi')},
    's3-sondur': {c: ['İkinci kapak yandı, ama ilki de açık kaldı. Birini yakarken ötekileri de söndür.'], i: YER('@0:birini')},
    's3-artir': {c: ['İz yeşil oldu, parmak yerinde kaldı. Boyadıktan sonra oyunun no değerini bir artır.'], i: YER('@0:boyadıktan')},
    's3-cagiryeri': {c: ['siradaki, parmak ilerlemeden çağrılıyor. O çağrıyı artırmanın altına al.'], i: YER('@0:altına')},
    's3-cagir': {c: ['Parmak ilerledi, ama yeni kapak yanmadı. handler içinde en sona siradaki çağrısını ekle.'], i: YER('@0:sona')},
    's3-sabit': {c: ['İkinci kapak yanmıyor. Yakarken hep aynı adı değil, parmağın gösterdiğini seç.'], i: YER('@0:yakarken')},
    's3-ters': {c: ['Doğru tuş ipi koparıyor, soru ters dönmüş. Eşit değilse koparsın.'], i: YER('@0:eşit')},
    's3-okuma': {c: ['Doğru tuş da ipi koparıyor. Basılan kimliği, sıranın parmağın gösterdiği harfiyle karşılaştır.'], i: YER('@0:basılan')},
    's3-erken': {c: ['Üçüncü tuşta bitti, bir tuş eksik. Boydan bir çıkarma, parmak dörde gelince bitsin.'], i: YER('@0:boydan')},
    's3-sinir': {c: ['Dört tuş bitince parmak tam dörttedir. Büyüktür yetmez, büyük ya da eşit yaz.'], i: YER('@0:büyüktür')},
    's3-bitmedi': {c: ['Dördü de yeşil, ama oyun bitmiyor. siradaki en başta sorsun. Parmak sonuna geldiyse bitir, yanına true.'], i: YER('@0:siradaki')},
    's3-kazandi': {c: ['Dört tuş bitti, ama oyun bunu kayıp saydı. Kazanınca bitir, true ile çağrılır.'], i: YER('@0:kazanınca')},
    's3-tekkapi': {c: ['Tuval kapandı ama balık gelmedi. Kapıyı kendin açma, bitir kapısından çık. Balığı o verir.'], i: YER('@0:kapıyı')},
    's3-yanlis': {c: ['Balık geliyor, harika! Ama yanlış tuşa basınca da oyun sürüyor. En başta sor, harf tutmuyorsa bitir.'], i: YER('@0:başta')},
    's3-herhangi': {c: ['Dört harften biri mi diye soruyorsun, hepsi geçiyor. Yalnız parmağın gösterdiği harfle karşılaştır.'], i: YER('@0:yalnız')},
    's3-odul': {c: ['Şaşıran da kazandı! O çıkışta bitir, true değil false alsın.'], i: YER('@0:çıkışta')},
    's3-ipucu': {c: ['siradaki iki iş yapar. Sona gelindi mi diye sorar, gelinmediyse bir döngüyle kapakları gezer. i ile no aynıysa bir, değilse sıfır.'], i: [['@0:sona', 'isaret', S(B3, NOT3A)]]},
    's3-ipucu2': {c: ['handler içinde sıra şöyle. Harf tutmuyorsa bitir ve çık. İzi boya, parmağı artır, en son siradaki.'], i: [['@0:harf', 'isaret', S(B3, NOT3B)]]},
    's3-goster': {gosteri: true, kod: B3, ortam: {...O3, sira: 2}, duzen: 'esit', c: [
      ['Parmak sıranın sonuna geldiyse oyun kazanıldı, kapıdan çık.', null, 0.2], ['Gelmediyse dört kapağı da geziyorum. Parmağın gösterdiği yansın, ötekiler sönsün.', null, 0.2], ['Basılan tuş parmağın gösterdiği harf değilse yine aynı kapı, bu kez kayıpla.', null, 0.2], ['Buraya gelen doğru bastı. İzi boya, sesi çal, parmağı ilerlet. En sonda da sıradaki kapağı yak.', null, 0.2], ['Çalıştırıyorum. İlk kapak yanıyor, oyun başladı!', null, 0.3],
    ], i: [['@0', 'degistir', NO(B3, NOT3A), NOT3A, YERINE(BIT())], ['@1', 'ekle', NO(B3, NOT3A) + 4, '\n' + ALTINA([UIAL, '', ...YAK])], ['@2', 'degistir', NO(B3, NOT3B) + SIR3.length - 1, NOT3B, YERINE(YANLIS())], ['@3', 'ekle', NO(B3, NOT3B) + SIR3.length + 3, '\n' + ALTINA([BOYA, SES, ART, SR3])], CAL('@4'), ['@4:ilk', 'kutla', 'oyun']]},
    // ---- 4. Kilitli kalma ----
    's4-dogru': {c: ['Hiç dokunmadın, ip eridi, kapı açıldı! Eski ip yeni tuşa karışmıyor, kaydı kaybolan da çıkabiliyor.', ['Dersin en zor parçası bitti.', null, 0.3]], i: [KUT, OY_('@0:eski')]},
    's4-bos': {c: ['Oyuncu hâlâ içeride kilitli. ipKisalt ile başla. Biraz uyusun, uyanınca bir parça söndürsün.'], i: YER('@0:biraz')},
    's4-ip': {c: ['Kaydı olmayan artık çıkabiliyor, güzel! Şimdi ip. ipKisalt içinde scheduleScript ile ADIM kadar uyu.'], i: YER('@0:içinde')},
    's4-timeout': {c: ['O tarayıcının saatidir, Mappet tanımaz. Bizim saatimiz scheduleScript, beklemeyi tick olarak alır.'], i: YER('@0:bizim')},
    's4-simdi': {c: ['ipKisalt hiç beklemeden kendini çağırıyor, durmadan. Çağrıyı scheduleScript içindeki fonksiyonun gövdesine koy.'], i: YER('@0:çağrıyı')},
    's4-hemen': {c: ['İp bir anda bitti, arada uyku yok. Bu satırları scheduleScript ile ADIM tick sonraya bırak.'], i: YER('@0:satırları')},
    's4-esc': {c: ['Esc yine kaçış kapısı oldu. Tuvali kuran satırda closable false kalsın.'], i: YER('@0:kuran')},
    's4-ters': {c: ['Soru ters, geçerli ip hemen susuyor. Oyun farklıysa ya da no farklıysa sussun.'], i: YER('@0:farklıysa')},
    's4-carpim': {c: ['İlk uyku çok uzun, ip hiç kısalmıyor. Çarpma, her parça yalnız ADIM kadar beklesin.'], i: YER('@0:her')},
    's4-azalmadi': {c: ['Kendini aynı sayıyla kuruyor, hep son parçada kalıyor. kalan değerinden bir çıkararak yolla.'], i: YER('@0:kalan')},
    's4-birkere': {c: ['Bir parça söndü, güzel! Sonra saat durdu. Altına kendini bir eksikle yeniden kuran satırı ekle.'], i: YER('@0:altına')},
    's4-yavas': {c: ['İp eriyor ama çok yavaş. Uyku süresi ADIM kadar olsun.'], i: YER('@0:uyku')},
    's4-uyan': {c: ['Saat kuruldu, ama uyanınca iş yapmıyor. Son parçaysa bitir. Değilse parçayı söndür ve kendini yeniden kur.'], i: YER('@0:uyanınca')},
    's4-kapanmadi': {c: ['İp güzel eriyor, ama sonunda kapı açılmıyor. kalan bire indiyse bitir çağır, yanına false.'], i: YER('@0:kalan')},
    's4-sessiz': {c: ['Tuval sessizce kapandı, oyuncu ne olduğunu bilmiyor. Kapıyı kendin açma, bitir kapısından false ile çık.'], i: YER('@0:kapıyı')},
    's4-kazandi': {c: ['Süre doldu ama balık verildi. Burada bitir, true değil false alsın.'], i: YER('@0:burada')},
    's4-hizli': {c: ['İp çok hızlı eridi. Her parça ADIM tick, yani beş tick dayansın.'], i: YER('@0:her')},
    's4-soluk': {c: ['Süre işliyor, ama parçalar sönmüyor. Adı ip ve kalan eksi bir olanı panel rengine boya, araya parantez koy.'], i: YER('@0:adı')},
    's4-ve': {c: ['Soruda ve yazıyor, ikisi birden değişsin istiyor. Biri bile değiştiyse ip eskidir. Araya ya da koy.'], i: YER('@0:araya')},
    's4-gec': {c: ['Eski mi sorusu çok geç geliyor, zarar verildikten sonra. Onu uyanır uyanmaz, en üste al.'], i: YER('@0:onu')},
    's4-eski': {c: ['İp eriyor, süper! Ama eski çalar saat yeni ipi de koparıyor. Uyanınca ilk iş sor, oyun da no da hâlâ benim mi?'], i: YER('@0:uyanınca')},
    's4-no': {c: ['Az kaldı! Oyun aynı ama tuş değişmiş, eski saat hâlâ sayıyor. Soruya no değiştiyse kısmını da ekle.'], i: YER('@0:soruya')},
    's4-handler': {c: ['İp tamam! Bir kapı kaldı. Kaydı silinen oyuncu basıyor, ekran kapanmıyor. handler içinde çıkmadan önce tuvali kapat.'], i: YER('@0:handler')},
    's4-kayit': {c: ['Tuşa bakıyorsun, güzel! Bir de oyuna bak. Kayıttaki oyun bu oyun değilse o ip de eskidir.'], i: YER('@0:kayıttaki')},
    's4-ipucu': {c: ['Bütün gövde scheduleScript içinde. İlk satırı, bu ip hâlâ geçerli mi sorusu. Sonra son parça mı sorusu. En altta kendini yeniden kurar.'], i: [['@0:bütün', 'isaret', S(B4, NOT4)]]},
    's4-ipucu2': {c: ['Son parçada bitir, false ile. Değilse adı ip artı kalan eksi bir olanı panel rengine boya. handler içindeki boş kayıt sorusuna da tuvali kapatmayı ekle.'], i: [['@0:handler', 'isaret', S(B4, 'if (!oyun)')]]},
    's4-goster': {gosteri: true, kod: B4, ortam: {...O3, sira: 3}, duzen: 'esit', c: [
      ['ADIM tick kadar uyuyorum. Uyanınca ilk soru, bu ip hâlâ geçerli mi? Oyun ya da tuş değiştiyse sessizce çık.', null, 0.2], ['Son parçaysa ip kopsun, oyuncu dışarı çıksın.', null, 0.2], ['Değilse sondakini söndür, bir eksikle yeniden kur.', null, 0.2], ['Kaydı olmayanın da tuvalini kapat.', null, 0.2], ['Çalıştırıyorum, hiç dokunmuyorum. İp eriyor!', null, 0.3], ['Ve kapı açıldı.', null, 0.2],
    ], i: [['@0', 'degistir', NO(B4, NOT4), NOT4, YERINE(IP(NOT4B, ...BL(ESKI, 'return;')))], ['@1', 'ekle', NO(B4, NOT4) + 6, '\n' + ALTINA(KOP(), 2)], ['@2', 'ekle', NO(B4, NOT4) + 12, '\n' + ALTINA([SOLUK, YENIDEN], 2)], ['@3', 'ekle', NO(B4, 'if (!oyun)') + IP4.length, '        ' + KAPA], CAL('@4'), ['@5', 'kutla', 'oyun']]},
    // ---- 5. İp her turda incelsin ----
    's5-dogru': {c: ['İşte tam bir oyun! Kolay başlıyor, sonunda nefes kesiyor. Bir de ben oynuyorum, ama sadece izleyeceğim.', ['Sıfır balık! Rekoru kırmak sana kalsın.', null, 1.2]], i: [KUT, RT('@0:oynuyorum'), OY_('@0:izleyeceğim')]},
    's5-bos': {c: ['Oyun hâlâ tek balıkta bitiyor. İlk iş, main içinde oyunu kuran satırları yeniTur adlı yeni bir fonksiyona taşı.'], i: YER('@0:main')},
    's5-cikis': {c: ['yeniTur hazır, güzel! Ama dört tuş bitince oyun yine kapanıyor. Orada balığı ekle ve yeniTur çağır, turu bir artır.'], i: YER('@0:orada')},
    's5-acilmadi': {c: ['Dört tuş bitti, balık geldi, yeni tur açılmadı. Balığın altında yeniTur çağır, turu bir fazlasıyla ver.'], i: YER('@0:altında')},
    's5-adim': {c: ['ADIM gitti ama ip hâlâ onu bekliyor. Uyku süresine oyunun adim değerini yaz.'], i: YER('@0:uyku')},
    's5-sabitbek': {c: ['Hızı oyuna yazdın ama ip ona bakmıyor, her tur aynı uyuyor. Uyku süresine oyunun adim değerini yaz.'], i: YER('@0:uyku')},
    's5-dongu': {c: ['siradaki durmadan kendini çağırıyor, parmak hep sonda kalıyor. Dört tuş bitince yeniTur çağır, siradaki değil.'], i: YER('@0:yeniTur')},
    's5-tur': {c: ['Burada tur diye bir kutu yok. Tur numarası oyunun içinde. Başına oyun ve nokta koy.'], i: YER('@0:başına')},
    's5-eksik': {c: ['Bir fonksiyona oyun yerine boş bir şey gitmiş. main, yeniTur fonksiyonunu birle çağırsın. bitir de oyunun kendisini alsın.'], i: YER('@0:yeniTur')},
    's5-bir': {c: ['yeniTur kaçıncı tur olduğunu bilmiyor. main onu sonunda birle çağırsın.'], i: YER('@0:sonunda')},
    's5-main': {c: ['main oyunu hâlâ kendisi kuruyor, içinde hız yok. Bu satırların yerine yalnız yeniTur çağrısı kalsın.'], i: YER('@0:satırların')},
    's5-adimyok': {c: ['İp oyunun adim değerini arıyor, orada böyle bir şey yok. Oyunu kurarken içine adim da yaz.'], i: YER('@0:kurarken')},
    's5-turyok': {c: ['Tur sayısı kayboldu, hesap tutmuyor. Oyunu kurarken içine tur numarasını da yaz.'], i: YER('@0:kurarken')},
    's5-harf': {c: ['Sıra değişti ama kapaklarda eski harfler duruyor. Harf sonradan değişmez. Sırayı elle değiştirme, yeniTur çağır, tuvali yeniden açsın.'], i: YER('@0:elle')},
    's5-balik': {c: ['Turlar akıyor, ama balıklar deftere yazılmıyor. Yeni turdan önce balığı bir artır.'], i: YER('@0:önce')},
    's5-baslamadi': {c: ['Tuval açılıyor ama ip hiç erimiyor. yeniTur en sonda siradaki çağırsın.'], i: YER('@0:sonda')},
    's5-min': {c: ['Math.min küçüğünü seçer, ip hemen ikiye düşüyor. Büyüğünü istiyorsun, Math.max yaz.'], i: YER('@0:büyüğünü')},
    's5-ayni': {c: ['Tur sayısı hiç artmıyor, ip hep aynı. yeniTur çağırırken oyunun turuna bir ekle.'], i: YER('@0:ekle')},
    's5-hiz': {c: ['İp her turda kısalmıyor. Adım altı eksi tur olsun, tur büyüdükçe küçülsün.'], i: YER('@0:altı')},
    's5-taban': {c: ['Hız her turda artıyor, harika! Ama merdivenin zemini yok. Math.max ile ikinin altına inmesin.'], i: YER('@0:ikinin')},
    's5-merdiven': {c: ['Hız artıyor, güzel! Ama basamaklar görevdeki gibi değil. Beş, dört, üç, iki, sonra hep iki. Altıdan turu çıkar, ikinin altına indirme.'], i: YER('@0:altıdan')},
    's5-cokbalik': {c: ['Balıklar fazla geldi, tur büyüdükçe sayı da büyüyor. Her tur tek balık. Artışı bir yap.'], i: YER('@0:artışı')},
    's5-bitir': {c: ['bitir artık oyunu bekliyor, sen ona doğru ya da yanlış yolluyorsun. İki çağrıya da oyunun kendisini ver.'], i: YER('@0:oyunun')},
    's5-birfazla': {c: ['Sayı bir fazla. Dördüncü tur yarım kaldı, balığı yok. Tur numarasından bir çıkar.'], i: YER('@0:çıkar')},
    's5-parantez': {c: ['Yazıdan sayı çıkmaz, sonuç bozuldu. Çıkarma işlemini kendi parantezine al, sonra yazıya ekle.'], i: YER('@0:parantezine')},
    's5-altyok': {c: ['Oyun bitti ama kaç balık tutulduğu yazmıyor. Başlıktan önce sendSubtitle ile sayıyı yolla.'], i: YER('@0:önce')},
    's5-sayi': {c: ['Alt yazı görevdeki gibi değil. Tur sayısından bir çıkar, arkasına boşlukla balık yaz.'], i: YER('@0:arkasına')},
    's5-yanlis': {c: ['Süre dolunca sonuç doğru. Yanlış tuşta ise farklı. İki yol da aynı bitir kapısından çıksın.'], i: YER('@0:iki')},
    's5-ipucu': {c: ['Altı eksi tur, ama en az iki. Bunu oyunun içine adim adıyla yaz, yanına tur da koy. ipKisalt sabit yerine onu beklesin.'], i: [['@0:bunu', 'isaret', S(B5, 'var oyun = {')], ['@0:sabit', 'fare', S(B5, 'scheduleScript(ADIM')]]},
    's5-ipucu2': {c: ['Dört tuş bitince üç iş. Balığı artır, istersen ekrana yaz, yeniTur çağır. bitir de oyunu alsın, tutulan sayı turun bir eksiğidir.'], i: [['@0:dört', 'isaret', S(B5, 'bitir(p, true);')], ['@0:bitir', 'fare', S(B5, 'function bitir')]]},
    's5-goster': GOSTER5,
    // ---- 6. Kendi oyununda ----
    's6-dogru': {c: ['Oyunun artık kendi sunucunda! Arkadaşını çağır, bakalım kaç balık tutacak.']},
  },
  dene: {
    1: [['s1-bos', DEG(B1, ['200, 130', '200, 132'])], ['s1-ipucu', IPU], ['s1-kapak', K1(CAM1, [NOT1])], ['s1-tirnak', K1(CAM1, DON(KEY1.replace('sira[i]', '"sira[i]"')))], ['s1-harf', K1(CAM1, DON(KEY1.replace('sira[i]', '"W"')))], ['s1-ipucu2', IPU], ['s1-tas', K1(CAM1, BL('for (var i = 0; i <= sira.length; i++)', KEY1))], ['s1-sonra', K1(CAM1, [NOT1], DON(KEY1))], ['s1-idyok', K1(CAM1, DON(KEY1.replace('.id("tus" + i)', '')))], ['s1-idbir', K1(CAM1, DON(KEY1.replace('"tus" + i', '"tus" + (i + 1)')))], ['s1-id', K1(CAM1, DON(KEY1.replace('"tus" + i', 'sira[i]')))], ['s1-boy', K1(CAM1, DON(KEY1.replace('.wh(30, 30)', '')))],
      ['s1-ustuste', K1(CAM1, DON(KEY1.replace('28 + i * 38', '28')))], ['s1-x', K1(CAM1, DON(KEY1.replace('28 + i * 38', '28 + i * 30')))], ['s1-hepsi', K1(CAM1, DON(KEY1.replace('i === 0 ? 1 : 0', '1')))], ['s1-sonuk', K1(CAM1, DON(KEY1.replace('.value(i === 0 ? 1 : 0)', '')))], ['s1-ters', K1(CAM1, DON(KEY1.replace('i === 0', 'i === 1')))], ['s1-panel', K1(UI1, DON(KEY1))], ['s1-esit', K1(CAM1, DON(KEY1.replace('===', '=')))], ['s1-zincir', K1(CAM1, DON('ui.key(sira[i], 28 + i * 38, 10);', 'ui.wh(30, 30);', 'ui.id("tus" + i);'))], ['s1-panelyer', K1(UI1, DON(KEY1.replace(';', '.background(false);')))], ['s1-uc', K1(CAM1, DON(KEY1.replace('sira[i], 28', '28')))], ['s1-dogru', C1]],
    2: [['s2-sinir', 0], ['s2-ipucu', IPU], ['s2-yazi', 2], ['s2-kendi', 3], ['s2-dogru', 1]],
    3: [['s3-bos', DEG(B3, [NOT3A, '// buraya'])], ['s3-ipucu', IPU], ['s3-handler', K3(SIR3, [NOT3B])], ['s3-yak', K3([NOT3A], HAN3)], ['s3-ipucu2', IPU], ['s3-once', K3(SIR3, [...YANLIS(), '', ART, BOYA, SR3])], ['s3-sondur', K3([...BIT(), '', UIAL, '', 'ui.value("tus" + oyun.no, 1);'], HAN3)], ['s3-bitmedi', K3([UIAL, '', ...YAK], HAN3)], ['s3-yanlis', K3(SIR3, HAN3.slice(6))], ['s3-herhangi', K3(SIR3, [...DEG(YANLIS(), ['String(c.getValue("id")) !== oyun.sira[oyun.no]', 'TUSLAR.indexOf(String(c.getValue("id"))) < 0']), '', ...HAN3.slice(6)])], ['s3-hepsi', K3(DEG(SIR3, ['i === oyun.no ? 1 : 0', '1']), HAN3)], ['s3-hemen', K3(DEG(SIR3, ['>=', '<']), HAN3)],
      ['s3-ters', K3(SIR3, DEG(HAN3, ['!==', '===']))], ['s3-boya', K3(SIR3, [...YANLIS(), '', ART, SR3])], ['s3-renk', K3(SIR3, DEG(HAN3, ['"green"', '"yesil"']))], ['s3-artir', K3(SIR3, [...YANLIS(), '', BOYA, SR3])], ['s3-cagir', K3(SIR3, [...YANLIS(), '', BOYA, ART])], ['s3-cagiryeri', K3(SIR3, [...YANLIS(), '', BOYA, SR3, ART])], ['s3-sabit', K3([...BIT(), '', UIAL, '', 'ui.value("tus0", 1);'], HAN3)], ['s3-okuma', K3(SIR3, DEG(HAN3, ['oyun.sira[oyun.no]', 'oyun.sira']))], ['s3-erken', K3(DEG(SIR3, ['sira.length)', 'sira.length - 1)']), HAN3)], ['s3-sinir', K3(DEG(SIR3, ['>=', '>']), HAN3)], ['s3-kazandi', K3([...BIT('bitir(p, false);'), '', UIAL, '', ...YAK], HAN3)], ['s3-tekkapi', K3([...BIT(KAPA), '', UIAL, '', ...YAK], HAN3)], ['s3-odul', K3(SIR3, [...YANLIS('bitir(p, true);'), ...HAN3.slice(5)])],
      ['s3-kimlik', K3([...BIT(), '', UIAL, '', ...DEG(YAK, ['"tus" + i', 'i'])], HAN3)], ['s3-ui', K3([...BIT(), '', ...YAK], HAN3)], ['s3-no', K3(SIR3, DEG(HAN3, ['[oyun.no]', '[no]']))], ['s3-cagri', K3(SIR3, DEG(HAN3, [SR3, 'siradaki();']))], ['s3-dogru', C3]],
    4: [['s4-bos', DEG(B4, [NOT4, '// buraya'])], ['s4-ipucu', IPU], ['s4-ip', K4([NOT4], [KAPA])], ['s4-uyan', K4(IP(NOT4B), [KAPA])], ['s4-birkere', K4(IP(...GEC4, '', ...KOP(), '', SOLUK), [KAPA])], ['s4-ipucu2', IPU], ['s4-eski', K4(IP(...KOP(), '', SOLUK, YENIDEN), [KAPA])], ['s4-no', K4(DEG(IP4, [' || oyun.no !== no', '']), [KAPA])], ['s4-kayit', K4(DEG(IP4, ['OYUN[p.getName()] !== oyun || ', '']), [KAPA])], ['s4-handler', K4(IP4, [])], ['s4-ters', K4(DEG(IP4, ['!== oyun ||', '=== oyun &&'], ['!== no', '=== no']), [KAPA])], ['s4-carpim', K4(DEG(IP4, ['(ADIM,', '(ADIM * kalan,']), [KAPA])], ['s4-azalmadi', K4(DEG(IP4, ['no, kalan - 1', 'no, kalan']), [KAPA])],
      ['s4-yavas', K4(DEG(IP4, ['(ADIM,', '(PARCA,']), [KAPA])], ['s4-kapanmadi', K4(IP(...GEC4, '', ...KOP(['delete OYUN[p.getName()];', 'p.sendTitle("§cİp koptu");']), '', SOLUK, YENIDEN), [KAPA])], ['s4-sessiz', K4(IP(...GEC4, '', ...KOP(KAPA), '', SOLUK, YENIDEN), [KAPA])], ['s4-kazandi', K4(IP(...GEC4, '', ...KOP('bitir(p, true);'), '', SOLUK, YENIDEN), [KAPA])], ['s4-hizli', K4(DEG(IP4, ['(ADIM,', '(1,']), [KAPA])], ['s4-soluk', K4(IP(...GEC4, '', ...KOP(), '', YENIDEN), [KAPA])], ['s4-ve', K4(DEG(IP4, ['||', '&&']), [KAPA])], ['s4-gec', K4(IP(...KOP(), '', SOLUK, YENIDEN, ...GEC4), [KAPA])], ['s4-hemen', K4([...GEC4, '', ...KOP(), '', SOLUK, 'ipKisalt(c, p, oyun, no, kalan - 1);'], [KAPA])],
      ['s4-esc', DEG(K4(IP4, [KAPA]), ['.closable(false)', ''])], ['s4-timeout', K4(DEG(IP4, ['c.scheduleScript(ADIM, function (c2)', 'setTimeout(function ()']), [KAPA])], ['s4-simdi', K4(['c.scheduleScript(ADIM, ipKisalt(c, p, oyun, no, kalan - 1));'], [KAPA])], ['s4-dogru', C4]],
    5: [['s5-bos', DEG(B5, ['var PARCA = 8;', 'var PARCA = 8; '])], ['s5-ipucu', IPU], ['s5-cikis', K5({tur: ['p.getStates().add("balik", 1);', BIT5]})], ['s5-acilmadi', K5({tur: TBAS})], ['s5-taban', K5({hiz: '6 - tur'})], ['s5-merdiven', K5({hiz: 'Math.max(3, 6 - tur)'})], ['s5-cokbalik', K5({tur: [TBAS[0].replace('"balik", 1', '"balik", oyun.tur'), ...TBAS.slice(1), TUR]})], ['s5-ipucu2', IPU], ['s5-hiz', K5({hiz: '5'})], ['s5-min', K5({hiz: 'Math.min(2, 6 - tur)'})], ['s5-harf', K5({tur: [...TBAS, 'oyun.sira = karistir();', 'oyun.no = 0;', 'oyun.tur++;', 'oyun.adim = Math.max(2, 6 - oyun.tur);', SR4]})], ['s5-birfazla', K5({son: ['p.sendSubtitle("§f" + oyun.tur + " balık");', SON5[1]]})], ['s5-altyok', K5({son: [SON5[1]]})], ['s5-balik', K5({tur: [TBAS[1], TUR]})], ['s5-bitir', K5({yanlis: 'bitir(p, false);'})], ['s5-parantez', K5({son: ['p.sendSubtitle("§f" + oyun.tur - 1 + " balık");', SON5[1]]})],
      ['s5-sayi', K5({son: ['p.sendSubtitle("§f" + (oyun.tur - 1));', SON5[1]]})], ['s5-yanlis', K5({yanlis: 'delete OYUN[p.getName()];\n        p.closeAthenaUI();'})], ['s5-baslamadi', K5({kur: KUR(SR4, `, tur: tur, adim: ${HIZ}`).slice(0, -1)})], ['s5-ayni', K5({tur: [...TBAS, 'yeniTur(c, p, oyun.tur);']})], ['s5-sabitbek', ['var ADIM = 5;', ...K5({bek: 'ADIM'})]], ['s5-adim', K5({bek: 'ADIM'})], ['s5-adimyok', K5({kur: KUR(SR4, ', tur: tur')})], ['s5-turyok', K5({kur: KUR(SR4, `, adim: ${HIZ}`)})], ['s5-bir', K5({ilk: 'yeniTur(c, p);'})], ['s5-tur', K5({son: DEG(SON5, ['oyun.tur', 'tur'])})], ['s5-eksik', K5({kop: 'bitir(p);', yanlis: 'bitir(p);'})], ['s5-main', K5({ilk: KUR(SR4).map((x, i) => (i && x ? '    ' + x : x)).join('\n')})], ['s5-dongu', K5({tur: [...TBAS, SR4]})], ['s5-dogru', C5]],
  },
}));
