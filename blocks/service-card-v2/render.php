<?php
$title = ! empty( $attributes['title'] ) ? $attributes['title'] : 'Service Title';
$desc  = ! empty( $attributes['description'] ) ? $attributes['description'] : 'Description';
$icon  = ! empty( $attributes['icon'] ) ? $attributes['icon'] : '🔥';
$btn   = ! empty( $attributes['buttonText'] ) ? $attributes['buttonText'] : 'Get a Quote';
$url   = ! empty( $attributes['buttonUrl'] ) ? $attributes['buttonUrl'] : '#';
$wrap  = get_block_wrapper_attributes( [ 'class' => 'flair-service-v2 flair-tilt' ] );
?>
<div <?php echo wp_kses_data( $wrap ); ?>>
    <div class="flair-service-v2-shine"></div>
    <div class="flair-card-icon"><?php echo esc_html( $icon ); ?></div>
    <h3 style="font-size:1.25rem;font-weight:700;margin:0 0 10px;color:#050a14;"><?php echo esc_html( $title ); ?></h3>
    <p style="font-size:14px;color:#64748b;line-height:1.6;margin:0 0 20px;"><?php echo esc_html( $desc ); ?></p>
    <a href="<?php echo esc_url( $url ); ?>" class="flair-btn flair-btn-primary" style="padding:10px 22px;font-size:13px;"><?php echo esc_html( $btn ); ?></a>
</div>
