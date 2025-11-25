module.exports = function(grunt) {
	var path = require('path'),
		gc = {
			default: [
				"clean:all",
				"concat",
				"uglify",
				"less",
				"autoprefixer",
				"group_css_media_queries",
				"cssmin",
				"lineending",
				"compress"
			]
		};

	require('load-grunt-tasks')(grunt);

	grunt.initConfig({
		globalConfig : gc,
		pkg : grunt.file.readJSON('package.json'),
		clean: {
			options: {
				force: true
			},
			all: [
				'priboij/js/',
				'priboij/css/',
				'test/',
				'*.zip'
			]
		},
		concat: {
			options: {
				separator: "\n",
			},
			appjs: {
				src: [
					"bower_components/fancybox/src/js/core.js",
					// обработка ссылок на видео
					// YouTube, RUTUBE, Viemo
					'src/media.js',
					"bower_components/fancybox/src/js/guestures.js",
					"bower_components/fancybox/src/js/slideshow.js",
					"bower_components/fancybox/src/js/fullscreen.js",
					"bower_components/fancybox/src/js/thumbs.js",
					"bower_components/fancybox/src/js/hash.js",
					"bower_components/fancybox/src/js/wheel.js",
				],
				dest: 'priboij/js/jquery.fancybox.js'
			},
			main: {
				src: [
					'src/main.js'
				],
				dest: 'priboij/js/main.js'
			},
			css: {
				src: [
					'bower_components/fancybox/src/css/*.css'
				],
				dest: 'test/css/jquery.fancybox.css'
			}
		},
		uglify: {
			options: {
				sourceMap: false,
				compress: {
					drop_console: false
	  			},
	  			output: {
					ascii_only: true
				}
			},
			app: {
				files: [
					{
						expand: true,
						flatten : true,
						src: [
							'priboij/js/jquery.fancybox.js',
							'priboij/js/main.js'
						],
						dest: path.normalize(path.join(__dirname, 'priboij', 'js')),
						filter: 'isFile',
						rename: function (dst, src) {
							return path.normalize(path.join(dst, src.replace('.js', '.min.js')));
						}
					}
				]
			}
		},
		less: {
			css: {
				options : {
					compress: false,
					ieCompat: false,
				},
				files : {
					'test/css/main.css' : [
						'src/main.less'
					],
					'test/css/admin.css' : [
						'src/admin.less'
					],
					'test/css/editor-style.css' : [
						'src/editor-style.less'
					]
				}
			},
			"noto-color-emoji": {
				options: {
					modifyVars: {
						fontpath: 'https://priboj.minobr63.ru/wp-content/uploads/fonts'
					}
				},
				files : {
					'priboij/css/noto-color-emoji.css' : [
						'src/noto-color-emoji.less'
					]
				}
			}
		},
		autoprefixer: {
			options: {
				browsers: [
					"last 5 version"
				],
				cascade: true
			},
			css: {
				files: {
					'test/css/main.css' : [
						'test/css/main.css'
					],
					'test/css/admin.css' : [
						'test/css/admin.css'
					],
					'test/css/jquery.fancybox.css' : [
						'test/css/jquery.fancybox.css'
					],
					'test/css/editor-style.css' : [
						'test/css/editor-style.css'
					],
				}
			}
		},
		group_css_media_queries: {
			group: {
				files: {
					'priboij/css/main.css': [
						'test/css/main.css'
					],
					'priboij/css/admin.css': [
						'test/css/admin.css'
					],
					'priboij/css/jquery.fancybox.css': [
						'test/css/jquery.fancybox.css'
					],
					'priboij/css/editor-style.css' : [
						'test/css/editor-style.css'
					],
				}
			}
		},
		cssmin: {
			options: {
				mergeIntoShorthands: false,
				roundingPrecision: -1
			},
			minify: {
				files: {
					'priboij/css/main.min.css' : ['priboij/css/main.css'],
					'priboij/css/noto-color-emoji.min.css': ['priboij/css/noto-color-emoji.css'],
					'priboij/css/admin.min.css' : ['priboij/css/admin.css'],
					'priboij/css/jquery.fancybox.min.css' : ['priboij/css/jquery.fancybox.css'],
					'priboij/css/editor-style.min.css': ['priboij/css/editor-style.css'],
				}
			}
		},
		lineending: {
			dist: {
				options: {
					eol: 'lf'
				},
				files: [
					{
						expand: true,
						cwd: 'priboij',
						src: ['**/*.{css,js,php,json,html}'],
						dest: 'priboij'
					}
				]
			}
		},
		compress: {
			main: {
				options: {
					archive: 'priboij.zip'
				},
				files: [
					{
						expand: true,
						cwd: '.',
						src: [
							'priboij/**'
						],
						dest: '/'
					},
				],
			},
		},
	});
	grunt.registerTask('default',	gc.default);
};