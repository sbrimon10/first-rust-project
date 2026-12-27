use laravel::inertia::{self, Page, props};

/// The public "About" page for the portfolio site.
pub async fn show() -> Page {
    inertia::render("About", props! {})
}
