// Largo máximo del mensaje en chocolate por producto. Fuente de verdad única,
// usada en el carrito (cliente) y en la re-validación del servidor.
// Cakes: hasta 13 caracteres. Brownie: hasta 6 letras (la caja dice "LOVE" por defecto).
export const CAKE_MESSAGE_MAX_LENGTH = 13;

const MESSAGE_MAX_LENGTH_BY_SLUG: Record<string, number> = {
  brownie: 6,
};

/** Devuelve el largo máximo del mensaje, o null si el producto no lleva mensaje. */
export function getMessageMaxLength(category?: string, slug?: string): number | null {
  if (category === 'cakes') return CAKE_MESSAGE_MAX_LENGTH;
  if (slug && MESSAGE_MAX_LENGTH_BY_SLUG[slug] !== undefined) {
    return MESSAGE_MAX_LENGTH_BY_SLUG[slug];
  }
  return null;
}
