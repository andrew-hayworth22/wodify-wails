export namespace config {
	
	export class Config {
	    base_url: string;
	    timeout: number;
	    theme: string;
	
	    static createFrom(source: any = {}) {
	        return new Config(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.base_url = source["base_url"];
	        this.timeout = source["timeout"];
	        this.theme = source["theme"];
	    }
	}

}

export namespace models {
	
	export class DateTime {
	
	
	    static createFrom(source: any = {}) {
	        return new DateTime(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	
	    }
	}
	export class Created {
	    created_by_id: number;
	    created_by: string;
	    created_on_datetime: DateTime;
	
	    static createFrom(source: any = {}) {
	        return new Created(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.created_by_id = source["created_by_id"];
	        this.created_by = source["created_by"];
	        this.created_on_datetime = this.convertValues(source["created_on_datetime"], DateTime);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class CustomDictionaryTerms {
	    term_workout: string;
	    term_administrative_fee: string;
	    term_client: string;
	    term_component: string;
	    term_business: string;
	    term_level: string;
	    term_progression: string;
	    term_employee: string;
	    term_contract: string;
	    term_leaderboard: string;
	    term_scaled: string;
	    term_rx: string;
	    term_rxplus: string;
	    term_class_pack: string;
	    term_class_plan: string;
	    term_appointment_pack: string;
	    term_appointment_plan: string;
	    term_free_trial: string;
	    term_free_intro: string;
	    term_drop_in: string;
	    term_membership: string;
	    term_media: string;
	
	    static createFrom(source: any = {}) {
	        return new CustomDictionaryTerms(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.term_workout = source["term_workout"];
	        this.term_administrative_fee = source["term_administrative_fee"];
	        this.term_client = source["term_client"];
	        this.term_component = source["term_component"];
	        this.term_business = source["term_business"];
	        this.term_level = source["term_level"];
	        this.term_progression = source["term_progression"];
	        this.term_employee = source["term_employee"];
	        this.term_contract = source["term_contract"];
	        this.term_leaderboard = source["term_leaderboard"];
	        this.term_scaled = source["term_scaled"];
	        this.term_rx = source["term_rx"];
	        this.term_rxplus = source["term_rxplus"];
	        this.term_class_pack = source["term_class_pack"];
	        this.term_class_plan = source["term_class_plan"];
	        this.term_appointment_pack = source["term_appointment_pack"];
	        this.term_appointment_plan = source["term_appointment_plan"];
	        this.term_free_trial = source["term_free_trial"];
	        this.term_free_intro = source["term_free_intro"];
	        this.term_drop_in = source["term_drop_in"];
	        this.term_membership = source["term_membership"];
	        this.term_media = source["term_media"];
	    }
	}
	export class Customer {
	    id: number;
	    name: string;
	    is_active: boolean;
	    business_type: string;
	    public_name: string;
	    street_address_1: string;
	    street_address_2: string;
	    city: string;
	    state: string;
	    province: string;
	    zip_code: string;
	    country: string;
	    website: string;
	    phone_number: string;
	    contact_email: string;
	    contact_cc_email: string;
	    email: string;
	    wodify_subdomain: string;
	    date_format: string;
	    use_24_hour_time: boolean;
	    custom_dictionary_terms: CustomDictionaryTerms;
	
	    static createFrom(source: any = {}) {
	        return new Customer(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.is_active = source["is_active"];
	        this.business_type = source["business_type"];
	        this.public_name = source["public_name"];
	        this.street_address_1 = source["street_address_1"];
	        this.street_address_2 = source["street_address_2"];
	        this.city = source["city"];
	        this.state = source["state"];
	        this.province = source["province"];
	        this.zip_code = source["zip_code"];
	        this.country = source["country"];
	        this.website = source["website"];
	        this.phone_number = source["phone_number"];
	        this.contact_email = source["contact_email"];
	        this.contact_cc_email = source["contact_cc_email"];
	        this.email = source["email"];
	        this.wodify_subdomain = source["wodify_subdomain"];
	        this.date_format = source["date_format"];
	        this.use_24_hour_time = source["use_24_hour_time"];
	        this.custom_dictionary_terms = this.convertValues(source["custom_dictionary_terms"], CustomDictionaryTerms);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class Updated {
	    updated_by_id: number;
	    updated_by: string;
	    updated_on_datetime: DateTime;
	
	    static createFrom(source: any = {}) {
	        return new Updated(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.updated_by_id = source["updated_by_id"];
	        this.updated_by = source["updated_by"];
	        this.updated_on_datetime = this.convertValues(source["updated_on_datetime"], DateTime);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Location {
	    id: number;
	    name: string;
	    street_address_1: string;
	    street_address_2: string;
	    city: string;
	    state_id: number;
	    state: string;
	    zip_code: string;
	    country_id: number;
	    country: string;
	    province: string;
	    website: string;
	    phone_number: string;
	    email: string;
	    show_in_wodifind: boolean;
	    wodifind_name: string;
	    wodifind_description: string;
	    email_signature: string;
	    enable_email_signature: boolean;
	    email_from_label: string;
	    staff_signature: string;
	    abn_number: string;
	    gst_number: string;
	    business_type_id: number;
	    customer_id: number;
	    stripe_terminal_location_id: string;
	    time_zone_id: number;
	    time_zone: string;
	    time_zone_iana: string;
	    formatted_address: string;
	    location_latitude: number;
	    location_longitude: number;
	    lead_owner_id: number;
	    lead_owner: string;
	    client_owner_id: number;
	    client_owner: string;
	    created: Created;
	    updated: Updated;
	
	    static createFrom(source: any = {}) {
	        return new Location(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.street_address_1 = source["street_address_1"];
	        this.street_address_2 = source["street_address_2"];
	        this.city = source["city"];
	        this.state_id = source["state_id"];
	        this.state = source["state"];
	        this.zip_code = source["zip_code"];
	        this.country_id = source["country_id"];
	        this.country = source["country"];
	        this.province = source["province"];
	        this.website = source["website"];
	        this.phone_number = source["phone_number"];
	        this.email = source["email"];
	        this.show_in_wodifind = source["show_in_wodifind"];
	        this.wodifind_name = source["wodifind_name"];
	        this.wodifind_description = source["wodifind_description"];
	        this.email_signature = source["email_signature"];
	        this.enable_email_signature = source["enable_email_signature"];
	        this.email_from_label = source["email_from_label"];
	        this.staff_signature = source["staff_signature"];
	        this.abn_number = source["abn_number"];
	        this.gst_number = source["gst_number"];
	        this.business_type_id = source["business_type_id"];
	        this.customer_id = source["customer_id"];
	        this.stripe_terminal_location_id = source["stripe_terminal_location_id"];
	        this.time_zone_id = source["time_zone_id"];
	        this.time_zone = source["time_zone"];
	        this.time_zone_iana = source["time_zone_iana"];
	        this.formatted_address = source["formatted_address"];
	        this.location_latitude = source["location_latitude"];
	        this.location_longitude = source["location_longitude"];
	        this.lead_owner_id = source["lead_owner_id"];
	        this.lead_owner = source["lead_owner"];
	        this.client_owner_id = source["client_owner_id"];
	        this.client_owner = source["client_owner"];
	        this.created = this.convertValues(source["created"], Created);
	        this.updated = this.convertValues(source["updated"], Updated);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

export namespace session {
	
	export class Account {
	    customer: models.Customer;
	    locations: models.Location[];
	
	    static createFrom(source: any = {}) {
	        return new Account(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.customer = this.convertValues(source["customer"], models.Customer);
	        this.locations = this.convertValues(source["locations"], models.Location);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

