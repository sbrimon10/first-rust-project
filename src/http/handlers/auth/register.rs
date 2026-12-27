use laravel::auth::{Auth, events::Registered};
use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

use crate::http::handlers::dashboard;
use crate::models::User;

#[laravel::input]
#[validate(anyone)]
pub struct Register {
    #[validate(required, max_length(255))]
    name: String,
    #[transform(lowercase)]
    #[validate(required, email, unique(User::email))]
    email: String,
    #[validate(required, password, confirmed)]
    password: Password,
}

/// Show the registration page (guests only).
pub async fn show() -> Page {
    inertia::render("Auth/Register", props! {})
}

/// Register a new user and sign them in.
pub async fn submit(auth: Auth<User>, form: Valid<Register>) -> laravel::Result<Redirect> {
    let user = create!(User {
        name: &form.name,
        email: &form.email,
        password: &form.password,
    })
    .await?;

    laravel::event::dispatch(Registered { user: user.clone() }).await?;

    auth.login(&user).await?;

    Ok(redirect!(dashboard::show))
}
