package app

import (
	"context"
	"errors"

	"github.com/andrew-hayworth22/wodify-go"
	"github.com/andrew-hayworth22/wodify-go/clients"
	"github.com/andrew-hayworth22/wodify-wails/internal/session"
)

func (a *App) ListClients(page, pageSize int) (clients.ClientListResponse, error) {
	if a.session == nil {
		return clients.ClientListResponse{}, errors.New("API session not initialized")
	}
	resp, err := session.Call(context.Background(), a.session, func(ctx context.Context, client *wodify.Client) (clients.ClientListResponse, error) {
		resp, err := client.Clients.List(ctx, clients.NewClientListRequest(
			wodify.NewPaginationRequest(page, pageSize),
			wodify.SortDescending(clients.ClientFieldID),
		))
		if err != nil {
			return clients.ClientListResponse{}, err
		}
		return *resp, err
	})
	return resp, err
}
