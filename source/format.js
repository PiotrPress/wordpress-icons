const { __ } = wp.i18n;
const { useState, useEffect } = wp.element;
const { registerFormatType, insertObject } = wp.richText;
const { RichTextToolbarButton } = wp.blockEditor;

import { encodeSvg, getSvgAttributes, getSvgTitle } from "./utilities/svg";
import IconPicker from "./components/IconPicker.js";
import IconEditor from "./components/IconEditor.js";

export default function format() {
    registerFormatType( 'piotrpress/icons', {
        title: __( 'Inline icon', 'piotrpress-icons' ),
        keywords: [ __( 'photo', 'piotrpress-icons' ), __( 'media', 'piotrpress-icons' ) ],
        object: true,
        tagName: 'img',
        className: 'piotrpress-icons',
        attributes: {
            url: 'src', // Need to use 'url' instead of 'src' to avoid conflicts
            alt: 'alt',
            width: 'width',
            height: 'height',
        },
        edit( {
            value,
            onChange,
            onFocus,
            isObjectActive,
            activeObjectAttributes
        } ) {
            const [ isIconPickerOpen, setIconPickerOpen ] = useState( false );
            const [ isIconEditorOpen, setIconEditorOpen ] = useState( false );

            useEffect( () => {
                if( isObjectActive ) setIconEditorOpen( true );
            }, [ isObjectActive ] );

            return (
                <>
                    <RichTextToolbarButton
                        icon="format-image"
                        title={ __( 'Inline icon', 'piotrpress-icons' ) }
                        isActive={ isObjectActive }
                        onClick={ () => {
                            setIconPickerOpen( true );
                        } }
                    />

                    { isIconPickerOpen && (
                        <IconPicker
                            onPick={ ( svg ) => {
                                onChange(
                                    insertObject( value, {
                                        type: 'piotrpress/icons',
                                        attributes: {
                                            url: encodeSvg( svg ),
                                            alt: getSvgTitle( svg ),
                                            width: getSvgAttributes( svg )?.width || '',
                                            height: getSvgAttributes( svg )?.height || '',
                                        }
                                    } )
                                );
                                onFocus();
                            } }
                            onRequestClose={ () => setIconPickerOpen( false ) }
                        />
                    ) }

                    { isIconEditorOpen && (
                        <IconEditor
                            value={ value }
                            onChange={ onChange }
                            onRequestClose={ () => setIconEditorOpen( false ) }
                            activeObjectAttributes={ activeObjectAttributes }
                        />
                    ) }
                </>
            );
        }
    } );
}