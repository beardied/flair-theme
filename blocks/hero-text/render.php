<?php
$text = ! empty( $attributes['text'] ) ? $attributes['text'] : '24/7 COMMERCIAL HEATING';
?>
<h1 class="flair-hero-scramble" data-text="<?php echo esc_attr( $text ); ?>" style="font-size:clamp(2.8rem,6vw,5.5rem);font-weight:800;line-height:1.05;color:#fff;margin:0 0 24px;letter-spacing:-2px;">
    <?php echo esc_html( $text ); ?>
</h1>
