<?php
/**
 * @package flair
 */
if ( ! defined( 'ABSPATH' ) ) exit;

function flair_customize_register( $wp_customize ) {
    $wp_customize->add_section( 'flair_brand', [ 'title' => __( 'flair Brand', 'flair' ), 'priority' => 20 ] );

    $wp_customize->add_setting( 'flair_primary_color', [ 'default' => '#ff2d55', 'sanitize_callback' => 'sanitize_hex_color', 'transport' => 'refresh' ] );
    $wp_customize->add_control( new WP_Customize_Color_Control( $wp_customize, 'flair_primary_color', [ 'label' => __( 'Primary Accent', 'flair' ), 'section' => 'flair_brand' ] ) );

    $wp_customize->add_setting( 'flair_secondary_color', [ 'default' => '#ff6b35', 'sanitize_callback' => 'sanitize_hex_color', 'transport' => 'refresh' ] );
    $wp_customize->add_control( new WP_Customize_Color_Control( $wp_customize, 'flair_secondary_color', [ 'label' => __( 'Secondary Accent', 'flair' ), 'section' => 'flair_brand' ] ) );

    $wp_customize->add_setting( 'flair_dark_color', [ 'default' => '#050a14', 'sanitize_callback' => 'sanitize_hex_color', 'transport' => 'refresh' ] );
    $wp_customize->add_control( new WP_Customize_Color_Control( $wp_customize, 'flair_dark_color', [ 'label' => __( 'Dark Base', 'flair' ), 'section' => 'flair_brand' ] ) );

    $wp_customize->add_section( 'flair_contact', [ 'title' => __( 'flair Contact', 'flair' ), 'priority' => 30 ] );
    $wp_customize->add_setting( 'flair_phone', [ 'default' => '020 7998 9005', 'sanitize_callback' => 'sanitize_text_field' ] );
    $wp_customize->add_control( 'flair_phone', [ 'label' => __( 'Phone', 'flair' ), 'section' => 'flair_contact', 'type' => 'text' ] );
    $wp_customize->add_setting( 'flair_email', [ 'default' => 'info@flairfacilities.co.uk', 'sanitize_callback' => 'sanitize_email' ] );
    $wp_customize->add_control( 'flair_email', [ 'label' => __( 'Email', 'flair' ), 'section' => 'flair_contact', 'type' => 'email' ] );
}
add_action( 'customize_register', 'flair_customize_register' );
