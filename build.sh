export LC_ALL=C
cat src/0-head.html src/[1-9]*.js > index.html; printf '</script>\n</body>\n</html>\n' >> index.html; wc -c index.html
