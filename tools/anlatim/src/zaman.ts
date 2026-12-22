import {createContext, useContext} from 'react';
import {Easing, interpolate, spring} from 'remotion';

export * from './zamanlama';
import {FPS} from './zamanlama';
import type {Sahne} from './zamanlama';

export type Ortam = {
  /** Sayfada canlı oynuyor (true) ya da videoya dökülüyor (false) */
  canli: boolean;
  secimler: Record<string, number>;
  sec: (sahne: string, i: number) => void;
};
export const OrtamBaglam = createContext<Ortam>({canli: false, secimler: {}, sec: () => {}});
export const SahneBaglam = createContext<Sahne | null>(null);
export const useSahne = () => {
  const s = useContext(SahneBaglam);
  if (!s) throw new Error('SahneBaglam yok');
  return s;
};

export const YUMUSAK = Easing.bezier(0.22, 1, 0.36, 1);
const SABIT = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0'dan 1'e, `bas` karesinde başlar. */
export const gir = (f: number, bas: number, sure = 16, egri = YUMUSAK) => interpolate(f, [bas, bas + sure], [0, 1], {...SABIT, easing: egri});
/** bas'ta belirir, son'da kaybolur */
export const arada = (f: number, bas: number, son?: number | null, g = 10, c = 8) => gir(f, bas, g) * (son == null || son === Infinity ? 1 : 1 - gir(f, son, c));
export const yay = (f: number, bas: number, sonum = 14) => spring({frame: f - bas, fps: FPS, config: {damping: sonum, stiffness: 160, mass: 0.7}});
export const ara = (f: number, a: number[], b: number[]) => interpolate(f, a, b, SABIT);
