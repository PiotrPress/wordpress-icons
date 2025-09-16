const { __ } = wp.i18n;
const { useState, useEffect, useMemo } = wp.element;
const { Modal, SelectControl, SearchControl, Flex, FlexItem, Button, Spinner, Notice } = wp.components;

import { getFiles, getFile } from '../utilities/api.js';
import { getSvgTitle, setSvgTitle } from "../utilities/svg";
import { getDirectories, getDirectory, getFilename } from '../utilities/path.js';

export default function IconPicker( { onPick, onRequestClose } ) {
    const [ files, setFiles ] = useState( [] );
    const [ loading, setLoading ] = useState( true );
    const [ error, setError ] = useState( '' );
    const [ directory, setDirectory ] = useState( '' );
    const [ search, setSearch ] = useState( '' ) ;

    useEffect( () => {
        setLoading( true );
        getFiles()
            .then( setFiles )
            .catch( () => {
                setError( __( 'Failed to fetch icons.', 'piotrpress-icons' ) );
                setFiles( [] );
            } )
            .finally( () => setLoading( false ) );
    }, [] );

    const directoryOptions = useMemo( () => {
        const directories = getDirectories( files );
        return [
            { label: __( 'All directories', 'piotrpress-icons' ), value: '' },
            ...directories.map( ( directory ) => ( { label: directory, value: directory } ) )
        ];
    }, [ files ] );

    const filteredFiles = useMemo( () => {
        const query = ( search || '' ).toLowerCase();
        return ( files || [] ).filter( ( path ) => {
            if( directory ) {
                const iconDirectory = getDirectory( path );
                const inDirectory = iconDirectory === directory || iconDirectory.startsWith( directory + '/' );
                if( ! inDirectory ) return false;
            }
            if( ! query ) return true;
            const filename = getFilename( path ).replace( /\.svg$/i, '' );
            return ( filename + ' ' + path ).toLowerCase().includes( query );
        } );
    }, [ files, search, directory ] );

    return (
        <Modal title={ __( 'Icons library', 'piotrpress-icons' ) } onRequestClose={ onRequestClose }>
            { error && (
                <Notice status="error" isDismissible={ false } style={ { marginBottom: 12 } }>
                    { error }
                </Notice>
            ) }

            <div
                style={ {
                    display: 'grid',
                    gridTemplateColumns: 'minmax(260px, 1fr) 1fr',
                    gap: 12,
                    alignItems: 'end',
                    marginBottom: 12,
                } }
            >
                <SelectControl value={ directory } options={ directoryOptions } onChange={ setDirectory } />
                <SearchControl value={ search } onChange={ setSearch } placeholder={ __( 'Search', 'piotrpress-icons' ) } />
            </div>

            <div style={ { maxHeight: '60vh', overflow: 'auto' } }>
                { loading ? (
                    <div style={ { display: 'flex', gap: 8, alignItems: 'center' } }>
                        <Spinner /> { __( 'Loading', 'piotrpress-icons' ) }
                    </div>
                ) : (
                    <Flex wrap="wrap" gap="8">
                        { filteredFiles.map( ( path ) => {
                            const title = getFilename( path ).slice( 0, -4 );
                            return (
                                <FlexItem key={ path }>
                                    <Button
                                        variant="secondary"
                                        onClick={ async () => {
                                            setLoading( true );
                                            try {
                                                let svg = await getFile( path );
                                                if( ! getSvgTitle( svg ) ) {
                                                    svg = setSvgTitle( svg, title );
                                                }
                                                onPick?.( svg );
                                                onRequestClose();
                                            } catch {
                                                setError( __( 'Failed to fetch icon.', 'piotrpress-icons' ) );
                                            }
                                            setLoading( false )
                                        } }
                                        style={ {
                                            width: 72,
                                            height: 72,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            padding: 0,
                                        } }
                                        aria-label={ title }
                                    >
                                        <img
                                            src={ path }
                                            alt={ title }
                                            loading="lazy"
                                            width="64"
                                            height="64"
                                            decoding="async"
                                            style={ { maxWidth: 64, maxHeight: 64, display: 'block' } }
                                        />
                                    </Button>
                                </FlexItem>
                            );
                        } ) }
                        { ! loading &&
                            filteredFiles.length === 0 && <p>{ __( 'No icons found.', 'piotrpress-icons' ) }</p>
                        }
                    </Flex>
                ) }
            </div>
        </Modal>
    );
}
