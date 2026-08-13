'use strict';
var fs = require('fs');
var path = require('path');
var root = __dirname + '/..';

var pages = ['index.html', 'html.html', 'css.html', '404.html'];
var errors = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function checkBalanced(file, content, tag) {
  var open = (content.match(new RegExp('<' + tag + '\\b', 'g')) || []).length;
  var close = (content.match(new RegExp('</' + tag + '>', 'g')) || []).length;
  if (open !== close) {
    errors.push(file + ': unbalanced <' + tag + '> (' + open + ' open vs ' + close + ' close)');
  }
}

function checkLinks(file, content) {
  var ids = {};
  var m;
  var idRe = /\bid="([^"]+)"/g;
  while ((m = idRe.exec(content))) ids[m[1]] = true;
  var hrefRe = /href="#([^"]+)"/g;
  while ((m = hrefRe.exec(content))) {
    if (!ids[m[1]]) {
      errors.push(file + ': broken anchor #' + m[1]);
    }
  }
}

pages.forEach(function (file) {
  var content = read(file);
  ['div', 'main', 'pre', 'ul', 'table', 'section', 'form'].forEach(function (t) {
    checkBalanced(file, content, t);
  });
  checkLinks(file, content);
});

if (errors.length) {
  console.error('VALIDATION FAILED\n' + errors.join('\n'));
  process.exit(1);
}
console.log('OK: all pages balanced, all anchors resolve');
