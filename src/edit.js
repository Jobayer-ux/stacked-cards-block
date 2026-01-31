
import { __ } from '@wordpress/i18n';
import { useBlockProps, InnerBlocks, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, RangeControl, SelectControl, __experimentalUnitControl as UnitControl, Placeholder, Button, Modal } from '@wordpress/components';
import { useEffect, useState } from '@wordpress/element';
import { useDispatch } from '@wordpress/data';
import { createBlock, parse } from '@wordpress/blocks'; 
import { stack } from '@wordpress/icons';
import './editor.scss';
import { TEMPLATES } from '../templates';

export default function Edit( { attributes, setAttributes, clientId } ) {
	const { cardGap, cardHeight, animationType, effectStyle, blurStrength, scaleStrength, setupCompleted } = attributes;
    
    const { replaceInnerBlocks } = useDispatch( 'core/block-editor' );
    const [ isTemplateModalOpen, setIsTemplateModalOpen ] = useState( false );

    const startBlank = () => {
        setAttributes( { setupCompleted: true } );
    };

    const openTemplateModal = () => {
        setIsTemplateModalOpen( true );
    };

    const closeTemplateModal = () => {
        setIsTemplateModalOpen( false );
    };

    const applyTemplate = ( template ) => {
        console.log( `Applying template: ${ template.value }` );
        
        // Strategy 1: Raw Content Parsing (Recommended)
        if ( template.content ) {
            const parsedBlocks = parse( template.content );
            if ( parsedBlocks && parsedBlocks.length > 0 ) {
                const mainBlock = parsedBlocks[0];
                
                // Apply Attributes (excluding setupCompleted which we set forcefully)
                const newAttributes = { ...mainBlock.attributes };
                delete newAttributes.setupCompleted; // We handle this manually
                setAttributes( newAttributes );

                // Apply InnerBlocks
                if ( mainBlock.innerBlocks && mainBlock.innerBlocks.length > 0 ) {
                     replaceInnerBlocks( clientId, mainBlock.innerBlocks );
                }
            }
        } 
        // Strategy 2: Manual Definition (Legacy/Fallback)
        else {
             // 1. Set Attributes
            if ( template.attributes ) {
                setAttributes( template.attributes );
            }

            // 2. Insert InnerBlocks if defined
            if ( template.innerBlocks ) {
                const blocks = template.innerBlocks.map( ( [ name, attrs, inner ] ) => {
                    return createBlock( name, attrs, inner ? inner.map( i => createBlock( i[0], i[1], i[2] ) ) : [] );
                } );
                replaceInnerBlocks( clientId, blocks );
            }
        }

        setAttributes( { setupCompleted: true } );
        setIsTemplateModalOpen( false );
    };

    if ( ! setupCompleted ) {
        return (
            <div { ...useBlockProps() }>
                <Placeholder
                    icon={ stack }
                    label={ __( 'Stacked Cards Setup', 'stacked-cards-block' ) }
                    instructions={ __( 'Choose a template for the Stacked Cards or start blank.', 'stacked-cards-block' ) }
                >
                    <div style={ { display: 'flex', gap: '10px', marginTop: '10px' } }>
                         <Button variant="primary" onClick={ openTemplateModal }>
                            { __( 'Choose Template', 'stacked-cards-block' ) }
                        </Button>
                        <Button variant="secondary" onClick={ startBlank }>
                            { __( 'Start Blank', 'stacked-cards-block' ) }
                        </Button>
                    </div>
                </Placeholder>

                { isTemplateModalOpen && (
                    <Modal
                        title={ __( 'Choose a Template', 'stacked-cards-block' ) }
                        onRequestClose={ closeTemplateModal }
                        style={ { maxWidth: '800px' } }
                    >
                        <div className="scb-template-grid" style={ { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' } }>
                            { TEMPLATES.map( ( template ) => (
                                <div 
                                    key={ template.value } 
                                    className="scb-template-card"
                                    onClick={ () => applyTemplate( template ) }
                                    style={ { 
                                        border: '1px solid #e0e0e0', 
                                        borderRadius: '8px', 
                                        overflow: 'hidden', 
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                        backgroundColor: '#fff'
                                    } }
                                >
                                    <div style={ { height: '150px', backgroundColor: '#f0f0f0', backgroundImage: `url(${ template.image })`, backgroundSize: 'cover', backgroundPosition: 'center' } }></div>
                                    <div style={ { padding: '15px' } }>
                                        <h3 style={ { margin: '0 0 5px 0', fontSize: '16px', fontWeight: '600' } }>{ template.label }</h3>
                                        <p style={ { margin: '0', fontSize: '13px', color: '#666' } }>{ template.description }</p>
                                    </div>
                                </div>
                            ) ) }
                        </div>
                    </Modal>
                ) }
            </div>
        );
    }

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'stacked-cards-block' ) }>
					<UnitControl
						label={ __( 'Card Gap', 'stacked-cards-block' ) }
						value={ cardGap }
						onChange={ ( value ) => setAttributes( { cardGap: value } ) }
					/>
                    <UnitControl
						label={ __( 'Card Height', 'stacked-cards-block' ) }
						value={ cardHeight }
						onChange={ ( value ) => setAttributes( { cardHeight: value } ) }
					/>
                    <SelectControl
						label={ __( 'Visual Effect', 'stacked-cards-block' ) }
						value={ effectStyle }
						options={ [
							{ label: 'Standard Stack', value: 'stack' },
							{ label: '3D Scale & Blur', value: 'scale-blur' },
                            { label: 'Fan / Deck', value: 'fan' },
						] }
						onChange={ ( value ) => setAttributes( { effectStyle: value } ) }
					/>
                    { effectStyle === 'scale-blur' && (
                        <RangeControl
                            label={ __( 'Blur Strength', 'stacked-cards-block' ) }
                            value={ blurStrength }
                            onChange={ ( value ) => setAttributes( { blurStrength: value } ) }
                            min={ 0 }
                            max={ 20 }
                        />
                    ) }
                    { ( effectStyle === 'scale-blur' || effectStyle === 'fan' ) && (
                        <RangeControl
                            label={ __( 'Scale Strength', 'stacked-cards-block' ) }
                            help={ __( 'How much the cards shrink', 'stacked-cards-block' ) }
                            value={ scaleStrength * 100 }
                            onChange={ ( value ) => setAttributes( { scaleStrength: value / 100 } ) }
                            min={ 0 }
                            max={ 20 }
                        />
                    ) }
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps( {
                className: `wp-block-create-block-stacked-cards has-effect-${ effectStyle }`,
                style: {
                    '--scb-card-gap': cardGap,
                    '--scb-card-height': cardHeight,
                    '--scb-blur-strength': effectStyle === 'scale-blur' ? blurStrength + 'px' : '0px',
                    '--scb-scale-strength': (effectStyle === 'scale-blur' || effectStyle === 'fan') ? scaleStrength : '0',
                }
            } ) }>
				<InnerBlocks 
                    template={ [ [ 'core/group', { className: 'scb-card' } ], [ 'core/group', { className: 'scb-card' } ], [ 'core/group', { className: 'scb-card' } ] ] }
                    allowedBlocks={ [ 'core/group', 'core/cover', 'core/columns' , 'core/image'] }
                    renderAppender={ InnerBlocks.ButtonBlockAppender }
                />
			</div>
		</>
	);
}
