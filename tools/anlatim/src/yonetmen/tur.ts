import type {Cumle, Katman} from '../zamanlama';

/** Sayfanın verdiği yüzey (tools/site/tema/bootcamp/yuzey.js). Yönetmen sayfaya yalnızca buradan dokunur. */
export type Hata = {tur: 'yazim' | 'calisma' | 'sonsuz' | 'taklit'; cins?: string; satir?: number; sutun?: number; mesaj?: string; aciklama?: string; yazilan?: string; oneri?: string};
export type Sonuc = {
  no: number; gecti: boolean; hata: Hata | null; denetim: {etiket: string; gecti: boolean; neden?: string}[]; sohbet: string[]; kod: string;
  ayni?: boolean; benzer?: 'ayni' | 'yazi' | 'farkli'; degismedi?: boolean; iptal?: boolean; gosteri?: boolean;
};
export type Olay = {t: string; gosteri?: boolean; no?: number; dogru?: boolean; acik?: boolean; kod?: string; ne?: string} & Partial<Omit<Sonuc, 'no' | 'kod'>>;
export type Bilgi = {ad: string; tur: 'giris' | 'gorev' | 'soru' | string; baslangic?: string; cozum?: string; denetim?: string[]; ipucu?: string[]; gorev?: string};
export type Bakis = {x: number; z: number; yon: number; egim: number; y?: number; uzak?: boolean};
export type Yuzey = {
  kok: HTMLElement; tahta: HTMLElement; cubuk: HTMLElement; adimSayisi: number;
  gosteri(v: boolean): unknown; adim(n: number, o?: {kod?: string; ortam?: unknown}): unknown; duzen(ad: string): Promise<unknown>;
  ed: {ayarla(kod: string): void; deger(): string; odak(): void; yer(satir: number, metin?: string): DOMRect | null; isaretle(satirlar: number[] | null): void; imlec(satir: number, yer?: number | string): void; yaz(metin: string): void; sil(n: number): void};
  yer(ne: string | {varlik: string}): DOMRect | null;
  calistir(): Promise<Sonuc>; olay(o: object): unknown; kamera(fn: ((ms: number) => Bakis) | null): void; gec(n: number): void;
  dinle(fn: (o: Olay) => void): () => void; bilgi(n: number): Bilgi; simdiki(): number; hatirla(o: object | null): void; hatirlanan(): any;
};

/** [zaman, iş, ...ayarlar]; zaman "@cümle:sözcük+kare" ya da kare */
export type Is = [string | number, string, ...any[]];
export type Parca = {
  ad: string; ses?: string; sure: number; cumleler: Cumle[]; i?: Is[]; perde?: {gorsel: Katman[]; kamera?: unknown[]; yer?: 'yan'};
  gosteri?: boolean; kod?: string[]; adim?: number; ortam?: unknown;
};
export type Sahne = Parca & {
  kisim?: 'sonuc' | 'anlat'; bolum?: string; duzen?: string; gorev?: number; soru?: number; bitis?: boolean; atla?: string;
  dokun?: {dogru: string[]; yakin?: string[]; cevap: {dogru: string; yakin?: string; baska: string}};
};
export type Gorev = {dogru?: string[]; ipucu?: string[]; goster?: string; baska?: false; tani?: Record<string, string | null>; soru?: string[]};
export type Ders = {slug: string; no: number; seviye: string; baslik: string; sure: number; fps: number; akis: Sahne[]; gorevler: Record<string, Gorev>; tepki: Record<string, Parca>};
export type Ortak = {tepki: Record<string, Parca>};
