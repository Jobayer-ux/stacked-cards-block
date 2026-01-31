/**
 * Wordpress dependencies
 */
import { __ } from '@wordpress/i18n';

/**
 * Templates
 */
const natural_image = {
    value: 'image',
    label: __('Natural Image', 'stacked-cards-block'),
    description: __('A custom layout with natural images', 'stacked-cards-block'),
    image: 'http://divomate.local/wp-content/uploads/2026/01/fantasy-3674014_1920-1024x724.jpg',
    content: `<!-- wp:create-block/stacked-cards {"setupCompleted":true} -->
<div class="wp-block-create-block-stacked-cards has-effect-stack" style="--scb-card-gap:20px;--scb-card-height:400px;--scb-blur-strength:0px;--scb-scale-strength:0"><!-- wp:group {"className":"scb-card","layout":{"type":"constrained"}} -->
<div class="wp-block-group scb-card"><!-- wp:image {"id":560,"sizeSlug":"large","linkDestination":"none","align":"center"} -->
<figure class="wp-block-image aligncenter size-large"><img src="http://divomate.local/wp-content/uploads/2026/01/fantasy-3674014_1920-1024x724.jpg" alt="" class="wp-image-560"/></figure>
<!-- /wp:image --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"scb-card","layout":{"type":"constrained"}} -->
<div class="wp-block-group scb-card"><!-- wp:image {"id":561,"sizeSlug":"large","linkDestination":"none","align":"center"} -->
<figure class="wp-block-image aligncenter size-large"><img src="http://divomate.local/wp-content/uploads/2026/01/duck-7406987_1920-1024x683.jpg" alt="" class="wp-image-561"/></figure>
<!-- /wp:image --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"scb-card","layout":{"type":"constrained"}} -->
<div class="wp-block-group scb-card"><!-- wp:image {"id":562,"sizeSlug":"large","linkDestination":"none","align":"center"} -->
<figure class="wp-block-image aligncenter size-large"><img src="http://divomate.local/wp-content/uploads/2026/01/ai-generated-8253325_1920-1-1024x574.png" alt="" class="wp-image-562"/></figure>
<!-- /wp:image --></div>
<!-- /wp:group --></div>
<!-- /wp:create-block/stacked-cards -->`
};

export default natural_image;