const { option } = require('grunt');

module.exports = function (grunt) {
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),

    // Compila LESS
    less: {
      development: {
        files: { 'main.css': 'main.less' }
      },
      production: {
        options: { compress: true },
        files: { 'main.min.css': 'main.less' }
      }
    },

    // Compila SASS/SCSS (usando dart-sass)
    sass: {
      options: {
        implementation: require('sass') // garante uso do dart-sass
      },
      dist: {
        options: { style: 'compressed' },
        files: { 'main2.css': 'main.scss' }
      }
    },
    concurrent: {
      target: ['less', 'sass'],
      options: { logConcurrentOutput: true }
    }
  });


grunt.loadNpmTasks('grunt-contrib-less');
grunt.loadNpmTasks('grunt-contrib-sass');
grunt.loadNpmTasks('grunt-concurrent');
grunt.registerTask('default', ['concurrent']);
grunt.registerTask('build', ['less:production', 'sass:dist']);
};