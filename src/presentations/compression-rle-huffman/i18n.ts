import { defineStrings, type Locale } from '../../lib';

export interface CompressionStrings {
  terms: { message: string };
  scene1: { pain: string; question: string };
  scene2: { title: string; sub: string };
  scene3: { title: string; sub: string; closing: string };
  scene4: {
    title: string;
    originalLabel: string;
    unit: string;
    causeRle: string;
    causeHuffman: string;
  };
  scene5: { question: string; cta: string };
}

const TERMS: Record<Locale, CompressionStrings['terms']> = {
  pt: { message: 'a mesma mensagem' },
  en: { message: 'the same message' },
  es: { message: 'el mismo mensaje' },
};

const build = (
  locale: Locale,
  t: CompressionStrings['terms'],
): CompressionStrings => {
  const dict: Record<Locale, CompressionStrings> = {
    pt: {
      terms: t,
      scene1: {
        pain: 'Cada caractere ocupa um byte.',
        question: 'Encolher sem perder nada — por dois caminhos.',
      },
      scene2: {
        title: 'Caracteres iguais e seguidos colapsam.',
        sub: 'Guarda contagem + símbolo.',
      },
      scene3: {
        title: 'Conta a frequência e monta uma árvore.',
        sub: 'Funde os dois menores, repete.',
        closing: 'O mais frequente ganha o código mais curto.',
      },
      scene4: {
        title: `${t.message[0].toUpperCase() + t.message.slice(1)}, dois caminhos.`,
        originalLabel: 'Original',
        unit: 'bits',
        causeRle: 'corrida colapsada',
        causeHuffman: 'mais frequente → menor código',
      },
      scene5: { question: 'RLE ou Huffman?', cta: 'Comenta aí' },
    },
    en: {
      terms: t,
      scene1: {
        pain: 'Every character takes a byte.',
        question: 'Shrink it losslessly — two ways.',
      },
      scene2: {
        title: 'Equal, adjacent characters collapse.',
        sub: 'Store count + symbol.',
      },
      scene3: {
        title: 'Count frequency, build a tree.',
        sub: 'Merge the two smallest, repeat.',
        closing: 'The most frequent gets the shortest code.',
      },
      scene4: {
        title: `${t.message[0].toUpperCase() + t.message.slice(1)}, two ways.`,
        originalLabel: 'Original',
        unit: 'bits',
        causeRle: 'run collapsed',
        causeHuffman: 'most frequent → shortest code',
      },
      scene5: { question: 'RLE or Huffman?', cta: 'Comment below' },
    },
    es: {
      terms: t,
      scene1: {
        pain: 'Cada carácter ocupa un byte.',
        question: 'Encoger sin perder nada — por dos caminos.',
      },
      scene2: {
        title: 'Caracteres iguales y seguidos colapsan.',
        sub: 'Guarda conteo + símbolo.',
      },
      scene3: {
        title: 'Cuenta la frecuencia y arma un árbol.',
        sub: 'Fusiona los dos menores, repite.',
        closing: 'El más frecuente recibe el código más corto.',
      },
      scene4: {
        title: `${t.message[0].toUpperCase() + t.message.slice(1)}, dos caminos.`,
        originalLabel: 'Original',
        unit: 'bits',
        causeRle: 'corrida colapsada',
        causeHuffman: 'más frecuente → código más corto',
      },
      scene5: { question: '¿RLE o Huffman?', cta: 'Comenta abajo' },
    },
  };
  return dict[locale];
};

export const { dictionaries, useStrings } = defineStrings<CompressionStrings>({
  pt: build('pt', TERMS.pt),
  en: build('en', TERMS.en),
  es: build('es', TERMS.es),
});
