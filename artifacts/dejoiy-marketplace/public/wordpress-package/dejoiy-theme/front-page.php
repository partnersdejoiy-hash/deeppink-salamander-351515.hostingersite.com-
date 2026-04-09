<?php
/**
 * Dejoiy Marketplace — Front Page Template
 * Shown as the homepage. Page builders (Elementor/Divi) override this automatically.
 */
get_header();
?>

<!-- ══ HERO ══════════════════════════════════════════════════ -->
<section class="dj-hero">
    <div class="dj-hero-bg"></div>
    <div class="dj-container">
        <div class="dj-hero-text">
            <p class="dj-hero-eyebrow">✨ India's Premium Marketplace</p>
            <h1 class="dj-hero-title">
                Shop Everything,<br>
                <span class="dj-accent">Powered by Joy</span>
            </h1>
            <p class="dj-hero-sub">You + Joy = Dejoiy &nbsp;|&nbsp; Millions of products · Verified sellers · Express delivery</p>
            <div class="dj-hero-btns">
                <?php
                $shop_url = class_exists('WooCommerce') && function_exists('wc_get_page_permalink')
                    ? wc_get_page_permalink('shop')
                    : home_url('/shop');
                ?>
                <a href="<?php echo esc_url($shop_url); ?>" class="dj-btn dj-btn-primary">🛍️ Shop Now</a>
                <a href="<?php echo esc_url(home_url('/become-a-seller')); ?>" class="dj-btn dj-btn-outline">Sell on Dejoiy</a>
            </div>
            <div class="dj-hero-badges">
                <span class="dj-badge">🚀 Express Delivery</span>
                <span class="dj-badge">✅ Verified Sellers</span>
                <span class="dj-badge">🔒 Secure Payments</span>
                <span class="dj-badge">🌟 Top Rated Stores</span>
            </div>
        </div>
        <div class="dj-hero-joi">
            <div class="dj-joi-orb">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="heroOrb" cx="35%" cy="30%">
                            <stop offset="0%" stop-color="#7DF0FF"/>
                            <stop offset="60%" stop-color="#00CFFF"/>
                            <stop offset="100%" stop-color="#0B2D5B"/>
                        </radialGradient>
                        <filter id="heroGlow">
                            <feGaussianBlur stdDeviation="8" result="blur"/>
                            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                        </filter>
                    </defs>
                    <circle cx="100" cy="110" r="85" fill="url(#heroOrb)" filter="url(#heroGlow)"/>
                    <ellipse cx="68" cy="78" rx="24" ry="16" fill="white" opacity="0.15"/>
                    <!-- Eyes -->
                    <ellipse cx="78" cy="100" rx="12" ry="14" fill="white"/>
                    <ellipse cx="122" cy="100" rx="12" ry="14" fill="white"/>
                    <ellipse cx="81" cy="102" rx="7" ry="9" fill="#0B2D5B"/>
                    <ellipse cx="125" cy="102" rx="7" ry="9" fill="#0B2D5B"/>
                    <circle cx="83" cy="100" r="2.5" fill="white"/>
                    <circle cx="127" cy="100" r="2.5" fill="white"/>
                    <!-- Eyelashes -->
                    <line x1="70" y1="89" x2="67" y2="83" stroke="white" stroke-width="2" stroke-linecap="round"/>
                    <line x1="78" y1="87" x2="78" y2="81" stroke="white" stroke-width="2" stroke-linecap="round"/>
                    <line x1="86" y1="89" x2="89" y2="83" stroke="white" stroke-width="2" stroke-linecap="round"/>
                    <line x1="114" y1="89" x2="111" y2="83" stroke="white" stroke-width="2" stroke-linecap="round"/>
                    <line x1="122" y1="87" x2="122" y2="81" stroke="white" stroke-width="2" stroke-linecap="round"/>
                    <line x1="130" y1="89" x2="133" y2="83" stroke="white" stroke-width="2" stroke-linecap="round"/>
                    <!-- Smile -->
                    <path d="M 82 122 Q 100 136 118 122" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/>
                    <!-- Blush -->
                    <ellipse cx="62" cy="118" rx="14" ry="9" fill="#FF6B9D" opacity="0.35"/>
                    <ellipse cx="138" cy="118" rx="14" ry="9" fill="#FF6B9D" opacity="0.35"/>
                    <!-- Waving arm -->
                    <path d="M 160 90 Q 180 70 175 50 Q 172 40 165 45 Q 155 50 158 65" fill="#00CFFF" opacity="0.8"/>
                    <!-- Feet -->
                    <ellipse cx="82" cy="192" rx="16" ry="8" fill="#00CFFF" opacity="0.7"/>
                    <ellipse cx="118" cy="192" rx="16" ry="8" fill="#00CFFF" opacity="0.7"/>
                </svg>
                <div class="dj-joi-label">Joi ✨</div>
            </div>
        </div>
    </div>
