use laravel::auth::Auth;
use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

use crate::models::{Portfolio, User};

#[laravel::input]
#[validate(anyone)]
pub struct StorePortfolio {
    #[validate(required, max_length(255))]
    title: String,
    #[validate(required, max_length(255))]
    slug: String,
    #[validate(max_length(255))]
    subtitle: Option<String>,
    #[validate(required)]
    description: String,
    #[validate(max_length(65535))]
    body: Option<String>,
    #[validate(url)]
    image_url: Option<String>,
    #[serde(default)]
    published: bool,
}

/// Show the portfolio create form (admin).
pub async fn show() -> Page {
    inertia::render("Portfolio/Create", props! {})
}

/// Store a new portfolio project (admin).
pub async fn store(_auth: Auth<User>, form: Valid<StorePortfolio>) -> laravel::Result<Redirect> {
    let _project = create!(Portfolio {
        title: &form.title,
        slug: &form.slug,
        subtitle: &form.subtitle,
        description: &form.description,
        body: &form.body,
        image_url: &form.image_url,
        published: form.published,
    })
    .await?;

    Ok(Redirect::to("/portfolio").with("status", "Portfolio project created."))
}
