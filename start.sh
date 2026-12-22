#!/bin/sh
# Vult het adres van de site in. INDEX=ja laat zoekmachines toe.
set -e
[ "$INDEX" = "ja" ] && robots=all || robots=noindex
sed -i "s|__ROBOTS__|$robots|" /etc/nginx/conf.d/default.conf
cd /usr/share/nginx/html
sed -i "s|__SITE_URL__|${SITE_URL%/}|g" index.html robots.txt sitemap.xml
