// Punto focal (`object-position`) de las imágenes que se recortan. Sin entrada: centrado.
// Separado de images.ts para poder probarlo sin importar los archivos de imagen. Las franjas que
// deben quedar a la vista se comprueban en src/lib/crop.test.ts.
export const imageFocus: Partial<Record<string, string>> = {
  // 1600×1066 (horizontal) recortada a 1:1 en el hero: los dos rostros van de ~35 % a ~95 % del ancho.
  hero: '88% 50%',
  // 1461×2200: brazalete, manómetro y la mano que lo ajusta, ~35 % a ~78 % del alto.
  seguimiento: '50% 55%',
  // 1650×2200: cuadro, ventana y sillas de la sala de espera, ~20 % a ~85 % del alto.
  consultorio: '50% 60%',
};

export function focusOf(slug: string): string | undefined {
  return imageFocus[slug];
}
