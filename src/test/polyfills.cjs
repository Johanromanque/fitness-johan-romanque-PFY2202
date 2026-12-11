const { ReadableStream, TransformStream, WritableStream } = require('node:stream/web');
const { TextDecoder, TextEncoder } = require('node:util');
const { BroadcastChannel } = require('node:worker_threads');

const globalsFaltantes = {
  ReadableStream,
  TransformStream,
  WritableStream,
  TextDecoder,
  TextEncoder,
  BroadcastChannel,
};

for (const [nombre, valor] of Object.entries(globalsFaltantes)) {
  if (!globalThis[nombre]) {
    Object.defineProperty(globalThis, nombre, {
      value: valor,
      writable: true,
      configurable: true,
    });
  }
}
