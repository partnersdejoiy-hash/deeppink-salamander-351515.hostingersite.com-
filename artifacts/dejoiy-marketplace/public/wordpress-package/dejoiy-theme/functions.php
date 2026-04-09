<?php
/**
 * Dejoiy Marketplace Theme — functions.php
 * Full Elementor, Divi, Beaver Builder, WPBakery compatibility.
 * WooCommerce + WCFM + Joi AI integration.
 */

if ( ! defined( 'ABSPATH' ) ) exit;

define( 'DEJOIY_THEME_VERSION', '1.0.0' );
define( 'DEJOIY_THEME_URI',     get_template_directory_uri() );
define( 'DEJOIY_THEME_DIR',     get_template_directory() );

/* ─────────────────────────────────────────────
   1.  THEME SETUP
   ───────────────────────────────────────────── */
add_action( 'after_setup_theme', 'dejoiy_theme_setup' );
function dejoiy_theme_setup() {
    // Translation
    load_theme_textdomain( 'dejoiy', DEJOIY_THEME_DIR . '/languages' );

    // Core WordPress features
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'automatic-feed-links' );
    add_theme_support( 'html5', [ 'search-form','comment-form','comment-list','gallery','caption','style','script' ] );
    add_theme_support( 'customize-selective-refresh-widgets' );
    add_theme_support( 'responsive-embeds' );
    add_theme_support( 'wp-block-styles' );
    add_theme_support( 'align-wide' );
    add_theme_support( 'editor-styles' );
    add_theme_support( 'custom-logo', [
        'height'      => 60,
        'width'       => 200,
        'flex-width'  => true,
        'flex-height' => true,
    ]);

    // Custom background & header
    add_theme_support( 'custom-background', [ 'default-color' => 'ffffff' ] );
    add_theme_support( 'custom-header',     [ 'default-image' => '' ] );

    // WooCommerce (only if installed)
    if ( class_exists( 'WooCommerce' ) ) {
        add_theme_support( 'woocommerce' );
        add_theme_support( 'wc-product-gallery-zoom' );
        add_theme_support( 'wc-product-gallery-lightbox' );
        add_theme_support( 'wc-product-gallery-slider' );
    }

    // ── Elementor ──────────────────────────────────────
    add_theme_support( 'elementor' );

    // ── Menus ──────────────────────────────────────────
    register_nav_menus([
        'primary'   => __( 'Primary Navigation', 'dejoiy' ),
        'secondary' => __( 'Secondary Navigation', 'dejoiy' ),
        'footer'    => __( 'Footer Navigation', 'dejoiy' ),
        'mobile'    => __( 'Mobile Menu', 'dejoiy' ),
    ]);

    // Image sizes
    add_image_size( 'dejoiy-product',   480, 480, true );
    add_image_size( 'dejoiy-hero',     1440, 600, true );
    add_image_size( 'dejoiy-thumb',    360,  240, true );
    add_image_size( 'dejoiy-square',   300,  300, true );
}

/* ─────────────────────────────────────────────
   2.  ENQUEUE SCRIPTS & STYLES
   ───────────────────────────────────────────── */
add_action( 'wp_enqueue_scripts', 'dejoiy_enqueue_assets' );
function dejoiy_enqueue_assets() {
    // Google Fonts — Poppins + Inter
    wp_enqueue_style(
        'dejoiy-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap',
        [], null
    );

    // Main theme stylesheet
    wp_enqueue_style(
        'dejoiy-theme',
        DEJOIY_THEME_URI . '/style.css',
        [ 'dejoiy-fonts' ],
        DEJOIY_THEME_VERSION
    );

    // Extra theme CSS (Dejoiy components)
    wp_enqueue_style(
        'dejoiy-components',
        DEJOIY_THEME_URI . '/assets/css/dejoiy-components.css',
        [ 'dejoiy-theme' ],
        DEJOIY_THEME_VERSION
    );

    // Joi AI widget JS
    wp_enqueue_script(
        'dejoiy-joi',
        DEJOIY_THEME_URI . '/assets/js/dejoiy-joi.js',
        [], DEJOIY_THEME_VERSION, true
    );

    // Pass config to JS
    $joi_config = [
        'apiUrl'   => get_option( 'dejoiy_api_url', '' ) . '/api/ai/chat',
        'userRole' => dejoiy_get_joi_role(),
        'nonce'    => wp_create_nonce( 'dejoiy_joi_nonce' ),
    ];
    wp_localize_script( 'dejoiy-joi', 'DejoiyConfig', $joi_config );

    // Comments
    if ( is_singular() && comments_open() ) {
        wp_enqueue_script( 'comment-reply' );
    }
}

