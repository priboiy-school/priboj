<?php
if ( ! defined( 'WPINC' ) ) {
	die;
}

class RegisterStyleScript {
	static function init(){
		add_filter( 'emoji_svg_url',  '__return_false');
		add_action ( 'wp_enqueue_scripts', array(__CLASS__, 'add_theme_scripts'), 1 );
		add_action ( 'admin_enqueue_scripts', array(__CLASS__, 'load_admin_style'), 1 );
	}
	
	static function add_theme_scripts() {
		$url = site_url('/wp-content/plugins/' . PRIBOIJ_NAME, '');
		//wp_deregister_script( 'jquery-core' );
		add_filter( 'w3tc_can_print_comment', '__return_false', 10, 1 );
		wp_enqueue_style (
			'notocolor',
			$url . '/css/noto-color-emoji.css',
			false,
			filemtime(dirname(__FILE__) . '/css/noto-color-emoji.css'),
			'all'
		);
		wp_enqueue_style (
			'fancybox',
			$url . '/css/jquery.fancybox.min.css',
			false,
			filemtime(dirname(__FILE__) . '/css/jquery.fancybox.min.css'),
			'all'
		);
		wp_enqueue_script (
			'fancybox',
			$url . '/js/jquery.fancybox.min.js',
			array( 'jquery' ),
			filemtime(dirname(__FILE__) . '/js/jquery.fancybox.min.js'),
			true
		);
		wp_enqueue_style (
			'fancybox-main',
			$url . '/css/main.min.css',
			false,
			filemtime(dirname(__FILE__) . '/css/main.min.css'),
			'all'
		);
		wp_enqueue_script (
			'fancybox-main',
			$url . '/js/main.min.js',
			array( 'jquery' ),
			filemtime(dirname(__FILE__) . '/js/main.min.js'),
			true
		);
	}

	static function load_admin_style(){
		$url = site_url('/wp-content/plugins/' . PRIBOIJ_NAME, '');
		wp_enqueue_style (
			PRIBOIJ_NAME . '-notocolor',
			$url . '/css/noto-color-emoji.min.css',
			false,
			filemtime(dirname(__FILE__) . '/css/noto-color-emoji.min.css'),
			'all'
		);
		wp_enqueue_style (
			PRIBOIJ_NAME . '-admin',
			$url . '/css/admin.min.css',
			false,
			filemtime(dirname(__FILE__) . '/css/admin.min.css'),
			'all'
		);
		//wp_register_style(
		//	'admin_css',
		//	$url . '/css/admin.min.css',
		//	false,
		//	filemtime(dirname(__FILE__) . '/css/admin.min.css'),
		//);
	}
}

RegisterStyleScript::init();
