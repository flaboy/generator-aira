package main

import (
	"log"

	"github.com/flaboy/aira/aira-web/pkg/engine"<% if (includeShop) { %>
	"github.com/flaboy/aira/aira-shop/pkg/serviceaction"<% } %>
	"github.com/flaboy/aira/aira-core/pkg/config"
	
	"<%= moduleName %>/app"
)

func main() {
	cfg, err := config.Load("config.yaml")
	if err != nil {
		log.Fatal("Failed to load config:", err)
	}

	app := app.New(cfg)

	engine := engine.New()
	app.SetupRoutes(engine)

	log.Printf("Server starting on port %s", cfg.Server.Port)
	if err := engine.Run(":" + cfg.Server.Port); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
