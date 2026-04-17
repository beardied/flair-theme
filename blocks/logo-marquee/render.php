<?php
$items = ! empty( $attributes['items'] ) ? $attributes['items'] : [ 'Vaillant', 'Worcester', 'Reznor', 'Strebel', 'Remeha' ];
$wrap = get_block_wrapper_attributes( [ 'class' => 'flair-marquee', 'style' => 'overflow:hidden;white-space:nowrap;' ] );
?>
<div <?php echo wp_kses_data( $wrap ); ?>>
    <div class="flair-marquee-track">
        <?php foreach ( array_merge( $items, $items ) as $item ) : ?>
            <span style="display:inline-flex;align-items:center;gap:8px;font-size:18px;font-weight:700;color:rgba(255,255,255,0.25);letter-spacing:2px;text-transform:uppercase;">
                <span style="width:6px;height:6px;background:var(--gradient-flair);border-radius:50%;display:inline-block;"></span>
                <?php echo esc_html( $item ); ?>
            </span>
        <?php endforeach; ?>
    </div>
</div>
