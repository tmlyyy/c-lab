

const python = `
from norminette.context import Context
from norminette.errors import Error, formatters
from norminette.exceptions import NorminetteError
from norminette.file import File
from norminette.lexer import Lexer
from norminette.registry import Registry

_registry = Registry()
_formatter = next(f for f in formatters if f.name == "json")

def clab_check_norm(filename, source):
    file = File(filename, source)
    try:
        _registry.run(Context(file, list(Lexer(file)), 0, None))
    except NorminetteError as error:
        file.errors.add(Error("PARSING_ERROR", str(error)))
    return _formatter([file], use_colors=False)
`;

// Keeping the official code unchanged makes the browser output comparable to the CLI.
export async function createNormEngine(getWheel) {
  const {loadPyodide} = await import("./vendor/norm-runtime/pyodide.mjs");
  const [runtime, wheel] = await Promise.all([loadPyodide(), getWheel()]);
  runtime.unpackArchive(wheel, 'zip', {extractDir: '/clab-norm'});
  runtime.runPython("import sys\nsys.path.insert(0, '/clab-norm')");
  runtime.runPython(python);
  const check = runtime.globals.get('clab_check_norm');
  return (filename, source) => JSON.parse(check(filename, source)).files[0].errors;
}
