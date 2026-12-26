export async function readAsset(name, pins) {
  if (!Object.hasOwn(pins, name)) throw Error('Unknown asset');
  const [length, expected, maxCompressed] = pins[name];
  const response = await fetch(new URL('./vendor/' + name + '.gz', import.meta.url),
    {mode: 'same-origin', credentials: 'omit', redirect: 'error'});
  if (!response.ok || !response.body) throw Error('Asset unavailable');
  let compressed = 0;
  const bounded = new TransformStream({
    transform(chunk, controller) {
      compressed += chunk.byteLength;
      if (compressed > maxCompressed) throw Error('Archive too large');
      controller.enqueue(chunk);
    },
  });
  const output = new Uint8Array(length);
  let offset = 0;
  const input = response.body.pipeThrough(bounded).pipeThrough(new DecompressionStream('gzip'));
  await input.pipeTo(new WritableStream({
    write(chunk) {
      if (offset + chunk.byteLength > length) throw Error('Asset too large');
      output.set(chunk, offset);
      offset += chunk.byteLength;
    },
  }));
  if (offset !== length) throw Error('Incomplete asset');
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', output));
  if (Array.from(digest, n => n.toString(16).padStart(2, '0')).join('') !== expected)
    throw Error('Asset checksum mismatch');
  return output.buffer;
}
