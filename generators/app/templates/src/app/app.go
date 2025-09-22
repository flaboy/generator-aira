package app

import (
	"github.com/flaboy/aira/aira-core/pkg/config"
	"github.com/flaboy/aira/aira-web/pkg/engine"

	"<%= moduleName %>/controller"
)

type App struct {
	config *config.Config
}

func New(cfg *config.Config) *App {
	return &App{
		config: cfg,
	}
}

func (a *App) SetupRoutes(e *engine.Engine) {
	api := e.Group("/api")
	{
		v1 := api.Group("/v1")
		{
			users := v1.Group("/users")
			controller.RegisterUserRoutes(users)

		}
	}

	e.Static("/static", "./static")
}
