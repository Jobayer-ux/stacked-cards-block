import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';

export default function save( { attributes } ) {
    const { cardGap, cardHeight, effectStyle } = attributes;
	return (
		<div { ...useBlockProps.save( {
             className: `wp-block-create-block-stacked-cards has-effect-${ effectStyle }`,
             style: {
                 '--scb-card-gap': cardGap,
                 '--scb-card-height': cardHeight,
                 '--scb-blur-strength': effectStyle === 'scale-blur' ? attributes.blurStrength + 'px' : '0px',
                 '--scb-scale-strength': (effectStyle === 'scale-blur' || effectStyle === 'fan') ? attributes.scaleStrength : '0',
             }
        } ) }>
			<InnerBlocks.Content />
		</div>
	);
}
