package session

import "github.com/andrew-hayworth22/wodify-go/models"

// Account is the customer's cached identity
type Account struct {
	Customer  models.Customer   `json:"customer"`
	Locations []models.Location `json:"locations"`
}
