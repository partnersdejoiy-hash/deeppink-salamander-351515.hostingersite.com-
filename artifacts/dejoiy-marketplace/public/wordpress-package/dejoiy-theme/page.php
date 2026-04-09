<?php
/**
 * Dejoiy — page.php
 * Default page template. Elementor, Divi & Beaver Builder override this automatically.
 */
get_header();
?>
<div class="dejoiy-page-wrap">
    <?php while ( have_posts() ) : the_post(); ?>
        <article id="page-<?php the_ID(); ?>" <?php post_class(); ?>>
            <?php if ( ! is_front_page() ) : ?>
                <h1 class="dejoiy-page-title"><?php the_title(); ?></h1>
            <?php endif; ?>
            <div class="dejoiy-page-content"><?php the_content(); ?></div>
        </article>
    <?php endwhile; ?>
</div>
<?php get_footer(); ?>
