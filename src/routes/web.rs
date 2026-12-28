use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::http::handlers::about;
use crate::http::handlers::auth;
use crate::http::handlers::dashboard;
use crate::http::handlers::home;
use crate::http::handlers::portfolio;

pub fn routes(route: &mut Router) {
    // Guest-only routes: login and registration.
    route
        .middleware(RedirectIfAuthenticated)
        .group(|route| {
            route.get("/login", auth::login::show);
            route.post("/login", auth::login::submit);
            route.get("/register", auth::register::show);
            route.post("/register", auth::register::submit);
        });

    // Public routes: home page layouts, about, and portfolio.
    route.get("/", home::landing::show);
    route.get("/home/landing", home::landing::show);
    route.get("/home/grid", home::grid::show);
    route.get("/home/minimal", home::minimal::show);
    route.get("/about", about::show);
    route.get("/portfolio", portfolio::index::index);
    route.get("/portfolio/{portfolio}", portfolio::show::show);

    // Authenticated admin routes: dashboard, logout, and portfolio CRUD.
    route
        .middleware(Authenticate)
        .group(|route| {
            route.get("/dashboard", dashboard::show);
            route.post("/logout", auth::logout::logout);

            // Portfolio CRUD (admin)
            route.get("/portfolio/create", portfolio::create::show);
            route.post("/portfolio", portfolio::create::store);
            route.get("/portfolio/{portfolio}/edit", portfolio::edit::show);
            route.patch("/portfolio/{portfolio:id}", portfolio::edit::update);
            route.delete("/portfolio/{portfolio:id}", portfolio::destroy::destroy);
        });

    route.fallback(async || laravel::abort(404));
}
