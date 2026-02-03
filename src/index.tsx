import { NitroModules } from 'react-native-nitro-modules';
import type { NitroObjc } from './NitroObjc.nitro';

const NitroObjcHybridObject =
  NitroModules.createHybridObject<NitroObjc>('NitroObjc');

export function multiply(a: number, b: number): number {
  return NitroObjcHybridObject.multiply(a, b);
}
