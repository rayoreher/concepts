// One Nx project per apps/<id>/concept.json. Nobody writes project files by hand.
const { readFileSync } = require('node:fs')
const { dirname, join, basename } = require('node:path')
exports.createNodes = ['apps/*/concept.json', (files, _, { workspaceRoot }) => files.map(file => {
  const root = dirname(file), id = basename(root)
  const c = JSON.parse(readFileSync(join(workspaceRoot, file), 'utf8'))
  const deps = [...new Set(Object.values(c.copy ?? {}).map(p => p.split('/')[0]))]
  const run = (command, more) => ({ executor: 'nx:run-commands', options: { command }, ...more })
  return [file, { projects: { [root]: {
    name: id, projectType: 'application', tags: (c.tags ?? []).map(t => 'concept:' + t), implicitDependencies: deps,
    targets: {
      build: run(`node tools/build.mjs ${id}`, {
        cache: true, inputs: ['{projectRoot}/**/*', 'tooling', ...deps.map(d => `{workspaceRoot}/apps/${d}/src/**/*`),
          ...(id === 'portfolio' ? ['{workspaceRoot}/apps/*/concept.json', '{workspaceRoot}/apps/*/cover.jpg', '{workspaceRoot}/release/**/*'] : [])],
        outputs: [`{workspaceRoot}/build/${id}`]
      }),
      // Browser tests always run for real and one at a time.
      test: run(`node tools/test.mjs ${id}`, { cache: false, parallelism: false, dependsOn: ['build'] })
    }
  } } }]
})]