/* ─────────────────────────────────────────────
   3.  PAGE BUILDER COMPATIBILITY
   ───────────────────────────────────────────── */

// ── Elementor Pro Locations ─────────────────────────────
add_action( 'elementor/theme/register_locations', 'dejoiy_elementor_locations' );
function dejoiy_elementor_locations( $elementor_theme_manager ) {
    $elementor_theme_manager->register_all_core_location();
}

// ── Elementor: blank canvas for full-width pages ────────
add_action( 'elementor/page_templates/canvas/before_content', '__return_empty_string' );

// ── Divi Builder compatibility ──────────────────────────
add_filter( 'et_builder_post_types', function( $post_types ) {
    $post_types[] = 'product';
    return $post_types;
});

// ── Beaver Builder: allow on WooCommerce pages ──────────
add_filter( 'fl_builder_post_types', function( $post_types ) {
    $post_types[] = 'product';
    return $post_types;
});

// ── Custom CSS variables for page builders ──────────────
add_action( 'wp_head', 'dejoiy_inject_css_vars' );
function dejoiy_inject_css_vars() {
    $primary = get_option( 'dejoiy_primary_color', '#0B2D5B' );
    $accent  = get_option( 'dejoiy_accent_color',  '#F5B700' );
    $secondary = get_option( 'dejoiy_secondary_color', '#00CFFF' );
    echo "<style>
    :root {
        --dejoiy-primary:   {$primary};
        --dejoiy-accent:    {$accent};
        --dejoiy-secondary: {$secondary};
        --e-global-color-primary:   {$primary};
        --e-global-color-secondary: {$secondary};
        --e-global-color-accent:    {$accent};
    }
    </style>\n";
}

/* ─────────────────────────────────────────────
   4.  WIDGETS & SIDEBARS
   ───────────────────────────────────────────── */
add_action( 'widgets_init', 'dejoiy_register_sidebars' );
function dejoiy_register_sidebars() {
    $defaults = [
        'before_widget' => '<div id="%1$s" class="dejoiy-widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="dejoiy-widget-title">',
        'after_title'   => '</h3>',
    ];
    register_sidebar( array_merge( $defaults, [
        'name' => __( 'Main Sidebar', 'dejoiy' ),
        'id'   => 'sidebar-main',
    ]));
    register_sidebar( array_merge( $defaults, [
        'name' => __( 'Shop Sidebar', 'dejoiy' ),
        'id'   => 'sidebar-shop',
    ]));
    register_sidebar( array_merge( $defaults, [
        'name' => __( 'Footer Column 1', 'dejoiy' ),
        'id'   => 'footer-1',
    ]));
    register_sidebar( array_merge( $defaults, [
        'name' => __( 'Footer Column 2', 'dejoiy' ),
        'id'   => 'footer-2',
    ]));
    register_sidebar( array_merge( $defaults, [
        'name' => __( 'Footer Column 3', 'dejoiy' ),
        'id'   => 'footer-3',
    ]));
    register_sidebar( array_merge( $defaults, [
        'name' => __( 'Footer Column 4', 'dejoiy' ),
        'id'   => 'footer-4',
    ]));
}

/* ─────────────────────────────────────────────
   5.  WOOCOMMERCE CUSTOMIZATIONS
   ───────────────────────────────────────────── */
add_action( 'after_setup_theme', 'dejoiy_woocommerce_hooks', 20 );
function dejoiy_woocommerce_hooks() {
    if ( ! class_exists( 'WooCommerce' ) ) return;

    // Remove default WooCommerce styles (Elementor / theme handles it)
    add_filter( 'woocommerce_enqueue_styles', '__return_empty_array' );

    // Products per page
    add_filter( 'loop_shop_per_page', function() { return 24; } );

    // Product columns
    add_filter( 'loop_shop_columns', function() { return 4; } );

    // Commission note on product page
    add_action( 'woocommerce_single_product_summary', 'dejoiy_show_commission_notice', 35 );
}

