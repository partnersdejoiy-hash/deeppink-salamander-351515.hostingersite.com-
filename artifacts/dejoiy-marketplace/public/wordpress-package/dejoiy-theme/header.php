<!DOCTYPE html>
<html <?php language_attributes(); ?> class="no-js">
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<!-- ── Dejoiy Site Header ─────────────────────────────── -->
<header id="dejoiy-header" class="dejoiy-header" role="banner">
    <div class="dejoiy-header-inner">

        <!-- Logo -->
        <div class="dejoiy-logo">
            <?php dejoiy_logo(); ?>
        </div>

        <!-- Primary Navigation -->
        <nav class="dejoiy-nav" role="navigation" aria-label="<?php esc_attr_e( 'Primary Navigation', 'dejoiy' ); ?>">
            <?php
            if ( has_nav_menu( 'primary' ) ) {
                wp_nav_menu( [
                    'theme_location' => 'primary',
                    'menu_class'     => 'dejoiy-menu',
                    'container'      => false,
                    'fallback_cb'    => false,
                ] );
            } else {
                // Fallback nav — shown until a menu is assigned in Appearance → Menus
                $shop_url = class_exists( 'WooCommerce' ) && function_exists( 'wc_get_page_permalink' )
                    ? wc_get_page_permalink( 'shop' )
                    : home_url( '/shop' );
                $nav_items = [
                    'Marketplace'    => $shop_url,
                    'Library'        => home_url( '/library' ),
                    'Express'        => home_url( '/dejoiy-express' ),
                    'Services'       => home_url( '/services' ),
                    'Become a Seller'=> home_url( '/become-a-seller' ),
                    'Help Center'    => home_url( '/help' ),
                ];
                echo '<ul class="dj-fallback-nav">';
                foreach ( $nav_items as $label => $url ) {
                    echo '<li><a href="' . esc_url( $url ) . '">' . esc_html( $label ) . '</a></li>';
                }
                echo '</ul>';
            }
            ?>
        </nav>

        <!-- Header Actions -->
        <div class="dejoiy-header-actions">

            <?php if ( function_exists( 'WC' ) ) : ?>
                <!-- Cart icon -->
                <a href="<?php echo esc_url( function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/cart' ) ); ?>" class="dejoiy-cart-btn" aria-label="<?php esc_attr_e( 'Cart', 'dejoiy' ); ?>">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                    <?php if ( WC()->cart && WC()->cart->get_cart_contents_count() > 0 ) : ?>
                        <span class="dejoiy-cart-count"><?php echo intval( WC()->cart->get_cart_contents_count() ); ?></span>
                    <?php endif; ?>
                </a>

                <!-- Account icon -->
                <?php
                $account_url = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/my-account' );
                if ( is_user_logged_in() && function_exists( 'wc_get_account_endpoint_url' ) ) {
                    $account_url = wc_get_account_endpoint_url( 'dashboard' );
                }
                ?>
                <a href="<?php echo esc_url( $account_url ); ?>" class="dejoiy-account-btn" aria-label="<?php esc_attr_e( 'My Account', 'dejoiy' ); ?>">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                </a>
            <?php else : ?>
                <!-- Fallback account icon (no WooCommerce) -->
                <a href="<?php echo esc_url( wp_login_url() ); ?>" class="dejoiy-account-btn" aria-label="<?php esc_attr_e( 'Login', 'dejoiy' ); ?>">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                </a>
            <?php endif; ?>

            <!-- Mobile hamburger -->
            <button class="dejoiy-mobile-toggle" aria-label="<?php esc_attr_e( 'Toggle Menu', 'dejoiy' ); ?>" onclick="document.getElementById('dejoiy-header').classList.toggle('mobile-open')">
                <span></span><span></span><span></span>
            </button>

        </div><!-- /.dejoiy-header-actions -->
    </div><!-- /.dejoiy-header-inner -->
</header><!-- /#dejoiy-header -->

<!-- ── Page Content Starts ────────────────────────────── -->
<main id="dejoiy-main" class="dejoiy-main" role="main">
