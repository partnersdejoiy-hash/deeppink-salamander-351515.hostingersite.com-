<?php
/**
 * Plugin Name: Dejoiy Marketplace Integration
 * Plugin URI:  https://dejoiy.com
 * Description: Connects WordPress + WooCommerce + WCFM to the Dejoiy Marketplace platform. Enables Joi AI assistant, role-based access, product sync, seller sync, and Dejoiy branding across your WordPress site.
 * Version:     1.0.0
 * Author:      Dejoiy Team
 * Author URI:  https://dejoiy.com
 * License:     GPL-2.0-or-later
 * Text Domain: dejoiy
 * Requires at least: 6.0
 * Requires PHP: 8.0
 * WC requires at least: 7.0
 * WCFM requires: WCFM Marketplace
 */

if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

define( 'DEJOIY_VERSION',     '1.0.0' );
define( 'DEJOIY_PLUGIN_DIR',  plugin_dir_path( __FILE__ ) );
define( 'DEJOIY_PLUGIN_URL',  plugin_dir_url( __FILE__ ) );
define( 'DEJOIY_API_URL',     get_option( 'dejoiy_api_url', 'https://your-dejoiy-api.com' ) );
define( 'DEJOIY_OPENAI_KEY',  get_option( 'dejoiy_openai_key', '' ) );

/* ─────────────────────────────────────────────
   1.  ADMIN SETTINGS PAGE
   ───────────────────────────────────────────── */
add_action( 'admin_menu', 'dejoiy_admin_menu' );
function dejoiy_admin_menu() {
    add_menu_page(
        'Dejoiy Settings', 'Dejoiy', 'manage_options',
        'dejoiy-settings', 'dejoiy_settings_page',
        'dashicons-store', 56
    );
}

function dejoiy_settings_page() {
    if ( isset( $_POST['dejoiy_save'] ) ) {
        check_admin_referer( 'dejoiy_settings_nonce' );
        update_option( 'dejoiy_api_url',    sanitize_url( $_POST['dejoiy_api_url'] ) );
        update_option( 'dejoiy_openai_key', sanitize_text_field( $_POST['dejoiy_openai_key'] ) );
        update_option( 'dejoiy_commission', floatval( $_POST['dejoiy_commission'] ) );
        update_option( 'dejoiy_joi_enabled', isset( $_POST['dejoiy_joi_enabled'] ) ? 1 : 0 );
        echo '<div class="notice notice-success"><p>Settings saved!</p></div>';
    }
    $api_url    = get_option( 'dejoiy_api_url', '' );
    $openai_key = get_option( 'dejoiy_openai_key', '' );
    $commission = get_option( 'dejoiy_commission', 10 );
    $joi_on     = get_option( 'dejoiy_joi_enabled', 1 );
    ?>
    <div class="wrap">
        <h1 style="font-family:sans-serif;">&#128994; Dejoiy Marketplace Settings</h1>
        <form method="post">
            <?php wp_nonce_field( 'dejoiy_settings_nonce' ); ?>
            <table class="form-table">
                <tr>
                    <th>Dejoiy API URL</th>
                    <td><input type="url" name="dejoiy_api_url" value="<?php echo esc_attr($api_url); ?>" class="regular-text" placeholder="https://your-dejoiy-api.com" /></td>
                </tr>
                <tr>
                    <th>OpenAI API Key (for Joi AI)</th>
                    <td><input type="password" name="dejoiy_openai_key" value="<?php echo esc_attr($openai_key); ?>" class="regular-text" /></td>
                </tr>
                <tr>
                    <th>Commission Rate (%)</th>
                    <td><input type="number" name="dejoiy_commission" value="<?php echo esc_attr($commission); ?>" min="1" max="100" step="0.5" /></td>
                </tr>
                <tr>
                    <th>Enable Joi AI Widget</th>
                    <td><input type="checkbox" name="dejoiy_joi_enabled" <?php checked($joi_on, 1); ?> /></td>
                </tr>
            </table>
            <p class="submit"><input type="submit" name="dejoiy_save" class="button button-primary" value="Save Dejoiy Settings" /></p>
        </form>
    </div>
    <?php
}

