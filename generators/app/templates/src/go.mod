module <%= moduleName %>

go 1.21

require (
	github.com/flaboy/aira-web v0.1.0<% if (includeShop) { %>
	github.com/flaboy/aira-shop v0.1.0<% } %>
	github.com/flaboy/aira-core v0.1.0
)

replace github.com/flaboy/aira-web => ../../aira/aira-web<% if (includeShop) { %>
replace github.com/flaboy/aira-shop => ../../aira/aira-shop<% } %>
replace github.com/flaboy/aira-core => ../../aira/aira-core
