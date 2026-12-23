import type {Cumle, Katman} from '../zamanlama';

/** Sayfanın verdiği yüzey (tools/site/tema/bootcamp/yuzey.js). Yönetmen sayfaya yalnızca buradan dokunur. */
export type Hata = {tur: 'yazim' | 'calisma' | 'sonsuz' | 'taklit'; cins?: string; satir?: number; sutun?: number; mesaj?: string; aciklama?: string; yazilan?: string; oneri?: string};
export type Sonuc = {
  no: number; gecti: boolean; hata: Hata | null; denetim: {etiket: string; gecti: boolean; neden?: string}[]; sohbet: string[]; kod: string;
  ayni?: boolean; benzer?: 'ayni' | 'yazi' | 'farkli'; degismedi?: boolean; iptal?: boolean; gosteri?: boolean;
};
export type Olay = {t: string; gosteri?: boolean; no?: number; dogru?: boolean; acik?: boolean; kod?: string; ne?: string; ad?: string} & Partial<Omit<Sonuc, 'no' | 'kod'>>;
export type Bilgi = {liste?: string[] | null; parca?: {yazi: string; kutu: string; aciklama: string}[] | null; ad: string; tur: 'giris' | 'gorev' | 'soru' | string; baslangic?: string; cozum?: string; denetim?: string[]; ipucu?: string[]; gorev?: string};
export type Bakis = {x: number; z: number; yon: number; egim: number; y?: number; uzak?: boolean};
export type Yuzey = {
  kok: HTMLElement; tahta: HTMLElement; cubuk: HTMLElement; adimSayisi: number;
  gosteri(v: boolean): unknown; adim(n: number, o?: {kod?: string; kurulum?: unknown; ortam?: unknown}): unknown; duzen(ad: string): Promise<unknown>;
  ed: {ayarla(kod: string): void; deger(): string; odak(): void; yer(satir: number, metin?: string): DOMRect | null; isaretle(satirlar: number[] | null): void; imlec(satir: number, yer?: number | string): void; yaz(metin: string): void; sil(n: number): void};
  yer(ne: string | {varlik: string}): DOMRect | null;
  calistir(): Promise<Sonuc>; olay(o: object): unknown; kamera(fn: ((ms: number) => Bakis) | null): void; gec(n: number): void;
  /** Farenin pencerede bu parçanın üstünde durduğu haber verilir (hoverOnly parlasın); null: çekildi */
  ustunde?(yol: string | null): unknown;
  panel?: {ac(yol?: string): void; kapat(): void; bas(yol: string): boolean; yaz(yol: string, metin: string, sil?: number): boolean; sec(yol: string, deger: string): boolean; editor(): any; kurulum(): any; goster?(yol: string): boolean};
  /** Oyunda olan her şey (sohbet, script hatası...) buradan geçer; yönetmen araya girip panel scriptlerinin hatasını duyar */
  konusuldu?(e: any): void;
  dinle(fn: (o: Olay) => void): () => void; bilgi(n: number): Bilgi; simdiki(): number; hatirla(o: object | null): void; hatirlanan(): any;
};

/** [zaman, iş, ...ayarlar]; zaman "@cümle:sözcük+kare" ya da kare */
export type Is = [string | number, string, ...any[]];
export type Parca = {
  ad: string; ses?: string; sure: number; cumleler: Cumle[]; i?: Is[]; perde?: {gorsel: Katman[]; kamera?: unknown[]; yer?: 'yan'};
  gosteri?: boolean; kod?: string[]; adim?: number; ortam?: unknown;
  /** Panel gösterisi: kodun yerine kurulum (JSON nesnesi); panel: başta açık duran yer ('scripts/merhaba'), yoksa panel kapalı başlar */
  kurulum?: unknown; panel?: string; duzen?: string;
};
export type Sahne = Parca & {
  kisim?: 'sonuc' | 'anlat'; bolum?: string; gorev?: number; soru?: number; bitis?: boolean; atla?: string;
  dokun?: {dogru: string[]; yakin?: string[]; cevap: {dogru: string; yakin?: string; baska: string}};
};
/** Göreve özel cevap: verilen koşulların hepsi tutuyorsa `ad` söylenir. Yazılanlar düzenli ifadedir. `hata: true` yalnız kod hata verdiyse, `null` ikisinde de; yazılmazsa yalnız kod hatasız çalıştıysa bakılır. */
export type Durum = {kod?: string; yok?: string; sohbet?: string; neden?: string; hata?: true | null | 'oyunda'; ad: string; yer?: string; yazi?: string; /** Yanlış değil, yolun yarısı: olumsuz ses çalmaz */ iyi?: true};
export type Gorev = {dogru?: string[]; ipucu?: string[]; goster?: string; baska?: false; tani?: Record<string, string | null>; soru?: string[]; durum?: Durum[]; kilavuz?: Kilavuz[]; tasi?: Record<string, string>; kod?: string | Record<string, string>};
/** Panel görevinde sıradaki iş. `bitti` koşullarından biri tutuyorsa o iş yapılmış demektir; ilk yapılmamış işin `ad` cevabı ipucu olarak söylenir. `panel`: o parça ekranda, `acik`: panel açık, `kod`/`yok`: kurulumun JSON yazısında geçiyor/geçmiyor, `yapti`: yapılan işlerden biri ("calistir:merhaba"). */
export type Kosul = {panel?: string; acik?: boolean; kod?: string; yok?: string; yapti?: string};
export type Kilavuz = {ad: string; bitti: Kosul | Kosul[]};
export type Ders = {slug: string; no: number; seviye: string; baslik: string; sure: number; fps: number; akis: Sahne[]; gorevler: Record<string, Gorev>; tepki: Record<string, Parca>};
export type Ortak = {tepki: Record<string, Parca>};