function dejoiy_show_commission_notice() {
    $commission = get_option( 'dejoiy_commission', 10 );
    echo '<p class="dejoiy-commission-note" style="font-size:12px;color:#64748b;margin-top:8px;">
        ✅ Sold through Dejoiy Marketplace · ' . esc_html( $commission ) . '% platform commission
    </p>';
}

/* ─────────────────────────────────────────────
   6.  CUSTOMIZER — Live Brand Colors
   ───────────────────────────────────────────── */
add_action( 'customize_register', 'dejoiy_customizer_settings' );
function dejoiy_customizer_settings( $wp_customize ) {
    // Dejoiy Panel
    $wp_customize->add_panel( 'dejoiy_panel', [
        'title'    => 'Dejoiy Marketplace',
        'priority' => 10,
    ]);

    // Brand Colors Section
    $wp_customize->add_section( 'dejoiy_colors', [
        'title'    => __( 'Brand Colors', 'dejoiy' ),
        'panel'    => 'dejoiy_panel',
        'priority' => 10,
    ]);

    $colors = [
        'dejoiy_primary_color'   => [ 'label' => 'Primary Color',   'default' => '#0B2D5B' ],
        'dejoiy_accent_color'    => [ 'label' => 'Accent Color',    'default' => '#F5B700' ],
        'dejoiy_secondary_color' => [ 'label' => 'Secondary Color', 'default' => '#00CFFF' ],
    ];
    foreach ( $colors as $id => $args ) {
        $wp_customize->add_setting( $id, [
            'default'           => $args['default'],
            'sanitize_callback' => 'sanitize_hex_color',
            'transport'         => 'postMessage',
        ]);
        $wp_customize->add_control( new WP_Customize_Color_Control( $wp_customize, $id, [
            'label'   => __( $args['label'], 'dejoiy' ),
            'section' => 'dejoiy_colors',
        ]));
    }

    // Joi Settings Section
    $wp_customize->add_section( 'dejoiy_joi_section', [
        'title'    => __( 'Joi AI Widget', 'dejoiy' ),
        'panel'    => 'dejoiy_panel',
        'priority' => 20,
    ]);
    $wp_customize->add_setting( 'dejoiy_joi_enabled', [
        'default'           => true,
        'sanitize_callback' => 'wp_validate_boolean',
    ]);
    $wp_customize->add_control( 'dejoiy_joi_enabled', [
        'label'   => __( 'Enable Joi AI Widget', 'dejoiy' ),
        'section' => 'dejoiy_joi_section',
        'type'    => 'checkbox',
    ]);
}

/* ─────────────────────────────────────────────
   7.  ROLE DETECTION
   ───────────────────────────────────────────── */
function dejoiy_get_joi_role() {
    if ( ! is_user_logged_in() ) return 'customer';
    $user = wp_get_current_user();
    if ( in_array( 'administrator', (array) $user->roles ) )   return 'superadmin';
    if ( in_array( 'wcfm_vendor',   (array) $user->roles ) )   return 'seller';
    if ( in_array( 'seller',        (array) $user->roles ) )   return 'seller';
    if ( in_array( 'shop_manager',  (array) $user->roles ) )   return 'admin';
    return 'customer';
}

/* ─────────────────────────────────────────────
   8.  HELPFUL TEMPLATE FUNCTIONS
   ───────────────────────────────────────────── */
function dejoiy_logo() {
    if ( function_exists( 'the_custom_logo' ) && has_custom_logo() ) {
        the_custom_logo();
    } else {
        echo '<a href="' . esc_url( home_url('/') ) . '" class="dejoiy-text-logo">DEJOIY</a>';
    }
}

function dejoiy_get_primary_color() {
    return get_option( 'dejoiy_primary_color', '#0B2D5B' );
}

/* ─────────────────────────────────────────────
   9.  SECURITY & PERFORMANCE
   ───────────────────────────────────────────── */
// Remove WP version from head
remove_action( 'wp_head', 'wp_generator' );
// Disable XML-RPC
add_filter( 'xmlrpc_enabled', '__return_false' );
// Disable file editing in WP admin
if ( ! defined( 'DISALLOW_FILE_EDIT' ) ) define( 'DISALLOW_FILE_EDIT', true );
