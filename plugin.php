<?php declare( strict_types = 1 );

/**
 * Plugin Name: Icons
 * Plugin URI: https://github.com/PiotrPress/wordpress-icons
 * Description: This WordPress plugin adds SVG Icon block and format to Gutenberg editor.
 * Version: 0.1.0
 * Requires at least: 6.8
 * Requires PHP: 8.2
 * Author: Piotr Niewiadomski
 * Author URI: https://piotr.press
 * License: GPL v3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: piotrpress-icons
 * Domain Path: /languages
 * Update URI: false
 */

defined( 'ABSPATH' ) or exit;

add_action( 'enqueue_block_editor_assets', function() {
    wp_register_script(
        'piotrpress-icons',
        plugin_dir_url( __FILE__ ) . 'build/editor.js',
        [ 'wp-blocks', 'wp-element', 'wp-editor', 'wp-components', 'wp-i18n' ],
        filemtime( plugin_dir_path( __FILE__ ) . 'build/editor.js' ) );
    wp_set_script_translations(
        'piotrpress-icons',
        'piotrpress-icons',
        plugin_dir_path( __FILE__ ) . 'languages'
    );
} );

add_action( 'init', function() {
    register_block_type( __DIR__ );
} );

add_action( 'rest_api_init', function () {
    register_rest_route('piotrpress-icons/v1', '/files', [
        'methods'  => 'GET',
        'callback' => function() {
            foreach( apply_filters( 'piotrpress/icons/directories', [] ) as $directory )
                if( is_dir( $directory ) ) foreach( new RecursiveIteratorIterator(
                    new RecursiveDirectoryIterator( $directory, FilesystemIterator::SKIP_DOTS )
                ) as $file ) if( $file->isFile() && $file->getExtension() === 'svg' )
                    $files[] = '/' . ltrim( str_replace( ABSPATH, '', $file->getPathname() ), '/' );
            return $files ?? [];
        },
        'permission_callback' => '__return_true'
    ] );
} );