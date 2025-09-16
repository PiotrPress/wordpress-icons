export function setSvgSize( svg, width, height ) {
    if( ! svg ) return '';
    const parser = new DOMParser();
    const document = parser.parseFromString( svg, 'image/svg+xml' );
    const element = document.documentElement;

    if( width != null && width !== '' ) element.setAttribute( 'width', width );
    if( height != null && height !== '' ) element.setAttribute( 'height', height );

    return new XMLSerializer().serializeToString( element );
}

export function setSvgFill( svg, fill ) {
    if( ! svg ) return '';
    if( ! fill ) return svg;
    const parser = new DOMParser();
    const document = parser.parseFromString( svg, 'image/svg+xml' );

    document.querySelectorAll( '[fill]' ).forEach(( el ) => {
        el.setAttribute( 'fill', fill );
    } );

    const element = document.documentElement;
    element.setAttribute( 'fill', fill );

    return new XMLSerializer().serializeToString( element );
}

export function setSvgTitle( svg, title ) {
    if( ! svg ) return '';
    const parser = new DOMParser();
    const document = parser.parseFromString( svg, 'image/svg+xml' );
    const element = document.documentElement;

    const existingTitle = document.querySelector( 'title' );
    if( existingTitle ) existingTitle.remove();

    if( title && title.trim() ) {
        const titleElement = document.createElement( 'title' );
        titleElement.textContent = title.trim();

        element.insertBefore( titleElement, element.firstChild );

        element.setAttribute( 'role', 'img' );
    } else {
        element.removeAttribute( 'role' );
    }

    return new XMLSerializer().serializeToString( element );
}

export function getSvgTitle( svg ) {
    if( ! svg ) return '';
    const parser = new DOMParser();
    const document = parser.parseFromString( svg, 'image/svg+xml' );
    const titleElement = document.querySelector( 'title' );

    return titleElement ? titleElement.textContent.trim() : '';
}

export function getSvgAttributes( svg ) {
    if( ! svg ) return {};
    const parser = new DOMParser();
    const document = parser.parseFromString( svg, 'image/svg+xml' );
    const element = document.documentElement;

    const attributes = {};
    Array.from( element.attributes ).forEach( ( attribute ) => {
        attributes[ attribute.name ] = attribute.value;
    } );

    return attributes;
}

export function getSvgContent( svg ) {
    if( ! svg ) return '';
    const parser = new DOMParser();
    const document = parser.parseFromString( svg, 'image/svg+xml' );
    return document.documentElement.innerHTML;
}

export function minifySvg( svg ) {
    return String( svg )
        .replace( />\s+</g, '><' )
        .replace( /[\r\n\t]+/g, '' )
        .trim();
}

export function encodeSvg( svg ) {
    const clean = minifySvg( svg );
    const encoded = btoa( unescape( encodeURIComponent( clean ) ) );
    return `data:image/svg+xml;base64,${encoded}`;
}

export function decodeSvg( svg ) {
    try {
        const m = /^data:(.+?),(.*)$/i.exec( String( svg ) || '' );
        if( ! m ) return null;
        const meta = m[ 1 ];
        let payload = m[ 2 ] || '';
        if( !/^image\/svg\+xml/i.test( meta ) ) return null;

        if( /;base64/i.test( meta ) ) {
            // base64
            const bin = atob( payload );
            // decode binary → utf8
            const utf8 = decodeURIComponent( escape( bin ) );
            return utf8;
        } else {
            return decodeURIComponent( payload );
        }
    } catch {
        return null;
    }
}