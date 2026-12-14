declare module "psd";

interface PsdNode {
  readonly _children: PsdNode[];
  readonly name: string;
  readonly width: number;
  readonly height: number;
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly layer: {
    image: {
      file: {
        data: Uint8Array;
      };
      toBase64: () => string;
    };
  };
  hasChildren: () => boolean;
}
