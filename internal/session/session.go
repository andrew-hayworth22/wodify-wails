// Package session represents a session with the Wodify API.
package session

import (
	"context"
	"strings"
	"sync"
	"time"

	"github.com/andrew-hayworth22/wodify-go"
	"github.com/andrew-hayworth22/wodify-go/customers"
	"github.com/andrew-hayworth22/wodify-go/models"
	"github.com/andrew-hayworth22/wodify-go/utils"
)

// locationPageSize is the number of locations that are pulled per-request when syncing account data.
const locationPageSize = 100

// ClientOptions configures the underlying Wodify HTTP client.
type ClientOptions struct {
	BaseURL string
	Timeout time.Duration
}

// Options configures the Wodify session.
type Options struct {
	Client         ClientOptions
	OnUnauthorized func()
}

// Session represents a session with the Wodify API.
type Session struct {
	mu             sync.RWMutex
	opts           ClientOptions
	token          string
	wc             *wodify.Client
	onUnauthorized func()
	account        *Account
}

// New builds a new Wodify session using the given options.
func New(opts Options) (*Session, error) {
	s := &Session{
		opts:           opts.Client,
		onUnauthorized: opts.OnUnauthorized,
	}

	tok, err := getToken()
	if err != nil {
		return nil, err
	}
	if tok != "" {
		wc, err := newClient(tok, opts.Client)
		if err != nil {
			return nil, err
		}
		s.token, s.wc = tok, wc
	}
	return s, nil
}

// HasToken returns true if the session has a valid token.
func (s *Session) HasToken() bool {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.token != ""
}

// SetToken sets the session's API token and saves it to the keyring
func (s *Session) SetToken(ctx context.Context, token string) error {
	token = strings.TrimSpace(token)
	if token == "" {
		return &Error{Type: ErrValidation, Message: "API key is required."}
	}

	s.mu.RLock()
	opts := s.opts
	s.mu.RUnlock()

	wc, err := newClient(token, opts)
	if err != nil {
		return toError(err)
	}
	if err := validateClient(ctx, wc); err != nil {
		e := toError(err)
		if e.Type == ErrUnauthorized || e.Type == ErrForbidden {
			e.Message = "That API key was not accepted."
		}
		return e
	}

	s.mu.Lock()
	defer s.mu.Unlock()
	if s.opts != opts {
		if wc, err = newClient(token, s.opts); err != nil {
			return toError(err)
		}
	}
	if err := setToken(token); err != nil {
		return toError(err)
	}
	s.token, s.wc, s.account = token, wc, nil
	return nil
}

// SetClientOptions updates the client options and re-creates the Wodify API client with the new options.
func (s *Session) SetClientOptions(opts ClientOptions) error {
	s.mu.Lock()
	defer s.mu.Unlock()

	s.opts = opts
	s.account = nil
	if s.token == "" {
		return nil
	}

	wc, err := newClient(s.token, opts)
	if err != nil {
		return toError(err)
	}
	s.wc = wc
	return nil
}

// Clear removes the token from memory and the keyring.
func (s *Session) Clear() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.token, s.wc, s.account = "", nil, nil
	return deleteToken()
}

// Account returns the customer and their locations, fetching them on first use and
// caching them until the token or client options change.
func (s *Session) Account(ctx context.Context) (*Account, error) {
	s.mu.RLock()
	acct := s.account
	s.mu.RUnlock()
	if acct != nil {
		return acct, nil
	}

	return Call(ctx, s, func(ctx context.Context, wc *wodify.Client) (*Account, error) {
		locs, err := listAllLocations(ctx, wc)
		if err != nil {
			return nil, err
		}
		if len(locs) == 0 {
			return nil, &Error{Type: ErrNotFound, Message: "No locations for this account."}
		}

		customerID := locs[0].CustomerID
		customer, err := wc.Customers.GetCustomer(ctx, customerID)
		if err != nil {
			return nil, err
		}

		acct := &Account{
			Customer:  *customer,
			Locations: locs,
		}

		s.mu.Lock()
		if s.wc == wc {
			s.account = acct
		}
		s.mu.Unlock()
		return acct, nil
	})
}

// current returns the active Wodify API client.
func (s *Session) current() *wodify.Client {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.wc
}

// expire clears session after an unauthorized response if the client is the same.
func (s *Session) expire(wc *wodify.Client) {
	s.mu.Lock()
	if s.wc != wc {
		s.mu.Unlock()
		return
	}
	s.token, s.wc, s.account = "", nil, nil
	_ = deleteToken()
	s.mu.Unlock()

	if s.onUnauthorized != nil {
		s.onUnauthorized()
	}
}

// newClient creates a Wodify API client using the given token and config
func newClient(token string, opts ClientOptions) (*wodify.Client, error) {
	o := []wodify.Option{
		wodify.WithAPIKey(token),
		wodify.WithBaseURL(opts.BaseURL),
		wodify.WithTimeout(opts.Timeout),
	}
	if opts.Timeout > 0 {
		o = append(o, wodify.WithTimeout(opts.Timeout))
	}
	return wodify.New(o...)
}

// validateClient validates that the Wodify token is working properly with a cheap read-only call to the API
func validateClient(ctx context.Context, wc *wodify.Client) error {
	_, err := wc.Utils.ListGenders(ctx, utils.NewGenderListRequest(
		wodify.NewPaginationRequest(1, 1),
		wodify.SortAscending(utils.GenderFieldID),
	))
	return err
}

// listAllLocations pages through and collects all the customer's location
func listAllLocations(ctx context.Context, wc *wodify.Client) ([]models.Location, error) {
	var locs []models.Location
	for page := 1; ; page++ {
		res, err := wc.Customers.ListLocations(ctx, customers.NewLocationListRequest(
			wodify.NewPaginationRequest(page, locationPageSize),
		))
		if err != nil {
			return nil, err
		}
		locs = append(locs, res.Locations...)
		if !res.Pagination.HasMore {
			return locs, nil
		}
	}
}
