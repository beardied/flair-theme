<?php
$num = ! empty( $attributes['number'] ) ? $attributes['number'] : '15';
$suf = ! empty( $attributes['suffix'] ) ? $attributes['suffix'] : '+';
$lbl = ! empty( $attributes['label'] ) ? $attributes['label'] : 'Years Experience';
$wrap = get_block_wrapper_attributes( [ 'class' => 'flair-counter' ] );
?>
<div <?php echo wp_kses_data( $wrap ); ?>>
    <div class="flair-counter-num" data-count="<?php echo esc_attr( $num ); ?>" data-suffix="<?php echo esc_attr( $suf ); ?>">0<?php echo esc_html( $suf ); ?></div>
    <div class="flair-counter-label"><?php echo esc_html( $lbl ); ?></div>
</div>
