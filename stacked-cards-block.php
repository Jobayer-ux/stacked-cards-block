<?php
/**
 * Plugin Name: Stacked Cards Block
 * Description: A custom Gutenberg block to display stacking cards with scroll animations.
 * Version: 1.0.0
 * Author: jobayer
 * License: GPL-2.0-or-later
 * Text Domain: stacked-cards-block
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function scb_stacked_cards_block_init() {
	register_block_type( __DIR__ . '/build' );
}
add_action( 'init', 'scb_stacked_cards_block_init' );
