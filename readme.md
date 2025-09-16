# WordPress Icons

This WordPress plugin adds SVG Icon block and format to Gutenberg editor.

![Icon picker in WordPress editor view](screenshot-1.png)
*Icon picker in WordPress editor view*

## Usage

Provide paths to directories with SVG icons via `piotrpress/icons/directories` filter.

## Example

```php
add_filter( 'piotrpress/icons/directories', function( $directories ) {
    $directories[] = WP_CONTENT_DIR . '/icons';
    return $directories;
} );
```

## Requirements

PHP >= `8.2` version.

## License

[GPL v3 or later](license.txt)