const { __ } = wp.i18n;
const { InspectorControls } = wp.blockEditor;
const {
    PanelBody,
    ColorPicker,
    ExternalLink,
    TextareaControl,
    __experimentalNumberControl: NumberControl
} = wp.components;

import { getSvgAttributes, encodeSvg, decodeSvg, setSvgFill } from "../utilities/svg.js";

export default function IconSidebar( { attributes, setAttributes } ) {
    const { src, alt, width, height } = attributes;

    return (
        <InspectorControls>
            <PanelBody title={ __( 'Size', 'piotrpress-icons' ) }>
                <NumberControl
                    __next40pxDefaultSize
                    label={ __( 'Width', 'piotrpress-icons' ) }
                    min={ 1 }
                    value={ width }
                    onChange={ ( value ) => setAttributes( { width: value } ) }
                />
                <NumberControl
                    __next40pxDefaultSize
                    label={ __( 'Height', 'piotrpress-icons' ) }
                    min={ 1 }
                    value={ height }
                    onChange={ ( value ) => setAttributes( { height: value } ) }
                />
            </PanelBody>
            <PanelBody title={ __( 'Alternative text', 'piotrpress-icons' ) }>
                <TextareaControl
                    __nextHasNoMarginBottom
                    value={ alt }
                    onChange={ ( value ) => setAttributes( { alt: value } ) }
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
            </PanelBody>
            <PanelBody title={ __( 'Color', 'piotrpress-icons' ) }>
                <ColorPicker
                    color={ getSvgAttributes( decodeSvg( src ) )?.fill || '#000000' }
                    onChangeComplete={ ( value ) => {
                        setAttributes( { src: encodeSvg( setSvgFill( decodeSvg( src ), value.hex ) ) } );
                    } }
                    disableAlpha
                />
            </PanelBody>
        </InspectorControls>
    );
}