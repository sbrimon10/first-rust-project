use laravel::inertia::{self, Page, props};

use crate::models::Portfolio;

/// Show a single portfolio project (bound by slug).
pub async fn show(portfolio: Portfolio) -> Page {
    inertia::render("Portfolio/Show", props! { portfolio => portfolio })
}