</section>

<!-- ══ STATS ═════════════════════════════════════════════════ -->
<section class="dj-stats-bar">
    <div class="dj-container">
        <div class="dj-stats-grid">
            <div class="dj-stat"><span class="dj-stat-num">10,000+</span><span class="dj-stat-label">Verified Sellers</span></div>
            <div class="dj-stat"><span class="dj-stat-num">5 Lakh+</span><span class="dj-stat-label">Products Listed</span></div>
            <div class="dj-stat"><span class="dj-stat-num">50 Lakh+</span><span class="dj-stat-label">Happy Customers</span></div>
            <div class="dj-stat"><span class="dj-stat-num">Same Day</span><span class="dj-stat-label">Express Delivery</span></div>
        </div>
    </div>
</section>

<!-- ══ CATEGORIES ════════════════════════════════════════════ -->
<section class="dj-section dj-section-light">
    <div class="dj-container">
        <div class="dj-section-header">
            <h2 class="dj-section-title">Shop by Category</h2>
            <a href="<?php echo esc_url($shop_url); ?>" class="dj-link-all">Browse All →</a>
        </div>

        <?php
        $show_woo_cats = class_exists('WooCommerce') && function_exists('get_terms');
        $woo_cats = $show_woo_cats ? get_terms(['taxonomy' => 'product_cat', 'hide_empty' => false, 'number' => 8, 'parent' => 0]) : [];

        if ($show_woo_cats && !empty($woo_cats) && !is_wp_error($woo_cats)):
        ?>
        <div class="dj-cat-grid">
            <?php foreach ($woo_cats as $cat):
                $thumbnail_id = get_term_meta($cat->term_id, 'thumbnail_id', true);
                $image = $thumbnail_id ? wp_get_attachment_url($thumbnail_id) : '';
                $cat_url = get_term_link($cat);
                $icons = ['📱','👗','🏠','💄','📚','🎮','🏋️','🍳'];
                $icon = $icons[array_rand($icons)];
            ?>
            <a href="<?php echo esc_url($cat_url); ?>" class="dj-cat-card">
                <?php if ($image): ?>
                    <div class="dj-cat-img" style="background-image:url('<?php echo esc_url($image); ?>')"></div>
                <?php else: ?>
                    <div class="dj-cat-icon"><?php echo $icon; ?></div>
                <?php endif; ?>
                <span class="dj-cat-name"><?php echo esc_html($cat->name); ?></span>
                <span class="dj-cat-count"><?php echo $cat->count; ?> products</span>
            </a>
            <?php endforeach; ?>
        </div>

        <?php else: ?>
        <div class="dj-cat-grid">
            <?php
            $cats = [
                ['icon'=>'📱','name'=>'Electronics','count'=>'12,400+'],
                ['icon'=>'👗','name'=>'Fashion','count'=>'45,200+'],
                ['icon'=>'🏠','name'=>'Home & Living','count'=>'8,900+'],
                ['icon'=>'💄','name'=>'Beauty','count'=>'6,300+'],
                ['icon'=>'📚','name'=>'Books & Digital','count'=>'2,100+'],
                ['icon'=>'🎮','name'=>'Gaming','count'=>'3,700+'],
                ['icon'=>'🏋️','name'=>'Sports & Fitness','count'=>'5,200+'],
                ['icon'=>'🍳','name'=>'Kitchen','count'=>'4,100+'],
            ];
            foreach ($cats as $c): ?>
            <a href="<?php echo esc_url($shop_url . '?cat=' . sanitize_title($c['name'])); ?>" class="dj-cat-card">
                <div class="dj-cat-icon"><?php echo $c['icon']; ?></div>
                <span class="dj-cat-name"><?php echo esc_html($c['name']); ?></span>
                <span class="dj-cat-count"><?php echo esc_html($c['count']); ?> products</span>
            </a>
            <?php endforeach; ?>
        </div>
        <?php endif; ?>
    </div>
