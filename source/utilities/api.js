export function getFiles() {
    return fetch( '/wp-json/piotrpress-icons/v1/files' )
        .then( ( response ) => {
            if( ! response.ok ) throw new Error( `HTTP ${response.status}` );
            return response.json();
        } )
        .then( ( files ) => ( Array.isArray( files ) ? files : [] ) );
}

export function getFile( path ) {
    return fetch( path, { headers: { 'Accept': 'image/svg+xml,text/plain,*/*' } } )
        .then( ( response ) => {
            if( ! response.ok ) throw new Error( `HTTP ${response.status}` );
            return response.text();
        } );
}
