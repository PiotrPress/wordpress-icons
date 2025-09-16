=== Icons ===
Contributors: PiotrPress
Tags: icons, icon, gutenberg, block, blocks, format, fse, full-site-editing
Requires at least: 6.8
Tested up to: 6.8
Stable tag: trunk
Requires PHP: 8.2
License: GPL v3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

This WordPress plugin adds SVG Icon block and format to Gutenberg editor.

== Description ==

This WordPress plugin adds SVG Icon block and format to Gutenberg editor.

= Usage =

Provide paths to directories with SVG icons via `piotrpress/icons/directories` filter.

= Example =

`add_filter( 'piotrpress/icons/directories', function( $directories ) {
     $directories[] = WP_CONTENT_DIR . '/icons';
     return $directories
 } );`

== Screenshots ==

1. Icon picker in WordPress editor view