use laravel::inertia::{self, Page, props};

use crate::models::Portfolio;

/// List the published portfolio projects.
pub async fn index() -> laravel::Result<Page> {
    let projects = Portfolio::query()
        .filter(Portfolio::published.eq(true))
        .order_by(Portfolio::created_at.desc())
        .get()
        .await?;

    Ok(inertia::render("Portfolio/Index", props! { projects => projects }))
}
