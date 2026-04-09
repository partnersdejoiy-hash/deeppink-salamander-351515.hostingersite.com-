<?php
/**
 * Dejoiy — single.php
 * Single post template.
 */
get_header();
?>
<div class="dejoiy-container dejoiy-single">
    <?php while ( have_posts() ) : the_post(); ?>
        <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
            <?php if ( has_post_thumbnail() ) : ?>
                <div class="dejoiy-featured-img"><?php the_post_thumbnail('dejoiy-hero'); ?></div>
            <?php endif; ?>
            <header class="dejoiy-entry-header">
                <h1><?php the_title(); ?></h1>
                <div class="dejoiy-meta">
                    <span><?php echo get_the_date(); ?></span>
                    <span><?php the_author(); ?></span>
                </div>
            </header>
            <div class="dejoiy-entry-content"><?php the_content(); ?></div>
            <footer class="dejoiy-entry-footer">
                <?php the_tags('<div class="dejoiy-tags">Tags: ', ', ', '</div>'); ?>
                <?php the_category(', '); ?>
            </footer>
        </article>
    <?php endwhile; ?>
</div>
<?php get_footer(); ?>
