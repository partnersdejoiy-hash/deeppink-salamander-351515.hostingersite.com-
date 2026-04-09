<?php
/**
 * Dejoiy — 404.php
 */
get_header();
?>
<div class="dejoiy-container" style="text-align:center;padding:80px 20px;">
    <div style="font-size:80px;margin-bottom:20px;">💙</div>
    <h1 style="font-family:'Poppins',sans-serif;font-size:48px;color:#0B2D5B;margin-bottom:16px;">Oops! Page not found.</h1>
    <p style="font-size:18px;color:#64748b;margin-bottom:32px;">Joi looked everywhere but couldn't find this page. Let's get you back on track!</p>
    <a href="<?php echo esc_url(home_url('/')); ?>" style="display:inline-block;background:#0B2D5B;color:#fff;padding:14px 32px;border-radius:30px;font-weight:600;font-size:16px;text-decoration:none;">Go Back Home</a>
</div>
<?php get_footer(); ?>
