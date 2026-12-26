// Each compilation has its own worker. Serialize inflation of the large modules.
export async function loadLLVM(readBuffer) {
  const {pins, commands, bindLoader} = await import('./vendor/toolchain-21/bundle.mjs');
  const base = new URL('./vendor/toolchain-21/', import.meta.url);
  let queue = Promise.resolve();
  bindLoader(input => {
    const url = new URL(input, base);
    const name = url.pathname.split('/').pop();
    if (!Object.hasOwn(pins, name) || url.href !== new URL(name, base).href)
      throw Error('Unlisted compiler resource');
    const request = queue.then(async () => {
      const bytes = await readBuffer('toolchain-21/' + name,
        {['toolchain-21/' + name]:pins[name]});
      const type = name.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream';
      const body = new ReadableStream({start(c) { c.enqueue(new Uint8Array(bytes)); c.close(); }});
      return new Response(body, {headers:{'Content-Type':type,'Content-Length':String(bytes.byteLength)}});
    });
    queue = request.then(() => undefined, () => undefined);
    return request;
  });
  await commands.clang(null, {}, {fetchProgress: () => {}});
  return commands.clang;
}
