use laravel::auth::Auth;
use laravel::inertia::{self, Page, props};
use laravel::model::update;
use laravel::prelude::*;

use crate::models::{Portfolio, User};

#[laravel::input]
#[validate(anyone)]
pub struct UpdatePortfolio {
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

/// Show the portfolio edit form (admin).
pub async fn show(portfolio: Portfolio) -> Page {
    inertia::render("Portfolio/Edit", props! { portfolio => portfolio })
}

/// Update a portfolio project (admin).
pub async fn update(
    _auth: Auth<User>,
    mut portfolio: Portfolio,
    form: Valid<UpdatePortfolio>,
) -> laravel::Result<Redirect> {
    update!(portfolio {
        title: &form.title,
        slug: &form.slug,
        subtitle: &form.subtitle,
        description: &form.description,
        body: &form.body,
        image_url: &form.image_url,
        published: form.published,
    })
    .await?;

    Ok(Redirect::to("/portfolio").with("status", "Portfolio project updated."))
}
