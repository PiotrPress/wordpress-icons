const { registerBlockType } = wp.blocks;
const { useBlockProps, BlockControls, InspectorControls } = wp.blockEditor;
const { useState, useRef } = wp.element;
const { __ } = wp.i18n;
const {
    Button,
    Placeholder,
    Icon,
    ToolbarGroup,
    ToolbarButton,
    ResizableBox
} = wp.components;

import { getSvgAttributes, encodeSvg, decodeSvg, getSvgTitle, setSvgSize } from "./utilities/svg.js";
import IconPicker from './components/IconPicker.js';
import IconSidebar from './components/IconSidebar.js';

export default function block() {
    registerBlockType( 'piotrpress/icons', {
        edit: ( { attributes, setAttributes } ) => {
            const blockProps = useBlockProps();
            const [ isIconPickerOpen, setIconPickerOpen ] = useState( false );
            const { src, alt, width, height } = attributes;

            // Open IconPicker once if no icon is set
            const mounted = useRef( false );
            wp.element.useEffect( () => {
                if( mounted.current ) return;
                mounted.current = true;
                if( ! src || src.trim() === '' ) {
                    setIconPickerOpen( true );
                }
            }, [] );

            return (
                <>
                    { src ? (
                        <ResizableBox
                            size={ { width, height } }
                            enable={ { top: true, right: true, bottom: true, left: true } }
                            onResizeStop={ ( event, direction, elt, delta ) => {
                                const editedWidth = String(( parseInt( width, 10 ) || elt.offsetWidth ) + delta.width );
                                const editedHeight = String(( parseInt( height, 10 ) || elt.offsetHeight ) + delta.height );
                                setAttributes( {
                                    ...attributes,
                                    src: encodeSvg( setSvgSize( decodeSvg( src ), editedWidth, editedHeight ) ),
                                    width: editedWidth,
                                    height: editedHeight
                                } );
                            } }
                        >
                            <div { ...blockProps }>
                                <img
                                    src={ src }
                                    alt={ alt }
                                    width={ width }
                                    height={ height }
                                />
                            </div>
                        </ResizableBox>
                    ) : (
                        <div {...blockProps}>
                            <Placeholder
                                icon="format-image"
                                label={ __( 'Icon', 'piotrpress-icons' ) }
                                instructions={ __( 'Select an icon to display.', 'piotrpress-icons' ) }
                            >
                                <Button variant="primary" onClick={ () => setIconPickerOpen( true ) }>
                                    { __( 'Pick an icon', 'piotrpress-icons' ) }
                                </Button>
                            </Placeholder>
                        </div>
                    ) }

                    <BlockControls>
                        <ToolbarGroup>
                            <ToolbarButton
                                icon={ <Icon icon="edit" /> }
                                label={ __( 'Edit', 'piotrpress-icons' ) }
                                onClick={ () => setIconPickerOpen( true ) }
                            />
                        </ToolbarGroup>
                    </BlockControls>

                    <IconSidebar attributes={ attributes } setAttributes={ setAttributes } />

                    { isIconPickerOpen && (
                        <IconPicker
                            onRequestClose={ () => setIconPickerOpen( false ) }
                            onPick={ ( svg ) => {
                                setAttributes( {
                                    src: encodeSvg( svg ),
                                    alt: getSvgTitle( svg ),
                                    width: parseInt( getSvgAttributes( svg )?.width, 10 ) || '',
                                    height: parseInt( getSvgAttributes( svg )?.height, 10 ) || ''
                                } );
                                setIconPickerOpen( false );
                            } }
                        />
                    ) }
                </>
            );
        },

        save: ( { attributes } ) => {
            return (
                <img { ...attributes }
                    className={ 'piotrpress-icons' + ( attributes.className ? ' ' + attributes.className : '' ) }
                />
            );
        }
    } );
}
