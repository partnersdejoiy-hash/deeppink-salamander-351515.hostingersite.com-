<?php
/**
 * Dejoiy Marketplace — Main Index Template
 * Elementor, Divi, Beaver Builder all override this via their own template systems.
 */
get_header();
?>

<div class="dejoiy-container dejoiy-page-content">
    <?php if ( is_home() || is_front_page() ) : ?>
        <!-- Elementor / Page Builder controls the front page — no default output -->
        <?php
        if ( have_posts() ) :
            while ( have_posts() ) : the_post();
                the_content();
            endwhile;
        endif;
        ?>

    <?php elseif ( is_archive() || is_search() ) : ?>
        <div class="dejoiy-grid">
            <?php if ( have_posts() ) : ?>
                <?php while ( have_posts() ) : the_post(); ?>
                <article id="post-<?php the_ID(); ?>" <?php post_class('dejoiy-card'); ?>>
                    <?php if ( has_post_thumbnail() ) : ?>
                        <a href="<?php the_permalink(); ?>"><?php the_post_thumbnail('dejoiy-thumb'); ?></a>
                    <?php endif; ?>
                    <div class="dejoiy-card-body">
                        <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
                        <?php the_excerpt(); ?>
                    </div>
                </article>
                <?php endwhile; ?>
                <div class="dejoiy-pagination">
                    <?php the_posts_pagination(); ?>
                </div>
            <?php else : ?>
                <p><?php _e( 'No results found.', 'dejoiy' ); ?></p>
            <?php endif; ?>
        </div>

    <?php else : ?>
        <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
            <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                <h1><?php the_title(); ?></h1>
                <div class="dejoiy-content"><?php the_content(); ?></div>
            </article>
        <?php endwhile; endif; ?>
    <?php endif; ?>
</div>

<?php get_footer(); ?>
