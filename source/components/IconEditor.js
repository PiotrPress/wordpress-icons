const {
    Modal,
    Button,
    ExternalLink,
    ColorPicker,
    TextareaControl,
    __experimentalHStack: HStack,
    __experimentalVStack: VStack,
    __experimentalNumberControl: NumberControl
} = wp.components;
const { __ } = wp.i18n;
const { useState } = wp.element;

import { decodeSvg, encodeSvg, getSvgAttributes, setSvgFill } from "../utilities/svg";

export default function IconEditor( { value, onChange, onRequestClose, activeObjectAttributes } ) {
    const { url, alt, width, height } = activeObjectAttributes;
    const [ editedUrl, setEditedUrl ] = useState( url );

    const svg = decodeSvg( editedUrl );
    const attrs = getSvgAttributes( svg );
    const color = attrs.fill && attrs.fill !== 'none' ? attrs.fill : '#000000';
    const [ editedColor, setEditedColor ] = useState( color );

    const [ editedAlt, setEditedAlt ] = useState( alt );
    const [ editedWidth, setEditedWidth ] = useState( width );
    const [ editedHeight, setEditedHeight ] = useState( height );
    const hasChanged = editedUrl !== url
        || editedAlt !== alt
        || editedWidth !== width
        || editedHeight !== height;

    return (
        <Modal
            title={ __( 'Edit', 'piotrpress-icons' ) }
            onRequestClose={ onRequestClose }
        >
            <form
                onSubmit={ ( event ) => {
                    const newReplacements = value.replacements.slice();

                    newReplacements[ value.start ] = {
                        type: 'piotrpress/icons',
                        attributes: {
                            ...activeObjectAttributes,
                            url: editedUrl,
                            alt: editedAlt,
                            width: editedWidth,
                            height: editedHeight
                        }
                    };

                    onChange( {
                        ...value,
                        replacements: newReplacements,
                    } );

                    onRequestClose();

                    event.preventDefault();
                } }
            >
                <VStack spacing={ 4 }>
                    <HStack>
                        <NumberControl
                            __next40pxDefaultSize
                            label={ __( 'Width', 'piotrpress-icons' ) }
                            value={ editedWidth }
                            min={ 1 }
                            onChange={ ( newWidth ) => {
                                setEditedWidth( newWidth );
                            } }
                        />
                        <NumberControl
                            __next40pxDefaultSize
                            label={ __( 'Height', 'piotrpress-icons' ) }
                            value={ editedHeight }
                            min={ 1 }
                            onChange={ ( newHeight ) => {
                                setEditedHeight( newHeight );
                            } }
                        />
                    </HStack>
                    <TextareaControl
                        label={ __( 'Alternative text', 'piotrpress-icons' ) }
                        __nextHasNoMarginBottom
                        value={ editedAlt }
                        onChange={ ( newAlt ) => {
                            setEditedAlt( newAlt );
                        } }
                        help={
                            <>
                                <ExternalLink href="https://www.w3.org/WAI/tutorials/images/decision-tree/">
                                    { __( 'Describe the purpose of the image.', 'piotrpress-icons' ) }
                                </ExternalLink>
                                <br />
                                { __( 'Leave empty if decorative.', 'piotrpress-icons' ) }
                            </>
                        }
                    />
                    <ColorPicker
                        color={ editedColor }
                        onChangeComplete={ ( value ) => {
                            setEditedColor( value.hex );
                            setEditedUrl( encodeSvg( setSvgFill( svg, value.hex ) ) );
                        } }
                        disableAlpha
                    />
                    <HStack justify="right">
                        <Button
                            disabled={ ! hasChanged }
                            accessibleWhenDisabled
                            variant="primary"
                            type="submit"
                            size="compact"
                        >
                            { __( 'Apply', 'piotrpress-icons' ) }
                        </Button>
                    </HStack>
                </VStack>
            </form>
        </Modal>
    );
}