</section>

<!-- ══ FEATURED PRODUCTS ═════════════════════════════════════ -->
<section class="dj-section">
    <div class="dj-container">
        <div class="dj-section-header">
            <h2 class="dj-section-title">Featured Products</h2>
            <a href="<?php echo esc_url($shop_url); ?>" class="dj-link-all">View All →</a>
        </div>

        <?php
        if (class_exists('WooCommerce')):
            $featured_args = [
                'post_type'      => 'product',
                'posts_per_page' => 8,
                'meta_query'     => [['key' => '_visibility','value' => ['catalog','visible'],'compare' => 'IN']],
                'orderby'        => 'rand',
            ];
            $featured_query = new WP_Query($featured_args);
        ?>
        <?php if ($featured_query->have_posts()): ?>
        <div class="dj-product-grid">
            <?php while ($featured_query->have_posts()): $featured_query->the_post();
                global $product;
                if (!$product) $product = wc_get_product(get_the_ID());
            ?>
            <a href="<?php the_permalink(); ?>" class="dj-product-card">
                <div class="dj-product-img">
                    <?php if (has_post_thumbnail()): ?>
                        <?php the_post_thumbnail('dejoiy-product'); ?>
                    <?php else: ?>
                        <div class="dj-product-placeholder">🛍️</div>
                    <?php endif; ?>
                </div>
                <div class="dj-product-info">
                    <p class="dj-product-name"><?php the_title(); ?></p>
                    <?php if ($product): ?>
                    <p class="dj-product-price"><?php echo $product->get_price_html(); ?></p>
                    <?php endif; ?>
                    <button class="dj-product-btn">Add to Cart</button>
                </div>
            </a>
            <?php endwhile; wp_reset_postdata(); ?>
        </div>
        <?php else:
            // WooCommerce active but no products yet — show sample cards
            $sample_products = [
                ['name'=>'Wireless Earbuds Pro','price'=>'₹1,299','old'=>'₹2,499','emoji'=>'🎧'],
                ['name'=>'Silk Saree Collection','price'=>'₹3,499','old'=>'₹5,999','emoji'=>'👘'],
                ['name'=>'Smart LED Desk Lamp','price'=>'₹849','old'=>'₹1,599','emoji'=>'💡'],
                ['name'=>'Yoga Mat Premium','price'=>'₹699','old'=>'₹1,200','emoji'=>'🧘'],
                ['name'=>'Bestseller Novel Pack','price'=>'₹499','old'=>'₹899','emoji'=>'📚'],
                ['name'=>'Stainless Steel Cookware','price'=>'₹2,199','old'=>'₹3,800','emoji'=>'🍳'],
                ['name'=>'Vitamin C Serum 30ml','price'=>'₹399','old'=>'₹799','emoji'=>'✨'],
                ['name'=>'Gaming Mechanical Keyboard','price'=>'₹4,999','old'=>'₹7,999','emoji'=>'⌨️'],
            ];
        ?>
        <div class="dj-product-grid">
            <?php foreach ($sample_products as $p): ?>
            <a href="<?php echo esc_url($shop_url); ?>" class="dj-product-card">
                <div class="dj-product-img dj-product-placeholder">
                    <span class="dj-product-emoji"><?php echo $p['emoji']; ?></span>
                </div>
                <div class="dj-product-info">
                    <p class="dj-product-name"><?php echo esc_html($p['name']); ?></p>
                    <p class="dj-product-price">
                        <span class="dj-price-new"><?php echo esc_html($p['price']); ?></span>
                        <span class="dj-price-old"><?php echo esc_html($p['old']); ?></span>
                    </p>
                    <button class="dj-product-btn">View Product</button>
                </div>
            </a>
            <?php endforeach; ?>
        </div>
        <?php endif; ?>
        <?php else:
            // No WooCommerce — show sample product cards
            $sample_products = [
                ['name'=>'Wireless Earbuds Pro','price'=>'₹1,299','old'=>'₹2,499','emoji'=>'🎧'],
                ['name'=>'Silk Saree Collection','price'=>'₹3,499','old'=>'₹5,999','emoji'=>'👘'],
                ['name'=>'Smart LED Desk Lamp','price'=>'₹849','old'=>'₹1,599','emoji'=>'💡'],
                ['name'=>'Yoga Mat Premium','price'=>'₹699','old'=>'₹1,200','emoji'=>'🧘'],
                ['name'=>'Bestseller Novel Pack','price'=>'₹499','old'=>'₹899','emoji'=>'📚'],
                ['name'=>'Stainless Steel Cookware','price'=>'₹2,199','old'=>'₹3,800','emoji'=>'🍳'],
                ['name'=>'Vitamin C Serum 30ml','price'=>'₹399','old'=>'₹799','emoji'=>'✨'],
                ['name'=>'Gaming Mechanical Keyboard','price'=>'₹4,999','old'=>'₹7,999','emoji'=>'⌨️'],
            ];
        ?>
        <div class="dj-product-grid">
            <?php foreach ($sample_products as $p): ?>
            <a href="<?php echo esc_url($shop_url); ?>" class="dj-product-card">
                <div class="dj-product-img dj-product-placeholder">
                    <span class="dj-product-emoji"><?php echo $p['emoji']; ?></span>
                </div>
                <div class="dj-product-info">
                    <p class="dj-product-name"><?php echo esc_html($p['name']); ?></p>
                    <p class="dj-product-price">
                        <span class="dj-price-new"><?php echo esc_html($p['price']); ?></span>
                        <span class="dj-price-old"><?php echo esc_html($p['old']); ?></span>
                    </p>
                    <button class="dj-product-btn">View Product</button>
                </div>
            </a>
            <?php endforeach; ?>
        </div>
        <?php endif; ?>
    </div>
