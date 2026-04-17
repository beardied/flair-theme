<?php
/**
 * flair Theme Functions
 *
 * @package flair
 */

if ( ! defined( 'ABSPATH' ) ) exit;

define( 'FLAIR_VERSION', '2.0.0' );
define( 'FLAIR_DIR', get_template_directory() );
define( 'FLAIR_URI', get_template_directory_uri() );

function flair_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'responsive-embeds' );
    add_theme_support( 'align-wide' );
    add_theme_support( 'editor-styles' );
    add_theme_support( 'wp-block-styles' );
    add_theme_support( 'custom-logo', [
        'height'      => 80,
        'width'       => 320,
        'flex-height' => true,
        'flex-width'  => true,
    ] );
    add_theme_support( 'customize-selective-refresh-widgets' );
    add_theme_support( 'block-templates' );

    register_nav_menus( [
        'primary' => __( 'Primary Menu', 'flair' ),
        'footer'  => __( 'Footer Menu', 'flair' ),
    ] );

    add_editor_style( 'assets/css/editor.css' );
}
add_action( 'after_setup_theme', 'flair_setup' );

function flair_enqueue() {
    wp_enqueue_style( 'flair-google-fonts', 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap', [], null );
    wp_enqueue_style( 'flair-style', FLAIR_URI . '/assets/css/style.css', [], FLAIR_VERSION );
    wp_enqueue_script( 'flair-vfx', FLAIR_URI . '/assets/js/vfx.js', [], FLAIR_VERSION, true );
}
add_action( 'wp_enqueue_scripts', 'flair_enqueue' );

function flair_block_assets() {
    wp_enqueue_style( 'flair-blocks', FLAIR_URI . '/assets/css/blocks.css', [], FLAIR_VERSION );
}
add_action( 'enqueue_block_assets', 'flair_block_assets' );

function flair_block_categories( $cats ) {
    return array_merge( $cats, [ [ 'slug' => 'flair', 'title' => __( 'flair', 'flair' ), 'icon' => 'building' ] ] );
}
add_filter( 'block_categories_all', 'flair_block_categories', 10, 1 );

function flair_register_blocks() {
    $blocks = [ 'hero-text', 'service-card-v2', 'animated-counter', 'testimonial-carousel', 'logo-marquee' ];
    foreach ( $blocks as $b ) {
        register_block_type( FLAIR_DIR . '/blocks/' . $b );
    }
}
add_action( 'init', 'flair_register_blocks' );

function flair_register_patterns() {
    register_block_pattern_category( 'flair', [ 'label' => __( 'flair', 'flair' ) ] );
}
add_action( 'init', 'flair_register_patterns' );

require_once FLAIR_DIR . '/inc/customizer.php';

function flair_body_class( $classes ) {
    if ( is_front_page() ) $classes[] = 'is-front-page';
    return $classes;
}
add_filter( 'body_class', 'flair_body_class' );

function flair_customizer_css() {
    $primary = get_theme_mod( 'flair_primary_color', '#ff2d55' );
    $secondary = get_theme_mod( 'flair_secondary_color', '#ff6b35' );
    $dark = get_theme_mod( 'flair_dark_color', '#050a14' );
    ?><style>:root{--flair-primary:<?php echo esc_attr($primary); ?>;--flair-secondary:<?php echo esc_attr($secondary); ?>;--flair-dark:<?php echo esc_attr($dark); ?>;}</style><?php
}
add_action( 'wp_head', 'flair_customizer_css' );