/* ─────────────────────────────────────────────
   2.  JOI AI WIDGET — INJECTED ON ALL PAGES
   ───────────────────────────────────────────── */
add_action( 'wp_footer', 'dejoiy_render_joi_widget' );
function dejoiy_render_joi_widget() {
    if ( ! get_option( 'dejoiy_joi_enabled', 1 ) ) return;

    $role = dejoiy_detect_user_role();
    $api  = esc_js( trailingslashit( DEJOIY_API_URL ) . 'api/ai/chat' );
    ?>
    <style>
    #dejoiy-joi-widget { position:fixed; bottom:24px; right:24px; z-index:99999; font-family:system-ui,sans-serif; }
    #dejoiy-joi-ball {
        width:64px; height:64px; border-radius:50%; cursor:pointer; border:none; outline:none;
        background:radial-gradient(circle at 35% 30%, #4de8ff 0%, #00CFFF 30%, #0B2D5B 75%, #071a36 100%);
        box-shadow:0 8px 32px rgba(0,207,255,0.5);
        animation: joi-float 3s ease-in-out infinite;
        position:relative; display:flex; align-items:center; justify-content:center;
    }
    @keyframes joi-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    #dejoiy-joi-window {
        display:none; flex-direction:column; width:340px; max-height:500px;
        background:#fff; border-radius:16px; box-shadow:0 12px 48px rgba(11,45,91,.22);
        margin-bottom:12px; overflow:hidden;
    }
    #dejoiy-joi-window.open { display:flex; }
    .joi-header {
        background:linear-gradient(135deg,#0B2D5B,#1a4a8a); color:#fff;
        padding:12px 16px; display:flex; align-items:center; gap:12px;
    }
    .joi-header h3 { margin:0; font-size:15px; font-weight:600; }
    .joi-header p  { margin:0; font-size:11px; opacity:.75; }
    .joi-close { margin-left:auto; background:none; border:none; color:#fff; cursor:pointer; font-size:20px; line-height:1; }
    .joi-messages { flex:1; overflow-y:auto; padding:16px; background:#f8fafc; display:flex; flex-direction:column; gap:12px; }
    .joi-msg { max-width:80%; padding:10px 14px; border-radius:16px; font-size:13px; line-height:1.5; }
    .joi-msg.joi   { background:#fff; border:1px solid #e2e8f0; border-radius:16px 16px 16px 4px; }
    .joi-msg.user  { background:#0B2D5B; color:#fff; border-radius:16px 16px 4px 16px; align-self:flex-end; }
    .joi-input-row { display:flex; gap:8px; padding:12px; background:#fff; border-top:1px solid #f1f5f9; }
    .joi-input { flex:1; border:1px solid #e2e8f0; border-radius:24px; padding:8px 14px; font-size:13px; outline:none; }
    .joi-send  { background:#0B2D5B; color:#fff; border:none; border-radius:50%; width:36px; height:36px; cursor:pointer; font-size:16px; }
    .joi-badge { font-size:10px; background:rgba(245,183,0,.2); color:#F5B700; padding:2px 8px; border-radius:20px; margin-left:auto; font-weight:700; }
    </style>

    <div id="dejoiy-joi-widget">
        <div id="dejoiy-joi-window">
            <div class="joi-header">
                <div style="width:36px;height:36px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#4de8ff 0%,#00CFFF 30%,#0B2D5B 75%,#071a36 100%)"></div>
                <div>
                    <h3>Joi ✨ <span class="joi-badge"><?php echo esc_html(ucfirst($role)); ?></span></h3>
                    <p>🟢 Online · Powered by Joy!</p>
                </div>
                <button class="joi-close" onclick="dejoiyJoiToggle()">×</button>
            </div>
            <div class="joi-messages" id="dejoiy-joi-messages">
                <div class="joi-msg joi">Hi there! I'm Joi 💙 I'm here to help you find amazing products and make your Dejoiy experience joyful! What can I do for you? ✨</div>
            </div>
            <div class="joi-input-row">
                <input class="joi-input" id="dejoiy-joi-input" type="text" placeholder="Ask Joi anything..." onkeydown="if(event.key==='Enter') dejoiyJoiSend()" />
                <button class="joi-send" onclick="dejoiyJoiSend()">➤</button>
            </div>
        </div>
        <button id="dejoiy-joi-ball" onclick="dejoiyJoiToggle()">
            <svg width="40" height="24" viewBox="0 0 40 24" style="margin-top:4px">
                <ellipse cx="14" cy="12" rx="5" ry="5" fill="white"/>
                <ellipse cx="26" cy="12" rx="5" ry="5" fill="white"/>
                <ellipse cx="14" cy="12" rx="3" ry="3" fill="#0B2D5B"/>
                <ellipse cx="26" cy="12" rx="3" ry="3" fill="#0B2D5B"/>
                <path d="M 12 18 Q 20 24 28 18" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            </svg>
        </button>
    </div>

    <script>
    var dejoiyJoiOpen = false;
    var dejoiyJoiSession = null;
    var dejoiyJoiRole = '<?php echo esc_js($role); ?>';
    var dejoiyJoiApi  = '<?php echo $api; ?>';

    function dejoiyJoiToggle() {
        dejoiyJoiOpen = !dejoiyJoiOpen;
        document.getElementById('dejoiy-joi-window').className = dejoiyJoiOpen ? 'open' : '';
        if (dejoiyJoiOpen) document.getElementById('dejoiy-joi-input').focus();
    }

    function dejoiyJoiAppend(role, text) {
        var box = document.getElementById('dejoiy-joi-messages');
        var d = document.createElement('div');
        d.className = 'joi-msg ' + role;
        d.textContent = text;
        box.appendChild(d);
        box.scrollTop = box.scrollHeight;
    }

    function dejoiyJoiSend() {
        var inp = document.getElementById('dejoiy-joi-input');
        var msg = inp.value.trim();
        if (!msg) return;
        inp.value = '';
        dejoiyJoiAppend('user', msg);
        fetch(dejoiyJoiApi, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: msg, sessionId: dejoiyJoiSession, userRole: dejoiyJoiRole })
        })
        .then(r => r.json())
        .then(d => {
            dejoiyJoiSession = d.sessionId;
            dejoiyJoiAppend('joi', d.reply || 'Something went wrong. Try again! 💙');
        })
        .catch(() => dejoiyJoiAppend('joi', 'Oops! Connection issue. Try again 💙'));
    }
    </script>
    <?php
}

/* ─────────────────────────────────────────────
   3.  ROLE DETECTION (WooCommerce + WCFM aware)
   ───────────────────────────────────────────── */
function dejoiy_detect_user_role() {
    if ( ! is_user_logged_in() ) return 'customer';
    $user = wp_get_current_user();
    // Super Admin
    if ( in_array( 'administrator', $user->roles ) ) return 'superadmin';
    // WCFM Vendor/Seller
    if ( in_array( 'wcfm_vendor', $user->roles ) || in_array( 'seller', $user->roles ) ) return 'seller';
    // Shop Manager
    if ( in_array( 'shop_manager', $user->roles ) ) return 'admin';
    return 'customer';
}

/* ─────────────────────────────────────────────
   4.  WOOCOMMERCE PRODUCT SYNC (REST API bridge)
   ───────────────────────────────────────────── */
add_action( 'rest_api_init', 'dejoiy_register_rest_routes' );
function dejoiy_register_rest_routes() {
    register_rest_route( 'dejoiy/v1', '/products', [
        'methods'  => 'GET',
        'callback' => 'dejoiy_get_products',
        'permission_callback' => '__return_true',
    ]);
    register_rest_route( 'dejoiy/v1', '/sellers', [
        'methods'  => 'GET',
        'callback' => 'dejoiy_get_sellers',
        'permission_callback' => '__return_true',
    ]);
    register_rest_route( 'dejoiy/v1', '/orders', [
        'methods'  => 'GET',
        'callback' => 'dejoiy_get_orders',
        'permission_callback' => 'dejoiy_check_admin',
    ]);
    register_rest_route( 'dejoiy/v1', '/sync-product', [
        'methods'  => 'POST',
        'callback' => 'dejoiy_sync_product',
        'permission_callback' => 'dejoiy_check_admin',
    ]);
}

function dejoiy_check_admin( $request ) {
    return current_user_can( 'manage_woocommerce' );
}

// Get all published WooCommerce products
function dejoiy_get_products( $request ) {
    $args = [
        'post_type'   => 'product',
        'post_status' => 'publish',
        'numberposts' => isset($request['per_page']) ? intval($request['per_page']) : 50,
        'paged'       => isset($request['page']) ? intval($request['page']) : 1,
    ];
    $products = get_posts($args);
    $result   = [];
    foreach ( $products as $post ) {
        $wc_product = wc_get_product($post->ID);
        if ( !$wc_product ) continue;
        $result[] = [
            'id'          => $wc_product->get_id(),
            'name'        => $wc_product->get_name(),
            'description' => wp_strip_all_tags($wc_product->get_short_description()),
            'price'       => $wc_product->get_price(),
            'regular_price' => $wc_product->get_regular_price(),
            'sale_price'  => $wc_product->get_sale_price(),
            'sku'         => $wc_product->get_sku(),
            'stock'       => $wc_product->get_stock_quantity(),
            'category'    => implode(', ', wp_list_pluck(get_the_terms($post->ID, 'product_cat') ?: [], 'name')),
            'image'       => wp_get_attachment_url($wc_product->get_image_id()),
            'url'         => get_permalink($post->ID),
            'seller_id'   => get_post_meta($post->ID, '_wcfm_product_author', true),
        ];
    }
    return rest_ensure_response($result);
}

// Get WCFM sellers / WooCommerce vendors
function dejoiy_get_sellers( $request ) {
    $result = [];
    // WCFM vendors
    if ( class_exists('WCFMmp') ) {
        global $WCFM, $WCFMmp;
        $vendors = get_users(['role' => 'wcfm_vendor']);
        foreach ($vendors as $v) {
            $store_name  = get_user_meta($v->ID, 'wcfmmp_profile_settings', true);
            $store_label = is_array($store_name) && isset($store_name['store_name']) ? $store_name['store_name'] : $v->display_name;
            $result[] = [
                'id'         => $v->ID,
                'name'       => $store_label,
                'email'      => $v->user_email,
                'products'   => count_user_posts($v->ID, 'product'),
                'registered' => $v->user_registered,
            ];
        }
    } else {
        // Fallback: shop managers / authors
        $users = get_users(['role__in' => ['shop_manager', 'seller', 'author']]);
        foreach ($users as $u) {
            $result[] = [
                'id'    => $u->ID,
                'name'  => $u->display_name,
                'email' => $u->user_email,
            ];
        }
    }
    return rest_ensure_response($result);
}

// Get recent WooCommerce orders
function dejoiy_get_orders( $request ) {
    if ( ! class_exists('WooCommerce') ) return rest_ensure_response([]);
    $orders = wc_get_orders([
        'limit'  => isset($request['per_page']) ? intval($request['per_page']) : 20,
        'status' => ['pending', 'processing', 'on-hold', 'completed', 'cancelled', 'refunded'],
    ]);
    $result = [];
    foreach ($orders as $order) {
        $result[] = [
            'id'        => $order->get_id(),
            'status'    => $order->get_status(),
            'total'     => $order->get_total(),
            'currency'  => $order->get_currency(),
            'customer'  => $order->get_billing_first_name() . ' ' . $order->get_billing_last_name(),
            'email'     => $order->get_billing_email(),
            'date'      => $order->get_date_created()->format('Y-m-d H:i:s'),
            'items'     => count($order->get_items()),
        ];
    }
    return rest_ensure_response($result);
}

// Sync a product FROM Dejoiy INTO WooCommerce
function dejoiy_sync_product( $request ) {
    if ( ! class_exists('WooCommerce') ) return new WP_Error('no_woo', 'WooCommerce not active', ['status' => 400]);
    $data = $request->get_json_params();
    $product = new WC_Product_Simple();
    $product->set_name( sanitize_text_field($data['name'] ?? 'Untitled Product') );
    $product->set_description( wp_kses_post($data['description'] ?? '') );
    $product->set_regular_price( floatval($data['price'] ?? 0) );
    $product->set_status( 'publish' );
    if ( !empty($data['sku']) ) $product->set_sku( sanitize_text_field($data['sku']) );
    if ( !empty($data['stock']) ) {
        $product->set_manage_stock(true);
        $product->set_stock_quantity(intval($data['stock']));
    }
    $id = $product->save();
    return rest_ensure_response(['success' => true, 'wc_product_id' => $id]);
}

/* ─────────────────────────────────────────────
   5.  [dejoiy_products] SHORTCODE
       Shows live products from WooCommerce styled
       in the Dejoiy theme. Editable from WooCommerce.
   ───────────────────────────────────────────── */
add_shortcode( 'dejoiy_products', 'dejoiy_products_shortcode' );
function dejoiy_products_shortcode( $atts ) {
    $atts = shortcode_atts([
        'count'    => 8,
        'category' => '',
        'orderby'  => 'date',
        'order'    => 'DESC',
    ], $atts );

    if ( ! class_exists('WooCommerce') ) return '<p>WooCommerce required.</p>';

    $args = [
        'post_type'   => 'product',
        'post_status' => 'publish',
        'numberposts' => intval($atts['count']),
        'orderby'     => $atts['orderby'],
        'order'       => $atts['order'],
    ];
    if ( $atts['category'] ) {
        $args['tax_query'] = [[
            'taxonomy' => 'product_cat',
            'field'    => 'slug',
            'terms'    => explode(',', $atts['category']),
        ]];
    }
    $posts = get_posts($args);
    ob_start();
    ?>
    <style>
    .dejoiy-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:20px; padding:20px 0; font-family:system-ui,sans-serif; }
    .dejoiy-card { background:#fff; border:1px solid #e2e8f0; border-radius:14px; overflow:hidden; transition:transform .2s,box-shadow .2s; text-decoration:none; color:inherit; }
    .dejoiy-card:hover { transform:translateY(-4px); box-shadow:0 12px 32px rgba(11,45,91,0.12); }
    .dejoiy-card img { width:100%; height:180px; object-fit:cover; }
    .dejoiy-card .info { padding:14px; }
    .dejoiy-card .name { font-weight:600; font-size:14px; margin:0 0 6px; color:#0f172a; }
    .dejoiy-card .price { color:#0B2D5B; font-weight:700; font-size:16px; }
    .dejoiy-card .cat { font-size:11px; color:#64748b; margin-bottom:4px; text-transform:uppercase; letter-spacing:.05em; }
    .dejoiy-card .btn { display:inline-block; margin-top:10px; background:#0B2D5B; color:#fff; padding:7px 16px; border-radius:20px; font-size:12px; font-weight:600; text-decoration:none; }
    </style>
    <div class="dejoiy-grid">
    <?php foreach ( $posts as $post ) :
        $p     = wc_get_product($post->ID);
        if (!$p) continue;
        $img   = wp_get_attachment_url($p->get_image_id()) ?: wc_placeholder_img_src();
        $cats  = implode(', ', wp_list_pluck(get_the_terms($post->ID,'product_cat') ?: [], 'name'));
        $price = wc_price($p->get_price());
        $url   = get_permalink($post->ID);
    ?>
        <a href="<?php echo esc_url($url); ?>" class="dejoiy-card">
            <img src="<?php echo esc_url($img); ?>" alt="<?php echo esc_attr($p->get_name()); ?>">
            <div class="info">
                <div class="cat"><?php echo esc_html($cats); ?></div>
                <p class="name"><?php echo esc_html($p->get_name()); ?></p>
                <div class="price"><?php echo $price; ?></div>
                <span class="btn">View Product</span>
            </div>
        </a>
    <?php endforeach; ?>
    </div>
    <?php
    return ob_get_clean();
}

/* ─────────────────────────────────────────────
   6.  [dejoiy_seller_dashboard] SHORTCODE
       Embeds the Dejoiy seller dashboard iframe.
   ───────────────────────────────────────────── */
add_shortcode( 'dejoiy_seller_dashboard', 'dejoiy_seller_dashboard_shortcode' );
function dejoiy_seller_dashboard_shortcode( $atts ) {
    $atts = shortcode_atts(['height' => '800px'], $atts);
    $base = trailingslashit( get_option('dejoiy_frontend_url', '') );
    if (!$base) return '<p>Set Dejoiy Frontend URL in settings.</p>';
    return '<iframe src="' . esc_url($base . 'seller-dashboard') . '" style="width:100%;height:' . esc_attr($atts['height']) . ';border:none;border-radius:12px;" allowfullscreen></iframe>';
}

/* ─────────────────────────────────────────────
   7.  WCFM COMMISSION SYNC
       Auto-sets WCFM commission to Dejoiy rate.
   ───────────────────────────────────────────── */
add_action( 'wcfmmp_init', 'dejoiy_sync_wcfm_commission' );
function dejoiy_sync_wcfm_commission() {
    if ( ! class_exists('WCFMmp') ) return;
    $rate = get_option('dejoiy_commission', 10);
    // Update global WCFM commission setting
    $wcfmmp_commission_settings = get_option('wcfmmp_commission', []);
    $wcfmmp_commission_settings['commission_type']   = 'percent';
    $wcfmmp_commission_settings['commission_amount'] = $rate;
    update_option('wcfmmp_commission', $wcfmmp_commission_settings);
}

/* ─────────────────────────────────────────────
   8.  ACTIVATION / DEACTIVATION
   ───────────────────────────────────────────── */
register_activation_hook( __FILE__, 'dejoiy_activate' );
function dejoiy_activate() {
    add_option('dejoiy_commission', 10);
    add_option('dejoiy_joi_enabled', 1);
    flush_rewrite_rules();
}

register_deactivation_hook( __FILE__, 'dejoiy_deactivate' );
function dejoiy_deactivate() {
    flush_rewrite_rules();
}

/* ─────────────────────────────────────────────
   9.  DEJOIY ADMIN PORTAL MENU LINK
       Adds a direct link to the Dejoiy admin portal
       in the WP admin sidebar.
   ───────────────────────────────────────────── */
add_action( 'admin_menu', 'dejoiy_portal_menu' );
function dejoiy_portal_menu() {
    $portal_url = get_option('dejoiy_frontend_url', '') . 'admin';
    add_menu_page(
        'Dejoiy Admin Portal', '&#9889; Dejoiy Portal', 'manage_woocommerce',
        'dejoiy-portal', function() use ($portal_url) {
            echo '<div style="padding:20px;font-family:sans-serif;">';
            echo '<h2>Dejoiy Super Admin Portal</h2>';
            echo '<p>Click below to open the full Dejoiy platform admin portal with Joi AI super admin.</p>';
            echo '<a href="' . esc_url($portal_url) . '" target="_blank" style="display:inline-block;background:#0B2D5B;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;">Open Dejoiy Admin Portal ⚡</a>';
            echo '</div>';
        },
        'dashicons-superhero-alt', 57
    );
}