</section>

<!-- ══ EXPRESS DELIVERY BANNER ═══════════════════════════════ -->
<section class="dj-express-banner">
    <div class="dj-container">
        <div class="dj-express-content">
            <div class="dj-express-text">
                <h2>🚀 Dejoiy Express</h2>
                <p>Same-day & next-day delivery across Delhi NCR and 50+ cities. Order before 12 PM for same-day delivery!</p>
                <a href="<?php echo esc_url(home_url('/express')); ?>" class="dj-btn dj-btn-accent">Explore Express →</a>
            </div>
            <div class="dj-express-cities">
                <div class="dj-city-pill">📍 Delhi NCR</div>
                <div class="dj-city-pill">📍 Mumbai</div>
                <div class="dj-city-pill">📍 Bangalore</div>
                <div class="dj-city-pill">📍 Hyderabad</div>
                <div class="dj-city-pill">📍 Chennai</div>
                <div class="dj-city-pill">📍 Pune</div>
                <div class="dj-city-pill">+44 More Cities</div>
            </div>
        </div>
    </div>
</section>

<!-- ══ SERVICES ══════════════════════════════════════════════ -->
<section class="dj-section dj-section-light">
    <div class="dj-container">
        <div class="dj-section-header">
            <h2 class="dj-section-title">Dejoiy Services</h2>
            <a href="<?php echo esc_url(home_url('/services')); ?>" class="dj-link-all">All Services →</a>
        </div>
        <div class="dj-service-grid">
            <?php
            $services = [
                ['icon'=>'💻','name'=>'Web Development','desc'=>'Custom websites & apps from ₹5,000'],
                ['icon'=>'🎨','name'=>'Logo & Design','desc'=>'Brand identity from ₹999'],
                ['icon'=>'📱','name'=>'Social Media','desc'=>'Content & management from ₹2,500/mo'],
                ['icon'=>'📸','name'=>'Photography','desc'=>'Product shoots from ₹1,500'],
                ['icon'=>'📝','name'=>'Content Writing','desc'=>'SEO articles from ₹300'],
                ['icon'=>'📊','name'=>'Digital Marketing','desc'=>'Ads & SEO from ₹3,000/mo'],
            ];
            foreach ($services as $s):
            ?>
            <a href="<?php echo esc_url(home_url('/services')); ?>" class="dj-service-card">
                <div class="dj-service-icon"><?php echo $s['icon']; ?></div>
                <h3 class="dj-service-name"><?php echo esc_html($s['name']); ?></h3>
                <p class="dj-service-desc"><?php echo esc_html($s['desc']); ?></p>
            </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- ══ BECOME A SELLER ════════════════════════════════════════ -->
