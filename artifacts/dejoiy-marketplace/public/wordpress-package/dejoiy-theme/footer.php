</main><!-- /#dejoiy-main -->

<!-- ── Dejoiy Site Footer ─────────────────────────────── -->
<footer id="dejoiy-footer" class="dejoiy-footer" role="contentinfo">
    <div class="dejoiy-footer-inner">

        <?php if ( is_active_sidebar( 'footer-1' ) || is_active_sidebar( 'footer-2' ) || is_active_sidebar( 'footer-3' ) || is_active_sidebar( 'footer-4' ) ) : ?>
        <!-- Widget-based footer -->
        <div class="dejoiy-footer-widgets">
            <?php for ( $i = 1; $i <= 4; $i++ ) : ?>
                <?php if ( is_active_sidebar( "footer-{$i}" ) ) : ?>
                <div class="dejoiy-footer-col">
                    <?php dynamic_sidebar( "footer-{$i}" ); ?>
                </div>
                <?php endif; ?>
            <?php endfor; ?>
        </div>

        <?php else : ?>
        <!-- Default hardcoded footer -->
        <div class="dejoiy-footer-widgets dejoiy-footer-default">

            <div class="dejoiy-footer-col">
                <?php dejoiy_logo(); ?>
                <p style="margin-top:12px;color:#94a3b8;font-size:13px;line-height:1.7;">
                    India's premium marketplace.<br>
                    <strong style="color:#F5B700;">You + Joy = Dejoiy</strong>
                </p>
            </div>

            <div class="dejoiy-footer-col">
                <h3><?php esc_html_e( 'Quick Links', 'dejoiy' ); ?></h3>
                <ul>
                    <li><a href="<?php echo esc_url( home_url( '/marketplace' ) ); ?>"><?php esc_html_e( 'Marketplace', 'dejoiy' ); ?></a></li>
                    <li><a href="<?php echo esc_url( home_url( '/express' ) ); ?>"><?php esc_html_e( 'Dejoiy Express', 'dejoiy' ); ?></a></li>
                    <li><a href="<?php echo esc_url( home_url( '/services' ) ); ?>"><?php esc_html_e( 'Services', 'dejoiy' ); ?></a></li>
                    <li><a href="<?php echo esc_url( home_url( '/library' ) ); ?>"><?php esc_html_e( 'Library', 'dejoiy' ); ?></a></li>
                    <li><a href="<?php echo esc_url( home_url( '/become-seller' ) ); ?>"><?php esc_html_e( 'Become a Seller', 'dejoiy' ); ?></a></li>
                </ul>
            </div>

            <div class="dejoiy-footer-col">
                <h3><?php esc_html_e( 'Help', 'dejoiy' ); ?></h3>
                <ul>
                    <li><a href="<?php echo esc_url( home_url( '/help' ) ); ?>"><?php esc_html_e( 'Help Center', 'dejoiy' ); ?></a></li>
                    <li><a href="<?php echo esc_url( home_url( '/track-order' ) ); ?>"><?php esc_html_e( 'Track My Order', 'dejoiy' ); ?></a></li>
                    <li><a href="<?php echo esc_url( home_url( '/training' ) ); ?>"><?php esc_html_e( 'Training Center', 'dejoiy' ); ?></a></li>
                    <?php
                    // Only link My Account if WooCommerce is available
                    if ( function_exists( 'wc_get_page_permalink' ) ) :
                    ?>
                    <li><a href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>"><?php esc_html_e( 'My Account', 'dejoiy' ); ?></a></li>
                    <?php else : ?>
                    <li><a href="<?php echo esc_url( wp_login_url() ); ?>"><?php esc_html_e( 'Login', 'dejoiy' ); ?></a></li>
                    <?php endif; ?>
                </ul>
            </div>

            <div class="dejoiy-footer-col">
                <h3><?php esc_html_e( 'Contact Us', 'dejoiy' ); ?></h3>
                <ul class="dejoiy-contact-list">
                    <li>📍 New Delhi, India</li>
                    <li>📞 <a href="tel:01146594424">011 4659 4424</a></li>
                    <li>✉️ <a href="mailto:support-care@dejoiy.com">support-care@dejoiy.com</a></li>
                </ul>
            </div>

        </div>
        <?php endif; ?>

        <!-- Footer bottom bar -->
        <div class="dejoiy-footer-bottom">
            <p>© <?php echo esc_html( date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?>. <?php esc_html_e( 'All rights reserved.', 'dejoiy' ); ?> Powered by Joy 💙</p>
            <?php
            wp_nav_menu( [
                'theme_location' => 'footer',
                'menu_class'     => 'dejoiy-footer-menu',
                'container'      => false,
                'depth'          => 1,
                'fallback_cb'    => false,
            ] );
            ?>
        </div>

    </div><!-- /.dejoiy-footer-inner -->
</footer><!-- /#dejoiy-footer -->

<?php wp_footer(); ?>
</body>
</html>
