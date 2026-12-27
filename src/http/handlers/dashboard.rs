use laravel::auth::Authenticated;
use laravel::inertia::{self, Page, props};

use crate::models::User;

/// The authenticated user's dashboard (the application's home page).
#[laravel::auth::page(home)]
pub async fn show(user: Authenticated<User>) -> Page {
    inertia::render("Dashboard", props! {
        name => &user.name,
        email => &user.email,
    })
}
