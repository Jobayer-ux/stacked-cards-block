/**
 * Wordpress dependencies
 */
import { __ } from '@wordpress/i18n';

/**
 * Templates
 */
const cta = {
    value: 'cta',
    label: __('Call to Action', 'stacked-cards-block'),
    description: __('A custom layout with natural images', 'stacked-cards-block'),
    image: 'http://divomate.local/wp-content/uploads/2026/01/fantasy-3674014_1920.jpg',
    content: `<!-- wp:create-block/stacked-cards {"effectStyle":"scale-blur","setupCompleted":true} -->
<div class="wp-block-create-block-stacked-cards has-effect-scale-blur" style="--scb-card-gap:20px;--scb-card-height:400px;--scb-blur-strength:5px;--scb-scale-strength:0.05"><!-- wp:group {"className":"scb-card","layout":{"type":"constrained"}} -->
<div class="wp-block-group scb-card"><!-- wp:group {"align":"full","style":{"background":{"backgroundImage":{"url":"http://divomate.local/wp-content/uploads/2026/01/fantasy-3674014_1920.jpg","id":560,"source":"file","title":"fantasy-3674014_1920"},"backgroundSize":"cover","backgroundPosition":"50% 50%"},"spacing":{"padding":{"top":"6rem","bottom":"6rem","left":"1rem","right":"1rem"},"margin":{"top":"0px","bottom":"0px"},"blockGap":"0px"},"color":{"background":"#fefefe"}},"layout":{"type":"constrained","contentSize":"1200px","wideSize":"1200px"}} -->
<div class="wp-block-group alignfull has-background" style="background-color:#fefefe;margin-top:0px;margin-bottom:0px;padding-top:6rem;padding-right:1rem;padding-bottom:6rem;padding-left:1rem"><!-- wp:heading {"textAlign":"center","style":{"color":{"text":"#0a0d11"},"elements":{"link":{"color":{"text":"#0a0d11"}}},"typography":{"lineHeight":"1.2","fontSize":"3rem","fontStyle":"normal","fontWeight":"600"}},"fontFamily":"inter"} -->
<h2 class="wp-block-heading has-text-align-center has-text-color has-link-color has-inter-font-family" style="color:#0a0d11;font-size:3rem;font-style:normal;font-weight:600;line-height:1.2">Limitless Designs</h2>
<!-- /wp:heading -->

<!-- wp:group {"layout":{"type":"constrained","contentSize":"600px"}} -->
<div class="wp-block-group"><!-- wp:paragraph {"align":"center","style":{"color":{"text":"#4b4757"},"elements":{"link":{"color":{"text":"#4b4757"}}},"typography":{"lineHeight":1.4,"fontSize":"1rem","fontStyle":"normal","fontWeight":"400"},"spacing":{"padding":{"top":"1rem","bottom":"2.5rem","left":"0px","right":"0px"},"margin":{"top":"0px","bottom":"0px","left":"0px","right":"0px"}}},"fontFamily":"inter"} -->
<p class="has-text-align-center has-text-color has-link-color has-inter-font-family" style="color:#4b4757;margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;padding-top:1rem;padding-right:0px;padding-bottom:2.5rem;padding-left:0px;font-size:1rem;font-style:normal;font-weight:400;line-height:1.4">Experience the freedom of unlimited designs that match your vision, offering you limitless creative solutions and top-notch quality.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:buttons {"style":{"spacing":{"blockGap":{"top":"0px","left":"0px"},"margin":{"top":"0px","bottom":"0px"},"padding":{"top":"0px","bottom":"0px","left":"0px","right":"0px"}}},"layout":{"type":"flex","justifyContent":"center","flexWrap":"nowrap"}} -->
<div class="wp-block-buttons" style="margin-top:0px;margin-bottom:0px;padding-top:0px;padding-right:0px;padding-bottom:0px;padding-left:0px"><!-- wp:button {"style":{"color":{"gradient":"linear-gradient(180deg,rgb(96,48,255) 0%,rgb(114,81,223) 100%)","text":"#ffffff"},"spacing":{"padding":{"left":"2rem","right":"2rem","top":"1rem","bottom":"1rem"}},"typography":{"fontSize":"1rem","lineHeight":1.4,"fontStyle":"normal","fontWeight":"400"},"shadow":"var:preset|shadow|md","elements":{"link":{"color":{"text":"#ffffff"}}},"border":{"radius":{"topLeft":"5px","topRight":"5px","bottomLeft":"5px","bottomRight":"5px"}}},"fontFamily":"inter"} -->
<div class="wp-block-button"><a class="wp-block-button__link has-text-color has-background has-link-color has-inter-font-family has-custom-font-size wp-element-button" style="border-top-left-radius:5px;border-top-right-radius:5px;border-bottom-left-radius:5px;border-bottom-right-radius:5px;color:#ffffff;background:linear-gradient(180deg,rgb(96,48,255) 0%,rgb(114,81,223) 100%);padding-top:1rem;padding-right:2rem;padding-bottom:1rem;padding-left:2rem;box-shadow:var(--wp--preset--shadow--md);font-size:1rem;font-style:normal;font-weight:400;line-height:1.4">Boo A Free Call</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"scb-card","layout":{"type":"constrained"}} -->
<div class="wp-block-group scb-card"><!-- wp:group {"align":"full","style":{"background":{"backgroundImage":{"url":"http://divomate.local/wp-content/uploads/2026/01/ai-generated-8253325_1920-1.png","id":562,"source":"file","title":"ai-generated-8253325_1920"},"backgroundSize":"cover","backgroundPosition":"50% 50%"},"spacing":{"padding":{"top":"6rem","bottom":"6rem","left":"1rem","right":"1rem"},"margin":{"top":"0px","bottom":"0px"},"blockGap":"0px"},"color":{"background":"#fefefe"}},"layout":{"type":"constrained","contentSize":"1200px","wideSize":"1200px"}} -->
<div class="wp-block-group alignfull has-background" style="background-color:#fefefe;margin-top:0px;margin-bottom:0px;padding-top:6rem;padding-right:1rem;padding-bottom:6rem;padding-left:1rem"><!-- wp:heading {"textAlign":"center","style":{"color":{"text":"#0a0d11"},"elements":{"link":{"color":{"text":"#0a0d11"}}},"typography":{"lineHeight":"1.2","fontSize":"3rem","fontStyle":"normal","fontWeight":"600"}},"fontFamily":"inter"} -->
<h2 class="wp-block-heading has-text-align-center has-text-color has-link-color has-inter-font-family" style="color:#0a0d11;font-size:3rem;font-style:normal;font-weight:600;line-height:1.2">Limitless Designs</h2>
<!-- /wp:heading -->

<!-- wp:group {"layout":{"type":"constrained","contentSize":"600px"}} -->
<div class="wp-block-group"><!-- wp:paragraph {"align":"center","style":{"color":{"text":"#4b4757"},"elements":{"link":{"color":{"text":"#4b4757"}}},"typography":{"lineHeight":1.4,"fontSize":"1rem","fontStyle":"normal","fontWeight":"400"},"spacing":{"padding":{"top":"1rem","bottom":"2.5rem","left":"0px","right":"0px"},"margin":{"top":"0px","bottom":"0px","left":"0px","right":"0px"}}},"fontFamily":"inter"} -->
<p class="has-text-align-center has-text-color has-link-color has-inter-font-family" style="color:#4b4757;margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;padding-top:1rem;padding-right:0px;padding-bottom:2.5rem;padding-left:0px;font-size:1rem;font-style:normal;font-weight:400;line-height:1.4">Experience the freedom of unlimited designs that match your vision, offering you limitless creative solutions and top-notch quality.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:buttons {"style":{"spacing":{"blockGap":{"top":"0px","left":"0px"},"margin":{"top":"0px","bottom":"0px"},"padding":{"top":"0px","bottom":"0px","left":"0px","right":"0px"}}},"layout":{"type":"flex","justifyContent":"center","flexWrap":"nowrap"}} -->
<div class="wp-block-buttons" style="margin-top:0px;margin-bottom:0px;padding-top:0px;padding-right:0px;padding-bottom:0px;padding-left:0px"><!-- wp:button {"style":{"color":{"gradient":"linear-gradient(180deg,rgb(96,48,255) 0%,rgb(114,81,223) 100%)","text":"#ffffff"},"spacing":{"padding":{"left":"2rem","right":"2rem","top":"1rem","bottom":"1rem"}},"typography":{"fontSize":"1rem","lineHeight":1.4,"fontStyle":"normal","fontWeight":"400"},"shadow":"var:preset|shadow|md","elements":{"link":{"color":{"text":"#ffffff"}}},"border":{"radius":{"topLeft":"5px","topRight":"5px","bottomLeft":"5px","bottomRight":"5px"}}},"fontFamily":"inter"} -->
<div class="wp-block-button"><a class="wp-block-button__link has-text-color has-background has-link-color has-inter-font-family has-custom-font-size wp-element-button" style="border-top-left-radius:5px;border-top-right-radius:5px;border-bottom-left-radius:5px;border-bottom-right-radius:5px;color:#ffffff;background:linear-gradient(180deg,rgb(96,48,255) 0%,rgb(114,81,223) 100%);padding-top:1rem;padding-right:2rem;padding-bottom:1rem;padding-left:2rem;box-shadow:var(--wp--preset--shadow--md);font-size:1rem;font-style:normal;font-weight:400;line-height:1.4">Boo A Free Call</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"scb-card","layout":{"type":"constrained"}} -->
<div class="wp-block-group scb-card"><!-- wp:group {"align":"full","style":{"background":{"backgroundImage":{"url":"http://divomate.local/wp-content/uploads/2026/01/duck-7406987_1920.jpg","id":561,"source":"file","title":"duck-7406987_1920"},"backgroundSize":"cover","backgroundPosition":"50% 50%"},"spacing":{"padding":{"top":"6rem","bottom":"6rem","left":"1rem","right":"1rem"},"margin":{"top":"0px","bottom":"0px"},"blockGap":"0px"},"color":{"background":"#fefefe"}},"layout":{"type":"constrained","contentSize":"1200px","wideSize":"1200px"}} -->
<div class="wp-block-group alignfull has-background" style="background-color:#fefefe;margin-top:0px;margin-bottom:0px;padding-top:6rem;padding-right:1rem;padding-bottom:6rem;padding-left:1rem"><!-- wp:heading {"textAlign":"center","style":{"color":{"text":"#0a0d11"},"elements":{"link":{"color":{"text":"#0a0d11"}}},"typography":{"lineHeight":"1.2","fontSize":"3rem","fontStyle":"normal","fontWeight":"600"}},"fontFamily":"inter"} -->
<h2 class="wp-block-heading has-text-align-center has-text-color has-link-color has-inter-font-family" style="color:#0a0d11;font-size:3rem;font-style:normal;font-weight:600;line-height:1.2">Limitless Designs</h2>
<!-- /wp:heading -->

<!-- wp:group {"layout":{"type":"constrained","contentSize":"600px"}} -->
<div class="wp-block-group"><!-- wp:paragraph {"align":"center","style":{"color":{"text":"#4b4757"},"elements":{"link":{"color":{"text":"#4b4757"}}},"typography":{"lineHeight":1.4,"fontSize":"1rem","fontStyle":"normal","fontWeight":"400"},"spacing":{"padding":{"top":"1rem","bottom":"2.5rem","left":"0px","right":"0px"},"margin":{"top":"0px","bottom":"0px","left":"0px","right":"0px"}}},"fontFamily":"inter"} -->
<p class="has-text-align-center has-text-color has-link-color has-inter-font-family" style="color:#4b4757;margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;padding-top:1rem;padding-right:0px;padding-bottom:2.5rem;padding-left:0px;font-size:1rem;font-style:normal;font-weight:400;line-height:1.4">Experience the freedom of unlimited designs that match your vision, offering you limitless creative solutions and top-notch quality.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:buttons {"style":{"spacing":{"blockGap":{"top":"0px","left":"0px"},"margin":{"top":"0px","bottom":"0px"},"padding":{"top":"0px","bottom":"0px","left":"0px","right":"0px"}}},"layout":{"type":"flex","justifyContent":"center","flexWrap":"nowrap"}} -->
<div class="wp-block-buttons" style="margin-top:0px;margin-bottom:0px;padding-top:0px;padding-right:0px;padding-bottom:0px;padding-left:0px"><!-- wp:button {"style":{"color":{"gradient":"linear-gradient(180deg,rgb(96,48,255) 0%,rgb(114,81,223) 100%)","text":"#ffffff"},"spacing":{"padding":{"left":"2rem","right":"2rem","top":"1rem","bottom":"1rem"}},"typography":{"fontSize":"1rem","lineHeight":1.4,"fontStyle":"normal","fontWeight":"400"},"shadow":"var:preset|shadow|md","elements":{"link":{"color":{"text":"#ffffff"}}},"border":{"radius":{"topLeft":"5px","topRight":"5px","bottomLeft":"5px","bottomRight":"5px"}}},"fontFamily":"inter"} -->
<div class="wp-block-button"><a class="wp-block-button__link has-text-color has-background has-link-color has-inter-font-family has-custom-font-size wp-element-button" style="border-top-left-radius:5px;border-top-right-radius:5px;border-bottom-left-radius:5px;border-bottom-right-radius:5px;color:#ffffff;background:linear-gradient(180deg,rgb(96,48,255) 0%,rgb(114,81,223) 100%);padding-top:1rem;padding-right:2rem;padding-bottom:1rem;padding-left:2rem;box-shadow:var(--wp--preset--shadow--md);font-size:1rem;font-style:normal;font-weight:400;line-height:1.4">Boo A Free Call</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"scb-card","layout":{"type":"constrained"}} -->
<div class="wp-block-group scb-card"><!-- wp:group {"align":"full","style":{"background":{"backgroundImage":{"url":"http://divomate.local/wp-content/uploads/2026/01/forest-1072828_1280.jpg","id":77,"source":"file","title":"forest-1072828_1280"},"backgroundSize":"cover","backgroundPosition":"50% 50%"},"spacing":{"padding":{"top":"6rem","bottom":"6rem","left":"1rem","right":"1rem"},"margin":{"top":"0px","bottom":"0px"},"blockGap":"0px"},"color":{"background":"#fefefe"}},"layout":{"type":"constrained","contentSize":"1200px","wideSize":"1200px"}} -->
<div class="wp-block-group alignfull has-background" style="background-color:#fefefe;margin-top:0px;margin-bottom:0px;padding-top:6rem;padding-right:1rem;padding-bottom:6rem;padding-left:1rem"><!-- wp:heading {"textAlign":"center","style":{"color":{"text":"#0a0d11"},"elements":{"link":{"color":{"text":"#0a0d11"}}},"typography":{"lineHeight":"1.2","fontSize":"3rem","fontStyle":"normal","fontWeight":"600"}},"fontFamily":"inter"} -->
<h2 class="wp-block-heading has-text-align-center has-text-color has-link-color has-inter-font-family" style="color:#0a0d11;font-size:3rem;font-style:normal;font-weight:600;line-height:1.2">Limitless Designs</h2>
<!-- /wp:heading -->

<!-- wp:group {"layout":{"type":"constrained","contentSize":"600px"}} -->
<div class="wp-block-group"><!-- wp:paragraph {"align":"center","style":{"color":{"text":"#4b4757"},"elements":{"link":{"color":{"text":"#4b4757"}}},"typography":{"lineHeight":1.4,"fontSize":"1rem","fontStyle":"normal","fontWeight":"400"},"spacing":{"padding":{"top":"1rem","bottom":"2.5rem","left":"0px","right":"0px"},"margin":{"top":"0px","bottom":"0px","left":"0px","right":"0px"}}},"fontFamily":"inter"} -->
<p class="has-text-align-center has-text-color has-link-color has-inter-font-family" style="color:#4b4757;margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;padding-top:1rem;padding-right:0px;padding-bottom:2.5rem;padding-left:0px;font-size:1rem;font-style:normal;font-weight:400;line-height:1.4">Experience the freedom of unlimited designs that match your vision, offering you limitless creative solutions and top-notch quality.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:buttons {"style":{"spacing":{"blockGap":{"top":"0px","left":"0px"},"margin":{"top":"0px","bottom":"0px"},"padding":{"top":"0px","bottom":"0px","left":"0px","right":"0px"}}},"layout":{"type":"flex","justifyContent":"center","flexWrap":"nowrap"}} -->
<div class="wp-block-buttons" style="margin-top:0px;margin-bottom:0px;padding-top:0px;padding-right:0px;padding-bottom:0px;padding-left:0px"><!-- wp:button {"style":{"color":{"gradient":"linear-gradient(180deg,rgb(96,48,255) 0%,rgb(114,81,223) 100%)","text":"#ffffff"},"spacing":{"padding":{"left":"2rem","right":"2rem","top":"1rem","bottom":"1rem"}},"typography":{"fontSize":"1rem","lineHeight":1.4,"fontStyle":"normal","fontWeight":"400"},"shadow":"var:preset|shadow|md","elements":{"link":{"color":{"text":"#ffffff"}}},"border":{"radius":{"topLeft":"5px","topRight":"5px","bottomLeft":"5px","bottomRight":"5px"}}},"fontFamily":"inter"} -->
<div class="wp-block-button"><a class="wp-block-button__link has-text-color has-background has-link-color has-inter-font-family has-custom-font-size wp-element-button" style="border-top-left-radius:5px;border-top-right-radius:5px;border-bottom-left-radius:5px;border-bottom-right-radius:5px;color:#ffffff;background:linear-gradient(180deg,rgb(96,48,255) 0%,rgb(114,81,223) 100%);padding-top:1rem;padding-right:2rem;padding-bottom:1rem;padding-left:2rem;box-shadow:var(--wp--preset--shadow--md);font-size:1rem;font-style:normal;font-weight:400;line-height:1.4">Boo A Free Call</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:create-block/stacked-cards -->`
};

export default cta;