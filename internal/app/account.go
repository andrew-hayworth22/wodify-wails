package app

import (
	"errors"

	"github.com/andrew-hayworth22/wodify-wails/internal/session"
)

func (a *App) GetAccount() (session.Account, error) {
	if a.session == nil {
		return session.Account{}, errors.New("API session not initialized")
	}
	acct, err := a.session.Account(a.ctx)
	if err != nil {
		return session.Account{}, err
	}
	return *acct, nil
}
