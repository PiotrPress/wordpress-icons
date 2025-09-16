const build = require( 'esbuild' );

build.build( {
    entryPoints: [ 'source/editor.js' ],
    outfile: 'build/editor.js',
    bundle: true,
    minify: true,
    format: 'iife',
    target: [ 'es2015' ],
    globalName: 'PiotrPressIcons',
    define: {
        'process.env.NODE_ENV': '"production"',
    },
    loader: {
        '.js': 'jsx',
        '.svg': 'text',
    }
} ).catch( () => process.exit( 1 ) );