<?php
$t = ! empty( $attributes['testimonials'] ) ? $attributes['testimonials'] : [];
$wrap = get_block_wrapper_attributes( [ 'class' => 'flair-carousel' ] );
?>
<div <?php echo wp_kses_data( $wrap ); ?>>
    <div class="flair-carousel-track">
        <?php foreach ( $t as $i => $item ) : ?>
        <div class="flair-testi-card <?php echo 0 === $i ? 'is-active' : ''; ?>">
            <div class="flair-testi-stars"><?php echo str_repeat( '★', ! empty( $item['rating'] ) ? intval( $item['rating'] ) : 5 ); ?></div>
            <p class="flair-testi-quote">"<?php echo esc_html( ! empty( $item['quote'] ) ? $item['quote'] : '' ); ?>"</p>
            <cite class="flair-testi-author">— <?php echo esc_html( ! empty( $item['author'] ) ? $item['author'] : '' ); ?></cite>
        </div>
        <?php endforeach; ?>
    </div>
    <?php if ( count( $t ) > 1 ) : ?>
    <div class="flair-carousel-nav" style="display:flex;gap:12px;margin-top:24px;">
        <button class="flair-carousel-prev" style="width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,0.15);background:rgba(255,255,255,0.05);color:#fff;cursor:pointer;font-size:18px;">←</button>
        <button class="flair-carousel-next" style="width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,0.15);background:rgba(255,255,255,0.05);color:#fff;cursor:pointer;font-size:18px;">→</button>
    </div>
    <?php endif; ?>
</div>
