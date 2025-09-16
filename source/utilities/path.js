export function getDirectories( files ) {
    return Array.from(
        new Set( ( files || [] ).map( getDirectory ).filter( Boolean ) )
    ).sort();
}

export function getDirectory( file ) {
    const pos = String( file ).lastIndexOf( '/' );
    return pos > 0 ? file.slice( 0, pos ) : '';
}

export function getFilename( file ) {
    const pos = String( file ).lastIndexOf( '/' );
    return pos > 0 ? file.slice( pos + 1 ) : file;
}