<section class="dj-seller-cta">
    <div class="dj-container">
        <div class="dj-seller-cta-inner">
            <div class="dj-seller-cta-text">
                <h2>Grow Your Business with Dejoiy</h2>
                <p>Join 10,000+ sellers already earning on India's fastest-growing marketplace. Just 10% commission — no hidden fees!</p>
                <div class="dj-seller-perks">
                    <div class="dj-perk">✅ Free store setup</div>
                    <div class="dj-perk">✅ Keep 90% of every sale</div>
                    <div class="dj-perk">✅ GST-compliant invoicing</div>
                    <div class="dj-perk">✅ Joi AI helps you sell</div>
                    <div class="dj-perk">✅ Bulk CSV upload</div>
                    <div class="dj-perk">✅ Express delivery support</div>
                </div>
                <a href="<?php echo esc_url(home_url('/become-a-seller')); ?>" class="dj-btn dj-btn-primary dj-btn-lg">
                    Start Selling Free →
                </a>
            </div>
            <div class="dj-seller-cta-stats">
                <div class="dj-cta-stat"><span>₹0</span><small>Setup Fee</small></div>
                <div class="dj-cta-stat"><span>90%</span><small>You Earn</small></div>
                <div class="dj-cta-stat"><span>24h</span><small>Approval</small></div>
                <div class="dj-cta-stat"><span>∞</span><small>Products</small></div>
            </div>
        </div>
    </div>
</section>

<!-- ══ HOW IT WORKS ══════════════════════════════════════════ -->
<section class="dj-section">
    <div class="dj-container">
        <h2 class="dj-section-title dj-center">How Dejoiy Works</h2>
        <div class="dj-steps-grid">
            <div class="dj-step">
                <div class="dj-step-num">1</div>
                <div class="dj-step-icon">🔍</div>
                <h3>Discover</h3>
                <p>Browse millions of products from verified Indian sellers across all categories.</p>
            </div>
            <div class="dj-step">
                <div class="dj-step-num">2</div>
                <div class="dj-step-icon">🛒</div>
                <h3>Add & Checkout</h3>
                <p>Add to cart, choose your delivery slot, and pay securely with UPI, cards, or COD.</p>
            </div>
            <div class="dj-step">
                <div class="dj-step-num">3</div>
                <div class="dj-step-icon">🚀</div>
                <h3>Express Delivery</h3>
                <p>Get your order same-day or next-day with Dejoiy Express across 50+ cities.</p>
            </div>
            <div class="dj-step">
                <div class="dj-step-num">4</div>
                <div class="dj-step-icon">💙</div>
                <h3>Enjoy Joy!</h3>
                <p>Powered by Joy — rate your experience and let Joi help you with anything.</p>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>
